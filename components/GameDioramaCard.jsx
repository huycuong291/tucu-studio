"use client";

import Link from "next/link";
import { GENRE_LABELS, LINK_CTA_LABELS, PLATFORM_LABELS, STATUS_LABELS, UI, prefixHref } from "@/lib/i18n.mjs";
import { playStudioSfx } from "@/lib/studio-sound.js";
import DioramaTilt from "./DioramaTilt.jsx";
import { IconArrowRight, IconExternal } from "./Icons.jsx";

export function pickPrimaryExternalLink(links = {}) {
  for (const key of ["play", "steam", "ios", "android", "itch", "epic", "notify"]) {
    if (links[key]) return { key, url: links[key], meta: LINK_CTA_LABELS[key] };
  }
  return null;
}

export default function GameDioramaCard({ game, lang = "vi" }) {
  const copy = UI[lang].catalog;
  const status = STATUS_LABELS[game.status] || STATUS_LABELS.released;
  const detailHref = prefixHref(lang, `/games/${game.slug}/`);
  const primaryLink = pickPrimaryExternalLink(game.links);

  return (
    <DioramaTilt accent={game.accent}>
      <Link
        href={detailHref}
        className="diorama-media"
        aria-label={game.title}
        onClick={() => playStudioSfx("tap")}
      >
        <img src={game.cover} alt={game.title} loading="lazy" width="720" height="405" />
        <div className="diorama-badges">
          <span className="status-pill" data-tone={status.tone}>
            {status[lang]}
          </span>
          {game.players && (
            <span className="diorama-players-chip">
              {game.players} {UI[lang].featured.playersUnit}
            </span>
          )}
        </div>
      </Link>

      <div className="diorama-body">
        <div className="diorama-genre-row">
          {game.genres.slice(0, 3).map((g, idx) => (
            <span key={g} className="diorama-genre">
              {idx > 0 ? "· " : ""}
              {GENRE_LABELS[g]?.[lang] || g}
            </span>
          ))}
        </div>

        <h3 className="diorama-title">
          <Link href={detailHref} onClick={() => playStudioSfx("tap")}>
            {game.title}
          </Link>
        </h3>

        <p className="diorama-tagline">{game.tagline}</p>

        <div className="diorama-meta">
          <div className="diorama-platforms">
            {game.platforms.map((p) => (
              <span key={p} className="chip">
                {PLATFORM_LABELS[p]?.short || p}
              </span>
            ))}
          </div>
        </div>

        <div className="diorama-actions">
          {primaryLink && (
            <a
              href={primaryLink.url}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary btn-sm"
              onClick={() => playStudioSfx("launch")}
            >
              {copy.cardPlay}
              <IconExternal size={14} />
            </a>
          )}
          <Link
            href={detailHref}
            className="btn btn-ghost btn-sm"
            onClick={() => playStudioSfx("tap")}
          >
            {copy.cardDetails}
            <IconArrowRight size={14} />
          </Link>
        </div>
      </div>
    </DioramaTilt>
  );
}
