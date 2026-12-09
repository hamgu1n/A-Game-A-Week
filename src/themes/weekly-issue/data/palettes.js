// Palette names, numbered 1–5 as in the design spec.
// Each name must match a [data-palette="..."] block in styles/palettes.css.
export const PALETTES = [
  "burgundy-velvet", // 1
  "americana", // 2
  "lime-teal", // 3
  "republic-tea-house", // 4
  "neon-ink", // 5
];

// Week 1 starts the rotation here; later weeks walk forward through PALETTES.
const FIRST_WEEK_INDEX = PALETTES.indexOf("neon-ink");

// Which palette a week gets by default. Rotation: week 1 → palette 5,
// week 2 → palette 1, then 2, 3, 4, 5, 1, ... forever.
export function paletteForWeek(week) {
  if (!Number.isInteger(week) || week < 1) {
    throw new RangeError(`Expected a positive whole number (${week})`);
  }

  // week - 1 = weeks since week 1 (0, 1, 2, ...). It can't be negative after
  // the check above, so % always lands on a valid index.
  return PALETTES[(FIRST_WEEK_INDEX + week - 1) % PALETTES.length];
}

// The palette a game actually uses: its own override if set, else the rotation.
export function paletteFor(game) {
  return game.palette ?? paletteForWeek(game.week);
}

// Released games, newest first (the homepage hero shows the first one).
// Only this theme uses it, so it lives here rather than in src/data/games.js.
export function gamesNewestFirst(games) {
  return games.filter((g) => g.status === "released").sort((a, b) => b.week - a.week);
}
