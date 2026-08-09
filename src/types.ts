export type ClockFace = "TwentyFourHourClock" | "TwelveHourClock";

export interface HomeAssistant {
  language?: string;
  locale?: {
    language?: string;
  };
}

export interface TimeOptions {
  face?: ClockFace;
  showSeconds?: boolean;
}

export interface DateOptions {
  hidden?: boolean;
  locale?: string;
  format?: Intl.DateTimeFormatOptions;
}

export interface TimezoneConfig {
  id: string;
  title?: string;
}

export type TimezoneOption = string | TimezoneConfig;

export interface FlipClockCardConfig {
  type: string;
  title?: string | null;
  time?: TimeOptions;
  date?: DateOptions;
  timezones?: TimezoneOption[];
}

export interface NormalizedFlipClockCardConfig {
  type: string;
  title: string | null;
  time: Required<TimeOptions>;
  date: {
    hidden: boolean;
    locale?: string;
    format: Intl.DateTimeFormatOptions;
  };
  timezones: TimezoneConfig[];
}

declare global {
  interface Window {
    customCards?: Array<{
      type: string;
      name: string;
      description: string;
      preview?: boolean;
    }>;
  }
}
