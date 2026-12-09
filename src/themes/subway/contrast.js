// High-contrast setting. The mode is a data-contrast="high" attribute on
// <html>; tokens.css swaps colours based on it, so components don't need
// to know about it.
const STORAGE_KEY = "hamguin.click:contrast";

// Run once before React renders, so the page never flashes the wrong colours.
// A saved choice wins; otherwise follow the OS "increase contrast" setting.
export function initContrast() {
  const saved = readSaved();
  const high = saved ? saved === "high" : window.matchMedia("(prefers-contrast: more)").matches;
  setAttribute(high);
}

export function isHighContrast() {
  return document.documentElement.dataset.contrast === "high";
}

export function setHighContrast(high) {
  setAttribute(high);
  try {
    localStorage.setItem(STORAGE_KEY, high ? "high" : "default");
  } catch {
    // Storage can be blocked (privacy settings, some private windows). The
    // setting still applies now; it just won't be remembered next visit.
  }
}

function readSaved() {
  try {
    return localStorage.getItem(STORAGE_KEY);
  } catch {
    return null; // blocked storage: behave as if nothing was saved
  }
}

function setAttribute(high) {
  document.documentElement.dataset.contrast = high ? "high" : "default";
}
