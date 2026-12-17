import Link from "next/link";
import SiteShell from "@/components/SiteShell.jsx";
import { IconArrowLeft, IconArrowRight, IconExternal } from "@/components/Icons.jsx";
import { getGame } from "@/lib/content.mjs";
import { UI, formatDate, prefixHref } from "@/lib/i18n.mjs";
import { articleJsonLd } from "@/lib/seo.mjs";

export default function NewsPostView({ post, lang = "vi" }) {
  const copy = UI[lang].news;
  const relatedGame = post.game ? getGame(lang, post.game) : null;

  return (
    <SiteShell lang={lang} jsonLd={articleJsonLd(post, lang)}>
      <article>
        <header className="page-hero">
          <div className="container" style={{ maxWidth: 860 }}>
            <Link href={prefixHref(lang, "/news/")} className="back-crumb">
              <IconArrowLeft size={15} />
              {copy.backToNews}
            </Link>

            <div className="news-meta" style={{ marginBottom: 12 }}>
              <span>{formatDate(post.date, lang)}</span>
              <span>·</span>
              <span>
                {post.readingMinutes} {copy.minRead}
              </span>
              {post.tags?.map((t) => (
                <span key={t} className="chip">
                  #{t}
                </span>
              ))}
            </div>

            <h1 className="page-hero-title">{post.title}</h1>
            <p className="section-sub">{post.excerpt}</p>
          </div>
        </header>

        <section className="section">
          <div className="container" style={{ maxWidth: 860 }}>
            {post.cover && (
              <div
                style={{
                  borderRadius: "var(--r-xl)",
                  overflow: "hidden",
                  border: "1px solid var(--line-strong)",
                  marginBottom: 34,
                }}
              >
                <img src={post.cover} alt={post.title} style={{ width: "100%", aspectRatio: "16/9", objectFit: "cover" }} />
              </div>
            )}

            <div className="prose" dangerouslySetInnerHTML={{ __html: post.html }} />

            {relatedGame && (
              <div className="cta-band" style={{ marginTop: 44, padding: 28 }}>
                <div>
                  <span className="eyebrow">{relatedGame.title}</span>
                  <p style={{ margin: "8px 0 0", color: "var(--muted)" }}>{relatedGame.tagline}</p>
                </div>
                <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
                  {relatedGame.links?.play && (
                    <a
                      href={relatedGame.links.play}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn-primary btn-sm"
                    >
                      {UI[lang].hero.playNow}
                      <IconExternal size={14} />
                    </a>
                  )}
                  <Link href={prefixHref(lang, `/games/${relatedGame.slug}/`)} className="btn btn-ghost btn-sm">
                    {UI[lang].hero.viewGame}
                    <IconArrowRight size={14} />
                  </Link>
                </div>
              </div>
            )}
          </div>
        </section>
      </article>
    </SiteShell>
  );
}
