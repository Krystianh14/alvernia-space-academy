import { describe, expect, test } from "vitest";
import {
  calculateTickets,
  getVisitWeekday,
  selectTicketProduct,
  type TicketSelection,
} from "./ticket-calculator";

describe("ticket calculator", () => {
  test("adds the regular and reduced tariffs in grosz", () => {
    expect(
      calculateTickets("cinema", "2027-01-18", {
        regular: 2,
        school: 1,
        student: 1,
      }),
    ).toMatchObject({
      status: "estimate",
      participantCount: 4,
      totalGrosz: 17600,
      lines: [
        {
          tier: "regular",
          count: 2,
          unitPriceGrosz: 4900,
          subtotalGrosz: 9800,
        },
        {
          tier: "reduced",
          count: 2,
          unitPriceGrosz: 3900,
          subtotalGrosz: 7800,
        },
      ],
    });
  });

  test("uses the published FILMWORLD tariffs and statutory free entry", () => {
    expect(
      calculateTickets("filmworld", "2027-02-28", {
        regular: 1,
        school: 1,
        "under-three": 1,
      }),
    ).toMatchObject({
      status: "estimate",
      participantCount: 3,
      totalGrosz: 14800,
      lines: expect.arrayContaining([
        { tier: "free", count: 1, unitPriceGrosz: 0, subtotalGrosz: 0 },
      ]),
    });
  });

  test("reports Mars reference rates by weekday without assigning them to a tariff", () => {
    const monday = calculateTickets("marsAndCinema", "2027-01-18", {
      regular: 1,
    });
    const friday = calculateTickets("marsAndCinema", "2027-01-22", {
      student: 1,
    });

    expect(monday).toMatchObject({
      status: "missing-rate",
      referenceRates: [{ amountGrosz: 13900, tier: "unspecified" }],
    });
    expect(friday).toMatchObject({
      status: "missing-rate",
      referenceRates: [{ amountGrosz: 15900, tier: "unspecified" }],
    });
    expect(monday).not.toHaveProperty("totalGrosz");
    expect(friday).not.toHaveProperty("totalGrosz");
  });

  test("leaves unpriced packages unpriced, with no FLEX or individual prices substituted", () => {
    for (const product of ["allAttractions", "filmworldAndCinema"] as const) {
      expect(
        calculateTickets(product, "2027-01-18", { regular: 1, school: 1 }),
      ).toEqual({
        status: "missing-rate",
        participantCount: 2,
        referenceRates: [],
      });
    }
  });

  test("rejects known ineligible children, invalid quantities and unaccompanied groups", () => {
    expect(
      calculateTickets("cinema", "2027-01-18", {
        regular: 1,
        "under-three": 1,
      }),
    ).toMatchObject({
      status: "ineligible-participants",
      participantCount: 1,
    });
    expect(
      calculateTickets("cinema", "2027-01-18", { regular: -1 }).status,
    ).toBe("ineligible-participants");
    expect(
      calculateTickets("filmworld", "2027-01-18", { "under-three": 1 }).status,
    ).toBe("needs-child-guardian");
    expect(
      calculateTickets("filmworld", "2027-01-18", {
        regular: 1,
        companion: 1,
        "companion-under-sixteen": 1,
      }).status,
    ).toBe("unpaired-companions");
  });

  test("clears forbidden counters when changing the package and keeps eligible counters", () => {
    const state: TicketSelection = {
      product: "filmworld",
      counts: { regular: 1, student: 1, "under-three": 2 },
      removedParticipants: 0,
    };
    const next = selectTicketProduct(state, "cinema");
    expect(next).toEqual({
      product: "cinema",
      counts: { regular: 1, student: 1 },
      removedParticipants: 2,
    });
    expect(
      calculateTickets(next.product, "2027-01-18", next.counts),
    ).toMatchObject({
      status: "estimate",
      participantCount: 2,
      totalGrosz: 8800,
    });
    expect(selectTicketProduct(next, "filmworld").counts).not.toHaveProperty(
      "under-three",
    );
    expect(state.counts["under-three"]).toBe(2);
  });

  test("validates the full campaign date range and rejects invalid civil dates", () => {
    expect(getVisitWeekday("2027-01-18")).toBe(1);
    expect(getVisitWeekday("2027-01-22")).toBe(5);
    expect(getVisitWeekday("2027-02-28")).toBe(7);
    for (const date of [
      "2027-01-17",
      "2027-02-29",
      "2027-03-01",
      "2027-1-18",
    ]) {
      expect(getVisitWeekday(date)).toBeNull();
      expect(calculateTickets("cinema", date, { regular: 1 }).status).toBe(
        "invalid-date",
      );
    }
    expect(calculateTickets("cinema", "", { regular: 1 }).status).toBe(
      "choose-date",
    );
    expect(
      calculateTickets("cinema", "2027-01-18", { regular: 0 }).status,
    ).toBe("no-participants");
  });
});
