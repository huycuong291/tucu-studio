"use client";

import { useRef } from "react";
import { playStudioSfx } from "@/lib/studio-sound.js";

export default function DioramaTilt({ accent = "#ffd433", className = "", children }) {
  const cardRef = useRef(null);

  const onPointerMove = (e) => {
    if (e.pointerType === "touch") return;
    const el = cardRef.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / Math.max(1, rect.width);
    const py = (e.clientY - rect.top) / Math.max(1, rect.height);
    const ry = ((px - 0.5) * 11).toFixed(2);
    const rx = ((0.5 - py) * 9).toFixed(2);
    el.style.setProperty("--rx", `${rx}deg`);
    el.style.setProperty("--ry", `${ry}deg`);
    el.style.setProperty("--mx", `${(px * 100).toFixed(1)}%`);
    el.style.setProperty("--my", `${(py * 100).toFixed(1)}%`);
  };

  const onPointerEnter = (e) => {
    if (e.pointerType !== "touch") playStudioSfx("hover");
  };

  const onPointerLeave = () => {
    const el = cardRef.current;
    if (!el) return;
    el.style.setProperty("--rx", "0deg");
    el.style.setProperty("--ry", "0deg");
  };

  return (
    <div className="diorama-stage">
      <article
        ref={cardRef}
        className={`diorama-card ${className}`.trim()}
        style={{ "--game-accent": accent }}
        onPointerEnter={onPointerEnter}
        onPointerMove={onPointerMove}
        onPointerLeave={onPointerLeave}
      >
        {children}
      </article>
    </div>
  );
}
