// Release-schedule helpers. Every function takes `today` as an argument
// instead of calling new Date() itself, so tests can pick any date.
import { twoDigits } from "../lib/format";

const ISO_DATE = /^(\d{4})-(\d{2})-(\d{2})$/;

// "2026-12-14" → a Date at local midnight on that day.
// new Date("2026-12-14") would be midnight UTC, which in New York is the
// evening of Dec 13, so the ETA would be off by a day.
export function parseDate(iso) {
  const match = ISO_DATE.exec(iso);
  if (!match) {
    throw new Error(`Expected a date like 2026-12-14, got "${iso}"`);
  }
  const [, year, month, day] = match.map(Number);
  return new Date(year, month - 1, day); // months count from 0 in JS Dates
}

// "2026-12-14" → "Mon, Dec 14"
export function formatDay(iso) {
  return parseDate(iso).toLocaleDateString("en-US", {
    weekday: "short",
    month: "short",
    day: "numeric",
  });
}

// Whole calendar days from one date to another (negative if `to` is earlier).
// Converting both to UTC midnight first means daylight-saving changes
// (days with 23 or 25 hours) can't produce a fraction.
export function daysBetween(from, to) {
  const MS_PER_DAY = 24 * 60 * 60 * 1000;
  const utc = (d) => Date.UTC(d.getFullYear(), d.getMonth(), d.getDate());
  return Math.round((utc(to) - utc(from)) / MS_PER_DAY);
}

// Countdown-clock text for an upcoming release.
export function etaLabel(releaseDate, today) {
  const days = daysBetween(today, parseDate(releaseDate));
  if (days <= 0) return "DELAYED"; // still "upcoming" but its date has passed
  if (days === 1) return "1 DAY";
  if (days < 14) return `${days} DAYS`;
  return `${Math.round(days / 7)} WKS`;
}

// The newest playable game, or undefined if nothing is released yet.
export function currentGame(games) {
  return games
    .filter((g) => g.status === "released")
    .reduce((newest, g) => (!newest || g.week > newest.week ? g : newest), undefined);
}

// Upcoming games, soonest first.
export function upcomingGames(games) {
  return games.filter((g) => g.status === "upcoming").sort((a, b) => a.week - b.week);
}

// Lines for the bottom ticker: what's playing now and what's coming next.
export function tickerMessages(games, today, { upcomingCount = 3 } = {}) {
  const current = currentGame(games);
  const messages = [];

  if (current) {
    messages.push(`Now playing · Week ${twoDigits(current.week)} · ${current.title}`);
  }

  for (const game of upcomingGames(games).slice(0, upcomingCount)) {
    const eta = etaLabel(game.releaseDate, today);
    const when = eta === "DELAYED" ? "delayed" : `in ${eta.toLowerCase()}`;
    messages.push(`Week ${twoDigits(game.week)} · ${game.title} · ${when}`);
  }

  messages.push("A new game every week");
  return messages;
}
