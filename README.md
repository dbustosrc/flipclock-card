# Flipclock Card

A lightweight flip clock card for Home Assistant dashboards. It preserves the visual flip animation while deriving every displayed value from the current wall clock, so delayed browser timers cannot accumulate clock drift.

![Flipclock Card showing a 24-hour clock](assets/flipclock-card-preview.png)

## Highlights

- Automatic Home Assistant light and dark theme support.
- One lifecycle-managed scheduler per card.
- Exact minute-boundary updates when seconds are hidden.
- Immediate resynchronization after page visibility, focus, or browser resume events.
- Missed intervals snap to the current time instead of replaying stale animations.
- 24-hour display by default, optional seconds, localized date, and additional timezones.
- No dependency on the legacy FlipClock library.

## Install with HACS

1. Publish this repository publicly on GitHub.
2. Build and commit `dist/flipclock-card.js`.
3. Create a GitHub release such as `v1.0.0`.
4. In HACS, remove the old `knobunc/flipclock-card` repository.
5. Add this repository URL as a custom repository with type **Dashboard**.
6. Download the repository from HACS.

HACS should register `/hacsfiles/flipclock-card/flipclock-card.js` as a JavaScript module. If it does not, add that URL under **Settings → Dashboards → Resources**.

## Minimal configuration

```yaml
type: custom:flipclock-card
```

## Current Living room tablet configuration

```yaml
type: custom:flipclock-card
time:
  face: TwentyFourHourClock
  showSeconds: false
date:
  hidden: false
  locale: es
  format:
    weekday: long
    day: numeric
    month: short
    year: numeric
```

## Full configuration

```yaml
type: custom:flipclock-card
title: Home
time:
  face: TwentyFourHourClock
  showSeconds: true
date:
  hidden: false
  locale: es
  format:
    weekday: long
    day: numeric
    month: long
    year: numeric
timezones:
  - id: America/New_York
    title: New York
  - Europe/Madrid
```

## Theme variables

The surrounding card continues to inherit the Home Assistant theme. The flip faces use their own matte palette so the clock remains consistent in light and dark mode. These optional variables can refine only the clock itself from a theme or `card_mod`:

```yaml
card_mod:
  style: |
    ha-card {
      --flipclock-face-background: #111214;
      --flipclock-face-color: #d4d4d6;
      --flipclock-divider-color: #020203;
      --flipclock-separator-color: #a0a0a4;
      --flipclock-animation-duration: 780ms;
    }
```

## Development

Requires Node.js 24 or newer.

```bash
npm ci
npm run validate
```

The compiled HACS resource is written to `dist/flipclock-card.js` and is intentionally committed to the repository.

To inspect the card outside Home Assistant, serve the repository directory with any static HTTP server and open `demo/index.html`.

## License and attribution

MIT. The visual concept and configuration compatibility are based on the original `schmallaria/flipclock-card` and `knobunc/flipclock-card` projects. The clock scheduling, rendering, lifecycle management, and theme implementation have been rewritten.
