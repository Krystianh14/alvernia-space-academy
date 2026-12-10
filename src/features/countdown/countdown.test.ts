import { afterEach, describe, expect, test, vi } from "vitest";
import { campaignTiming } from "@/data/offer";
import {
  createCampaignCountdown,
  formatDays,
  subscribeToClock,
} from "./countdown";

const daysUntilStart = createCampaignCountdown(
  campaignTiming.startDate,
  campaignTiming.timeZone,
);

afterEach(() => {
  vi.useRealTimers();
});

describe("campaign countdown in Europe/Warsaw", () => {
  test.each([
    ["2027-01-13T10:00:00Z", 5],
    ["2027-01-16T22:59:59Z", 2],
    ["2027-01-17T22:59:59Z", 1],
    ["2027-01-17T23:00:00Z", 0],
    ["2027-01-18T16:00:00Z", 0],
    ["2027-02-01T10:00:00Z", 0],
  ] as const)("returns the right number of days at %s", (instant, expected) => {
    expect(daysUntilStart(new Date(instant))).toBe(expected);
  });

  test("uses Polish singular and plural", () => {
    expect([1, 2, 5].map(formatDays)).toEqual(["1 dzień", "2 dni", "5 dni"]);
  });

  test("notifies at midnight without reloading and stops after cleanup", () => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date("2027-01-17T22:59:59Z"));
    const onChange = vi.fn(() => daysUntilStart(new Date()));
    const stop = subscribeToClock(onChange);

    vi.advanceTimersByTime(999);
    expect(onChange).not.toHaveBeenCalled();
    vi.advanceTimersByTime(1);
    expect(onChange).toHaveReturnedWith(0);

    stop();
    vi.advanceTimersByTime(60_000);
    document.dispatchEvent(new Event("visibilitychange"));
    expect(onChange).toHaveBeenCalledTimes(1);
  });

  test("counts calendar days over the 23-hour spring transition", () => {
    const untilMarch29 = createCampaignCountdown("2027-03-29", "Europe/Warsaw");
    expect(untilMarch29(new Date("2027-03-27T23:00:00Z"))).toBe(1);
    expect(untilMarch29(new Date("2027-03-28T22:00:00Z"))).toBe(0);
  });
});
