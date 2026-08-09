// @vitest-environment happy-dom

import { afterEach, describe, expect, it } from "vitest";
import { FlipClockDigit } from "../src/flip-digit";

afterEach(() => {
  document.body.replaceChildren();
});

describe("FlipClockDigit", () => {
  it("renders both clipped halves with the current value", async () => {
    const digit = new FlipClockDigit();
    digit.value = "8";
    document.body.append(digit);
    await digit.updateComplete;

    const values = [...digit.shadowRoot!.querySelectorAll(".value")].map(
      (element) => element.textContent,
    );

    expect(values).toEqual(["8", "8"]);
  });

  it("sizes the full glyph relative to each half instead of its font size", () => {
    const cssText = FlipClockDigit.elementStyles
      .map((style) =>
        "cssText" in style
          ? style.cssText
          : [...style.cssRules].map((rule) => rule.cssText).join("\n"),
      )
      .join("\n")
      .replace(/\/\*[\s\S]*?\*\//g, "")
      .replace(/\s+/g, "");

    expect(cssText).toContain(".value{position:absolute;left:0;display:flex;width:100%;height:200%");
  });

  it("keeps the new lower face underneath a temporary previous-value hold", async () => {
    const digit = new FlipClockDigit();
    digit.shouldAnimate = false;
    digit.value = "1";
    document.body.append(digit);
    await digit.updateComplete;

    digit.shouldAnimate = true;
    digit.value = "2";
    await digit.updateComplete;

    const root = digit.shadowRoot!;
    expect(root.querySelector(".top:not(.flip-top) .value")?.textContent).toBe("2");
    expect(
      root.querySelector(".bottom:not(.flip-bottom):not(.hold-bottom) .value")?.textContent,
    ).toBe("2");
    expect(root.querySelector(".hold-bottom .value")?.textContent).toBe("1");
    expect(root.querySelector(".flip-top .value")?.textContent).toBe("1");
    expect(root.querySelector(".flip-bottom .value")?.textContent).toBe("2");
  });

  it("lands the lower face directly without a final overshoot", () => {
    const cssText = FlipClockDigit.elementStyles
      .map((style) =>
        "cssText" in style
          ? style.cssText
          : [...style.cssRules].map((rule) => rule.cssText).join("\n"),
      )
      .join("\n");

    expect(cssText).not.toContain("rotateX(-3.5deg)");
    expect(cssText).toMatch(
      /@keyframes fold-down[\s\S]*100%\s*{\s*transform:\s*rotateX\(0deg\)/,
    );
  });
});
