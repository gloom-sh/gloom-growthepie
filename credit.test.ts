import { describe, expect, test } from "bun:test";
import { creditLines, placeCredit } from "./credit";
import { GROWTHEPIE_CREDIT } from "./types";

const letters = (text: string) => text.replaceAll(" ", "");

describe("credit", () => {
  test("is the attribution growthepie's terms ask for", () => {
    expect(GROWTHEPIE_CREDIT).toBe("Source: growthepie, https://www.growthepie.com");
  });

  test("wraps without losing a character at any width", () => {
    for (let width = 1; width <= 60; width += 1) {
      const lines = creditLines(width);
      expect(letters(lines.join(""))).toBe(letters(GROWTHEPIE_CREDIT));
      expect(Math.max(...lines.map((line) => line.length))).toBeLessThanOrEqual(width);
    }
    expect(creditLines(46)).toEqual([GROWTHEPIE_CREDIT]);
    expect(creditLines(38)).toEqual(["Source: growthepie,", "https://www.growthepie.com"]);
    expect(creditLines(19)).toEqual(["Source: growthepie,", "https://www.", "growthepie.com"]);
  });

  test("takes the footer only where the whole credit fits beside a warning", () => {
    expect(placeCredit(69, 20)).toEqual({ inFooter: true, lines: [], inset: 0 });
    expect(placeCredit(68, 20)).toEqual({ inFooter: false, lines: [GROWTHEPIE_CREDIT], inset: 1 });
  });

  test("fits the smallest bodies Gloom gives a pane: a 15 by 6 floating one and a 20 by 5 docked one", () => {
    for (const [width, height] of [[13, 4], [18, 3]] as const) {
      const { lines } = placeCredit(width, height);
      expect(letters(lines.join(""))).toBe(letters(GROWTHEPIE_CREDIT));
      expect(lines.length).toBeLessThanOrEqual(height);
    }
  });
});
