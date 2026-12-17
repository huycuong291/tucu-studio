// Scaffolds a new game folder under content/games/<slug>/ ready for editing.
// Usage: npm run new:game -- <slug> ["Tên Game"]
import { cpSync, existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { execFileSync } from "node:child_process";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { SLUG_RE } from "../lib/schema.mjs";

const root = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const [, , rawSlug, rawTitle] = process.argv;

if (!rawSlug || !SLUG_RE.test(rawSlug)) {
  console.error('Cách dùng: npm run new:game -- <slug> "Tên Game"\nVí dụ:    npm run new:game -- sky-raiders "Sky Raiders"');
  process.exit(1);
}

const target = path.join(root, "content/games", rawSlug);
if (existsSync(target)) {
  console.error(`✖ Thư mục content/games/${rawSlug} đã tồn tại.`);
  process.exit(1);
}

const title = rawTitle || rawSlug.split("-").map((w) => w[0].toUpperCase() + w.slice(1)).join(" ");
const tplDir = path.join(root, "content/games/_template");
mkdirSync(path.join(target, "media"), { recursive: true });
cpSync(path.join(tplDir, "body.vi.md"), path.join(target, "body.vi.md"));
cpSync(path.join(tplDir, "body.en.md"), path.join(target, "body.en.md"));

const manifest = JSON.parse(readFileSync(path.join(tplDir, "game.json"), "utf8"));
manifest.vi.title = title;
manifest.en.title = title;
manifest.media.screenshots = [];
manifest.media.trailers = [];
writeFileSync(path.join(target, "game.json"), `${JSON.stringify(manifest, null, 2)}\n`);

// Generate dark studio placeholder cover & key-art so validation passes out of the box.
try {
  execFileSync("magick", [
    "-size", "1280x640",
    "radial-gradient:#1d1a0a-#050505",
    "-fill", "#ffd433", "-draw", "circle 640,320 640,260",
    "-quality", "85",
    path.join(target, "media/cover.webp"),
  ]);
  cpSync(path.join(target, "media/cover.webp"), path.join(target, "media/key-art.webp"));
} catch {
  // Fallback if ImageMagick is unavailable: reuse studio icon PNG bytes renamed or warn.
  cpSync(path.join(root, "public/brand/tucu-logo.png"), path.join(target, "media/cover.webp"));
  cpSync(path.join(root, "public/brand/tucu-logo.png"), path.join(target, "media/key-art.webp"));
}

console.log(`✔ Đã tạo game mới tại content/games/${rawSlug}/`);
console.log(`  1. Chỉnh sửa content/games/${rawSlug}/game.json`);
console.log(`  2. Thay ảnh cover.webp, key-art.webp trong content/games/${rawSlug}/media/`);
console.log(`  3. Chạy npm run validate && npm run dev để kiểm tra`);
