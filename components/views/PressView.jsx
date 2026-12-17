import Link from "next/link";
import SiteShell from "@/components/SiteShell.jsx";
import CopyTextButton from "@/components/CopyTextButton.jsx";
import { IconArrowRight, IconDownload } from "@/components/Icons.jsx";
import { getGames, getStudio } from "@/lib/content.mjs";
import { UI, prefixHref } from "@/lib/i18n.mjs";

const LOGO_MATRIX = [
  {
    id: "signature",
    vi: "Logo ngang (Signature)",
    en: "Horizontal Signature",
    preview: "/brand-kit/04-Logo/TuCu-Studio-Signature.svg",
    darkBg: true,
    rows: [
      {
        vi: "Nền tối",
        en: "Dark surface",
        links: [
          ["SVG", "/brand-kit/04-Logo/TuCu-Studio-Signature.svg"],
          ["PNG", "/brand-kit/04-Logo/TuCu-Studio-Signature.png"],
        ],
      },
      {
        vi: "Nền sáng",
        en: "Light surface",
        links: [
          ["SVG", "/brand-kit/04-Logo/TuCu-Studio-Signature-Light.svg"],
          ["PNG", "/brand-kit/04-Logo/TuCu-Studio-Signature-Light.png"],
        ],
      },
      {
        vi: "Đơn sắc",
        en: "Monochrome",
        links: [
          ["SVG White", "/brand-kit/04-Logo/TuCu-Studio-Signature-White.svg"],
          ["SVG Black", "/brand-kit/04-Logo/TuCu-Studio-Signature-Black.svg"],
        ],
      },
    ],
  },
  {
    id: "stacked",
    vi: "Logo dọc (Stacked)",
    en: "Vertical Stacked",
    preview: "/brand-kit/04-Logo/TuCu-Studio-Stacked.svg",
    darkBg: true,
    rows: [
      {
        vi: "Nền tối",
        en: "Dark surface",
        links: [
          ["SVG", "/brand-kit/04-Logo/TuCu-Studio-Stacked.svg"],
          ["PNG", "/brand-kit/04-Logo/TuCu-Studio-Stacked.png"],
        ],
      },
      {
        vi: "Nền sáng",
        en: "Light surface",
        links: [
          ["SVG", "/brand-kit/04-Logo/TuCu-Studio-Stacked-Light.svg"],
          ["PNG", "/brand-kit/04-Logo/TuCu-Studio-Stacked-Light.png"],
        ],
      },
      {
        vi: "Đơn sắc",
        en: "Monochrome",
        links: [
          ["SVG White", "/brand-kit/04-Logo/TuCu-Studio-Stacked-White.svg"],
          ["SVG Black", "/brand-kit/04-Logo/TuCu-Studio-Stacked-Black.svg"],
        ],
      },
    ],
  },
  {
    id: "tc",
    vi: "Biểu tượng TC",
    en: "TC Monogram Mark",
    preview: "/brand-kit/04-Logo/TuCu-Studio-TC.svg",
    darkBg: true,
    rows: [
      {
        vi: "Nền tối",
        en: "Dark surface",
        links: [
          ["SVG", "/brand-kit/04-Logo/TuCu-Studio-TC.svg"],
          ["PNG", "/brand-kit/04-Logo/TuCu-Studio-TC.png"],
        ],
      },
      {
        vi: "Nền sáng",
        en: "Light surface",
        links: [
          ["SVG", "/brand-kit/04-Logo/TuCu-Studio-TC-Light.svg"],
          ["PNG", "/brand-kit/04-Logo/TuCu-Studio-TC-Light.png"],
        ],
      },
      {
        vi: "Đơn sắc",
        en: "Monochrome",
        links: [
          ["SVG White", "/brand-kit/04-Logo/TuCu-Studio-TC-White.svg"],
          ["SVG Black", "/brand-kit/04-Logo/TuCu-Studio-TC-Black.svg"],
        ],
      },
    ],
  },
  {
    id: "wordmark",
    vi: "Chữ TuCu Studio (Wordmark)",
    en: "TuCu Studio Wordmark",
    preview: "/brand-kit/04-Logo/TuCu-Studio-Wordmark.svg",
    darkBg: true,
    rows: [
      {
        vi: "Nền tối",
        en: "Dark surface",
        links: [
          ["SVG", "/brand-kit/04-Logo/TuCu-Studio-Wordmark.svg"],
          ["PNG", "/brand-kit/04-Logo/TuCu-Studio-Wordmark.png"],
        ],
      },
      {
        vi: "Nền sáng",
        en: "Light surface",
        links: [
          ["SVG", "/brand-kit/04-Logo/TuCu-Studio-Wordmark-Black.svg"],
          ["PNG", "/brand-kit/04-Logo/TuCu-Studio-Wordmark-Black.png"],
        ],
      },
    ],
  },
];

const BRAND_SWATCHES = [
  { name: "TuCu Golden Dot", hex: "#FFD433", roleVi: "Chấm vàng & nút CTA", roleEn: "Signature dot & primary CTA" },
  { name: "Pure Wordmark", hex: "#FFFFFF", roleVi: "Chữ logo & tiêu đề", roleEn: "Wordmark & display type" },
  { name: "Obsidian Black", hex: "#000000", roleVi: "Nền chuẩn Google Play", roleEn: "Google Play banner plate" },
  { name: "Arcade Surface", hex: "#171720", roleVi: "Bề mặt thẻ & panel", roleEn: "Elevated card surface" },
];

export default function PressView({ lang = "vi" }) {
  const copy = UI[lang].pressPage;
  const aboutCopy = UI[lang].aboutPage;
  const studio = getStudio();
  const games = getGames(lang);
  const isEn = lang === "en";

  return (
    <SiteShell lang={lang}>
      <section className="page-hero">
        <div className="container">
          <span className="eyebrow">{copy.eyebrow}</span>
          <h1 className="page-hero-title">{copy.heading}</h1>
          <p className="section-sub" style={{ maxWidth: 720 }}>
            {isEn
              ? "Complete 34-file official brand kit of TuCu Studio: Google Play Developer profile assets, 60fps game startup intros, 48kHz sonic signature, transparent vector logos, and game artwork."
              : "Trọn bộ 34 tệp nhận diện chính thức của TuCu Studio: ảnh hồ sơ Nhà phát triển Google Play (CH Play), video intro mở đầu game 60fps, âm thanh nhận diện 48kHz, bộ logo nền trong suốt và tài nguyên từng game."}
          </p>
        </div>
      </section>

      {/* 01 / GOOGLE PLAY DEVELOPER STORE PROFILE */}
      <section className="section" id="google-play">
        <div className="container">
          <div className="section-head">
            <div className="section-head-copy">
              <span className="eyebrow">01 / GOOGLE PLAY</span>
              <h2 className="section-title">
                {isEn ? "Google Play Developer Page Assets" : "Trang Nhà phát triển Google Play (CH Play)"}
              </h2>
              <p className="section-sub">
                {isEn
                  ? "Official 24-bit PNG icon (512 × 512) and header cover (4096 × 2304), both under 1 MB and ready for Google Play Console."
                  : "Hai ảnh PNG 24-bit nền đen chuẩn xác cho hồ sơ Nhà phát triển TuCu Studio trên Google Play Console (dung lượng dưới 1 MB)."}
              </p>
            </div>
          </div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 260px), 1fr))",
              gap: 22,
              alignItems: "stretch",
            }}
          >
            <article className="press-asset-card">
              <div className="press-preview" style={{ height: 220 }}>
                <img
                  src="/brand-kit/01-Google-Play/TuCu-Studio-Logo-512.png"
                  alt="TuCu Studio 512x512 Icon"
                  style={{ maxHeight: 156, borderRadius: 24, border: "1px solid var(--line-strong)" }}
                />
              </div>
              <div className="press-asset-body">
                <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "center", gap: 8 }}>
                  <strong style={{ color: "var(--white)" }}>
                    {isEn ? "Developer Icon" : "Biểu tượng Nhà phát triển"}
                  </strong>
                  <span className="chip">512 × 512 PNG</span>
                </div>
                <a
                  href="/brand-kit/01-Google-Play/TuCu-Studio-Logo-512.png"
                  download
                  className="btn btn-primary btn-sm"
                >
                  <IconDownload size={14} />
                  {isEn ? "Download 512×512 PNG" : "Tải biểu tượng 512×512 PNG"}
                </a>
              </div>
            </article>

            <article className="press-asset-card" style={{ gridColumn: "span 1" }}>
              <div className="press-preview" style={{ height: 220, padding: 0 }}>
                <img
                  src="/brand-kit/01-Google-Play/TuCu-Studio-Banner-4096x2304.png"
                  alt="TuCu Studio 4096x2304 Banner"
                  style={{ width: "100%", height: "100%", maxHeight: "none", objectFit: "cover" }}
                />
              </div>
              <div className="press-asset-body">
                <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "center", gap: 8 }}>
                  <strong style={{ color: "var(--white)" }}>
                    {isEn ? "Developer Header Cover" : "Ảnh bìa Hồ sơ Google Play"}
                  </strong>
                  <span className="chip">4096 × 2304 PNG</span>
                </div>
                <a
                  href="/brand-kit/01-Google-Play/TuCu-Studio-Banner-4096x2304.png"
                  download
                  className="btn btn-primary btn-sm"
                >
                  <IconDownload size={14} />
                  {isEn ? "Download 4096×2304 PNG" : "Tải ảnh bìa 4096×2304 PNG"}
                </a>
              </div>
            </article>
          </div>

          {/* 4-language promo taglines */}
          {Array.isArray(studio.promo4Lang) && studio.promo4Lang.length > 0 && (
            <div className="spec-card" style={{ marginTop: 22 }}>
              <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "center", gap: 12, marginBottom: 16 }}>
                <strong style={{ color: "var(--white)", fontSize: "1.02rem" }}>
                  {isEn
                    ? "Official Promotional Tagline (4 Languages · ≤ 140 chars)"
                    : "Thông điệp giới thiệu chuẩn Google Play (4 ngôn ngữ · ≤ 140 ký tự)"}
                </strong>
                <a
                  href="/brand-kit/01-Google-Play/TuCu-Studio-4-languages.txt"
                  download
                  className="btn btn-ghost btn-sm"
                >
                  <IconDownload size={14} />
                  {isEn ? "Download TXT" : "Tải tệp TXT"}
                </a>
              </div>

              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 240px), 1fr))",
                  gap: 14,
                }}
              >
                {studio.promo4Lang.map((item) => (
                  <div
                    key={item.code}
                    style={{
                      padding: 16,
                      borderRadius: "var(--r-md)",
                      background: "var(--surface-2)",
                      border: "1px solid var(--line)",
                      display: "flex",
                      flexDirection: "column",
                      justifyContent: "space-between",
                      gap: 12,
                    }}
                  >
                    <div>
                      <div style={{ display: "flex", justifyContent: "space-between", fontSize: "0.78rem", fontWeight: 700, color: "var(--dot-text)" }}>
                        <span>{item.label}</span>
                        <span>{item.text.length}/140</span>
                      </div>
                      <p lang={item.code} style={{ margin: "8px 0 0", fontSize: "0.92rem", color: "var(--white)" }}>
                        {item.text}
                      </p>
                    </div>
                    <div>
                      <CopyTextButton
                        text={item.text}
                        label={isEn ? "Copy text" : "Sao chép"}
                        copiedLabel={isEn ? "Copied!" : "Đã chép!"}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>

      {/* 02 / INTRO BUMPERS (60 FPS · 2.7s) */}
      <section className="section section-divider" id="intro">
        <div className="container">
          <div className="section-head">
            <div className="section-head-copy">
              <span className="eyebrow">02 / GAME INTRO</span>
              <h2 className="section-title">
                {isEn ? "60fps Game Startup Intros (2.7s)" : "Video Intro Mở Đầu Game (2,7 giây · 60fps)"}
              </h2>
              <p className="section-sub">
                {isEn
                  ? "Available in 16:9 horizontal and 9:16 vertical, both with sound and silent, plus matching final-frame splash PNGs."
                  : "Gồm bản ngang 1920×1080 và bản dọc 1080×1920 (có tiếng, không tiếng và ảnh chờ giữ khung hình cuối khi game đang tải)."}
              </p>
            </div>
          </div>

          <div className="trailer-deck">
            <article className="trailer-card">
              <div className="trailer-stage" data-orientation="landscape">
                <video
                  controls
                  playsInline
                  preload="none"
                  poster="/brand-kit/02-Intro/Anh-cho/TuCu-Studio-Splash-1920x1080.png"
                  src="/brand-kit/02-Intro/Co-tieng/TuCu-Studio-Intro-Sound-1920x1080.mp4"
                />
              </div>
              <div className="trailer-caption" style={{ flexWrap: "wrap" }}>
                <div>
                  <span className="trailer-caption-title">{isEn ? "Horizontal Intro" : "Intro Ngang"}</span>
                  <span className="chip" style={{ marginLeft: 8 }}>1920 × 1080</span>
                </div>
                <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
                  <a href="/brand-kit/02-Intro/Co-tieng/TuCu-Studio-Intro-Sound-1920x1080.mp4" download className="btn btn-primary btn-sm">
                    <IconDownload size={13} />
                    {isEn ? "With Sound" : "Có tiếng"}
                  </a>
                  <a href="/brand-kit/02-Intro/Khong-tieng/TuCu-Studio-Intro-1920x1080.mp4" download className="btn btn-ghost btn-sm">
                    {isEn ? "Silent" : "Không tiếng"}
                  </a>
                  <a href="/brand-kit/02-Intro/Anh-cho/TuCu-Studio-Splash-1920x1080.png" download className="btn btn-ghost btn-sm">
                    {isEn ? "Splash PNG" : "Ảnh chờ"}
                  </a>
                </div>
              </div>
            </article>

            <article className="trailer-card">
              <div className="trailer-stage" data-orientation="portrait">
                <video
                  controls
                  playsInline
                  preload="none"
                  poster="/brand-kit/02-Intro/Anh-cho/TuCu-Studio-Splash-1080x1920.png"
                  src="/brand-kit/02-Intro/Co-tieng/TuCu-Studio-Intro-Sound-1080x1920.mp4"
                />
              </div>
              <div className="trailer-caption" style={{ flexWrap: "wrap" }}>
                <div>
                  <span className="trailer-caption-title">{isEn ? "Vertical Intro" : "Intro Dọc"}</span>
                  <span className="chip" style={{ marginLeft: 8 }}>1080 × 1920</span>
                </div>
                <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
                  <a href="/brand-kit/02-Intro/Co-tieng/TuCu-Studio-Intro-Sound-1080x1920.mp4" download className="btn btn-primary btn-sm">
                    <IconDownload size={13} />
                    {isEn ? "With Sound" : "Có tiếng"}
                  </a>
                  <a href="/brand-kit/02-Intro/Khong-tieng/TuCu-Studio-Intro-1080x1920.mp4" download className="btn btn-ghost btn-sm">
                    {isEn ? "Silent" : "Không tiếng"}
                  </a>
                  <a href="/brand-kit/02-Intro/Anh-cho/TuCu-Studio-Splash-1080x1920.png" download className="btn btn-ghost btn-sm">
                    {isEn ? "Splash PNG" : "Ảnh chờ"}
                  </a>
                </div>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* 03 / SONIC SIGNATURE AUDIO */}
      <section className="section section-divider" id="audio">
        <div className="container">
          <div className="spec-card" style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 260px), 1fr))", gap: 24, alignItems: "center" }}>
            <div>
              <span className="eyebrow">03 / SONIC SIGNATURE</span>
              <h2 className="section-title" style={{ fontSize: "1.55rem", marginTop: 8 }}>
                {isEn ? "TuCu Studio Audio Signature" : "Âm thanh nhận diện TuCu Studio"}
              </h2>
              <p className="section-sub" style={{ fontSize: "0.94rem" }}>
                {isEn
                  ? "48 kHz stereo sonic logo: 24-bit lossless WAV for video/audio editing and 256 kbps AAC M4A for lightweight runtime playback."
                  : "Âm thanh stereo 48 kHz: bản WAV 24-bit nguyên gốc để dựng phim và bản M4A (AAC 256 kbps) siêu nhẹ để nhúng trực tiếp vào game."}
              </p>
              <div style={{ marginTop: 16, display: "flex", gap: 10, flexWrap: "wrap" }}>
                <a href="/brand-kit/03-Audio/TuCu-Studio-Signature.wav" download className="btn btn-primary btn-sm">
                  <IconDownload size={14} />
                  {isEn ? "Download WAV (24-bit)" : "Tải WAV (24-bit)"}
                </a>
                <a href="/brand-kit/03-Audio/TuCu-Studio-Signature.m4a" download className="btn btn-ghost btn-sm">
                  <IconDownload size={14} />
                  {isEn ? "Download M4A (AAC)" : "Tải M4A (AAC)"}
                </a>
              </div>
            </div>

            <div>
              <audio
                controls
                preload="none"
                src="/brand-kit/03-Audio/TuCu-Studio-Signature.m4a"
                aria-label="TuCu Studio Sonic Signature"
                style={{ width: "100%" }}
              />
            </div>
          </div>
        </div>
      </section>

      {/* 04 / TRANSPARENT LOGO MATRIX */}
      <section className="section section-divider" id="logos">
        <div className="container">
          <div className="section-head">
            <div className="section-head-copy">
              <span className="eyebrow">04 / TRANSPARENT LOGOS</span>
              <h2 className="section-title">{copy.logosTitle}</h2>
              <p className="section-sub">{copy.logosSub}</p>
            </div>
            <a href="/brand-kit/TuCu-Studio-Preview.png" download className="btn btn-ghost btn-sm">
              <IconDownload size={14} />
              {isEn ? "Download Preview PNG" : "Tải ảnh xem trước"}
            </a>
          </div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 260px), 1fr))",
              gap: 20,
            }}
          >
            {LOGO_MATRIX.map((group) => (
              <article key={group.id} className="press-asset-card">
                <div className="press-preview">
                  <img src={group.preview} alt={group[lang]} />
                </div>
                <div className="press-asset-body">
                  <strong style={{ color: "var(--white)", fontSize: "1.02rem" }}>{group[lang]}</strong>
                  {group.rows.map((row) => (
                    <div
                      key={row.en}
                      style={{
                        display: "flex",
                        flexWrap: "wrap",
                        alignItems: "center",
                        justifyContent: "space-between",
                        gap: 8,
                        paddingTop: 8,
                        borderTop: "1px solid var(--line)",
                        fontSize: "0.84rem",
                      }}
                    >
                      <span style={{ color: "var(--muted)" }}>{row[lang]}</span>
                      <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
                        {row.links.map(([label, href]) => (
                          <a
                            key={href}
                            href={href}
                            download
                            className="chip"
                            style={{ color: "var(--dot-text)", borderColor: "var(--line-dot)" }}
                          >
                            {label}
                          </a>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 05 / COLORS, GUIDELINES & FACT SHEET */}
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
                      {isEn ? s.roleEn : s.roleVi}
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
              {studio.email && (
                <div className="spec-row">
                  <dt>Email</dt>
                  <dd>
                    <a href={`mailto:${studio.email}`} style={{ color: "var(--dot-text)" }}>
                      {studio.email}
                    </a>
                  </dd>
                </div>
              )}
            </dl>
          </aside>
        </div>
      </section>

      {/* 06 / PER-GAME MEDIA */}
      <section className="section section-divider">
        <div className="container">
          <div className="section-head">
            <div className="section-head-copy">
              <span className="eyebrow">05 / GAME MEDIA</span>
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
