// Validates every game.json and news post, then mirrors game media into public/.
// Runs automatically before `npm run dev` and `npm run build`.
import { readdirSync, readFileSync, existsSync, rmSync, cpSync, mkdirSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { validateGame, validateNews } from "../lib/schema.mjs";

const root = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const gamesDir = path.join(root, "content/games");
const newsDir = path.join(root, "content/news");
const publicGames = path.join(root, "public/games");

const errors = [];
const slugs = [];
for (const entry of readdirSync(gamesDir, { withFileTypes: true })) {
  if (!entry.isDirectory() || entry.name.startsWith("_") || entry.name.startsWith(".")) continue;
  const dir = path.join(gamesDir, entry.name);
  const file = path.join(dir, "game.json");
  if (!existsSync(file)) { errors.push(`[games/${entry.name}] thiếu game.json`); continue; }
  let game;
  try { game = JSON.parse(readFileSync(file, "utf8")); } catch (e) { errors.push(`[games/${entry.name}] game.json lỗi cú pháp: ${e.message}`); continue; }
  errors.push(...validateGame(entry.name, game, dir));
  slugs.push(entry.name);
}

if (existsSync(newsDir)) {
  for (const file of readdirSync(newsDir).filter((f) => f.endsWith(".md"))) {
    const m = file.match(/^(.+)\.(vi|en)\.md$/);
    const src = readFileSync(path.join(newsDir, file), "utf8");
    const fm = src.match(/^---\r?\n([\s\S]*?)\r?\n---/);
    const data = {};
    for (const line of (fm?.[1] || "").split(/\r?\n/)) {
      const kv = line.match(/^([\w-]+):\s*(.*)$/);
      if (kv) data[kv[1]] = kv[2].replace(/^["']|["']$/g, "");
    }
    errors.push(...validateNews(file, { ...data, lang: m?.[2], slug: m ? m[1].replace(/^\d{4}-\d{2}-\d{2}-/, "") : file }));
    if (data.game && !slugs.includes(data.game)) errors.push(`[news/${file}] game "${data.game}" không tồn tại`);
  }
}

if (errors.length) {
  console.error(`\n✖ Nội dung có ${errors.length} lỗi:\n  ${errors.join("\n  ")}\n`);
  process.exit(1);
}

// Mirror media so Next can serve it as static files.
rmSync(publicGames, { recursive: true, force: true });
for (const slug of slugs) {
  const src = path.join(gamesDir, slug, "media");
  if (!existsSync(src)) continue;
  mkdirSync(path.join(publicGames, slug), { recursive: true });
  cpSync(src, path.join(publicGames, slug, "media"), { recursive: true });
}
console.log(`✔ Nội dung hợp lệ: ${slugs.length} game. Đã đồng bộ media vào public/games/.`);
