"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { STATUS_LABELS, UI, prefixHref } from "@/lib/i18n.mjs";
import { playStudioSfx } from "@/lib/studio-sound.js";
import { IconArrowRight, IconExternal } from "./Icons.jsx";

export default function HeroShowcase({ slides = [], lang = "vi" }) {
  const [active, setActive] = useState(0);
  const copy = UI[lang].hero;

  useEffect(() => {
    if (slides.length <= 1) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = setInterval(() => {
      setActive((i) => (i + 1) % slides.length);
    }, 5200);
    return () => clearInterval(id);
  }, [slides.length]);

  if (!slides.length) return null;
  const current = slides[active] || slides[0];
  const status = STATUS_LABELS[current.status] || STATUS_LABELS.released;

  return (
    <div className="hero-showcase" style={{ "--game-accent": current.accent }}>
      <div className="hero-screen">
        <img
          key={current.image}
          src={current.image}
          alt={current.title}
          width="960"
          height="600"
          fetchPriority="high"
        />
        <div className="hero-screen-overlay">
          <div className="hero-screen-top">
            <span className="status-pill" data-tone={status.tone}>
              {status[lang]}
            </span>
            {current.badge && <span className="diorama-players-chip">{current.badge}</span>}
          </div>
        </div>
      </div>

      <div className="hero-screen-hud">
        <div className="hero-hud-copy">
          <div className="diorama-genre" style={{ color: "var(--dot-text)" }}>
            {current.kicker}
          </div>
          <h2 className="hero-game-name">{current.title}</h2>
          <p className="hero-game-tag">{current.subtitle}</p>
        </div>

        <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
          {current.playUrl && (
            <a
              href={current.playUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary btn-sm"
              onClick={() => playStudioSfx("launch")}
            >
              {copy.playNow}
              <IconExternal size={14} />
            </a>
          )}
          <Link
            href={prefixHref(lang, current.detailHref)}
            className="btn btn-ghost btn-sm"
            onClick={() => playStudioSfx("tap")}
          >
            {copy.viewGame}
            <IconArrowRight size={14} />
          </Link>
        </div>
      </div>

      {slides.length > 1 && (
        <div className="hero-mini-strip" role="tablist" aria-label="Featured worlds">
          {slides.map((s, idx) => (
            <button
              key={s.id}
              type="button"
              role="tab"
              aria-selected={idx === active}
              className="hero-mini-tile"
              style={
                idx === active
                  ? { borderColor: "var(--dot)", boxShadow: "0 0 0 2px rgba(255, 212, 51, 0.35)" }
                  : undefined
              }
              onClick={() => {
                playStudioSfx("filter");
                setActive(idx);
              }}
            >
              <img src={s.image} alt={s.title} loading="lazy" width="240" height="150" />
              <span className="hero-mini-label">{s.shortTitle || s.title}</span>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
