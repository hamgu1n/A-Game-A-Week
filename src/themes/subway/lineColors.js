// The nine decorative line colours, in cycle order. Each name matches a
// --line-<name> and --line-<name>-text token in styles/tokens.css.
export const LINE_NAMES = [
  "red",
  "green",
  "purple",
  "blue",
  "orange",
  "lime",
  "brown",
  "yellow",
  "grey",
];

// Week 1 → red, week 2 → green, ... week 10 → red again.
export function lineForWeek(week) {
  if (!Number.isInteger(week) || week < 1) {
    throw new RangeError(`Expected a positive whole number (${week})`);
  }
  return LINE_NAMES[(week - 1) % LINE_NAMES.length];
}
