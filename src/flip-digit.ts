import { css, html, LitElement, unsafeCSS, type PropertyValues } from "lit";
import interTightFontUrl from "@fontsource-variable/inter-tight/files/inter-tight-latin-wght-normal.woff2?inline";

const interTightFontSource = unsafeCSS(interTightFontUrl);

export class FlipClockDigit extends LitElement {
  static override properties = {
    value: { type: String },
    shouldAnimate: { type: Boolean },
    _flipping: { state: true },
  };

  static override styles = css`
    @font-face {
      font-family: "FlipClock Inter Tight";
      src: url("${interTightFontSource}") format("woff2-variations");
      font-style: normal;
      font-weight: 100 900;
      font-display: block;
    }

    :host {
      display: inline-block;
      width: var(--flipclock-digit-width, 4.15em);
      height: var(--flipclock-digit-height, 5.8em);
      perspective: var(--flipclock-perspective, 22em);
      contain: layout paint style;
      -webkit-font-smoothing: antialiased;
    }

    .digit {
      position: relative;
      width: 100%;
      height: 100%;
      border-radius: var(--flipclock-face-radius, 0.52em);
      color: var(--flipclock-face-color, #d4d4d6);
      font-family: var(
        --flipclock-font-family,
        "FlipClock Inter Tight",
        "SF Pro Display",
        "Helvetica Neue",
        Arial,
        sans-serif
      );
      font-variant-numeric: tabular-nums;
      font-weight: var(--flipclock-font-weight, 610);
      transform-style: preserve-3d;
      box-shadow: var(
        --flipclock-digit-shadow,
        0 0.08em 0.16em rgba(0, 0, 0, 0.3),
        0 0.34em 0.82em rgba(0, 0, 0, 0.2),
        inset 0 1px 0 rgba(255, 255, 255, 0.025)
      );
    }

    .digit::before {
      position: absolute;
      z-index: 8;
      inset: 0;
      border: 1px solid var(--flipclock-rim-color, rgba(255, 255, 255, 0.018));
      border-radius: inherit;
      box-shadow:
        inset 0 0.06em 0.13em rgba(255, 255, 255, 0.012),
        inset 0 -0.1em 0.22em rgba(0, 0, 0, 0.14);
      content: "";
      pointer-events: none;
    }

    .digit::after {
      position: absolute;
      z-index: 9;
      top: 50%;
      right: 0;
      left: 0;
      height: 2px;
      background: var(--flipclock-divider-color, #020203);
      box-shadow:
        0 -1px 0 rgba(0, 0, 0, 0.4),
        0 1px 0 rgba(255, 255, 255, 0.025);
      content: "";
      pointer-events: none;
      transform: translateY(-1px);
    }

    .half {
      position: absolute;
      left: 0;
      width: 100%;
      height: 50%;
      overflow: hidden;
      border-right: 1px solid rgba(255, 255, 255, 0.012);
      border-left: 1px solid rgba(255, 255, 255, 0.012);
      background-color: var(--flipclock-face-background, #111214);
      box-sizing: border-box;
    }

    .top {
      top: 0;
      border-radius: var(--flipclock-face-radius, 0.52em) var(--flipclock-face-radius, 0.52em) 0 0;
      background-image: linear-gradient(
        180deg,
        rgba(255, 255, 255, 0.018),
        rgba(255, 255, 255, 0.004) 72%,
        rgba(0, 0, 0, 0.1)
      );
    }

    .bottom {
      bottom: 0;
      border-radius: 0 0 var(--flipclock-face-radius, 0.52em) var(--flipclock-face-radius, 0.52em);
      background-image: linear-gradient(
        180deg,
        rgba(0, 0, 0, 0.12),
        rgba(0, 0, 0, 0.045) 58%,
        rgba(255, 255, 255, 0.008)
      );
    }

    .value {
      position: absolute;
      left: 0;
      display: flex;
      width: 100%;
      /*
       * Each face is half the digit height, so 200% reconstructs the full
       * face without resolving an em length against this element's much
       * larger digit font size.
       */
      height: 200%;
      align-items: center;
      justify-content: center;
      box-sizing: border-box;
      padding-top: 0.012em;
      font-size: var(--flipclock-digit-font-size, 5.05em);
      letter-spacing: -0.065em;
      line-height: 0.92;
      text-shadow: var(
        --flipclock-text-shadow,
        0 0.012em 0 rgba(255, 255, 255, 0.08),
        0 0.035em 0.07em rgba(0, 0, 0, 0.26)
      );
      transform: scaleX(var(--flipclock-digit-scale-x, 0.94));
      transform-origin: center;
      user-select: none;
    }

    .top .value {
      top: 0;
    }

    .bottom .value {
      bottom: 0;
    }

    .flip-top {
      z-index: 5;
      transform-origin: center bottom;
      transform-style: preserve-3d;
      backface-visibility: hidden;
      will-change: transform;
      animation: fold-up var(--flipclock-animation-duration, 780ms) linear both;
    }

    .hold-bottom {
      z-index: 4;
      transform: translateZ(0.01px);
      animation: release-bottom var(--flipclock-animation-duration, 780ms) linear both;
    }

    .flip-bottom {
      z-index: 6;
      transform: rotateX(90deg);
      transform-origin: center top;
      transform-style: preserve-3d;
      backface-visibility: hidden;
      will-change: transform;
      animation: fold-down var(--flipclock-animation-duration, 780ms) linear both;
    }

    .flip-top::after,
    .flip-bottom::after {
      position: absolute;
      inset: 0;
      background: linear-gradient(180deg, rgba(0, 0, 0, 0.04), rgba(0, 0, 0, 0.62));
      content: "";
      pointer-events: none;
      will-change: opacity;
    }

    .flip-top::after {
      animation: shade-in var(--flipclock-animation-duration, 780ms) linear both;
    }

    .flip-bottom::after {
      background: linear-gradient(180deg, rgba(0, 0, 0, 0.58), rgba(0, 0, 0, 0.08));
      animation: shade-out var(--flipclock-animation-duration, 780ms) linear both;
    }

    @keyframes fold-up {
      0% {
        transform: rotateX(0deg);
        animation-timing-function: cubic-bezier(0.55, 0.055, 0.675, 0.19);
      }
      46%, 100% {
        transform: rotateX(-90deg);
      }
    }

    @keyframes fold-down {
      0%, 45.9% {
        transform: rotateX(90deg);
      }
      46% {
        transform: rotateX(90deg);
        animation-timing-function: cubic-bezier(0.18, 0.72, 0.24, 1);
      }
      100% {
        transform: rotateX(0deg);
      }
    }

    @keyframes release-bottom {
      0%, 45.9% {
        visibility: visible;
      }
      46%, 100% {
        visibility: hidden;
      }
    }

    @keyframes shade-in {
      0% { opacity: 0; }
      42% { opacity: 0.72; }
      46%, 100% { opacity: 0.84; }
    }

    @keyframes shade-out {
      0%, 46% { opacity: 0.82; }
      72% { opacity: 0.2; }
      100% { opacity: 0; }
    }

    @media (prefers-reduced-motion: reduce) {
      .flip-top,
      .flip-bottom,
      .hold-bottom,
      .flip-top::after,
      .flip-bottom::after {
        animation: none;
      }
    }
  `;

  declare value: string;
  declare shouldAnimate: boolean;
  private _previous = "0";
  declare private _flipping: boolean;
  private _finishTimer?: number;

  constructor() {
    super();
    this.value = "0";
    this.shouldAnimate = true;
    this._flipping = false;
  }

  protected override willUpdate(changed: PropertyValues<this>): void {
    if (!changed.has("value")) {
      return;
    }

    const previous = changed.get("value");
    const reducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;

    if (
      typeof previous === "string" &&
      previous !== this.value &&
      this.shouldAnimate &&
      !reducedMotion
    ) {
      this._previous = previous;
      this._flipping = true;
      this._clearFinishTimer();
      this._finishTimer = window.setTimeout(() => {
        this._flipping = false;
        this._finishTimer = undefined;
      }, 1_600);
    } else {
      this._previous = this.value;
      this._flipping = false;
      this._clearFinishTimer();
    }
  }

  override disconnectedCallback(): void {
    this._clearFinishTimer();
    super.disconnectedCallback();
  }

  protected override render() {
    return html`
      <div class="digit" aria-hidden="true">
        <div class="half top"><span class="value">${this.value}</span></div>
        <div class="half bottom"><span class="value">${this.value}</span></div>
        ${this._flipping
          ? html`
              <div class="half top flip-top"><span class="value">${this._previous}</span></div>
              <div class="half bottom hold-bottom"><span class="value">${this._previous}</span></div>
              <div
                class="half bottom flip-bottom"
                @animationend=${this._finishFlip}
              ><span class="value">${this.value}</span></div>
            `
          : null}
      </div>
    `;
  }

  private _clearFinishTimer(): void {
    if (this._finishTimer !== undefined) {
      window.clearTimeout(this._finishTimer);
      this._finishTimer = undefined;
    }
  }

  private readonly _finishFlip = (): void => {
    this._clearFinishTimer();
    this._flipping = false;
  };
}

if (!customElements.get("ha-flipclock-digit")) {
  customElements.define("ha-flipclock-digit", FlipClockDigit);
}

declare global {
  interface HTMLElementTagNameMap {
    "ha-flipclock-digit": FlipClockDigit;
  }
}
