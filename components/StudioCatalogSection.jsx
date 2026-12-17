"use client";

import { useState } from "react";
import Link from "next/link";
import { UI, prefixHref } from "@/lib/i18n.mjs";
import { playStudioSfx } from "@/lib/studio-sound.js";
import GameDioramaCard from "./GameDioramaCard.jsx";
import { IconArrowRight } from "./Icons.jsx";

export default function StudioCatalogSection({ games = [], lang = "vi", showHeading = true }) {
  const copy = UI[lang].catalog;
  const [tab, setTab] = useState("all");

  const filtered = games.filter((g) => {
    if (tab === "released") return g.status === "released" || g.status === "early-access";
    if (tab === "upcoming") return g.status === "coming-soon" || g.status === "in-development";
    return true;
  });

  const showPipelineCard = tab === "all" || tab === "upcoming";

  return (
    <section className="section" id="catalog">
      <div className="container">
        <div className="section-head reveal">
          {showHeading ? (
            <div className="section-head-copy">
              <span className="eyebrow">{copy.eyebrow}</span>
              <h2 className="section-title">{copy.heading}</h2>
              <p className="section-sub">{copy.sub}</p>
            </div>
          ) : (
            <div />
          )}

          <div className="filter-bar" role="group" aria-label={copy.heading}>
            {[
              ["all", copy.filterAll],
              ["released", copy.filterReleased],
              ["upcoming", copy.filterUpcoming],
            ].map(([id, label]) => (
              <button
                key={id}
                type="button"
                className="filter-tab"
                aria-pressed={tab === id}
                onClick={() => {
                  playStudioSfx("filter");
                  setTab(id);
                }}
              >
                {label}
              </button>
            ))}
          </div>
        </div>

        <div className="catalog-grid">
          {filtered.map((game) => (
            <GameDioramaCard key={game.slug} game={game} lang={lang} />
          ))}

          {showPipelineCard && (
            <article className="pipeline-card">
              <div>
                <div className="pipeline-emblem" aria-hidden="true">
                  <span className="pipeline-dot" />
                </div>
                <span className="eyebrow" style={{ fontSize: "0.69rem" }}>
                  {copy.pipelineBadge}
                </span>
                <h3 className="diorama-title" style={{ marginTop: 12 }}>
                  {copy.pipelineTitle}
                </h3>
                <p className="diorama-tagline" style={{ marginTop: 10 }}>
                  {copy.pipelineBody}
                </p>
              </div>

              <div style={{ marginTop: 24 }}>
                <Link
                  href={prefixHref(lang, "/news/")}
                  className="btn btn-ghost btn-sm"
                  onClick={() => playStudioSfx("tap")}
                >
                  {copy.pipelineCta}
                  <IconArrowRight size={14} />
                </Link>
              </div>
            </article>
          )}
        </div>
      </div>
    </section>
  );
}
