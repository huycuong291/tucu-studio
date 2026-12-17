// Vectorises the TuCu Studio logo PNG into clean SVG files.
// Usage: node brand-src/trace-logo.mjs  (needs devDependency `potrace`)
import { readFile, writeFile } from "node:fs/promises";
import potrace from "potrace";

const S = 4; // mask was upscaled 4x for smoother curves
// Official logo (brand-src/logo-official.png): white wordmark, #FFD433 dot.
const CREAM = "#FFFFFF";
const DOT = "#FFD433";
const circle = { cx: 268.7, cy: 160.9, r: 38.9 };
const bbox = { x0: 75, y0: 36, x1: 948, y1: 294 };
const iconMaxX = 370;

function trace(buffer) {
  return new Promise((resolve, reject) => {
    potrace.trace(
      buffer,
      { threshold: 128, turdSize: 20, optTolerance: 0.25, alphaMax: 1.0, color: CREAM, background: "transparent" },
      (err, svg) => (err ? reject(err) : resolve(svg)),
    );
  });
}

function pathOf(svg) {
  const m = svg.match(/<path d="([^"]+)"/);
  if (!m) throw new Error("No path");
  return m[1];
}

const mask = await readFile(new URL("./cream-mask.png", import.meta.url));
const d = pathOf(await trace(mask));

// The traced path is in 4x pixel space; scale it back with a transform.
const pad = 8;
const vb = (x0, y0, x1, y1) => `${x0 - pad} ${y0 - pad} ${x1 - x0 + pad * 2} ${y1 - y0 + pad * 2}`;

const full = (bg) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${vb(bbox.x0, bbox.y0, bbox.x1, bbox.y1)}" role="img" aria-label="TuCu Studio">
${bg ? `<rect x="${bbox.x0 - pad}" y="${bbox.y0 - pad}" width="${bbox.x1 - bbox.x0 + pad * 2}" height="${bbox.y1 - bbox.y0 + pad * 2}" fill="#050505"/>` : ""}<path transform="scale(${1 / S})" fill="${CREAM}" fill-rule="evenodd" d="${d}"/>
<circle cx="${circle.cx}" cy="${circle.cy}" r="${circle.r}" fill="${DOT}"/>
</svg>
`;

await writeFile(new URL("../public/brand/tucu-logo.svg", import.meta.url), full(false));
await writeFile(new URL("../public/brand/tucu-logo-on-black.svg", import.meta.url), full(true));

// Icon only: clip to the T mark.
const iconBox = { x0: bbox.x0, y0: bbox.y0, x1: iconMaxX, y1: bbox.y1 };
const side = Math.max(iconBox.x1 - iconBox.x0, iconBox.y1 - iconBox.y0) + pad * 2;
const cx = (iconBox.x0 + iconBox.x1) / 2;
const cy = (iconBox.y0 + iconBox.y1) / 2;
const ivb = `${cx - side / 2} ${cy - side / 2} ${side} ${side}`;
const icon = (bg) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${ivb}" role="img" aria-label="TuCu Studio">
<defs><clipPath id="t"><rect x="${iconBox.x0 - pad}" y="${iconBox.y0 - pad}" width="${iconMaxX - iconBox.x0 + pad}" height="${iconBox.y1 - iconBox.y0 + pad * 2}"/></clipPath></defs>
${bg ? `<rect x="${cx - side / 2}" y="${cy - side / 2}" width="${side}" height="${side}" rx="${side * 0.22}" fill="#050505"/>` : ""}<g clip-path="url(#t)"><path transform="scale(${1 / S})" fill="${CREAM}" fill-rule="evenodd" d="${d}"/></g>
<circle cx="${circle.cx}" cy="${circle.cy}" r="${circle.r}" fill="${DOT}"/>
</svg>
`;
await writeFile(new URL("../public/brand/tucu-mark.svg", import.meta.url), icon(false));
await writeFile(new URL("../app/icon.svg", import.meta.url), icon(true));
console.log("Logo SVGs written.");
