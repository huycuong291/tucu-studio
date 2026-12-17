"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { UI, prefixHref, switchLangPath } from "@/lib/i18n.mjs";
import { isSoundEnabled, playStudioSfx, setSoundEnabled, subscribeSound } from "@/lib/studio-sound.js";
import { getTheme, subscribeTheme, toggleTheme } from "@/lib/studio-theme.js";
import BrandLogo from "./BrandLogo.jsx";
import { IconMenu, IconSound, IconTheme } from "./Icons.jsx";

export default function Nav({ lang = "vi" }) {
  const copy = UI[lang];
  const pathname = usePathname() || (lang === "en" ? "/en/" : "/");
  const [sound, setSound] = useState(false);
  const [theme, setThemeState] = useState("dark");
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    setSound(isSoundEnabled());
    setThemeState(getTheme());
    const unsubSound = subscribeSound(setSound);
    const unsubTheme = subscribeTheme(setThemeState);
    return () => {
      unsubSound();
      unsubTheme();
    };
  }, []);

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!menuOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [menuOpen]);

  const navItems = [
    { href: prefixHref(lang, "/games/"), label: copy.nav.games, match: "/games" },
    { href: `${prefixHref(lang, "/")}#arcade`, label: copy.nav.arcade, match: "#arcade" },
    { href: prefixHref(lang, "/news/"), label: copy.nav.news, match: "/news" },
    { href: prefixHref(lang, "/about/"), label: copy.nav.about, match: "/about" },
    { href: prefixHref(lang, "/press/"), label: copy.nav.press, match: "/press" },
    { href: prefixHref(lang, "/support/"), label: lang === "en" ? "Support" : "Hỗ trợ", match: "/support" },
  ];

  const cleanPath = pathname.startsWith("/en/") ? pathname.slice(3) || "/" : pathname === "/en" ? "/" : pathname;
  const altLang = lang === "en" ? "vi" : "en";
  const altHref = switchLangPath(pathname, altLang);
  const isLight = theme === "light";
  const themeLabel = isLight ? copy.nav.themeToDark : copy.nav.themeToLight;

  return (
    <>
      <a href="#main-content" className="skip-link">
        {copy.skipToContent}
      </a>
      <header className="site-header">
        <div className="container nav-inner">
          <Link
            href={prefixHref(lang, "/")}
            className="nav-brand"
            aria-label="TuCu Studio"
            onClick={() => playStudioSfx("tap")}
          >
            <BrandLogo className="nav-logo-svg" width={168} height={34} />
          </Link>

          <nav className="nav-links" aria-label="Primary">
            {navItems.map((item) => {
              const active = item.match.startsWith("/") && cleanPath.startsWith(item.match);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className="nav-link"
                  data-active={active ? "true" : "false"}
                  onMouseEnter={() => playStudioSfx("hover")}
                  onClick={() => playStudioSfx("tap")}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <div className="nav-actions">
            <button
              type="button"
              className="icon-pill"
              data-on={isLight ? "true" : "false"}
              aria-pressed={isLight}
              aria-label={themeLabel}
              title={themeLabel}
              onClick={() => {
                playStudioSfx("filter");
                toggleTheme();
              }}
            >
              <IconTheme light={isLight} />
            </button>

            <button
              type="button"
              className="icon-pill"
              data-on={sound ? "true" : "false"}
              aria-pressed={sound}
              aria-label={sound ? copy.nav.soundOn : copy.nav.soundOff}
              title={sound ? copy.nav.soundOn : copy.nav.soundOff}
              onClick={() => setSoundEnabled(!sound)}
            >
              <IconSound on={sound} />
            </button>

            <Link
              href={altHref}
              className="icon-pill"
              onClick={() => playStudioSfx("tap")}
              aria-label={altLang === "en" ? "Switch to English" : "Chuyển sang Tiếng Việt"}
            >
              {altLang.toUpperCase()}
            </Link>

            <Link
              href={prefixHref(lang, "/games/")}
              className="btn btn-primary btn-sm nav-cta-desktop"
              onMouseEnter={() => playStudioSfx("hover")}
              onClick={() => playStudioSfx("launch")}
            >
              {copy.nav.exploreCta}
            </Link>

            <button
              type="button"
              className="icon-pill nav-burger"
              aria-expanded={menuOpen}
              aria-label={menuOpen ? copy.nav.menuClose : copy.nav.menuOpen}
              onClick={() => {
                playStudioSfx("tap");
                setMenuOpen((v) => !v);
              }}
            >
              <IconMenu open={menuOpen} />
            </button>
          </div>
        </div>
      </header>

      {menuOpen && (
        <nav className="mobile-drawer" aria-label="Mobile">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="nav-link"
              onClick={() => {
                playStudioSfx("tap");
                setMenuOpen(false);
              }}
            >
              {item.label}
            </Link>
          ))}
          <div className="mobile-drawer-actions">
            <Link
              href={prefixHref(lang, "/games/")}
              className="btn btn-primary"
              style={{ flex: 1 }}
              onClick={() => {
                playStudioSfx("launch");
                setMenuOpen(false);
              }}
            >
              {copy.nav.exploreCta}
            </Link>
          </div>
        </nav>
      )}
    </>
  );
}
