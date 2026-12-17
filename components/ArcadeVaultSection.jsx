"use client";

import { useState } from "react";
import Link from "next/link";
import { GENRE_LABELS, UI, prefixHref } from "@/lib/i18n.mjs";
import { playStudioSfx } from "@/lib/studio-sound.js";
import DioramaTilt from "./DioramaTilt.jsx";
import { IconArrowRight, IconPhone, IconTv } from "./Icons.jsx";

const ARCADE_CATEGORIES = ["all", "action", "mind", "cards", "family", "quick", "duo"];

export default function ArcadeVaultSection({ subGames = [], parentSlug = "partypad", lang = "vi", isDetailPage = false }) {
  const [cat, setCat] = useState("all");
  const copy = UI[lang].arcade;
  const detailCopy = UI[lang].gameDetail;

  if (!subGames.length) return null;

  const visible = cat === "all" ? subGames : subGames.filter((g) => (g.categories || []).includes(cat));

  return (
    <section className="section section-divider" id="arcade">
      <div className="container">
        <div className="section-head reveal">
          <div className="section-head-copy">
            <span className="eyebrow">{isDetailPage ? detailCopy.subGamesEyebrow : copy.eyebrow}</span>
            <h2 className="section-title">{isDetailPage ? detailCopy.subGamesHeading : copy.heading}</h2>
            <p className="section-sub">{isDetailPage ? detailCopy.subGamesSub : copy.sub}</p>
          </div>

          <div className="filter-bar" role="group" aria-label="Filter by genre">
            {ARCADE_CATEGORIES.map((key) => (
              <button
                key={key}
                type="button"
                className="filter-tab"
                aria-pressed={cat === key}
                onClick={() => {
                  playStudioSfx("filter");
                  setCat(key);
                }}
              >
                {GENRE_LABELS[key]?.[lang] || key}
              </button>
            ))}
          </div>
        </div>

        <div className="arcade-grid">
          {visible.map((g) => (
            <DioramaTilt key={g.key} accent={g.accent || "#ffd433"} className="arcade-card">
              <a
                href={g.links?.phone || g.links?.tv}
                target="_blank"
                rel="noopener noreferrer"
                className="diorama-media"
                aria-label={g.name}
                onClick={() => playStudioSfx("launch")}
              >
                <img src={g.cover} alt={g.name} loading="lazy" width="640" height="360" />
                <div className="diorama-badges">
                  <span className="diorama-players-chip">{g.pace}</span>
                  <span className="diorama-players-chip">{g.players}</span>
                </div>
              </a>

              <div className="diorama-body">
                <div className="diorama-genre-row">
                  <span className="diorama-genre">{g.genre}</span>
                </div>

                <h3 className="diorama-title">{g.name}</h3>
                <p className="diorama-tagline">{g.body}</p>

                {Array.isArray(g.highlights) && g.highlights.length > 0 && (
                  <div className="arcade-highlights">
                    {g.highlights.slice(0, 3).map((hl) => (
                      <span key={hl} className="arcade-hl-pill">
                        {hl}
                      </span>
                    ))}
                  </div>
                )}

                <div className="diorama-actions">
                  {g.links?.phone && (
                    <a
                      href={g.links.phone}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn-primary btn-sm"
                      onClick={() => playStudioSfx("launch")}
                    >
                      <IconPhone size={14} />
                      {copy.playPhone}
                    </a>
                  )}
                  {g.links?.tv && (
                    <a
                      href={g.links.tv}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn-accent btn-sm"
                      onClick={() => playStudioSfx("launch")}
                    >
                      <IconTv size={14} />
                      {copy.playTv}
                    </a>
                  )}
                </div>
              </div>
            </DioramaTilt>
          ))}
        </div>

        {!isDetailPage && (
          <div style={{ marginTop: 28, display: "flex", justifyContent: "center" }}>
            <Link
              href={prefixHref(lang, `/games/${parentSlug}/`)}
              className="btn btn-ghost"
              onClick={() => playStudioSfx("tap")}
            >
              {copy.allGamesLink}
              <IconArrowRight size={16} />
            </Link>
          </div>
        )}
      </div>
    </section>
  );
}
