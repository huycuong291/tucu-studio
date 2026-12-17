// Generates 1200x630 Open Graph social cards for TuCu Studio and every game.
// Uses the official 4K Google Play Banner for studio.jpg and stamps official logo on game cards.
import { execFileSync } from "node:child_process";
import { existsSync, mkdirSync, readdirSync, readFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const ogDir = path.join(root, "public/og");
const ogGamesDir = path.join(ogDir, "games");
mkdirSync(ogGamesDir, { recursive: true });

function hasMagick() {
  try {
    execFileSync("magick", ["-version"], { stdio: "ignore" });
    return true;
  } catch {
    return false;
  }
}

if (!hasMagick()) {
  console.log("ℹ Bỏ qua tạo lại ảnh OG (không có ImageMagick, giữ nguyên public/og/).");
  process.exit(0);
}

const bannerPng = path.join(root, "public/brand-kit/01-Google-Play/TuCu-Studio-Banner-4096x2304.png");
const logoPng = path.join(root, "public/brand/tucu-logo.png");

if (existsSync(bannerPng)) {
  execFileSync("magick", [
    bannerPng, "-resize", "1200x630^", "-gravity", "center", "-extent", "1200x630",
    "-fill", "#ffd433", "-draw", "rectangle 0,622 1200,630",
    "-strip", "-quality", "88",
    path.join(ogDir, "studio.jpg"),
  ]);
} else {
  execFileSync("magick", [
    "-size", "1200x630", "xc:#000000",
    "(", logoPng, "-resize", "720x", ")", "-gravity", "center", "-compose", "over", "-composite",
    "-fill", "#ffd433", "-draw", "rectangle 0,622 1200,630",
    "-strip", "-quality", "88",
    path.join(ogDir, "studio.jpg"),
  ]);
}

const gamesDir = path.join(root, "content/games");
for (const entry of readdirSync(gamesDir, { withFileTypes: true })) {
  if (!entry.isDirectory() || entry.name.startsWith("_") || entry.name.startsWith(".")) continue;
  const dir = path.join(gamesDir, entry.name);
  const jsonFile = path.join(dir, "game.json");
  if (!existsSync(jsonFile)) continue;
  const game = JSON.parse(readFileSync(jsonFile, "utf8"));
  const artRel = game.media?.keyArt || game.media?.cover;
  const artPath = artRel ? path.join(dir, artRel) : null;
  if (!artPath || !existsSync(artPath)) continue;

  const accent = game.accent || "#ffd433";
  execFileSync("magick", [
    artPath, "-resize", "1200x630^", "-gravity", "center", "-extent", "1200x630",
    "(", "-size", "1200x630", "gradient:#05050520-#050505ee", ")", "-compose", "over", "-composite",
    "-fill", "#050505d9", "-draw", "roundrectangle 44,40 318,126 18,18",
    "(", logoPng, "-resize", "220x", ")", "-gravity", "northwest", "-geometry", "+71+55", "-compose", "over", "-composite",
    "-fill", accent, "-draw", "rectangle 0,620 1200,630",
    "-strip", "-quality", "86",
    path.join(ogGamesDir, `${entry.name}.jpg`),
  ]);
}

console.log("✔ Đã tạo ảnh Open Graph (public/og/).");
