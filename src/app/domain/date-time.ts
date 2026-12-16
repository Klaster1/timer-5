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

export const daysToMilliseconds = (days: number): Milliseconds => days * 24 * 60 * 60 * 1000;
