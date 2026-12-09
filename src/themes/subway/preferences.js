// Display preferences: colour theme and high contrast.
//
// Each one ends up as an attribute on <html> (data-theme, data-contrast),
// and tokens.css swaps colours based on those, so no component needs to
// know the preferences exist. Choices are saved in localStorage.

const THEME_KEY = "hamguin.click:theme"; // "system" | "light" | "dark"
const CONTRAST_KEY = "hamguin.click:contrast"; // "high" | "default"

export const THEMES = ["system", "light", "dark"];

const darkQuery = () => window.matchMedia("(prefers-color-scheme: dark)");
const contrastQuery = () => window.matchMedia("(prefers-contrast: more)");

// Run once before React renders, so the page never flashes the wrong colours.
export function initPreferences() {
  applyTheme(getTheme());

  const savedContrast = read(CONTRAST_KEY);
  setContrastAttribute(savedContrast ? savedContrast === "high" : contrastQuery().matches);

  // On "System", follow the OS if it switches while the page is open
  // (e.g. automatic dark mode at sunset).
  darkQuery().addEventListener("change", () => {
    if (getTheme() === "system") applyTheme("system");
  });
}

// ---- Theme ----

export function getTheme() {
  const saved = read(THEME_KEY);
  return THEMES.includes(saved) ? saved : "system";
}

export function setTheme(theme) {
  write(THEME_KEY, theme);
  applyTheme(theme);
}

// "system" is resolved here to light or dark, so the CSS only ever has to
// handle two values.
function applyTheme(theme) {
  const dark = theme === "dark" || (theme === "system" && darkQuery().matches);
  document.documentElement.dataset.theme = dark ? "dark" : "light";
}

// ---- Contrast ----

export function isHighContrast() {
  return document.documentElement.dataset.contrast === "high";
}

export function setHighContrast(high) {
  write(CONTRAST_KEY, high ? "high" : "default");
  setContrastAttribute(high);
}

function setContrastAttribute(high) {
  document.documentElement.dataset.contrast = high ? "high" : "default";
}

// ---- Storage ----
// localStorage can throw when it's blocked (privacy settings, some private
// windows). Then the setting still applies now; it just isn't remembered.

function read(key) {
  try {
    return localStorage.getItem(key);
  } catch {
    return null;
  }
}

function write(key, value) {
  try {
    localStorage.setItem(key, value);
  } catch {
    // blocked storage: nothing else to do, see above
  }
}
