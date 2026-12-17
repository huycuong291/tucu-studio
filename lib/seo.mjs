// Shared Next.js Metadata & JSON-LD builders for TuCu Studio routes.
import { getStudio } from "./content.mjs";
import { prefixHref } from "./i18n.mjs";

export function buildMetadata({ lang = "vi", path = "/", title, description, image = "/og/studio.jpg", type = "website" }) {
  const studio = getStudio();
  const base = studio.url;
  const cleanPath = path.startsWith("/") ? path : `/${path}`;
  const viPath = cleanPath.startsWith("/en/") ? cleanPath.slice(3) || "/" : cleanPath;
  const enPath = prefixHref("en", viPath);
  const canonical = `${base}${lang === "en" ? enPath : viPath}`;
  const fullTitle = title ? `${title} — ${studio.name}` : `${studio.name} — ${studio[lang].tagline}`;
  const desc = description || studio[lang].description;
  const ogImg = image.startsWith("http") ? image : `${base}${image}`;

  return {
    title: fullTitle,
    description: desc,
    metadataBase: new URL(base),
    alternates: {
      canonical,
      languages: {
        vi: `${base}${viPath}`,
        en: `${base}${enPath}`,
        "x-default": `${base}${viPath}`,
      },
    },
    openGraph: {
      title: fullTitle,
      description: desc,
      url: canonical,
      siteName: studio.name,
      locale: lang === "en" ? "en_US" : "vi_VN",
      alternateLocale: lang === "en" ? ["vi_VN"] : ["en_US"],
      type,
      images: [{ url: ogImg, width: 1200, height: 630, alt: fullTitle }],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description: desc,
      images: [ogImg],
    },
  };
}

export function organizationJsonLd(lang = "vi") {
  const studio = getStudio();
  const sameAs = Object.values(studio.socials || {}).filter(Boolean);
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: studio.name,
    url: studio.url,
    logo: `${studio.url}/brand/tucu-logo.png`,
    description: studio[lang].description,
    foundingDate: studio.founded,
    ...(sameAs.length ? { sameAs } : {}),
  };
}

export function videoGameJsonLd(game, lang = "vi") {
  const studio = getStudio();
  const osMap = {
    web: "Web Browser",
    android: "Android",
    ios: "iOS",
    windows: "Windows",
    mac: "macOS",
    steam: "Steam",
    switch: "Nintendo Switch",
    playstation: "PlayStation",
    xbox: "Xbox",
  };
  return {
    "@context": "https://schema.org",
    "@type": "VideoGame",
    name: game.title,
    description: game.summary,
    url: `${studio.url}${prefixHref(lang, `/games/${game.slug}/`)}`,
    image: `${studio.url}/og/games/${game.slug}.jpg`,
    inLanguage: ["vi", "en"],
    author: { "@type": "Organization", name: studio.name, url: studio.url },
    publisher: { "@type": "Organization", name: studio.name, url: studio.url },
    genre: game.genres,
    gamePlatform: game.platforms.map((p) => osMap[p] || p),
    ...(game.releaseDate ? { datePublished: game.releaseDate } : {}),
    ...(game.links?.play ? { sameAs: [game.links.play] } : {}),
  };
}

export function articleJsonLd(post, lang = "vi") {
  const studio = getStudio();
  return {
    "@context": "https://schema.org",
    "@type": "NewsArticle",
    headline: post.title,
    description: post.excerpt,
    datePublished: post.date,
    inLanguage: lang,
    url: `${studio.url}${prefixHref(lang, `/news/${post.slug}/`)}`,
    image: post.cover ? `${studio.url}${post.cover}` : `${studio.url}/og/studio.jpg`,
    author: { "@type": "Organization", name: studio.name, url: studio.url },
    publisher: {
      "@type": "Organization",
      name: studio.name,
      logo: { "@type": "ImageObject", url: `${studio.url}/brand/tucu-logo.png` },
    },
  };
}
