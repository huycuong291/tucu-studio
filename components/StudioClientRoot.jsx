"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";

export default function StudioClientRoot() {
  const pathname = usePathname();
  const dotRef = useRef(null);

  // Sync <html lang> across VI and EN routes + re-scan reveal blocks on navigation.
  useEffect(() => {
    const isEn = pathname === "/en" || pathname?.startsWith("/en/");
    document.documentElement.lang = isEn ? "en" : "vi";

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced || typeof IntersectionObserver === "undefined") {
      document.documentElement.classList.remove("js-reveal");
      return;
    }

    document.documentElement.classList.add("js-reveal");
    const nodes = Array.from(document.querySelectorAll(".reveal"));
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            io.unobserve(entry.target);
          }
        }
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.08 },
    );
    for (const n of nodes) io.observe(n);
    return () => io.disconnect();
  }, [pathname]);

  // Signature Golden Dot pointer follower (desktop fine pointers only, damped 60fps).
  useEffect(() => {
    const el = dotRef.current;
    if (!el) return;
    const fine = window.matchMedia("(pointer: fine)").matches;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!fine || reduced) return;

    let tx = -100;
    let ty = -100;
    let cx = -100;
    let cy = -100;
    let visible = false;
    let raf = 0;
    let last = performance.now();

    const tick = (now) => {
      const dt = Math.min((now - last) / 1000, 1 / 20);
      last = now;
      const alpha = 1 - Math.exp(-dt * 18);
      cx += (tx - cx) * alpha;
      cy += (ty - cy) * alpha;
      el.style.transform = `translate3d(${cx.toFixed(1)}px, ${cy.toFixed(1)}px, 0)`;
      raf = requestAnimationFrame(tick);
    };

    const onMove = (e) => {
      tx = e.clientX;
      ty = e.clientY;
      if (!visible) {
        cx = tx;
        cy = ty;
        visible = true;
        el.dataset.visible = "true";
      }
      const interactive = e.target?.closest?.("a, button, [data-cursor='hover']");
      el.dataset.hover = interactive ? "true" : "false";
    };

    const onLeave = () => {
      visible = false;
      el.dataset.visible = "false";
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("mouseleave", onLeave);
    raf = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("mouseleave", onLeave);
    };
  }, []);

  return <div ref={dotRef} className="dot-follower" aria-hidden="true" />;
}
