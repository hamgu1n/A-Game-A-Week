import { describe, expect, it } from "vitest";
import { PALETTES, paletteFor, paletteForWeek } from "./palettes";

describe("paletteForWeek", () => {
  it("starts the rotation at palette 5 in week 1", () => {
    expect(paletteForWeek(1)).toBe("neon-ink");
  });

  it("continues with palettes 1 to 4 in weeks 2 to 5", () => {
    expect(paletteForWeek(2)).toBe("burgundy-velvet");
    expect(paletteForWeek(3)).toBe("americana");
    expect(paletteForWeek(4)).toBe("lime-teal");
    expect(paletteForWeek(5)).toBe("republic-tea-house");
  });

  it("wraps around every five weeks", () => {
    expect(paletteForWeek(6)).toBe("neon-ink");
    expect(paletteForWeek(7)).toBe("burgundy-velvet");
    expect(paletteForWeek(52)).toBe(paletteForWeek(2));
  });

  it("always returns a known palette", () => {
    for (let week = 1; week <= 100; week++) {
      expect(PALETTES).toContain(paletteForWeek(week));
    }
  });

  it("rejects weeks that don't exist", () => {
    expect(() => paletteForWeek(0)).toThrow(RangeError);
    expect(() => paletteForWeek(-3)).toThrow(RangeError);
    expect(() => paletteForWeek(1.5)).toThrow(RangeError);
  });
});

describe("paletteFor", () => {
  it("uses the game's own palette when it has one", () => {
    expect(paletteFor({ week: 1, palette: "americana" })).toBe("americana");
  });

  it("falls back to the weekly rotation", () => {
    expect(paletteFor({ week: 2 })).toBe("burgundy-velvet");
  });
});

describe("palette overrides in the shared games data", () => {
  it("only uses palettes that exist", async () => {
    const { GAMES } = await import("../../../data/games");
    for (const game of GAMES) {
      if (game.palette !== undefined) expect(PALETTES).toContain(game.palette);
    }
  });
});
