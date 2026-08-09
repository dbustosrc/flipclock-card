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
});
