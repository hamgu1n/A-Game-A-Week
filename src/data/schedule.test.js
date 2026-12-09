import { describe, expect, it } from "vitest";
import {
  currentGame,
  daysBetween,
  etaLabel,
  formatDay,
  parseDate,
  tickerMessages,
  upcomingGames,
} from "./schedule";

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

describe("tickerMessages", () => {
  const today = new Date(2026, 11, 9);
  const schedule = [
    { week: 1, title: "One", status: "released", releaseDate: "2026-12-07" },
    { week: 2, title: "Two", status: "upcoming", releaseDate: "2026-12-14" },
    { week: 3, title: "Three", status: "upcoming", releaseDate: "2026-12-21" },
    { week: 4, title: "Four", status: "upcoming", releaseDate: "2026-12-28" },
    { week: 5, title: "Five", status: "upcoming", releaseDate: "2027-01-04" },
  ];

  it("leads with the current game, then the next few releases", () => {
    expect(tickerMessages(schedule, today)).toEqual([
      "Now playing · Week 01 · One",
      "Week 02 · Two · in 5 days",
      "Week 03 · Three · in 12 days",
      "Week 04 · Four · in 3 wks",
      "A new game every week",
    ]);
  });

  it("says when an upcoming game is late", () => {
    const late = [{ week: 2, title: "Two", status: "upcoming", releaseDate: "2026-12-01" }];
    expect(tickerMessages(late, today)).toContain("Week 02 · Two · delayed");
  });

  it("still has something to show with no games", () => {
    expect(tickerMessages([], today)).toEqual(["A new game every week"]);
  });
});

describe("formatDay", () => {
  it("formats a release date for display", () => {
    expect(formatDay("2026-12-14")).toBe("Mon, Dec 14");
  });
});
