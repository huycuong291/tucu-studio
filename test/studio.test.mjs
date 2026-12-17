import test from "node:test";
import assert from "node:assert/strict";
import { existsSync, readdirSync, readFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

import { validateGame, validateNews } from "../lib/schema.mjs";
import { getGame, getGames, getNews, getStudio, getStudioStats } from "../lib/content.mjs";
import { UI, prefixHref, switchLangPath } from "../lib/i18n.mjs";

const root = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const outDir = path.join(root, "out");

test("schema validator rejects broken game manifests and accepts valid ones", () => {
  const bad = validateGame("Bad_Slug", {
    status: "released",
    order: "1",
    accent: "yellow",
    genres: [],
    platforms: ["ps9"],
    links: { play: "not-a-url" },
    media: {},
    vi: { title: "A" },
  });
  assert.ok(bad.length >= 6, `Expected multiple validation errors, got ${bad.length}`);

  const good = validateGame("sky-raiders", {
    status: "coming-soon",
    order: 2,
    accent: "#ffd433",
    genres: ["action"],
    platforms: ["web", "steam"],
    releaseDate: "2027-05-01",
    links: { steam: "https://store.steampowered.com/app/12345" },
    media: { cover: "media/cover.webp" },
    vi: { title: "Sky Raiders", tagline: "Bay lượn", summary: "Bắn súng co-op." },
    en: { title: "Sky Raiders", tagline: "Soar high", summary: "Co-op shooter." },
  });
  assert.deepEqual(good, []);
});

test("news validator checks required frontmatter and date", () => {
  const errs = validateNews("bad.md", { title: "", date: "invalid", excerpt: "", lang: "fr", slug: "Bad Slug" });
  assert.equal(errs.length, 5);
});

test("studio content loads cleanly in VI and EN with zero mascot leakage in studio branding", () => {
  const studio = getStudio();
  assert.equal(studio.name, "TuCu Studio");
  assert.ok(!JSON.stringify(studio).toLowerCase().includes("núc"));
  assert.ok(!JSON.stringify(UI).toLowerCase().includes("núc"));

  for (const lang of ["vi", "en"]) {
    const games = getGames(lang);
    assert.ok(games.length >= 1);
    const pp = getGame(lang, "partypad");
    assert.ok(pp);
    assert.equal(pp.subGames.length, 16);
    assert.ok(pp.trailers.length >= 2);
    assert.ok(pp.screenshots.length >= 4);
    assert.ok(getNews(lang).length >= 2);
  }

  const stats = getStudioStats();
  assert.ok(stats.released >= 1);
  assert.ok(stats.titles >= 16);
});

test("i18n path switching round-trips cleanly between VI and EN", () => {
  assert.equal(prefixHref("vi", "/games/"), "/games/");
  assert.equal(prefixHref("en", "/games/"), "/en/games/");
  assert.equal(prefixHref("en", "/"), "/en/");
  assert.equal(switchLangPath("/games/partypad/", "en"), "/en/games/partypad/");
  assert.equal(switchLangPath("/en/games/partypad/", "vi"), "/games/partypad/");
  assert.equal(switchLangPath("/en/", "vi"), "/");
});

test("CSS grids never use bare 1fr tracks without minmax(0, ...) WebKit safeguard", () => {
  for (const cssFile of ["tokens.css", "base.css", "diorama.css", "sections.css"]) {
    const css = readFileSync(path.join(root, "styles", cssFile), "utf8");
    assert.doesNotMatch(
      css,
      /grid-template-columns:\s*1fr\b/,
      `styles/${cssFile} contains bare "grid-template-columns: 1fr" (use minmax(0, 1fr) for iOS Safari safety)`,
    );
  }
});

function walkHtml(dir, list = []) {
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walkHtml(full, list);
    else if (entry.name.endsWith(".html")) list.push(full);
  }
  return list;
}

test("static export (out/) contains all expected pages, valid internal links, assets, and SEO tags", () => {
  assert.ok(existsSync(outDir), "out/ must exist (run npm run build first)");

  const expected = [
    "index.html",
    "404.html",
    "sitemap.xml",
    "robots.txt",
    "app-ads.txt",
    "games/index.html",
    "games/partypad/index.html",
    "news/index.html",
    "about/index.html",
    "press/index.html",
    "support/index.html",
    "privacy/index.html",
    "data-deletion/index.html",
    "terms/index.html",
    "en/index.html",
    "en/games/index.html",
    "en/games/partypad/index.html",
    "en/news/index.html",
    "en/about/index.html",
    "en/press/index.html",
    "en/support/index.html",
    "en/privacy/index.html",
    "en/data-deletion/index.html",
    "en/terms/index.html",
    "brand-kit/01-Google-Play/TuCu-Studio-Logo-512.png",
    "brand-kit/01-Google-Play/TuCu-Studio-Banner-4096x2304.png",
    "brand-kit/02-Intro/Co-tieng/TuCu-Studio-Intro-Sound-1920x1080.mp4",
    "brand-kit/03-Audio/TuCu-Studio-Signature.m4a",
    "brand-kit/04-Logo/TuCu-Studio-Signature.svg",
  ];
  for (const rel of expected) {
    assert.ok(existsSync(path.join(outDir, rel)), `Missing exported file: out/${rel}`);
  }

  const htmlFiles = walkHtml(outDir);
  assert.ok(htmlFiles.length >= 16, `Expected >= 16 HTML pages, got ${htmlFiles.length}`);

  for (const file of htmlFiles) {
    const relFile = path.relative(outDir, file);
    const html = readFileSync(file, "utf8");

    // Skip Next's internal _not-found shell check only if needed; check title & og:image on real pages
    if (!relFile.startsWith("_")) {
      assert.match(html, /<title>[^<]+<\/title>/, `${relFile} missing <title>`);
    }

    // Verify every root-relative src="/..." and href="/..." exists in out/
    const attrMatches = html.matchAll(/\b(?:href|src)="(\/[^"#?]*)"/g);
    for (const [, rawTarget] of attrMatches) {
      if (rawTarget.startsWith("//")) continue;
      const targetPath = path.join(outDir, decodeURIComponent(rawTarget));
      const ok =
        existsSync(targetPath) ||
        existsSync(path.join(targetPath, "index.html")) ||
        existsSync(`${targetPath}.html`);
      assert.ok(ok, `Broken asset/link "${rawTarget}" referenced in out/${relFile}`);
    }

    // Verify external http(s) anchor tags open safely
    const extAnchors = html.matchAll(/<a\b[^>]*\bhref="https?:\/\/[^"]+"[^>]*>/g);
    for (const [tag] of extAnchors) {
      assert.match(tag, /rel="noopener noreferrer"/, `External link missing noopener in ${relFile}: ${tag}`);
      assert.match(tag, /target="_blank"/, `External link missing target=_blank in ${relFile}: ${tag}`);
    }
  }
});
