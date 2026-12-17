// Shared content rules for game.json and news posts.
// Used by the site loader (lib/content.mjs) and scripts/validate-content.mjs.
import { existsSync } from "node:fs";
import path from "node:path";

export const LANGS = ["vi", "en"];
export const STATUSES = ["released", "early-access", "coming-soon", "in-development"];
export const PLATFORMS = ["web", "android", "ios", "windows", "mac", "steam", "switch", "playstation", "xbox"];
export const LINK_KEYS = ["play", "android", "ios", "steam", "itch", "epic", "notify"];
export const SLUG_RE = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const HEX_RE = /^#[0-9a-fA-F]{6}$/;

function isUrl(value) {
  try {
    const url = new URL(value);
    return url.protocol === "https:" || url.protocol === "http:";
  } catch {
    return false;
  }
}

/** Returns a list of human-readable problems (empty when valid). */
export function validateGame(slug, game, dir) {
  const errors = [];
  const err = (msg) => errors.push(`[games/${slug}] ${msg}`);
  const fileExists = (rel) => !dir || existsSync(path.join(dir, rel));

  if (!SLUG_RE.test(slug)) err(`slug "${slug}" chỉ được dùng a-z, 0-9 và dấu "-"`);
  if (!STATUSES.includes(game.status)) err(`status phải là một trong ${STATUSES.join(", ")}`);
  if (typeof game.order !== "number") err("order phải là số");
  if (!HEX_RE.test(game.accent || "")) err("accent phải là mã màu dạng #rrggbb");
  if (game.accent2 && !HEX_RE.test(game.accent2)) err("accent2 phải là mã màu dạng #rrggbb");
  if (!Array.isArray(game.platforms) || game.platforms.length === 0) err("platforms cần ít nhất 1 nền tảng");
  for (const p of game.platforms || []) if (!PLATFORMS.includes(p)) err(`platform "${p}" không hợp lệ (${PLATFORMS.join(", ")})`);
  if (!Array.isArray(game.genres) || game.genres.length === 0) err("genres cần ít nhất 1 thể loại");
  if (game.releaseDate && Number.isNaN(Date.parse(game.releaseDate))) err("releaseDate phải có dạng YYYY-MM-DD");

  for (const [key, value] of Object.entries(game.links || {})) {
    if (!LINK_KEYS.includes(key)) err(`links.${key} không được hỗ trợ (${LINK_KEYS.join(", ")})`);
    if (value && !isUrl(value)) err(`links.${key} không phải URL hợp lệ: ${value}`);
  }
  if (game.status === "released" && !Object.entries(game.links || {}).some(([k, v]) => k !== "notify" && v)) {
    err("game đã ra mắt cần ít nhất 1 link chơi/tải trong links");
  }

  const media = game.media || {};
  if (!media.cover) err("media.cover là bắt buộc");
  else if (!fileExists(media.cover)) err(`không tìm thấy ảnh ${media.cover}`);
  if (media.keyArt && !fileExists(media.keyArt)) err(`không tìm thấy ảnh ${media.keyArt}`);
  if (media.logo && !fileExists(media.logo)) err(`không tìm thấy ảnh ${media.logo}`);
  for (const shot of media.screenshots || []) {
    if (!shot.src) err("mỗi screenshot cần src");
    else if (!fileExists(shot.src)) err(`không tìm thấy ảnh ${shot.src}`);
  }
  for (const t of media.trailers || []) {
    if (!t.file && !t.youtube) err("mỗi trailer cần file hoặc youtube");
    if (t.file && !fileExists(t.file)) err(`không tìm thấy video ${t.file}`);
    if (t.poster && !fileExists(t.poster)) err(`không tìm thấy poster ${t.poster}`);
    if (t.youtube && !/^[\w-]{6,20}$/.test(t.youtube)) err(`youtube phải là ID video, không phải URL: ${t.youtube}`);
  }

  for (const lang of LANGS) {
    const l = game[lang];
    if (!l) { err(`thiếu khối "${lang}"`); continue; }
    for (const field of ["title", "tagline", "summary"]) if (!l[field]) err(`${lang}.${field} là bắt buộc`);
    if (l.highlights && !Array.isArray(l.highlights)) err(`${lang}.highlights phải là mảng`);
  }

  for (const sub of game.subGames || []) {
    if (!sub.key) err("subGames: mỗi game con cần key");
    if (sub.cover && !fileExists(sub.cover)) err(`subGames.${sub.key}: không tìm thấy ${sub.cover}`);
    for (const lang of LANGS) if (!sub[lang]?.name) err(`subGames.${sub.key}: thiếu ${lang}.name`);
  }
  return errors;
}

export function validateNews(file, post) {
  const errors = [];
  const err = (msg) => errors.push(`[news/${file}] ${msg}`);
  if (!post.title) err("thiếu title");
  if (!post.date || Number.isNaN(Date.parse(post.date))) err("date phải có dạng YYYY-MM-DD");
  if (!post.excerpt) err("thiếu excerpt");
  if (!LANGS.includes(post.lang)) err("tên file phải kết thúc bằng .vi.md hoặc .en.md");
  if (!SLUG_RE.test(post.slug)) err(`slug "${post.slug}" không hợp lệ`);
  return errors;
}
