import { instantToString, parseInstant } from './date-time';
import { RouteTaskState, TaskId, TaskState } from './task';

type EncodedParams<T> = Partial<Record<keyof T, string>>;

export type FilterMatrixParams = Partial<{
  search: string;
  from: Temporal.Instant;
  to: Temporal.Instant;
  durationSort: 'longestFirst' | 'shortestFirst';
}>;
export type RouteFragmentParams = Partial<{ taskId: TaskId; state: RouteTaskState }>;

export type Decoder<Decoded> = (value: any) => Decoded;
export type Encoder<Decoded> = (value: Decoded) => EncodedParams<Decoded>;

export const decodeFilterMatrixParams: Decoder<FilterMatrixParams> = (value) => {
  const result = {} as FilterMatrixParams;
  if (value.search) result.search = decodeURIComponent(value.search);
  if (value.from) {
    const parsedFrom = parseInstant(decodeURIComponent(value.from));
    if (parsedFrom) result.from = parsedFrom;
  }
  if (value.to) {
    const parsedTo = parseInstant(decodeURIComponent(value.to));
    if (parsedTo) result.to = parsedTo;
  }
  if (value.durationSort === 'longestFirst' || value.durationSort === 'shortestFirst')
    result.durationSort = value.durationSort;
  return result;
};

export const decodeTaskState = (value: unknown): RouteTaskState | undefined => {
  for (const i of [TaskState.finished, TaskState.active, TaskState.dropped, 'all'] as const) {
    if (value === i) return i;
  }
  return undefined;
};

export const decodeRouteParams: Decoder<RouteFragmentParams> = (value) => {
  const result = {} as RouteFragmentParams;
  if (value.taskId) result.taskId = value.taskId;
  const state = decodeTaskState(value.state);
  if (state) result.state = state;
  return result;
};

export const encodeFilterParams: Encoder<FilterMatrixParams> = (value) => {
  const result = {} as Record<string, string>;
  if (value.search) result.search = encodeURIComponent(value.search);
  if (value.from) result.from = encodeURIComponent(instantToString(value.from));
  if (value.to) result.to = encodeURIComponent(instantToString(value.to));
  if (value.durationSort) result.durationSort = value.durationSort;
  return result;
};
