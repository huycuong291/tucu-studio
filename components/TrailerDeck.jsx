"use client";

import { useState } from "react";
import { UI } from "@/lib/i18n.mjs";
import { playStudioSfx } from "@/lib/studio-sound.js";
import { IconPlay } from "./Icons.jsx";

function TrailerCard({ trailer, lang = "vi" }) {
  const [playing, setPlaying] = useState(false);
  const copy = UI[lang].trailers;
  const orientation = trailer.orientation === "portrait" ? "portrait" : "landscape";
  const poster =
    trailer.poster ||
    (trailer.youtube ? `https://i.ytimg.com/vi/${trailer.youtube}/hqdefault.jpg` : "");

  return (
    <div className="trailer-card">
      <div className="trailer-stage" data-orientation={orientation}>
        {playing ? (
          trailer.youtube ? (
            <iframe
              src={`https://www.youtube-nocookie.com/embed/${trailer.youtube}?autoplay=1&rel=0`}
              title={trailer.title || copy.playVideo}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
              style={{ border: 0 }}
            />
          ) : (
            <video
              src={trailer.file}
              poster={poster}
              controls
              autoPlay
              playsInline
              preload="metadata"
            />
          )
        ) : (
          <button
            type="button"
            className="trailer-poster-btn"
            aria-label={`${copy.playVideo}: ${trailer.title}`}
            onClick={() => {
              playStudioSfx("launch");
              setPlaying(true);
            }}
          >
            {poster && (
              <img
                src={poster}
                alt={trailer.title}
                className="trailer-poster-img"
                loading="lazy"
              />
            )}
            <span className="trailer-play-orb">
              <IconPlay size={26} />
            </span>
          </button>
        )}
      </div>

      <div className="trailer-caption">
        <span className="trailer-caption-title">{trailer.title}</span>
        <span className="chip">
          {orientation === "portrait" ? copy.portraitTag : copy.landscapeTag}
        </span>
      </div>
    </div>
  );
}

export default function TrailerDeck({ trailers = [], lang = "vi", standaloneSection = true }) {
  if (!trailers.length) return null;
  const copy = UI[lang].trailers;

  // Put landscape trailers first so the 1.45fr column holds widescreen 16:9 gameplay.
  const ordered = [...trailers].sort((a, b) =>
    a.orientation === b.orientation ? 0 : a.orientation === "landscape" ? -1 : 1,
  );

  const hasTwoMixed =
    ordered.length === 2 && ordered[0].orientation === "landscape" && ordered[1].orientation === "portrait";

  const grid = (
    <div
      className="trailer-deck"
      style={
        ordered.length === 1
          ? { gridTemplateColumns: "minmax(0, 1fr)" }
          : hasTwoMixed
            ? undefined
            : { gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 300px), 1fr))" }
      }
    >
      {ordered.map((t, idx) => (
        <TrailerCard key={t.file || t.youtube || idx} trailer={t} lang={lang} />
      ))}
    </div>
  );

  if (!standaloneSection) return grid;

  return (
    <section className="section section-divider" id="trailers">
      <div className="container">
        <div className="section-head reveal">
          <div className="section-head-copy">
            <span className="eyebrow">{copy.eyebrow}</span>
            <h2 className="section-title">{copy.heading}</h2>
            <p className="section-sub">{copy.sub}</p>
          </div>
        </div>
        {grid}
      </div>
    </section>
  );
}
