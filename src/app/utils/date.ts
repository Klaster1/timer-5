import { parseInstant } from '@app/domain/date-time';

/**
 * `input()` transform that parses an optional URI-encoded ISO route/query param into an instant.
 * Returns `undefined` for nullish, empty, or invalid values.
 */
export const optionalDate = (value: unknown): Temporal.Instant | undefined => {
  if (value == null || value === '') return undefined;
  return parseInstant(decodeURIComponent(String(value)));
};
