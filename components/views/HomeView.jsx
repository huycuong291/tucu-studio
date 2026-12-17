import Link from "next/link";
import SiteShell from "@/components/SiteShell.jsx";
import HeroShowcase from "@/components/HeroShowcase.jsx";
import StudioCatalogSection from "@/components/StudioCatalogSection.jsx";
import ArcadeVaultSection from "@/components/ArcadeVaultSection.jsx";
import TrailerDeck from "@/components/TrailerDeck.jsx";
import { IconArrowRight, IconExternal, IconPlay } from "@/components/Icons.jsx";
import { getGames, getNews, getStudioStats } from "@/lib/content.mjs";
import { UI, formatDate, prefixHref } from "@/lib/i18n.mjs";
import { organizationJsonLd } from "@/lib/seo.mjs";

function buildHeroSlides(games, lang) {
  const slides = [];
  for (const g of games) {
    // Primary slide for each studio product
    slides.push({
      id: g.slug,
      title: g.title,
      shortTitle: g.title,
      kicker: UI[lang].hero.spotlightTag,
      subtitle: g.tagline,
      image: g.keyArt || g.cover,
      accent: g.accent,
      status: g.status,
      badge: g.players ? `${g.players} ${UI[lang].featured.playersUnit}` : "",
      playUrl: g.links?.play || g.links?.steam || "",
      detailHref: `/games/${g.slug}/`,
    });

    // If a product is a rich collection (like PartyPad), surface 3 distinct worlds in the hero reel
    // (Jet Racing, Gold Miner, Werewolf — avoiding any single mascot bias).
    if (g.subGames?.length >= 4) {
      for (const pickKey of ["kart", "miner", "werewolf"]) {
        const sub = g.subGames.find((s) => s.key === pickKey);
        if (!sub) continue;
        slides.push({
          id: `${g.slug}-${sub.key}`,
          title: sub.name,
          shortTitle: sub.name,
          kicker: `${g.title} · ${sub.genre}`,
          subtitle: sub.body,
          image: sub.cover,
          accent: sub.accent || g.accent,
          status: g.status,
          badge: sub.players,
          playUrl: sub.links?.phone || g.links?.play || "",
          detailHref: `/games/${g.slug}/`,
        });
      }
    }
  }
  return slides.slice(0, 4);
}

export default function HomeView({ lang = "vi" }) {
  const copy = UI[lang];
  const games = getGames(lang);
  const posts = getNews(lang).slice(0, 3);
  const stats = getStudioStats();
  const flagship = games[0] || null;
  const heroSlides = buildHeroSlides(games, lang);
  const allTrailers = games.flatMap((g) => g.trailers || []).slice(0, 2);
  const collectionGame = games.find((g) => g.subGames?.length > 0);

  return (
    <SiteShell lang={lang} jsonLd={organizationJsonLd(lang)}>
      {/* 1. HERO STAGE */}
      <section className="hero">
        <div className="hero-backdrop" aria-hidden="true">
          <div className="hero-orb hero-orb-gold" />
          <div className="hero-orb hero-orb-violet" />
          <div className="hero-grid-floor" />
        </div>

        <div className="container hero-layout">
          <div>
            <div className="hero-brand-lockup">
              <img
                src="/brand/tucu-icon-512.png"
                alt=""
                className="hero-mark-icon hero-dot-drop"
                width="34"
                height="34"
              />
              <span className="eyebrow" style={{ letterSpacing: "0.18em" }}>
                {copy.hero.eyebrow}
              </span>
            </div>

            <h1 className="hero-title">
              {copy.hero.headlineTop}
              <span className="hero-title-accent">{copy.hero.headlineAccent}</span>
            </h1>

            <p className="hero-sub">{copy.hero.sub}</p>

            <div className="hero-ctas">
              <a href="#catalog" className="btn btn-primary">
                {copy.hero.primaryCta}
                <IconArrowRight size={16} />
              </a>
              {allTrailers.length > 0 && (
                <a href="#trailers" className="btn btn-ghost">
                  <IconPlay size={16} />
                  {copy.hero.secondaryCta}
                </a>
              )}
            </div>
          </div>

          <HeroShowcase slides={heroSlides} lang={lang} />
        </div>
      </section>

      {/* 2. STUDIO STATS STRIP */}
      <section className="stats-strip" aria-label="Studio Metrics">
        <div className="container stats-grid">
          <div className="stat-item">
            <span className="stat-value">{String(stats.released).padStart(2, "0")}</span>
            <span className="stat-label">{copy.stats.products}</span>
          </div>
          <div className="stat-item">
            <span className="stat-value">{stats.titles}</span>
            <span className="stat-label">{copy.stats.playableTitles}</span>
          </div>
          <div className="stat-item">
            <span className="stat-value">{stats.platforms}</span>
            <span className="stat-label">{copy.stats.platforms}</span>
          </div>
          <div className="stat-item">
            <span className="stat-value">{copy.stats.instantValue}</span>
            <span className="stat-label">{copy.stats.instantPlay}</span>
          </div>
        </div>
      </section>

      {/* 3. MULTI-GAME STUDIO CATALOG */}
      <StudioCatalogSection games={games} lang={lang} />

      {/* 4. 16 PLAYABLE WORLDS VAULT */}
      {collectionGame && (
        <ArcadeVaultSection
          subGames={collectionGame.subGames}
          parentSlug={collectionGame.slug}
          lang={lang}
        />
      )}

      {/* 5. TRAILER CINEMA DECK + OFFICIAL STUDIO INTRO BUMPER */}
      <TrailerDeck
        trailers={[
          {
            file: "/brand-kit/02-Intro/Co-tieng/TuCu-Studio-Intro-Sound-1920x1080.mp4",
            poster: "/brand-kit/02-Intro/Anh-cho/TuCu-Studio-Splash-1920x1080.png",
            orientation: "landscape",
            title: lang === "en" ? "TuCu Studio — Official 60fps Game Intro" : "TuCu Studio — Intro mở đầu game 60fps",
          },
          ...allTrailers,
        ]}
        lang={lang}
      />

      {/* 6. STUDIO PILLARS */}
      <section className="section section-divider">
        <div className="container">
          <div className="section-head reveal">
            <div className="section-head-copy">
              <span className="eyebrow">{copy.pillars.eyebrow}</span>
              <h2 className="section-title">{copy.pillars.heading}</h2>
            </div>
            <Link href={prefixHref(lang, "/about/")} className="btn btn-ghost btn-sm">
              {copy.pillars.moreAbout}
              <IconArrowRight size={14} />
            </Link>
          </div>

          <div className="pillars-grid">
            {copy.pillars.items.map((item) => (
              <article key={item.num} className="pillar-card reveal">
                <div className="pillar-num">//{item.num}</div>
                <h3 className="pillar-title">{item.title}</h3>
                <p className="pillar-text">{item.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 7. STUDIO JOURNAL / NEWS */}
      {posts.length > 0 && (
        <section className="section section-divider">
          <div className="container">
            <div className="section-head reveal">
              <div className="section-head-copy">
                <span className="eyebrow">{copy.news.eyebrow}</span>
                <h2 className="section-title">{copy.news.heading}</h2>
              </div>
              <Link href={prefixHref(lang, "/news/")} className="btn btn-ghost btn-sm">
                {copy.news.allNews}
                <IconArrowRight size={14} />
              </Link>
            </div>

            <div className="news-grid">
              {posts.map((post) => (
                <Link
                  key={post.slug}
                  href={prefixHref(lang, `/news/${post.slug}/`)}
                  className="news-card reveal"
                >
                  {post.cover && (
                    <div className="news-thumb">
                      <img src={post.cover} alt={post.title} loading="lazy" width="640" height="360" />
                    </div>
                  )}
                  <div className="news-body">
                    <div className="news-meta">
                      <span>{formatDate(post.date, lang)}</span>
                      <span>·</span>
                      <span>
                        {post.readingMinutes} {copy.news.minRead}
                      </span>
                    </div>
                    <h3 className="news-title">{post.title}</h3>
                    <p className="news-excerpt">{post.excerpt}</p>
                    <span className="news-read">
                      {copy.news.readMore}
                      <IconArrowRight size={14} />
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 8. BOTTOM CTA BAND */}
      <section className="section">
        <div className="container">
          <div className="cta-band reveal">
            <div style={{ maxWidth: 620 }}>
              <span className="eyebrow">{copy.ctaBand.eyebrow}</span>
              <h2 className="section-title">{copy.ctaBand.heading}</h2>
              <p className="section-sub">{copy.ctaBand.sub}</p>
            </div>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 12 }}>
              {flagship?.links?.play && (
                <a
                  href={flagship.links.play}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-primary"
                >
                  {copy.ctaBand.primary}
                  <IconExternal size={15} />
                </a>
              )}
              <Link href={prefixHref(lang, "/press/")} className="btn btn-ghost">
                {copy.ctaBand.secondary}
              </Link>
            </div>
          </div>
        </div>
      </section>
    </SiteShell>
  );
}
