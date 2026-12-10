// Site-wide settings that aren't styling.
export const SITE_NAME = "hamguin.click";
export const GITHUB_USERNAME = "hamgu1n";
export const GITHUB_URL = `https://github.com/${GITHUB_USERNAME}`;
export const COPYRIGHT_YEAR = 2026;

// Dev-only pages (the component guide): shown on your dev server and on
// Vercel preview deployments, never on the live site.
//
// Vercel sets VITE_VERCEL_ENV during its builds ("production", "preview" or
// "development"). Vite replaces import.meta.env.* with the literal value at
// build time, so in a production build this is the constant false and the
// bundler leaves the guide's code out of the site entirely.
//
// It fails closed: if the variable were ever missing, the guide would be
// hidden, not exposed.
export const SHOW_DEV_PAGES = import.meta.env.DEV || import.meta.env.VITE_VERCEL_ENV === "preview";
