// 1 → "01", 12 → "12". Used for week numbers and scores.
export function twoDigits(n) {
  return String(n).padStart(2, "0");
}
