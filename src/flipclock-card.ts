import { html, LitElement, nothing } from "lit";
import {
  getClockParts,
  getNextBoundaryDelay,
  normalizeConfig,
  safeFormatDate,
  safeFormatTimezone,
  shouldAnimateGap,
} from "./clock";
import "./flip-digit";
import { cardStyles } from "./styles";
import type {
  FlipClockCardConfig,
  HomeAssistant,
  NormalizedFlipClockCardConfig,
} from "./types";

export class FlipClockCard extends LitElement {
  static override properties = {
    _now: { state: true },
    _animateChanges: { state: true },
  };

  static override styles = cardStyles;

  private _hass?: HomeAssistant;
  private _config?: NormalizedFlipClockCardConfig;
  declare private _now: Date;
  declare private _animateChanges: boolean;
  private _scheduler?: number;
  private _lastSyncMs: number;

  constructor() {
    super();
    this._now = new Date();
    this._animateChanges = false;
    this._lastSyncMs = this._now.getTime();
  }

  private readonly _handleVisibilityChange = (): void => {
    if (document.visibilityState === "hidden") {
      this._clearScheduler();
      return;
    }

    this._resyncAfterInterruption();
  };

  private readonly _resyncAfterInterruption = (): void => {
    this._syncNow(false);
    this._scheduleNextTick();
  };

  set hass(hass: HomeAssistant) {
    const previousLocale = this._locale;
    this._hass = hass;
    if (previousLocale !== this._locale) {
      this.requestUpdate();
    }
  }

  setConfig(config: FlipClockCardConfig): void {
    const previousShowSeconds = this._config?.time.showSeconds;
    this._config = normalizeConfig(config);
    this._syncNow(false);

    if (previousShowSeconds !== this._config.time.showSeconds) {
      this._scheduleNextTick();
    }

    this.requestUpdate();
  }

  override connectedCallback(): void {
    super.connectedCallback();
    document.addEventListener("visibilitychange", this._handleVisibilityChange);
    window.addEventListener("focus", this._resyncAfterInterruption);
    window.addEventListener("pageshow", this._resyncAfterInterruption);
    this._syncNow(false);
    this._scheduleNextTick();
  }

  override disconnectedCallback(): void {
    this._clearScheduler();
    document.removeEventListener("visibilitychange", this._handleVisibilityChange);
    window.removeEventListener("focus", this._resyncAfterInterruption);
    window.removeEventListener("pageshow", this._resyncAfterInterruption);
    super.disconnectedCallback();
  }

  getCardSize(): number {
    return this._config?.timezones.length ? 4 : 3;
  }

  static getStubConfig(): FlipClockCardConfig {
    return {
      type: "custom:flipclock-card",
      time: {
        face: "TwentyFourHourClock",
        showSeconds: false,
      },
      date: {
        hidden: false,
      },
    };
  }

  protected override render() {
    if (!this._config) {
      return nothing;
    }

    const parts = getClockParts(
      this._now,
      this._config.time.face,
      this._config.time.showSeconds,
    );
    const accessibleTime = [parts.hours, parts.minutes, parts.seconds]
      .filter(Boolean)
      .join(":");

    return html`
      <ha-card>
        <div class="fc-content">
          ${this._config.title
            ? html`<div class="fc-header">${this._config.title}</div>`
            : nothing}
          <div class="fc-time">
            <div class="flip-clock" role="timer" aria-label=${accessibleTime}>
              ${this._renderDigitGroup(parts.hours)}
              <span class="separator" aria-hidden="true">:</span>
              ${this._renderDigitGroup(parts.minutes)}
              ${parts.seconds !== undefined
                ? html`
                    <span class="separator" aria-hidden="true">:</span>
                    ${this._renderDigitGroup(parts.seconds)}
                  `
                : nothing}
              ${parts.period
                ? html`<span class="period">${parts.period}</span>`
                : nothing}
            </div>
          </div>
          ${this._renderDate()} ${this._renderTimezones()}
        </div>
      </ha-card>
    `;
  }

  private _renderDigitGroup(value: string) {
    return html`
      <span class="digit-group">
        ${[...value].map(
          (digit) => html`
            <ha-flipclock-digit
              .value=${digit}
              .shouldAnimate=${this._animateChanges}
            ></ha-flipclock-digit>
          `,
        )}
      </span>
    `;
  }

  private _renderDate() {
    if (!this._config || this._config.date.hidden) {
      return nothing;
    }

    return html`
      <div class="fc-date">
        ${safeFormatDate(
          this._now,
          this._config.date.locale ?? this._locale,
          this._config.date.format,
        )}
      </div>
    `;
  }

  private _renderTimezones() {
    if (!this._config?.timezones.length) {
      return nothing;
    }

    const locale = this._config.date.locale ?? this._locale;
    return html`
      <div class="fc-timezone">
        ${this._config.timezones.map(
          (timezone) => html`
            <div class="timezone-item">
              <span class="timezone-title">${timezone.title}</span>
              <span class="timezone-value">
                ${safeFormatTimezone(this._now, locale, timezone)}
              </span>
            </div>
          `,
        )}
      </div>
    `;
  }

  private get _locale(): string | undefined {
    return this._config?.date.locale ?? this._hass?.locale?.language ?? this._hass?.language;
  }

  private _syncNow(allowAnimation: boolean): void {
    const nowMs = Date.now();
    const elapsedMs = nowMs - this._lastSyncMs;
    this._animateChanges =
      allowAnimation &&
      shouldAnimateGap(elapsedMs, this._config?.time.showSeconds ?? false);
    this._lastSyncMs = nowMs;
    this._now = new Date(nowMs);
  }

  private _scheduleNextTick(): void {
    this._clearScheduler();

    if (!this.isConnected || document.visibilityState === "hidden") {
      return;
    }

    const showSeconds = this._config?.time.showSeconds ?? false;
    this._scheduler = window.setTimeout(() => {
      this._scheduler = undefined;
      this._syncNow(true);
      this._scheduleNextTick();
    }, getNextBoundaryDelay(Date.now(), showSeconds));
  }

  private _clearScheduler(): void {
    if (this._scheduler !== undefined) {
      window.clearTimeout(this._scheduler);
      this._scheduler = undefined;
    }
  }
}

if (!customElements.get("flipclock-card")) {
  customElements.define("flipclock-card", FlipClockCard);
}
