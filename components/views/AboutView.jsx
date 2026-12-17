import Link from "next/link";
import SiteShell from "@/components/SiteShell.jsx";
import { getStudio } from "@/lib/content.mjs";
import { UI, prefixHref } from "@/lib/i18n.mjs";
import { organizationJsonLd } from "@/lib/seo.mjs";

export default function AboutView({ lang = "vi" }) {
  const copy = UI[lang].aboutPage;
  const pillars = UI[lang].pillars;
  const studio = getStudio();

  return (
    <SiteShell lang={lang} jsonLd={organizationJsonLd(lang)}>
      <section className="page-hero">
        <div className="container">
          <span className="eyebrow">{copy.eyebrow}</span>
          <h1 className="page-hero-title">{copy.heading}</h1>
        </div>
      </section>

      <section className="section">
        <div className="container two-col">
          <div>
            <h2 className="section-title" style={{ marginTop: 0, fontSize: "1.55rem" }}>
              {copy.storyTitle}
            </h2>
            <p className="prose" style={{ marginTop: 16 }}>
              {studio[lang].about}
            </p>

            <h2 className="section-title" style={{ marginTop: 42, fontSize: "1.55rem" }}>
              {copy.milestonesTitle}
            </h2>
            <div className="timeline" style={{ marginTop: 18 }}>
              {copy.milestones.map((m) => (
                <div key={m.year} className="timeline-item">
                  <div className="timeline-year">{m.year}</div>
                  <div className="timeline-title">{m.title}</div>
                  <p className="timeline-text">{m.text}</p>
                </div>
              ))}
            </div>
          </div>

          <aside className="spec-card">
            <img
              src="/brand/tucu-logo.svg"
              alt="TuCu Studio"
              style={{ height: 42, width: "auto", marginBottom: 22 }}
            />
            <h2 className="footer-col-title">{copy.specsTitle}</h2>
            <dl className="spec-dl">
              {copy.specs.map(([dt, dd]) => (
                <div key={dt} className="spec-row">
                  <dt>{dt}</dt>
                  <dd>{dd}</dd>
                </div>
              ))}
              {studio.email && (
                <div className="spec-row">
                  <dt>Email</dt>
                  <dd>
                    <a href={`mailto:${studio.email}`} style={{ color: "var(--dot)" }}>
                      {studio.email}
                    </a>
                  </dd>
                </div>
              )}
            </dl>

            <div style={{ marginTop: 22, display: "flex", gap: 10, flexWrap: "wrap" }}>
              <Link href={prefixHref(lang, "/games/")} className="btn btn-primary btn-sm" style={{ flex: 1 }}>
                {UI[lang].nav.games}
              </Link>
              <Link href={prefixHref(lang, "/press/")} className="btn btn-ghost btn-sm" style={{ flex: 1 }}>
                {UI[lang].nav.press}
              </Link>
            </div>
          </aside>
        </div>
      </section>

      <section className="section section-divider">
        <div className="container">
          <div className="section-head">
            <div className="section-head-copy">
              <span className="eyebrow">{pillars.eyebrow}</span>
              <h2 className="section-title">{pillars.heading}</h2>
            </div>
          </div>
          <div className="pillars-grid">
            {pillars.items.map((item) => (
              <article key={item.num} className="pillar-card">
                <div className="pillar-num">//{item.num}</div>
                <h3 className="pillar-title">{item.title}</h3>
                <p className="pillar-text">{item.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </SiteShell>
  );
}
