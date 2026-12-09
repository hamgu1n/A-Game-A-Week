import { describe, expect, it } from "vitest";
import { GAMES, getGameBySlug } from "./games";
import { parseDate } from "./schedule";

// These guard the data file itself, so a typo in a new entry fails the
// tests instead of breaking the live site.
describe("GAMES data", () => {
  it("has at least one released game (the homepage hero needs one)", () => {
    expect(GAMES.some((g) => g.status === "released")).toBe(true);
  });

  it("has unique weeks and slugs", () => {
    const weeks = GAMES.map((g) => g.week);
    const slugs = GAMES.map((g) => g.slug);
    expect(new Set(weeks).size).toBe(weeks.length);
    expect(new Set(slugs).size).toBe(slugs.length);
  });

  it("has URL-safe slugs", () => {
    for (const game of GAMES) {
      expect(game.slug).toMatch(/^[a-z0-9]+(-[a-z0-9]+)*$/);
    }
  });

  it("uses a known status", () => {
    for (const game of GAMES) {
      expect(["released", "upcoming"], game.slug).toContain(game.status);
    }
  });

  it("gives every released game a Page to render", () => {
    for (const game of GAMES.filter((g) => g.status === "released")) {
      expect(game.Page, game.slug).toBeDefined();
    }
  });

  it("has valid release dates that go up with the week number", () => {
    const sorted = [...GAMES].sort((a, b) => a.week - b.week);
    for (let i = 1; i < sorted.length; i++) {
      expect(parseDate(sorted[i].releaseDate) > parseDate(sorted[i - 1].releaseDate)).toBe(true);
    }
  });
});

describe("getGameBySlug", () => {
  it("finds a game by slug", () => {
    expect(getGameBySlug(GAMES[0].slug)).toBe(GAMES[0]);
  });

  it("returns undefined for an unknown slug", () => {
    expect(getGameBySlug("no-such-game")).toBeUndefined();
  });
});
