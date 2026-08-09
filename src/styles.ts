import { css } from "lit";

export const cardStyles = css`
  :host {
    display: block;
    color: var(--primary-text-color, #202124);
    -webkit-font-smoothing: antialiased;
  }

  ha-card {
    display: block;
    overflow: hidden;
    background: var(--ha-card-background, var(--card-background-color, #fff));
    color: var(--primary-text-color, #202124);
    isolation: isolate;
  }

  .fc-content {
    display: flex;
    flex-direction: column;
    align-items: center;
    padding: var(--flipclock-card-padding, 16px);
    gap: var(--flipclock-content-gap, 12px);
  }

  .fc-header {
    width: 100%;
    color: var(--ha-card-header-color, var(--primary-text-color, #202124));
    font-size: var(--ha-card-header-font-size, 24px);
    font-weight: 500;
    line-height: 1.25;
  }

  .fc-time {
    display: flex;
    max-width: 100%;
    align-items: center;
    justify-content: center;
  }

  .flip-clock {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: var(--flipclock-digit-gap, 0.32em);
    font-size: clamp(9px, 2.7vw, 16px);
  }

  .digit-group {
    display: flex;
    gap: var(--flipclock-digit-gap, 0.32em);
  }

  .separator {
    position: relative;
    width: 0.48em;
    height: var(--flipclock-digit-height, 5.8em);
    flex: 0 0 0.48em;
    align-self: center;
    margin: 0 0.02em;
    color: transparent;
    font-size: 1em;
    line-height: 1;
  }

  .separator::before,
  .separator::after {
    position: absolute;
    left: 50%;
    width: 0.25em;
    height: 0.25em;
    border-radius: 50%;
    background: var(--flipclock-separator-color, #a0a0a4);
    box-shadow:
      0 1px 0 rgba(255, 255, 255, 0.04),
      0 0.08em 0.16em rgba(0, 0, 0, 0.2);
    content: "";
    opacity: 0.72;
    transform: translate(-50%, -50%);
  }

  .separator::before {
    top: 38%;
  }

  .separator::after {
    top: 62%;
  }

  .period {
    align-self: flex-end;
    margin: 0 0 0.45em 0.18em;
    color: var(--secondary-text-color, #5f6368);
    font-size: 1.1em;
    font-family: var(--flipclock-font-family, "SF Pro Display", "Roboto Condensed", "Roboto", sans-serif);
    font-weight: 650;
    letter-spacing: 0.04em;
  }

  .fc-date {
    color: var(--secondary-text-color, #5f6368);
    font-size: var(--flipclock-date-font-size, 1rem);
    font-weight: 400;
    letter-spacing: 0.008em;
    line-height: 1.4;
    opacity: 0.88;
    text-align: center;
  }

  .fc-timezone {
    display: grid;
    width: 100%;
    margin-top: 4px;
    grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
    gap: 8px 16px;
  }

  .timezone-item {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 12px;
    color: var(--secondary-text-color, #5f6368);
    font-size: 0.9rem;
  }

  .timezone-title {
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  .timezone-value {
    color: var(--primary-text-color, #202124);
    font-variant-numeric: tabular-nums;
    white-space: nowrap;
  }

  @media (max-width: 420px) {
    .fc-content {
      padding: var(--flipclock-card-padding-compact, 12px);
    }

    .flip-clock {
      font-size: clamp(7px, 2.7vw, 11px);
    }
  }
`;
