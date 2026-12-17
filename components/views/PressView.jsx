import Link from "next/link";
import SiteShell from "@/components/SiteShell.jsx";
import { IconArrowRight, IconDownload } from "@/components/Icons.jsx";
import { getGames } from "@/lib/content.mjs";
import { UI, prefixHref } from "@/lib/i18n.mjs";

const LOGO_ASSETS = [
  {
    id: "wordmark",
    vi: "Logo đầy đủ (Nền trong suốt)",
    en: "Full Wordmark (Transparent)",
    preview: "/brand/tucu-logo.svg",
    svg: "/brand/tucu-logo.svg",
    png: "/brand/tucu-logo.png",
  },
  {
    id: "wordmark-dark",
    vi: "Logo đầy đủ (Nền đen chuẩn)",
    en: "Full Wordmark (Obsidian Plate)",
    preview: "/brand/tucu-logo-on-black.svg",
    svg: "/brand/tucu-logo-on-black.svg",
    png: "/brand/tucu-logo.png",
  },
  {
    id: "mark",
    vi: "Biểu tượng chữ T + Chấm vàng",
    en: "T Emblem + Golden Dot",
    preview: "/brand/tucu-mark.svg",
    svg: "/brand/tucu-mark.svg",
    png: "/brand/tucu-mark.png",
  },
];

const BRAND_SWATCHES = [
  { name: "Obsidian Ink", hex: "#050505", roleVi: "Nền chính", roleEn: "Primary background" },
  { name: "Pure Wordmark", hex: "#FFFFFF", roleVi: "Chữ logo & tiêu đề", roleEn: "Wordmark & display type" },
  { name: "TuCu Golden Dot", hex: "#FFD433", roleVi: "Chấm vàng & nút CTA", roleEn: "Signature dot & primary CTA" },
  { name: "Arcade Surface", hex: "#171720", roleVi: "Bề mặt thẻ & panel", roleEn: "Elevated card surface" },
];

export default function PressView({ lang = "vi" }) {
  const copy = UI[lang].pressPage;
  const aboutCopy = UI[lang].aboutPage;
  const games = getGames(lang);

  return (
    <SiteShell lang={lang}>
      <section className="page-hero">
        <div className="container">
          <span className="eyebrow">{copy.eyebrow}</span>
          <h1 className="page-hero-title">{copy.heading}</h1>
          <p className="section-sub" style={{ maxWidth: 680 }}>
            {copy.sub}
          </p>
        </div>
      </section>

      {/* LOGOS */}
      <section className="section">
        <div className="container">
          <div className="section-head">
            <div className="section-head-copy">
              <span className="eyebrow">BRAND MARKS</span>
              <h2 className="section-title">{copy.logosTitle}</h2>
              <p className="section-sub">{copy.logosSub}</p>
            </div>
          </div>

          <div className="press-logo-grid">
            {LOGO_ASSETS.map((asset) => (
              <article key={asset.id} className="press-asset-card">
                <div className="press-preview">
                  <img src={asset.preview} alt={asset[lang]} />
                </div>
                <div className="press-asset-body">
                  <strong style={{ color: "var(--white)" }}>{asset[lang]}</strong>
                  <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
                    <a href={asset.svg} download className="btn btn-primary btn-sm" style={{ flex: 1 }}>
                      <IconDownload size={14} />
                      {copy.downloadSvg}
                    </a>
                    <a href={asset.png} download className="btn btn-ghost btn-sm" style={{ flex: 1 }}>
                      <IconDownload size={14} />
                      {copy.downloadPng}
                    </a>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* COLORS & GUIDELINES */}
      <section className="section section-divider">
        <div className="container two-col">
          <div>
            <h2 className="section-title" style={{ marginTop: 0, fontSize: "1.55rem" }}>
              {copy.colorsTitle}
            </h2>
            <div className="swatch-grid" style={{ marginTop: 18 }}>
              {BRAND_SWATCHES.map((s) => (
                <div key={s.hex} className="swatch-card">
                  <span className="swatch-chip" style={{ background: s.hex }} />
                  <div>
                    <div style={{ fontWeight: 800, color: "var(--white)" }}>{s.hex}</div>
                    <div style={{ fontSize: "0.85rem", color: "var(--white)" }}>{s.name}</div>
                    <div style={{ fontSize: "0.78rem", color: "var(--muted)" }}>
                      {lang === "en" ? s.roleEn : s.roleVi}
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <h2 className="section-title" style={{ marginTop: 36, fontSize: "1.55rem" }}>
              {copy.rulesTitle}
            </h2>
            <ul className="prose" style={{ marginTop: 14 }}>
              {copy.rules.map((r) => (
                <li key={r}>{r}</li>
              ))}
            </ul>
          </div>

          <aside className="spec-card">
            <h2 className="footer-col-title">{copy.factSheet}</h2>
            <dl className="spec-dl">
              {aboutCopy.specs.map(([dt, dd]) => (
                <div key={dt} className="spec-row">
                  <dt>{dt}</dt>
                  <dd>{dd}</dd>
                </div>
              ))}
            </dl>
          </aside>
        </div>
      </section>

      {/* PER-GAME MEDIA */}
      <section className="section section-divider">
        <div className="container">
          <div className="section-head">
            <div className="section-head-copy">
              <span className="eyebrow">GAME MEDIA</span>
              <h2 className="section-title">{copy.gameAssetsTitle}</h2>
            </div>
          </div>

          <div className="press-logo-grid">
            {games.map((g) => (
              <article key={g.slug} className="press-asset-card">
                <div className="press-preview" style={{ padding: 0 }}>
                  <img
                    src={g.keyArt || g.cover}
                    alt={g.title}
                    style={{ width: "100%", height: "100%", maxHeight: "none", objectFit: "cover" }}
                  />
                </div>
                <div className="press-asset-body">
                  <div>
                    <strong style={{ color: "var(--white)", fontSize: "1.08rem" }}>{g.title}</strong>
                    <p style={{ margin: "4px 0 0", fontSize: "0.86rem", color: "var(--muted)" }}>{g.tagline}</p>
                  </div>
                  <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
                    <a href={g.cover} download className="btn btn-ghost btn-sm">
                      <IconDownload size={14} />
                      {copy.downloadCover}
                    </a>
                    {g.keyArt && (
                      <a href={g.keyArt} download className="btn btn-ghost btn-sm">
                        <IconDownload size={14} />
                        {copy.downloadKeyArt}
                      </a>
                    )}
                    <Link href={prefixHref(lang, `/games/${g.slug}/`)} className="btn btn-primary btn-sm">
                      {copy.viewGamePage}
                      <IconArrowRight size={14} />
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </SiteShell>
  );
}
