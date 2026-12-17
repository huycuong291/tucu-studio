"use client";

const THEME_KEY = "tucu-theme";
let currentTheme = "dark";
const listeners = new Set();

if (typeof window !== "undefined") {
  const attr = document.documentElement.getAttribute("data-theme");
  if (attr === "light" || attr === "dark") {
    currentTheme = attr;
  } else {
    try {
      const saved = window.localStorage.getItem(THEME_KEY);
      if (saved === "light" || saved === "dark") currentTheme = saved;
    } catch {}
  }
}

export function getTheme() {
  return currentTheme;
}

export function subscribeTheme(fn) {
  listeners.add(fn);
  return () => listeners.delete(fn);
}

export function setTheme(next) {
  currentTheme = next === "light" ? "light" : "dark";
  if (typeof document !== "undefined") {
    document.documentElement.setAttribute("data-theme", currentTheme);
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute("content", currentTheme === "light" ? "#f7f6f2" : "#050505");
  }
  try {
    window.localStorage.setItem(THEME_KEY, currentTheme);
  } catch {}
  for (const fn of listeners) fn(currentTheme);
}

export function toggleTheme() {
  setTheme(currentTheme === "light" ? "dark" : "light");
}
