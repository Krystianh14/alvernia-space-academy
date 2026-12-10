import { describe, expect, test } from "vitest";
import {
  cropDimensions,
  formatExpeditionDate,
  normalizeName,
  portraitPixels,
  validName,
} from "./passport-data";

describe("passport personalization", () => {
  test("normalizes names and keeps Polish characters", () => {
    expect(normalizeName("  Łucja   Z\u0307ółć  ")).toBe("Łucja Żółć");
    expect(validName("Łucja Żółć")).toBe(true);
    expect(validName("test\nname")).toBe(false);
  });

  test("formats only existing civil dates", () => {
    expect(formatExpeditionDate("2028-02-29")).toBe("29.02.2028");
    expect(formatExpeditionDate("2027-02-29")).toBe("");
  });

  test("keeps the portrait covered at both extremes of each crop axis", () => {
    for (const [width, height] of [
      [1200, 800],
      [800, 1200],
    ]) {
      for (const value of [-100, 100]) {
        const { x, y, w, h } = cropDimensions(width, height, {
          x: value,
          y: value,
          zoom: 2,
        });
        expect(x).toBeLessThanOrEqual(0);
        expect(y).toBeLessThanOrEqual(0);
        expect(x + w).toBeGreaterThanOrEqual(portraitPixels.width);
        expect(y + h).toBeGreaterThanOrEqual(portraitPixels.height);
      }
    }
  });
});
