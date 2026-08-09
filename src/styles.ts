import { css } from "lit";

export const cardStyles = css`
  :host {
    display: block;
    color: var(--primary-text-color, #202124);
  }

  ha-card {
    display: block;
    overflow: hidden;
    background: var(--ha-card-background, var(--card-background-color, #fff));
    color: var(--primary-text-color, #202124);
  }

  .fc-content {
    display: flex;
    flex-direction: column;
    align-items: center;
    padding: var(--flipclock-card-padding, 16px);
    gap: var(--flipclock-content-gap, 10px);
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
    align-self: center;
    margin: 0 0.06em;
    color: var(--flipclock-separator-color, var(--primary-text-color, #202124));
    font-family: var(--flipclock-font-family, "Arial Narrow", "Roboto Condensed", Arial, sans-serif);
    font-size: 4em;
    font-weight: 600;
    line-height: 1;
    opacity: 0.8;
    transform: translateY(-0.06em);
  }

  .period {
    align-self: flex-end;
    margin: 0 0 0.45em 0.18em;
    color: var(--secondary-text-color, #5f6368);
    font-size: 1.1em;
    font-weight: 600;
  }

  .fc-date {
    color: var(--secondary-text-color, #5f6368);
    font-size: var(--flipclock-date-font-size, 1rem);
    line-height: 1.4;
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
