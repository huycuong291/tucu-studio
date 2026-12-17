// Imports PartyPad's 16 games, covers and curated screenshots into
// content/games/partypad/. Hand-written fields in game.json are preserved;
// only `subGames`, `media.screenshots` and the copied images are refreshed.
//
// Usage: npm run import:partypad
//        PARTYPAD_DIR=/path/to/party-pad npm run import:partypad
import { copyFile, mkdir, readFile, writeFile, access } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const root = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const candidates = [process.env.PARTYPAD_DIR, path.resolve(root, ".."), path.resolve(root, "../party-pad")].filter(Boolean);

async function exists(file) {
  try { await access(file); return true; } catch { return false; }
}

let partypad = null;
for (const dir of candidates) {
  if (await exists(path.join(dir, "lib/game-catalog.mjs"))) { partypad = dir; break; }
}
if (!partypad) {
  console.error("Không tìm thấy repo party-pad. Đặt PARTYPAD_DIR=/đường/dẫn/party-pad.");
  process.exit(1);
}

const PUBLIC_URL = "https://partypad.fun";
const { GAME_CATALOGS, GAME_KEYS } = await import(pathToFileURL(path.join(partypad, "lib/game-catalog.mjs")).href);

const gameDir = path.join(root, "content/games/partypad");
const mediaDir = path.join(gameDir, "media");
await mkdir(path.join(mediaDir, "games"), { recursive: true });
await mkdir(path.join(mediaDir, "shots"), { recursive: true });

const subGames = [];
for (const key of GAME_KEYS) {
  const vi = GAME_CATALOGS.vi[key];
  const en = GAME_CATALOGS.en[key];
  const cover = path.join(partypad, "public/brand/covers", `${key}-720.webp`);
  if (await exists(cover)) await copyFile(cover, path.join(mediaDir, "games", `${key}.webp`));
  const pick = (g) => ({ name: g.name, genre: g.genre, pace: g.pace, body: g.body, highlights: g.highlights, players: g.players });
  subGames.push({
    key,
    accent: vi.accent,
    minPlayers: vi.minPlayers,
    maxPlayers: vi.maxPlayers,
    categories: vi.categories,
    cover: `media/games/${key}.webp`,
    links: { tv: `${PUBLIC_URL}${vi.href}`, phone: `${PUBLIC_URL}${vi.soloHref}` },
    vi: pick(vi),
    en: pick(en),
  });
}

// Preserve bespoke collection key-art/cover if already crafted; otherwise seed from kart.webp.
if (!(await exists(path.join(mediaDir, "key-art.webp")))) {
  await copyFile(path.join(partypad, "public/brand/covers/kart.webp"), path.join(mediaDir, "key-art.webp"));
}
if (!(await exists(path.join(mediaDir, "cover.webp")))) {
  await copyFile(path.join(partypad, "public/brand/covers/kart-720.webp"), path.join(mediaDir, "cover.webp"));
}

// Curated in-game captures (TV view).
const SHOTS = [
  ["minigame-spark-rush-tv-2026-12-02.jpg", "Bắt nhịp ánh sao", "Spark Rush"],
  ["cards-scenery-tv-day-2026-12-03.jpg", "Sạch Tay 3D", "Clean Hands 3D"],
  ["minigame-tide-fishing-tv-2026-12-02.jpg", "Câu cá thủy triều", "Tide Fishing"],
  ["minigame-rhythm-hop-tv-2026-12-02.jpg", "Bước nhịp cầu vồng", "Rainbow Rhythm Hop"],
  ["minigame-oar-race-tv-2026-12-02.jpg", "Chèo nước rút", "Oar Sprint"],
  ["liars-first-person-desktop-2026-12-02.jpg", "Quán Nói Dối", "Liar's Tavern"],
];
const screenshots = [];
for (const [file, vi, en] of SHOTS) {
  const src = path.join(partypad, "production/qa/evidence", file);
  if (!(await exists(src))) continue;
  const name = file.replace(/-\d{4}-\d{2}-\d{2}/, "");
  await copyFile(src, path.join(mediaDir, "shots", name));
  screenshots.push({ src: `media/shots/${name}`, vi, en });
}

const jsonPath = path.join(gameDir, "game.json");
const game = JSON.parse(await readFile(jsonPath, "utf8"));
game.subGames = subGames;
game.media = { ...game.media, screenshots };
await writeFile(jsonPath, `${JSON.stringify(game, null, 2)}\n`);
console.log(`Đã nhập ${subGames.length} game và ${screenshots.length} ảnh chụp từ ${partypad}`);
