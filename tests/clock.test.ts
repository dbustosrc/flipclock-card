import { describe, expect, it } from "vitest";
import {
  getClockParts,
  getNextBoundaryDelay,
  normalizeConfig,
  shouldAnimateGap,
} from "../src/clock";

describe("getClockParts", () => {
  it("formats a 24-hour clock with seconds", () => {
    const date = new Date(2026, 7, 8, 23, 7, 4);
    expect(getClockParts(date, "TwentyFourHourClock", true)).toEqual({
      hours: "23",
      minutes: "07",
      seconds: "04",
      period: undefined,
    });
  });

  it("formats midnight and noon in 12-hour mode", () => {
    expect(
      getClockParts(new Date(2026, 7, 8, 0, 5, 0), "TwelveHourClock", false),
    ).toMatchObject({ hours: "12", minutes: "05", period: "AM" });
    expect(
      getClockParts(new Date(2026, 7, 8, 12, 5, 0), "TwelveHourClock", false),
    ).toMatchObject({ hours: "12", minutes: "05", period: "PM" });
  });
});

describe("scheduler", () => {
  it("targets the next exact minute with a small safety offset", () => {
    expect(getNextBoundaryDelay(12_345, false)).toBe(47_670);
    expect(getNextBoundaryDelay(60_000, false)).toBe(60_015);
  });

  it("targets the next exact second when seconds are visible", () => {
    expect(getNextBoundaryDelay(12_345, true)).toBe(670);
  });

  it("animates normal ticks but snaps after a long suspension", () => {
    expect(shouldAnimateGap(60_020, false)).toBe(true);
    expect(shouldAnimateGap(180_000, false)).toBe(false);
    expect(shouldAnimateGap(1_010, true)).toBe(true);
    expect(shouldAnimateGap(5_000, true)).toBe(false);
  });
});

describe("normalizeConfig", () => {
  it("keeps the original card defaults and normalizes timezones", () => {
    const config = normalizeConfig({
      type: "custom:flipclock-card",
      timezones: ["America/New_York", { id: "Europe/Madrid", title: "Madrid" }],
    });

    expect(config.time).toEqual({
      face: "TwentyFourHourClock",
      showSeconds: false,
    });
    expect(config.date.hidden).toBe(false);
    expect(config.timezones).toEqual([
      { id: "America/New_York", title: "America/New_York" },
      { id: "Europe/Madrid", title: "Madrid" },
    ]);
  });

  it("rejects unsupported faces", () => {
    expect(() =>
      normalizeConfig({
        type: "custom:flipclock-card",
        time: { face: "Unsupported" as never },
      }),
    ).toThrow("Unsupported clock face");
  });
});
