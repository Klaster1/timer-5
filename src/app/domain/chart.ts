import { Milliseconds, nowMilliseconds } from '@app/domain/date-time';
import { Task, TaskId } from '@app/domain/task';
import { isNumber } from '@app/utils/assert';
import { addDays } from 'date-fns/addDays';
import { addHours } from 'date-fns/addHours';
import { startOfDay } from 'date-fns/startOfDay';
import { startOfHour } from 'date-fns/startOfHour';

export type ScaleRange = readonly [Temporal.Instant | null, Temporal.Instant | null];

export type BarSize = 'day' | 'hour';
/** The time of each task in one day or hour, in milliseconds. `end` is the start of the next bar. */
export type Bar = { start: Milliseconds; end: Milliseconds; tasks: Map<TaskId, Milliseconds>; duration: Milliseconds };

/** What the chart draws: all tasks as bars, split into the tasks of the list and the rest. */
export type ChartModel = {
  /** One bar per day, from the earliest session to today. Does not depend on the filter. */
  days: readonly Bar[];
  /** Every task, for the hourly bars of the days in view */
  allTasks: readonly Task[];
  /** The tasks of the list */
  current: ReadonlySet<TaskId>;
};

const barStart = { day: startOfDay, hour: startOfHour } satisfies Record<BarSize, (date: number) => Date>;
const nextBar = { day: addDays, hour: addHours } satisfies Record<BarSize, (date: number, amount: number) => Date>;

export const getEarliestSessionStart = (tasks: readonly Task[]): Milliseconds | undefined => {
  let earliest: number | undefined;
  for (const task of tasks) {
    for (const session of task.sessions) {
      if (earliest === undefined || session.start < earliest) earliest = session.start;
    }
  }
  return earliest;
};

/**
 * Bars of one size from `from` to `to`, with each finished session cut at the bar edges.
 * Running sessions are left out.
 */
export const chartBars = (tasks: readonly Task[], size: BarSize, from: Milliseconds, to: Milliseconds): Bar[] => {
  const bars = new Map<number, Bar>();
  for (let start = barStart[size](from).valueOf(); start < to; ) {
    const end = nextBar[size](start, 1).valueOf();
    bars.set(start, { start, end, tasks: new Map(), duration: 0 });
    start = end;
  }
  for (const task of tasks) {
    for (const session of task.sessions) {
      if (!isNumber(session.end) || session.end <= from || session.start >= to) continue;
      let time = Math.max(session.start, from);
      const sessionEnd = Math.min(session.end, to);
      while (time < sessionEnd) {
        const bar = bars.get(barStart[size](time).valueOf());
        if (!bar) break;
        const slice = Math.min(bar.end, sessionEnd) - time;
        bar.tasks.set(task.id, (bar.tasks.get(task.id) ?? 0) + slice);
        bar.duration += slice;
        time = bar.end;
      }
    }
  }
  return [...bars.values()];
};

export const chartDays = (tasks: readonly Task[], now = nowMilliseconds()): Bar[] => {
  const earliest = getEarliestSessionStart(tasks);
  return earliest === undefined ? [] : chartBars(tasks, 'day', earliest, nextBar.day(startOfDay(now), 1).valueOf());
};

/** The time of the bar's tasks that are in `current`, and of the rest */
export const splitBar = (bar: Bar, current: ReadonlySet<TaskId>): { current: Milliseconds; other: Milliseconds } => {
  let inCurrent = 0;
  for (const [id, duration] of bar.tasks) {
    if (current.has(id)) inCurrent += duration;
  }
  return { current: inCurrent, other: bar.duration - inCurrent };
};

// Mid-tone colours that read on both the light and the dark theme
const taskColors = ['#42a5f5', '#ffa726', '#ab47bc', '#ec407a', '#26a69a', '#9ccc65', '#5c6bc0', '#8d6e63'];

/** A task keeps its colour in every bar and in the list. With more tasks than colours, colours repeat. */
export const taskColor = (id: TaskId): string => {
  let hash = 0;
  for (let i = 0; i < id.length; i++) hash = (hash * 31 + id.charCodeAt(i)) | 0;
  return taskColors[Math.abs(hash) % taskColors.length]!;
};
