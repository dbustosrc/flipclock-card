// @vitest-environment happy-dom

import { afterEach, describe, expect, it, vi } from "vitest";
import { FlipClockCard } from "../src/flipclock-card";

afterEach(() => {
  document.body.replaceChildren();
  vi.useRealTimers();
});

describe("FlipClockCard lifecycle", () => {
  it("recalculates the wall clock at the next exact boundary", async () => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date(2026, 7, 8, 23, 59, 58, 200));

    const card = new FlipClockCard();
    document.body.append(card);
    card.setConfig({
      type: "custom:flipclock-card",
      time: { face: "TwentyFourHourClock", showSeconds: true },
    });
    await card.updateComplete;

    expect(readAccessibleTime(card)).toBe("23:59:58");

    await vi.advanceTimersByTimeAsync(820);
    await card.updateComplete;

    expect(readAccessibleTime(card)).toBe("23:59:59");
  });

  it("does not create timers when Home Assistant state is assigned repeatedly", async () => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date(2026, 7, 8, 12, 0, 0, 0));

    const card = new FlipClockCard();
    document.body.append(card);
    card.setConfig({
      type: "custom:flipclock-card",
      time: { showSeconds: false },
    });
    await card.updateComplete;

    const timerCount = vi.getTimerCount();
    for (let index = 0; index < 1_000; index += 1) {
      card.hass = { language: "es", locale: { language: "es" } };
    }

    expect(vi.getTimerCount()).toBe(timerCount);
    expect(timerCount).toBe(1);
  });

  it("cancels its scheduler when disconnected", async () => {
    vi.useFakeTimers();

    const card = new FlipClockCard();
    document.body.append(card);
    card.setConfig({ type: "custom:flipclock-card" });
    await card.updateComplete;
    expect(vi.getTimerCount()).toBe(1);

    card.remove();
    expect(vi.getTimerCount()).toBe(0);
  });
});

function readAccessibleTime(card: FlipClockCard): string | null {
  return card.shadowRoot
    ?.querySelector<HTMLElement>('[role="timer"]')
    ?.getAttribute("aria-label") ?? null;
}
