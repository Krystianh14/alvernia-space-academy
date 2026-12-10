import { describe, expect, test } from "vitest";
import {
  calculateTickets,
  changeTicketQuantity,
  getTicketGroups,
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
          id: "regular",
          count: 2,
          unitPriceGrosz: 4900,
          subtotalGrosz: 9800,
        },
        {
          id: "school",
          count: 1,
          unitPriceGrosz: 3900,
          subtotalGrosz: 3900,
        },
        { id: "student", count: 1, unitPriceGrosz: 3900, subtotalGrosz: 3900 },
      ],
    });
  });

  test("uses the published FILMWORLD tariffs and statutory free entry", () => {
    expect(
      calculateTickets("filmworld", "2027-02-28", {
        regular: 1,
        school: 1,
        "child-0-3": 1,
      }),
    ).toMatchObject({
      status: "estimate",
      participantCount: 3,
      totalGrosz: 14800,
      lines: expect.arrayContaining([
        expect.objectContaining({
          id: "child-0-3",
          count: 1,
          unitPriceGrosz: 0,
          subtotalGrosz: 0,
        }),
      ]),
    });
  });

  test("uses each package tariff and the selected day", () => {
    expect(
      calculateTickets("filmworldAndCinema", "2027-01-18", {
        regular: 1,
        school: 1,
      }),
    ).toMatchObject({ status: "estimate", totalGrosz: 20800 });
    expect(
      calculateTickets("marsAndCinema", "2027-01-20", {
        regular: 1,
        student: 1,
      }),
    ).toMatchObject({ status: "estimate", totalGrosz: 26800 });
    expect(
      calculateTickets("allAttractions", "2027-01-23", {
        family: 1,
        "child-0-3": 1,
      }),
    ).toMatchObject({
      status: "estimate",
      totalGrosz: 62800,
      participantCount: 5,
    });
    expect(
      calculateTickets("marsAndCinema", "2027-01-20", {
        regular: 1,
        "child-0-3": 1,
      }),
    ).toMatchObject({ status: "ineligible-participants" });
    expect(
      calculateTickets("allAttractions", "2027-01-25", { group: 14 }),
    ).toMatchObject({ status: "group-minimum" });
    expect(
      calculateTickets("allAttractions", "2027-01-25", { group: 15 }),
    ).toMatchObject({ status: "estimate", totalGrosz: 208500 });
  });

  test("rejects known ineligible children, invalid quantities and children without a guardian", () => {
    expect(
      calculateTickets("cinema", "2027-01-18", {
        regular: 1,
        "child-0-3": 1,
      }),
    ).toMatchObject({
      status: "ineligible-participants",
      participantCount: 1,
    });
    expect(
      calculateTickets("cinema", "2027-01-18", { regular: -1 }).status,
    ).toBe("ineligible-participants");
    expect(
      calculateTickets("filmworld", "2027-01-18", { "child-0-3": 1 }).status,
    ).toBe("needs-child-guardian");
  });

  test("clears forbidden counters when changing the package and keeps eligible counters", () => {
    const state: TicketSelection = {
      product: "filmworld",
      counts: { regular: 1, student: 1, "child-0-3": 2 },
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
      "child-0-3",
    );
    expect(state.counts["child-0-3"]).toBe(2);
  });

  test("uses a family as one sale unit and the group rate per person", () => {
    const monday = calculateTickets("marsAndCinema", "2027-01-18", {
      family: 2,
      group: 15,
      student: 1,
    });
    const friday = calculateTickets("marsAndCinema", "2027-01-22", {
      family: 2,
      group: 15,
      student: 1,
    });
    expect(monday).toMatchObject({
      status: "estimate",
      participantCount: 24,
      totalGrosz: 278600,
      lines: [
        { id: "student", count: 1, unitPriceGrosz: 12900 },
        { id: "family", count: 2, unitPriceGrosz: 43600, subtotalGrosz: 87200 },
        {
          id: "group",
          count: 15,
          unitPriceGrosz: 11900,
          subtotalGrosz: 178500,
        },
      ],
    });
    expect(friday).toMatchObject({
      status: "estimate",
      participantCount: 24,
      totalGrosz: 322600,
    });
  });

  test("limits special tickets by package and child fares by date", () => {
    expect(getTicketGroups("cinema", "2027-01-23").map(({ id }) => id)).toEqual(
      ["regular", "school", "student", "pension", "disability"],
    );
    const state: TicketSelection = {
      product: "allAttractions",
      counts: { family: 1, "child-0-3": 1 },
      removedParticipants: 0,
    };
    expect(
      selectTicketProduct(state, "allAttractions", "2027-01-24"),
    ).toMatchObject({
      counts: { family: 1 },
      removedParticipants: 1,
    });
    expect(
      selectTicketProduct(state, "cinema", "2027-01-23").removedParticipants,
    ).toBe(5);
    expect(
      changeTicketQuantity(state, "child-0-3", 1, "2027-01-23").counts[
        "child-0-3"
      ],
    ).toBe(2);
    const group = changeTicketQuantity(state, "group", 1);
    expect(group.counts.group).toBe(15);
    expect(changeTicketQuantity(group, "group", -1).counts.group).toBe(0);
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
