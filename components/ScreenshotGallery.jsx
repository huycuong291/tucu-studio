"use client";

import { useEffect, useState } from "react";
import { UI } from "@/lib/i18n.mjs";
import { playStudioSfx } from "@/lib/studio-sound.js";
import { IconArrowLeft, IconArrowRight } from "./Icons.jsx";

export default function ScreenshotGallery({ screenshots = [], lang = "vi" }) {
  const [openIdx, setOpenIdx] = useState(-1);
  const copy = UI[lang].gameDetail;

  useEffect(() => {
    if (openIdx < 0) return;
    const onKey = (e) => {
      if (e.key === "Escape") setOpenIdx(-1);
      if (e.key === "ArrowRight") setOpenIdx((i) => (i + 1) % screenshots.length);
      if (e.key === "ArrowLeft") setOpenIdx((i) => (i - 1 + screenshots.length) % screenshots.length);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [openIdx, screenshots.length]);

  if (!screenshots.length) return null;
  const active = openIdx >= 0 ? screenshots[openIdx] : null;

  return (
    <>
      <div className="shots-grid">
        {screenshots.map((shot, idx) => (
          <button
            key={shot.src}
            type="button"
            className="shot-tile"
            aria-label={`${copy.openLightbox}: ${shot.caption || idx + 1}`}
            onClick={() => {
              playStudioSfx("tap");
              setOpenIdx(idx);
            }}
          >
            <img src={shot.src} alt={shot.caption || ""} loading="lazy" width="640" height="400" />
            {shot.caption && <span className="shot-caption">{shot.caption}</span>}
          </button>
        ))}
      </div>

      {active && (
        <div
          className="lightbox"
          role="dialog"
          aria-modal="true"
          aria-label={active.caption || "Screenshot"}
          onClick={() => setOpenIdx(-1)}
        >
          <div className="lightbox-inner" onClick={(e) => e.stopPropagation()}>
            <img src={active.src} alt={active.caption || ""} />
            <div className="lightbox-bar">
              <span style={{ fontWeight: 700, color: "var(--white)" }}>
                {active.caption} ({openIdx + 1}/{screenshots.length})
              </span>
              <div style={{ display: "flex", gap: 8 }}>
                {screenshots.length > 1 && (
                  <>
                    <button
                      type="button"
                      className="icon-pill"
                      aria-label="Previous"
                      onClick={() => setOpenIdx((i) => (i - 1 + screenshots.length) % screenshots.length)}
                    >
                      <IconArrowLeft />
                    </button>
                    <button
                      type="button"
                      className="icon-pill"
                      aria-label="Next"
                      onClick={() => setOpenIdx((i) => (i + 1) % screenshots.length)}
                    >
                      <IconArrowRight />
                    </button>
                  </>
                )}
                <button
                  type="button"
                  className="btn btn-primary btn-sm"
                  onClick={() => setOpenIdx(-1)}
                >
                  {copy.closeLightbox}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
