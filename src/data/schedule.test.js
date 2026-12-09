import { describe, expect, it } from "vitest";
import { currentGame, daysBetween, etaLabel, parseDate, upcomingGames } from "./schedule";

describe("parseDate", () => {
  it("gives local midnight on the right day", () => {
    const d = parseDate("2026-12-14");
    expect([d.getFullYear(), d.getMonth(), d.getDate(), d.getHours()]).toEqual([2026, 11, 14, 0]);
  });

  it("rejects anything that isn't YYYY-MM-DD", () => {
    expect(() => parseDate("12/14/2026")).toThrow();
    expect(() => parseDate("")).toThrow();
  });
});

describe("daysBetween", () => {
  it("counts whole days, ignoring the time of day", () => {
    expect(daysBetween(new Date(2026, 11, 9, 23, 59), new Date(2026, 11, 10, 0, 1))).toBe(1);
  });

  it("crosses a daylight-saving change without fractions", () => {
    // US clocks go back on 2026-11-01, so that day has 25 hours.
    expect(daysBetween(new Date(2026, 9, 31), new Date(2026, 10, 2))).toBe(2);
  });

  it("is negative when the second date is earlier", () => {
    expect(daysBetween(new Date(2026, 11, 10), new Date(2026, 11, 7))).toBe(-3);
  });
});

describe("etaLabel", () => {
  const today = new Date(2026, 11, 9); // Wed 9 Dec 2026

  it.each([
    ["2026-12-10", "1 DAY"],
    ["2026-12-14", "5 DAYS"],
    ["2026-12-22", "13 DAYS"],
    ["2026-12-23", "2 WKS"],
    ["2027-01-04", "4 WKS"],
    ["2026-12-09", "DELAYED"],
    ["2026-12-01", "DELAYED"],
  ])("%s → %s", (date, label) => {
    expect(etaLabel(date, today)).toBe(label);
  });
});

const games = [
  { week: 3, status: "upcoming" },
  { week: 1, status: "released" },
  { week: 2, status: "released" },
  { week: 4, status: "upcoming" },
];

describe("currentGame", () => {
  it("picks the newest released game", () => {
    expect(currentGame(games).week).toBe(2);
  });

  it("is undefined when nothing is released", () => {
    expect(currentGame([{ week: 1, status: "upcoming" }])).toBeUndefined();
  });
});

describe("upcomingGames", () => {
  it("lists upcoming games soonest first, without reordering the input", () => {
    const before = games.map((g) => g.week);
    expect(upcomingGames(games).map((g) => g.week)).toEqual([3, 4]);
    expect(games.map((g) => g.week)).toEqual(before);
  });
});
