import { css, html, LitElement, type PropertyValues } from "lit";

export class FlipClockDigit extends LitElement {
  static override properties = {
    value: { type: String },
    shouldAnimate: { type: Boolean },
    _flipping: { state: true },
  };

  static override styles = css`
    :host {
      display: inline-block;
      width: var(--flipclock-digit-width, 4.15em);
      height: var(--flipclock-digit-height, 5.8em);
      perspective: 18em;
      contain: layout paint style;
    }

    .digit {
      position: relative;
      width: 100%;
      height: 100%;
      color: var(--flipclock-face-color, var(--primary-text-color, #202124));
      filter: drop-shadow(var(--flipclock-digit-shadow, 0 0.18em 0.24em rgba(0, 0, 0, 0.22)));
      font-family: var(--flipclock-font-family, "Arial Narrow", "Roboto Condensed", Arial, sans-serif);
      font-variant-numeric: tabular-nums;
      font-weight: var(--flipclock-font-weight, 600);
      transform-style: preserve-3d;
    }

    .half {
      position: absolute;
      left: 0;
      width: 100%;
      height: 50%;
      overflow: hidden;
      background: var(
        --flipclock-face-background,
        var(--secondary-background-color, var(--card-background-color, #eceff1))
      );
      box-sizing: border-box;
    }

    .top {
      top: 0;
      border-radius: var(--flipclock-face-radius, 0.34em) var(--flipclock-face-radius, 0.34em) 0 0;
      border-bottom: 1px solid var(--flipclock-divider-color, var(--divider-color, rgba(127, 127, 127, 0.45)));
    }

    .bottom {
      bottom: 0;
      border-radius: 0 0 var(--flipclock-face-radius, 0.34em) var(--flipclock-face-radius, 0.34em);
      border-top: 1px solid var(--flipclock-divider-color, var(--divider-color, rgba(127, 127, 127, 0.45)));
      filter: brightness(0.97);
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
      font-size: var(--flipclock-digit-font-size, 4.7em);
      line-height: 1;
      user-select: none;
    }

    .top .value {
      top: 0;
    }

    .bottom .value {
      bottom: 0;
    }

    .flip-top {
      z-index: 3;
      transform-origin: center bottom;
      backface-visibility: hidden;
      animation: fold-up var(--flipclock-animation-duration, 600ms) cubic-bezier(0.37, 0.01, 0.94, 0.35) both;
    }

    .flip-bottom {
      z-index: 4;
      transform: rotateX(90deg);
      transform-origin: center top;
      backface-visibility: hidden;
      animation: fold-down var(--flipclock-animation-duration, 600ms) cubic-bezier(0.15, 0.45, 0.28, 1) both;
    }

    .flip-top::after,
    .flip-bottom::after {
      position: absolute;
      inset: 0;
      background: rgba(0, 0, 0, 0.24);
      content: "";
      pointer-events: none;
    }

    .flip-top::after {
      animation: shade-in var(--flipclock-animation-duration, 600ms) linear both;
    }

    .flip-bottom::after {
      animation: shade-out var(--flipclock-animation-duration, 600ms) linear both;
    }

    @keyframes fold-up {
      0%, 49.9% {
        transform: rotateX(0deg);
      }
      50%, 100% {
        transform: rotateX(-90deg);
      }
    }

    @keyframes fold-down {
      0%, 49.9% {
        transform: rotateX(90deg);
      }
      50%, 100% {
        transform: rotateX(0deg);
      }
    }

    @keyframes shade-in {
      0% { opacity: 0; }
      50%, 100% { opacity: 0.42; }
    }

    @keyframes shade-out {
      0%, 50% { opacity: 0.42; }
      100% { opacity: 0; }
    }

    @media (prefers-reduced-motion: reduce) {
      .flip-top,
      .flip-bottom,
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
      }, 680);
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
    const bottomValue = this._flipping ? this._previous : this.value;

    return html`
      <div class="digit" aria-hidden="true">
        <div class="half top"><span class="value">${this.value}</span></div>
        <div class="half bottom"><span class="value">${bottomValue}</span></div>
        ${this._flipping
          ? html`
              <div class="half top flip-top"><span class="value">${this._previous}</span></div>
              <div class="half bottom flip-bottom"><span class="value">${this.value}</span></div>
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
}

if (!customElements.get("ha-flipclock-digit")) {
  customElements.define("ha-flipclock-digit", FlipClockDigit);
}

declare global {
  interface HTMLElementTagNameMap {
    "ha-flipclock-digit": FlipClockDigit;
  }
}
