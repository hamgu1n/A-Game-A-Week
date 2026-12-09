// Palette names, numbered 1–5 as in the design spec.
// Each name must match a [data-palette="..."] block in styles/palettes.css.
export const PALETTES = [
  "burgundy-velvet", // 0
  "americana", // 1
  "lime-teal", // 2
  "republic-tea-house", // 3
  "neon-ink", // 4
];

// Which palette a week gets by default. Rotation: week 1 → palette 5,
// week 2 → palette 1, then 2, 3, 4, 5, 1, ... forever.
// TODO: yours to write, test-first. See palettes.test.js.
// eslint-disable-next-line no-unused-vars
export function paletteForWeek(week) {
  if (week < 1 || !Number.isInteger(week)) {
    throw new RangeError(`Expected a positive whole number (${week})`);
  }

  return PALETTES[(week + PALETTES.length - 2) % PALETTES.length];
}

// The palette a game actually uses: its own override if set, else the rotation.
export function paletteFor(game) {
  return game.palette ?? paletteForWeek(game.week);
}
