"use client";

// Zero-dependency procedural Web Audio SFX for TuCu Studio.
// Muted by default on first visit so press/workplace visitors are never startled;
// once toggled on in the navbar, delivers warm arcade tactile feedback.

const STORAGE_KEY = "tucu-sound-enabled";
let ctx = null;
let master = null;
let enabled = false;
const listeners = new Set();

if (typeof window !== "undefined") {
  try {
    enabled = window.localStorage.getItem(STORAGE_KEY) === "1";
  } catch {
    enabled = false;
  }
}

function ensureContext() {
  if (typeof window === "undefined") return null;
  if (!ctx) {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return null;
    ctx = new AudioCtx();
    const filter = ctx.createBiquadFilter();
    filter.type = "lowpass";
    filter.frequency.value = 3400;
    master = ctx.createGain();
    master.gain.value = 0.22;
    master.connect(filter);
    filter.connect(ctx.destination);
  }
  if (ctx.state === "suspended") ctx.resume().catch(() => {});
  return ctx;
}

export function isSoundEnabled() {
  return enabled;
}

export function subscribeSound(fn) {
  listeners.add(fn);
  return () => listeners.delete(fn);
}

export function setSoundEnabled(next) {
  enabled = Boolean(next);
  try {
    window.localStorage.setItem(STORAGE_KEY, enabled ? "1" : "0");
  } catch {}
  for (const fn of listeners) fn(enabled);
  if (enabled) playStudioSfx("enable", true);
}

function tone(ac, freq, startOffset, duration, type = "triangle", gainPeak = 0.35, endFreq = null) {
  const t0 = ac.currentTime + startOffset;
  const osc = ac.createOscillator();
  const gain = ac.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, t0);
  if (endFreq) osc.frequency.exponentialRampToValueAtTime(endFreq, t0 + duration);
  gain.gain.setValueAtTime(0.0001, t0);
  gain.gain.exponentialRampToValueAtTime(gainPeak, t0 + 0.012);
  gain.gain.exponentialRampToValueAtTime(0.0001, t0 + duration);
  osc.connect(gain);
  gain.connect(master);
  osc.start(t0);
  osc.stop(t0 + duration + 0.015);
}

let lastHoverAt = 0;

export function playStudioSfx(kind = "tap", force = false) {
  if (!enabled && !force) return;
  const ac = ensureContext();
  if (!ac || !master) return;

  if (kind === "hover") {
    const now = performance.now();
    if (now - lastHoverAt < 65) return;
    lastHoverAt = now;
    tone(ac, 520, 0, 0.045, "sine", 0.14, 660);
    return;
  }
  if (kind === "tap") {
    tone(ac, 360, 0, 0.075, "triangle", 0.26, 540);
    return;
  }
  if (kind === "launch") {
    tone(ac, 440, 0, 0.11, "triangle", 0.3, 554.37);
    tone(ac, 659.25, 0.055, 0.16, "triangle", 0.34, 880);
    return;
  }
  if (kind === "filter") {
    tone(ac, 480, 0, 0.065, "sine", 0.22, 620);
    return;
  }
  if (kind === "enable") {
    tone(ac, 523.25, 0, 0.1, "triangle", 0.26);
    tone(ac, 659.25, 0.06, 0.12, "triangle", 0.28);
    tone(ac, 783.99, 0.12, 0.18, "sine", 0.3);
  }
}
