import { describe, expect, it } from "vitest";
import { GAMES, gamesNewestFirst, getGameBySlug } from "./games";
import { PALETTES } from "./palettes";

// These guard the data file itself, so a typo in a new entry fails the
// tests instead of breaking the live site.
describe("GAMES data", () => {
  it("has at least one game (the homepage hero needs one)", () => {
    expect(GAMES.length).toBeGreaterThan(0);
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

  it("gives every game a Page to render", () => {
    for (const game of GAMES) {
      expect(game.Page, game.slug).toBeDefined();
    }
  });

  it("only overrides with palettes that exist", () => {
    for (const game of GAMES) {
      if (game.palette !== undefined) {
        expect(PALETTES).toContain(game.palette);
      }
    }
  });
});

describe("gamesNewestFirst", () => {
  it("sorts by week, newest first, without changing GAMES", () => {
    const before = [...GAMES];
    const sorted = gamesNewestFirst();
    for (let i = 1; i < sorted.length; i++) {
      expect(sorted[i - 1].week).toBeGreaterThan(sorted[i].week);
    }
    expect(GAMES).toEqual(before);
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
