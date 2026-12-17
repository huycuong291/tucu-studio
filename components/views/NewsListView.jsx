import Link from "next/link";
import SiteShell from "@/components/SiteShell.jsx";
import { IconArrowRight } from "@/components/Icons.jsx";
import { getNews } from "@/lib/content.mjs";
import { UI, formatDate, prefixHref } from "@/lib/i18n.mjs";

export default function NewsListView({ lang = "vi" }) {
  const copy = UI[lang].news;
  const posts = getNews(lang);

  return (
    <SiteShell lang={lang}>
      <section className="page-hero">
        <div className="container">
          <span className="eyebrow">{copy.eyebrow}</span>
          <h1 className="page-hero-title">{copy.heading}</h1>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="news-grid">
            {posts.map((post) => (
              <Link
                key={post.slug}
                href={prefixHref(lang, `/news/${post.slug}/`)}
                className="news-card"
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
                      {post.readingMinutes} {copy.minRead}
                    </span>
                  </div>
                  <h2 className="news-title">{post.title}</h2>
                  <p className="news-excerpt">{post.excerpt}</p>
                  <span className="news-read">
                    {copy.readMore}
                    <IconArrowRight size={14} />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </SiteShell>
  );
}
