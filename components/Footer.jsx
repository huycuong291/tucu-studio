import Link from "next/link";
import BrandLogo from "@/components/BrandLogo.jsx";
import { getGames, getStudio } from "@/lib/content.mjs";
import { UI, prefixHref } from "@/lib/i18n.mjs";

export default function Footer({ lang = "vi" }) {
  const copy = UI[lang].footer;
  const nav = UI[lang].nav;
  const studio = getStudio();
  const games = getGames(lang);
  const socials = Object.entries(studio.socials || {}).filter(([, url]) => Boolean(url));
  const year = new Date().getFullYear();
  const isEn = lang === "en";

  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-grid">
          <div>
            <Link href={prefixHref(lang, "/")} aria-label="TuCu Studio">
              <BrandLogo className="footer-logo" width={196} height={40} />
            </Link>
            <p className="footer-tagline">{studio[lang]?.tagline || copy.tagline}</p>
            {studio.email && (
              <p className="footer-tagline" style={{ marginTop: 10 }}>
                <a href={`mailto:${studio.email}`} style={{ color: "var(--dot-text)", fontWeight: 600 }}>
                  {studio.email}
                </a>
              </p>
            )}
          </div>

          <div>
            <h2 className="footer-col-title">{copy.colGames}</h2>
            <ul className="footer-list">
              <li>
                <Link href={prefixHref(lang, "/games/")}>{copy.allGames}</Link>
              </li>
              {games.map((g) => (
                <li key={g.slug}>
                  <Link href={prefixHref(lang, `/games/${g.slug}/`)}>{g.title}</Link>
                </li>
              ))}
              <li>
                <Link href={prefixHref(lang, "/news/")}>{nav.news}</Link>
              </li>
              <li>
                <Link href={prefixHref(lang, "/about/")}>{nav.about}</Link>
              </li>
              <li>
                <Link href={prefixHref(lang, "/press/")}>{nav.press}</Link>
              </li>
            </ul>
          </div>

          <div>
            <h2 className="footer-col-title">
              {isEn ? "Legal & Google Play" : "Pháp lý & CH Play"}
            </h2>
            <ul className="footer-list">
              <li>
                <Link href={prefixHref(lang, "/privacy/")}>
                  {isEn ? "Privacy Policy" : "Chính sách quyền riêng tư"}
                </Link>
              </li>
              <li>
                <Link href={prefixHref(lang, "/data-deletion/")}>
                  {isEn ? "Account & Data Deletion" : "Xóa tài khoản & Dữ liệu"}
                </Link>
              </li>
              <li>
                <Link href={prefixHref(lang, "/terms/")}>
                  {isEn ? "Terms of Service" : "Điều khoản dịch vụ"}
                </Link>
              </li>
              <li>
                <Link href={prefixHref(lang, "/support/")}>
                  {isEn ? "Developer Support" : "Hỗ trợ & Liên hệ"}
                </Link>
              </li>
              <li>
                <a href="/app-ads.txt">app-ads.txt</a>
              </li>
            </ul>
          </div>

          <div>
            <h2 className="footer-col-title">{copy.colLang}</h2>
            <ul className="footer-list">
              <li>
                <Link href="/">Tiếng Việt (VI)</Link>
              </li>
              <li>
                <Link href="/en/">English (EN)</Link>
              </li>
              {socials.map(([key, url]) => (
                <li key={key}>
                  <a href={url} target="_blank" rel="noopener noreferrer">
                    {key[0].toUpperCase() + key.slice(1)}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <span>
            © {year} {studio.name}. {copy.rights}
          </span>
          <span>{copy.extNotice}</span>
        </div>
      </div>
    </footer>
  );
}
