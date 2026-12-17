// Generates 1200x630 Open Graph social cards for TuCu Studio and every game.
// Uses ImageMagick if available; gracefully skips if running in a slim CI image
// where pre-built OG images are already present.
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

const logoPng = path.join(root, "public/brand/tucu-logo.png");

// 1. Studio OG card (1200x630): obsidian background, subtle gold glow, centered official logo.
execFileSync("magick", [
  "-size", "1200x630", "xc:#050505",
  "(", "-size", "1200x630", "radial-gradient:#2a2206-#00000000", ")", "-compose", "screen", "-composite",
  "-stroke", "#191919", "-strokewidth", "1",
  "-draw", "line 0,105 1200,105 line 0,525 1200,525 line 120,0 120,630 line 1080,0 1080,630",
  "-stroke", "none",
  "-fill", "#ffd433", "-draw", "rectangle 0,622 1200,630",
  "(", logoPng, "-resize", "740x", ")", "-gravity", "center", "-geometry", "+0-10", "-compose", "over", "-composite",
  "-strip", "-quality", "88",
  path.join(ogDir, "studio.jpg"),
]);

// 2. Per-game OG card: game keyArt/cover darkened at edges + TuCu badge in corner.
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
    "-fill", "#050505cc", "-draw", "roundrectangle 44,40 314,124 18,18",
    "(", logoPng, "-resize", "220x", ")", "-gravity", "northwest", "-geometry", "+69+54", "-compose", "over", "-composite",
    "-fill", accent, "-draw", "rectangle 0,620 1200,630",
    "-strip", "-quality", "86",
    path.join(ogGamesDir, `${entry.name}.jpg`),
  ]);
}

console.log("✔ Đã tạo ảnh Open Graph (public/og/).");
