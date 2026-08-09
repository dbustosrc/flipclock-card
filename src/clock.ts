import type {
  ClockFace,
  FlipClockCardConfig,
  NormalizedFlipClockCardConfig,
  TimezoneConfig,
  TimezoneOption,
} from "./types";

export interface ClockParts {
  hours: string;
  minutes: string;
  seconds?: string;
  period?: "AM" | "PM";
}

const DEFAULT_DATE_FORMAT: Intl.DateTimeFormatOptions = {
  weekday: "long",
  day: "numeric",
  month: "long",
  year: "numeric",
};

export function normalizeConfig(
  config: FlipClockCardConfig,
): NormalizedFlipClockCardConfig {
  if (!config || typeof config !== "object") {
    throw new Error("Invalid configuration");
  }

  const face = config.time?.face ?? "TwentyFourHourClock";
  if (face !== "TwentyFourHourClock" && face !== "TwelveHourClock") {
    throw new Error(`Unsupported clock face: ${String(face)}`);
  }

  return {
    type: config.type ?? "custom:flipclock-card",
    title: config.title ?? null,
    time: {
      face,
      showSeconds: config.time?.showSeconds ?? false,
    },
    date: {
      hidden: config.date?.hidden ?? false,
      locale: config.date?.locale,
      format: {
        ...DEFAULT_DATE_FORMAT,
        ...config.date?.format,
      },
    },
    timezones: (config.timezones ?? []).map(normalizeTimezone),
  };
}

export function getClockParts(
  date: Date,
  face: ClockFace,
  showSeconds: boolean,
): ClockParts {
  const rawHours = date.getHours();
  const isTwelveHour = face === "TwelveHourClock";
  const displayedHours = isTwelveHour ? rawHours % 12 || 12 : rawHours;

  return {
    hours: pad(displayedHours),
    minutes: pad(date.getMinutes()),
    seconds: showSeconds ? pad(date.getSeconds()) : undefined,
    period: isTwelveHour ? (rawHours >= 12 ? "PM" : "AM") : undefined,
  };
}

export function getNextBoundaryDelay(
  nowMs: number,
  showSeconds: boolean,
): number {
  const unit = showSeconds ? 1_000 : 60_000;
  const remainder = ((nowMs % unit) + unit) % unit;
  return unit - remainder + 15;
}

export function shouldAnimateGap(
  elapsedMs: number,
  showSeconds: boolean,
): boolean {
  const unit = showSeconds ? 1_000 : 60_000;
  return elapsedMs >= 0 && elapsedMs < unit * 2.5;
}

export function safeFormatDate(
  date: Date,
  locale: string | undefined,
  options: Intl.DateTimeFormatOptions,
): string {
  try {
    return new Intl.DateTimeFormat(locale, options).format(date);
  } catch {
    return new Intl.DateTimeFormat(undefined, options).format(date);
  }
}

export function safeFormatTimezone(
  date: Date,
  locale: string | undefined,
  timezone: TimezoneConfig,
): string {
  try {
    return new Intl.DateTimeFormat(locale, {
      weekday: "short",
      hour: "numeric",
      minute: "2-digit",
      timeZone: timezone.id,
    }).format(date);
  } catch {
    return "—";
  }
}

function normalizeTimezone(timezone: TimezoneOption): TimezoneConfig {
  if (typeof timezone === "string") {
    return { id: timezone, title: timezone };
  }

  return {
    id: timezone.id,
    title: timezone.title ?? timezone.id,
  };
}

function pad(value: number): string {
  return String(value).padStart(2, "0");
}
