import { getGameSlugs, getNewsSlugs, getStudio } from "@/lib/content.mjs";

export const dynamic = "force-static";

export default function sitemap() {
  const base = getStudio().url;
  const now = new Date();
  const staticPaths = [
    "/",
    "/games/",
    "/news/",
    "/about/",
    "/press/",
    "/support/",
    "/privacy/",
    "/data-deletion/",
    "/terms/",
  ];
  const gamePaths = getGameSlugs().map((slug) => `/games/${slug}/`);
  const newsPaths = getNewsSlugs("vi").map((slug) => `/news/${slug}/`);

  const allVi = [...staticPaths, ...gamePaths, ...newsPaths];
  const entries = [];
  for (const viPath of allVi) {
    const enPath = viPath === "/" ? "/en/" : `/en${viPath}`;
    const priority = viPath === "/" ? 1 : viPath.startsWith("/games/") ? 0.9 : 0.75;
    entries.push({
      url: `${base}${viPath}`,
      lastModified: now,
      changeFrequency: "weekly",
      priority,
      alternates: { languages: { vi: `${base}${viPath}`, en: `${base}${enPath}` } },
    });
    entries.push({
      url: `${base}${enPath}`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: Number((priority - 0.05).toFixed(2)),
      alternates: { languages: { vi: `${base}${viPath}`, en: `${base}${enPath}` } },
    });
  }
  return entries;
}
