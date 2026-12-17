import Link from "next/link";
import SiteShell from "@/components/SiteShell.jsx";
import TrailerDeck from "@/components/TrailerDeck.jsx";
import ScreenshotGallery from "@/components/ScreenshotGallery.jsx";
import ArcadeVaultSection from "@/components/ArcadeVaultSection.jsx";
import GameDioramaCard from "@/components/GameDioramaCard.jsx";
import { IconArrowLeft, IconExternal } from "@/components/Icons.jsx";
import { getGames } from "@/lib/content.mjs";
import {
  GENRE_LABELS,
  LINK_CTA_LABELS,
  PLATFORM_LABELS,
  STATUS_LABELS,
  UI,
  formatDate,
  prefixHref,
} from "@/lib/i18n.mjs";
import { videoGameJsonLd } from "@/lib/seo.mjs";

export default function GameDetailView({ game, lang = "vi" }) {
  const copy = UI[lang].gameDetail;
  const status = STATUS_LABELS[game.status] || STATUS_LABELS.released;
  const otherGames = getGames(lang).filter((g) => g.slug !== game.slug);

  const linkEntries = Object.entries(game.links || {})
    .filter(([, url]) => Boolean(url))
    .map(([key, url]) => ({
      key,
      url,
      label: LINK_CTA_LABELS[key]?.[lang] || key,
      primary: Boolean(LINK_CTA_LABELS[key]?.primary),
    }));

  return (
    <SiteShell lang={lang} jsonLd={videoGameJsonLd(game, lang)}>
      {/* HERO */}
      <section className="game-hero" style={{ "--game-accent": game.accent }}>
        <div className="game-hero-bg" aria-hidden="true">
          <img src={game.keyArt || game.cover} alt="" />
        </div>

        <div className="container game-hero-inner">
          <div>
            <Link href={prefixHref(lang, "/games/")} className="back-crumb">
              <IconArrowLeft size={15} />
              {copy.backToGames}
            </Link>

            <div style={{ display: "flex", flexWrap: "wrap", gap: 8, alignItems: "center" }}>
              <span className="status-pill" data-tone={status.tone}>
                {status[lang]}
              </span>
              {game.genres.map((g) => (
                <span key={g} className="chip">
                  {GENRE_LABELS[g]?.[lang] || g}
                </span>
              ))}
            </div>

            <h1 className="game-hero-title">{game.title}</h1>
            <p className="game-hero-tagline">{game.tagline}</p>
            <p className="game-hero-summary">{game.summary}</p>

            {linkEntries.length > 0 && (
              <>
                <div className="game-cta-row">
                  {linkEntries.map((item, idx) => (
                    <a
                      key={item.key}
                      href={item.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`btn ${idx === 0 || item.primary ? "btn-primary" : "btn-ghost"}`}
                    >
                      {item.label}
                      <IconExternal size={15} />
                    </a>
                  ))}
                </div>
                <p className="game-ext-note">{copy.externalNote}</p>
              </>
            )}
          </div>

          <div>
            <div className="game-keyart-frame">
              <img src={game.keyArt || game.cover} alt={game.title} width="960" height="540" />
            </div>

            <div className="game-facts-bar">
              {game.facts?.length > 0 ? (
                game.facts.map((f) => (
                  <div key={f.label} className="game-fact-box">
                    <div className="game-fact-val">{f.value}</div>
                    <div className="game-fact-lbl">{f.label}</div>
                  </div>
                ))
              ) : (
                <>
                  {game.players && (
                    <div className="game-fact-box">
                      <div className="game-fact-val">{game.players}</div>
                      <div className="game-fact-lbl">{copy.playersLabel}</div>
                    </div>
                  )}
                  {game.releaseDate && (
                    <div className="game-fact-box">
                      <div className="game-fact-val">{formatDate(game.releaseDate, lang)}</div>
                      <div className="game-fact-lbl">{copy.releaseLabel}</div>
                    </div>
                  )}
                </>
              )}
            </div>

            <div style={{ marginTop: 12, display: "flex", flexWrap: "wrap", gap: 6 }}>
              {game.platforms.map((p) => (
                <span key={p} className="chip">
                  {PLATFORM_LABELS[p]?.[lang] || p}
                </span>
              ))}
              {game.packageId && (
                <span className="chip" style={{ color: "var(--dot-text)", borderColor: "var(--line-dot)" }}>
                  ID: {game.packageId}
                </span>
              )}
            </div>

            <div style={{ marginTop: 12, display: "flex", flexWrap: "wrap", gap: 14, fontSize: "0.82rem", color: "var(--muted)" }}>
              <Link href={prefixHref(lang, "/privacy/")} style={{ textDecoration: "underline", textUnderlineOffset: 3 }}>
                {lang === "en" ? "Privacy Policy" : "Chính sách quyền riêng tư"}
              </Link>
              <Link href={prefixHref(lang, "/data-deletion/")} style={{ textDecoration: "underline", textUnderlineOffset: 3 }}>
                {lang === "en" ? "Delete Account / Data" : "Xóa tài khoản & Dữ liệu"}
              </Link>
              <Link href={prefixHref(lang, "/support/")} style={{ textDecoration: "underline", textUnderlineOffset: 3 }}>
                {lang === "en" ? "Support" : "Hỗ trợ"}
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* HIGHLIGHTS & OVERVIEW */}
      <section className="section">
        <div className="container two-col">
          <div>
            <span className="eyebrow">{copy.aboutHeading}</span>
            <div
              className="prose"
              style={{ marginTop: 18 }}
              dangerouslySetInnerHTML={{ __html: game.body }}
            />
          </div>

          {game.highlights?.length > 0 && (
            <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
              <span className="eyebrow">{copy.highlightsHeading}</span>
              {game.highlights.map((h, i) => (
                <article key={h.title} className="pillar-card" style={{ padding: 22 }}>
                  <div className="pillar-num">//0{i + 1}</div>
                  <h2 className="pillar-title" style={{ fontSize: "1.08rem", margin: "8px 0 6px" }}>
                    {h.title}
                  </h2>
                  <p className="pillar-text">{h.text}</p>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* TRAILERS */}
      {game.trailers?.length > 0 && (
        <section className="section section-divider">
          <div className="container">
            <div className="section-head">
              <div className="section-head-copy">
                <span className="eyebrow">VIDEO</span>
                <h2 className="section-title">{copy.trailersHeading}</h2>
              </div>
            </div>
            <TrailerDeck trailers={game.trailers} lang={lang} standaloneSection={false} />
          </div>
        </section>
      )}

      {/* SCREENSHOTS */}
      {game.screenshots?.length > 0 && (
        <section className="section section-divider">
          <div className="container">
            <div className="section-head">
              <div className="section-head-copy">
                <span className="eyebrow">GALLERY</span>
                <h2 className="section-title">{copy.screenshotsHeading}</h2>
              </div>
            </div>
            <ScreenshotGallery screenshots={game.screenshots} lang={lang} />
          </div>
        </section>
      )}

      {/* SUB-GAMES (FOR COLLECTION PRODUCTS LIKE PARTYPAD) */}
      {game.subGames?.length > 0 && (
        <ArcadeVaultSection
          subGames={game.subGames}
          parentSlug={game.slug}
          lang={lang}
          isDetailPage
        />
      )}

      {/* OTHER STUDIO GAMES */}
      {otherGames.length > 0 && (
        <section className="section section-divider">
          <div className="container">
            <div className="section-head">
              <h2 className="section-title">{copy.otherGamesHeading}</h2>
            </div>
            <div className="catalog-grid">
              {otherGames.slice(0, 3).map((g) => (
                <GameDioramaCard key={g.slug} game={g} lang={lang} />
              ))}
            </div>
          </div>
        </section>
      )}
    </SiteShell>
  );
}
