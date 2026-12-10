import { describe, expect, test } from "vitest";
import { recommendVisit } from "./visit-planner";

describe("visit recommendations", () => {
  test("recommends cinema for a child who meets its minimum age", () => {
    const plan = recommendVisit({
      availableMinutes: 60,
      youngestAge: 3,
      interests: ["space"],
    });
    expect(plan).toMatchObject({
      productId: "cinema",
      durationMinutes: 30,
      needsAgeConfirmation: [],
      needsCompanion: ["cinema"],
    });
  });

  test("excludes every product containing cinema for a child under three", () => {
    expect(
      recommendVisit({
        availableMinutes: 180,
        youngestAge: 2,
        interests: ["space", "robots"],
      }),
    ).toBeNull();

    const plan = recommendVisit({
      availableMinutes: 180,
      youngestAge: 2,
      interests: ["space", "robots", "film"],
    });
    expect(plan).toMatchObject({
      productId: "filmworld",
      needsAgeConfirmation: ["filmworld"],
    });
  });

  test("requires two hours for the Mars package and flags the unknown minimum age", () => {
    expect(
      recommendVisit({
        availableMinutes: 119,
        youngestAge: 5,
        interests: ["robots"],
      }),
    ).toBeNull();
    const plan = recommendVisit({
      availableMinutes: 120,
      youngestAge: 5,
      interests: ["robots"],
    });
    expect(plan).toMatchObject({
      productId: "marsAndCinema",
      durationMinutes: 120,
      needsAgeConfirmation: ["mars"],
      hasTemporaryExhibition: true,
    });
    expect(plan?.steps.map(({ id }) => id)).toEqual(["cinema", "mars"]);
  });

  test("uses the documented order and duration for all three attractions", () => {
    const plan = recommendVisit({
      availableMinutes: 180,
      youngestAge: null,
      interests: ["space", "robots", "film"],
    });
    expect(plan).toMatchObject({
      productId: "allAttractions",
      durationMinutes: 180,
      matchingInterests: expect.arrayContaining(["space", "robots", "film"]),
      needsAgeConfirmation: [],
    });
    expect(plan?.steps.map(({ id }) => id)).toEqual([
      "mars",
      "cinema",
      "filmworld",
    ]);
  });

  test("uses only the indicative attraction durations when package duration is unverified", () => {
    const plan = recommendVisit({
      availableMinutes: 120,
      youngestAge: null,
      interests: ["space", "film"],
    });
    expect(plan).toMatchObject({
      productId: "filmworldAndCinema",
      durationMinutes: 105,
      durationIsAttractionsOnly: true,
    });
    expect(plan?.steps.map(({ id }) => id)).toEqual(["filmworld", "cinema"]);
  });

  test("returns no match instead of suggesting an unrelated attraction", () => {
    expect(
      recommendVisit({
        availableMinutes: 60,
        youngestAge: null,
        interests: ["film"],
      }),
    ).toBeNull();
    expect(
      recommendVisit({
        availableMinutes: 180,
        youngestAge: null,
        interests: [],
      }),
    ).toBeNull();
  });
});
