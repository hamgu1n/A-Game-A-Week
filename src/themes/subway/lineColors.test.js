import { describe, expect, it } from "vitest";
import { LINE_NAMES, lineForWeek } from "./lineColors";

describe("lineForWeek", () => {
  it("starts at red and walks the cycle in order", () => {
    expect(lineForWeek(1)).toBe("red");
    expect(lineForWeek(2)).toBe("green");
    expect(lineForWeek(9)).toBe("grey");
  });

  it("wraps after nine weeks", () => {
    expect(lineForWeek(10)).toBe("red");
    expect(lineForWeek(18)).toBe("grey");
  });

  it("always returns a known line", () => {
    for (let week = 1; week <= 50; week++) {
      expect(LINE_NAMES).toContain(lineForWeek(week));
    }
  });

  it("rejects weeks that don't exist", () => {
    expect(() => lineForWeek(0)).toThrow(RangeError);
    expect(() => lineForWeek(2.5)).toThrow(RangeError);
  });
});
