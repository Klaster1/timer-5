export type Duration = Milliseconds;
export type Seconds = number;
export type Milliseconds = number;
export type DurationFn = (now: Milliseconds) => Duration;

/** A duration in its two largest units, as the chart shows it: `0`, `35s`, `2m 5s`, `15m`, `4h 45m`, `1h`. */
export const formatDurationShort = (value: Duration): string => {
  const seconds = Math.round(value / 1000);
  if (seconds <= 0) return '0';
  const parts = [
    [Math.floor(seconds / 3600), 'h'],
    [Math.floor((seconds % 3600) / 60), 'm'],
    [seconds % 60, 's'],
  ] as const;
  const first = parts.findIndex(([amount]) => amount > 0);
  return parts
    .slice(first, first + 2)
    .filter(([amount]) => amount > 0)
    .map(([amount, unit]) => `${amount}${unit}`)
    .join(' ');
};

/** The current time. Reads `Temporal` at each call, so a test's fake clock applies. */
export const nowMilliseconds = (): Milliseconds => Temporal.Now.instant().epochMilliseconds;

/** Truncates to whole seconds. */
export const toSeconds = (milliseconds: Milliseconds): Seconds => Math.trunc(milliseconds / 1000);

export const toMilliseconds = (seconds: Seconds): Milliseconds => seconds * 1000;

/** An instant from a millisecond count, cut to whole milliseconds: a chart zoom gives fractions, which Temporal rejects. */
export const instantFromMilliseconds = (milliseconds: Milliseconds): Temporal.Instant =>
  Temporal.Instant.fromEpochMilliseconds(Math.trunc(milliseconds));

/**
 * Reads a date-time with an offset (`2026-11-11T09:30:00Z`), without one (local time) or a date alone (local midnight).
 * Returns `undefined` for anything else, a time zone name in brackets included.
 */
export const parseInstant = (value: string): Temporal.Instant | undefined => {
  if (value.includes('[')) return undefined;
  try {
    return Temporal.Instant.from(value);
  } catch (error) {
    if (!(error instanceof RangeError)) throw error;
  }
  try {
    return Temporal.PlainDateTime.from(value).toZonedDateTime(Temporal.Now.timeZoneId()).toInstant();
  } catch (error) {
    if (error instanceof RangeError) return undefined;
    throw error;
  }
};

/** The `toString` form of URLs and form fields: always three fractional digits. */
export const instantToString = (instant: Temporal.Instant): string => instant.toString({ fractionalSecondDigits: 3 });

export type CalendarUnit = 'day' | 'week' | 'month' | 'year';

const UNIT_KEY = { day: 'days', week: 'weeks', month: 'months', year: 'years' } as const;

/**
 * A calendar period in the current time zone, `periodsAgo` periods before the current one. Weeks start on Monday.
 * `to` is the start of the period's last minute.
 */
export const calendarPeriod = (
  unit: CalendarUnit,
  periodsAgo = 0,
): { from: Temporal.Instant; to: Temporal.Instant } => {
  const key = UNIT_KEY[unit];
  const now = Temporal.Now.zonedDateTimeISO(Temporal.Now.timeZoneId()).subtract({ [key]: periodsAgo });
  const first = {
    day: now,
    week: now.subtract({ days: now.dayOfWeek - 1 }),
    month: now.with({ day: 1 }),
    year: now.with({ month: 1, day: 1 }),
  }[unit].startOfDay();
  const next = first.add({ [key]: 1 }).startOfDay();
  return { from: first.toInstant(), to: next.subtract({ minutes: 1 }).toInstant() };
};

/** The last millisecond of the minute that holds `instant`, in the current time zone. */
export const endOfMinute = (instant: Temporal.Instant): Milliseconds =>
  instant
    .toZonedDateTimeISO(Temporal.Now.timeZoneId())
    .round({ smallestUnit: 'minute', roundingMode: 'floor' })
    .add({ minutes: 1 }).epochMilliseconds - 1;

export const daysToMilliseconds = (days: number): Milliseconds => days * 24 * 60 * 60 * 1000;
