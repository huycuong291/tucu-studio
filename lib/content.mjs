// Build-time content loader. Reads content/ from disk (server components only).
import { readdirSync, readFileSync, existsSync } from "node:fs";
import path from "node:path";
import { marked } from "marked";
import { LANGS, validateGame, validateNews } from "./schema.mjs";

const ROOT = process.cwd();
const CONTENT = path.join(ROOT, "content");
const GAMES_DIR = path.join(CONTENT, "games");
const NEWS_DIR = path.join(CONTENT, "news");

marked.setOptions({ gfm: true, breaks: false });

export function renderMarkdown(md) {
  // Open external links in a new tab; keep internal links as-is.
  const html = marked.parse(md || "");
  return html.replace(/<a href="(https?:\/\/[^"]+)"/g, '<a href="$1" target="_blank" rel="noopener noreferrer"');
}

let studioCache;
export function getStudio() {
  if (!studioCache) {
    studioCache = JSON.parse(readFileSync(path.join(CONTENT, "studio.json"), "utf8"));
    if (process.env.SITE_URL) studioCache.url = process.env.SITE_URL;
    studioCache.url = studioCache.url.replace(/\/$/, "");
  }
  return studioCache;
}

function mediaUrl(slug, rel) {
  if (!rel) return "";
  if (/^https?:\/\//.test(rel) || rel.startsWith("/")) return rel;
  return `/games/${slug}/${rel.replace(/^\.?\//, "")}`;
}

function readBody(dir, lang) {
  const file = path.join(dir, `body.${lang}.md`);
  return existsSync(file) ? renderMarkdown(readFileSync(file, "utf8")) : "";
}

function localizeGame(raw, slug, dir) {
  const m = raw.media || {};
  const base = {
    slug,
    status: raw.status,
    featured: Boolean(raw.featured),
    order: raw.order ?? 99,
    accent: raw.accent,
    accent2: raw.accent2 || raw.accent,
    genres: raw.genres || [],
    platforms: raw.platforms || [],
    players: raw.players || "",
    packageId: raw.packageId || "",
    releaseDate: raw.releaseDate || "",
    links: Object.fromEntries(Object.entries(raw.links || {}).filter(([, v]) => v)),
    cover: mediaUrl(slug, m.cover),
    keyArt: mediaUrl(slug, m.keyArt || m.cover),
    logo: mediaUrl(slug, m.logo),
  };
  const out = {};
  for (const lang of LANGS) {
    const l = raw[lang] || {};
    out[lang] = {
      ...base,
      lang,
      title: l.title,
      tagline: l.tagline,
      summary: l.summary,
      highlights: l.highlights || [],
      facts: l.facts || [],
      body: readBody(dir, lang),
      screenshots: (m.screenshots || []).map((s) => ({ src: mediaUrl(slug, s.src), caption: s[lang] || "" })),
      trailers: (m.trailers || []).map((t) => ({
        file: mediaUrl(slug, t.file),
        poster: mediaUrl(slug, t.poster),
        youtube: t.youtube || "",
        orientation: t.orientation || "landscape",
        title: t[lang] || "",
      })),
      subGames: (raw.subGames || []).map((s) => ({
        key: s.key,
        accent: s.accent,
        categories: s.categories || [],
        minPlayers: s.minPlayers,
        maxPlayers: s.maxPlayers,
        cover: mediaUrl(slug, s.cover),
        links: s.links || {},
        ...(s[lang] || {}),
      })),
    };
  }
  return out;
}

let gamesCache;
function loadGames() {
  if (gamesCache) return gamesCache;
  const entries = existsSync(GAMES_DIR) ? readdirSync(GAMES_DIR, { withFileTypes: true }) : [];
  const games = [];
  for (const entry of entries) {
    if (!entry.isDirectory() || entry.name.startsWith("_") || entry.name.startsWith(".")) continue;
    const dir = path.join(GAMES_DIR, entry.name);
    const file = path.join(dir, "game.json");
    if (!existsSync(file)) continue;
    const raw = JSON.parse(readFileSync(file, "utf8"));
    const errors = validateGame(entry.name, raw, dir);
    if (errors.length) throw new Error(`Nội dung game không hợp lệ:\n${errors.join("\n")}`);
    games.push(localizeGame(raw, entry.name, dir));
  }
  const statusRank = { released: 0, "early-access": 1, "coming-soon": 2, "in-development": 3 };
  games.sort((a, b) => a.vi.order - b.vi.order || statusRank[a.vi.status] - statusRank[b.vi.status] || a.vi.slug.localeCompare(b.vi.slug));
  gamesCache = games;
  return games;
}

export function getGames(lang) {
  return loadGames().map((g) => g[lang]);
}

export function getGame(lang, slug) {
  return loadGames().find((g) => g.vi.slug === slug)?.[lang] || null;
}

export function getGameSlugs() {
  return loadGames().map((g) => g.vi.slug);
}

function parseFrontmatter(src) {
  const match = src.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/);
  if (!match) return { data: {}, body: src };
  const data = {};
  for (const line of match[1].split(/\r?\n/)) {
    const m = line.match(/^([\w-]+):\s*(.*)$/);
    if (!m) continue;
    let value = m[2].trim();
    if ((value.startsWith('"') && value.endsWith('"')) || (value.startsWith("'") && value.endsWith("'"))) value = value.slice(1, -1);
    data[m[1]] = value;
  }
  return { data, body: match[2] };
}

let newsCache;
function loadNews() {
  if (newsCache) return newsCache;
  const files = existsSync(NEWS_DIR) ? readdirSync(NEWS_DIR).filter((f) => f.endsWith(".md")) : [];
  const posts = [];
  for (const file of files) {
    const m = file.match(/^(.+)\.(vi|en)\.md$/);
    const { data, body } = parseFrontmatter(readFileSync(path.join(NEWS_DIR, file), "utf8"));
    const slug = m ? m[1].replace(/^\d{4}-\d{2}-\d{2}-/, "") : file;
    const post = {
      ...data,
      slug,
      lang: m ? m[2] : "",
      tags: (data.tags || "").split(",").map((t) => t.trim()).filter(Boolean),
      html: renderMarkdown(body),
      readingMinutes: Math.max(1, Math.round(body.split(/\s+/).length / 200)),
    };
    const errors = validateNews(file, post);
    if (errors.length) throw new Error(`Bài viết không hợp lệ:\n${errors.join("\n")}`);
    posts.push(post);
  }
  posts.sort((a, b) => Date.parse(b.date) - Date.parse(a.date) || a.slug.localeCompare(b.slug));
  newsCache = posts;
  return posts;
}

export function getNews(lang) {
  return loadNews().filter((p) => p.lang === lang);
}

export function getPost(lang, slug) {
  return loadNews().find((p) => p.lang === lang && p.slug === slug) || null;
}

export function getNewsSlugs(lang) {
  return getNews(lang).map((p) => p.slug);
}

/** Number of playable titles (a collection like PartyPad counts each sub-game). */
export function getStudioStats() {
  const games = getGames("vi");
  const released = games.filter((g) => g.status === "released" || g.status === "early-access");
  const titles = released.reduce((n, g) => n + Math.max(1, g.subGames.length), 0);
  const platforms = new Set(games.flatMap((g) => g.platforms));
  return { products: games.length, released: released.length, titles, platforms: platforms.size };
}
