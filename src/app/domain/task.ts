import { CdkDragDrop } from '@angular/cdk/drag-drop';
import { deepEquals, isNumber } from '@app/utils/assert';
import { nanoid } from 'nanoid';
import { DurationFn, Milliseconds, endOfMinute, nowMilliseconds } from './date-time';
import { FilterMatrixParams, RouteFragmentParams } from './router';

export enum TaskState {
  active = 'active',
  finished = 'finished',
  dropped = 'dropped',
}

export type RouteTaskState = TaskState | 'all';

export type TaskId = string;

export type Task = {
  id: TaskId;
  name: string;
  state: TaskState;
  sessions: Session[];
};

export type Session = {
  start: Milliseconds;
  end?: Milliseconds;
};

export const isTask = (v: any) => {
  return typeof v === 'object' && v.id && v.name && v.state && Array.isArray(v.sessions) ? (v as Task) : null;
};
export const isTaskRunning = (t?: Task): boolean => !!t && !!t.sessions && t.sessions.some((s) => !s.end);
export const isValidTaskState = (state: string): boolean =>
  (new Set([TaskState.active, TaskState.finished, TaskState.dropped]) as Set<string>).has(state);
export const isSessionRunning = (session: Session): session is { start: number; end: number } => !isNumber(session.end);
export const getTaskRunningSession = (t?: Task) => t?.sessions.find(isSessionRunning);
const compareSessions = (a: Session, b: Session) => b.start - a.start;
export const sortSessions = (sessions: Session[]): Session[] => [...sessions].sort(compareSessions);
export const compareTasks = (a: Task, b: Task): number => {
  const as = a.sessions.at(-1);
  const bs = b.sessions.at(-1);
  if (!as && bs) {
    return -1;
  }
  if (as && !bs) {
    return 1;
  }
  if (!as && !bs) {
    return 0;
  }
  if (as && bs) {
    if (!as.end && !bs.end) {
      return bs.start - as.start;
    }
    if (as.end && bs.end) {
      return bs.start - as.start;
    }
    if (!as.end && bs.end) {
      return -1;
    }
    if (as.end && !bs.end) {
      return 1;
    }
  }
  return 0;
};
export const sessionIsOver = (s?: Session): s is Session & { end: number } => !!s && isNumber(s.end);
export const sessionDurationPure = (s: Session): number => (s.end ? s.end - s.start : 0);
export const completeTaskDuration = (task?: Task): number =>
  task ? task.sessions.reduce((t, s) => t + sessionDurationPure(s), 0) : 0;

export type SessionId = [Session['start'], Session['end']];
export const getSessionId = (session: Session): SessionId => [session.start, session.end];
export const isSessionWithId = (id: SessionId) => (session: Session) => deepEquals(getSessionId(session), id);
export const getTaskSession = (task: Task, id: SessionId) => task.sessions.find(isSessionWithId(id));

export const makeTaskId = (): TaskId => nanoid(4);

export const sessionDuration = (session?: Session): DurationFn => {
  if (!session) {
    return () => 0;
  }
  return (now: Milliseconds) => (session.end ? session.end - session.start : now - session.start);
};

const runningTaskDuration = (task?: Task): DurationFn | void => {
  const sessionInProgress = getTaskRunningSession(task);
  return sessionInProgress ? sessionDuration(sessionInProgress) : undefined;
};

export const taskDuration = (task?: Task): DurationFn => {
  const completeDuration = completeTaskDuration(task);
  const runningDuration = runningTaskDuration(task);
  return runningDuration ? (now: Milliseconds) => completeDuration + runningDuration(now) : () => completeDuration;
};

/** Adds up the finished sessions once. The returned function only adds the running sessions, as it runs every second. */
export const tasksDuration = (tasks: Task[]): DurationFn => {
  let completeDuration = 0;
  const runningDurations: DurationFn[] = [];
  for (const task of tasks) {
    completeDuration += completeTaskDuration(task);
    const runningDuration = runningTaskDuration(task);
    if (runningDuration) runningDurations.push(runningDuration);
  }
  return (now: Milliseconds) => runningDurations.reduce((acc, duration) => acc + duration(now), completeDuration);
};

type Nullable<T> = T | null;

type FilterParams = Partial<FilterMatrixParams & Pick<RouteFragmentParams, 'state'>>;

type Filter = (filter: FilterParams, task: Nullable<Task>) => Nullable<Task>;

const filterByState: Filter = (filter, t) => {
  if (!t) return t;
  const { state } = filter;
  if (state && state !== 'all') {
    return t.state === state ? t : null;
  } else {
    return t;
  }
};

/** The tasks the name search found, each with its rank: a lower rank is a closer match. */
export type NameMatches = Map<TaskId, number>;

const filterByName = (nameMatches: NameMatches | undefined, t: Nullable<Task>): Nullable<Task> =>
  t && nameMatches && !nameMatches.has(t.id) ? null : t;
const filterByFrom: Filter = (filter, t) => {
  if (!t) return t;
  const { from } = filter;
  if (from) {
    const sessions = t.sessions.filter((s) => s.start >= from.epochMilliseconds);
    return sessions.length ? { ...t, sessions } : null;
  } else {
    return t;
  }
};
const filterByTo: Filter = (filter, t) => {
  if (!t) return t;
  const { to } = filter;
  if (to) {
    // The fields show whole minutes, so To counts to the end of its minute
    const end = endOfMinute(to);
    const sessions = t.sessions.filter((s) => (isNumber(s.end) ? s.end <= end : s.start <= end));
    return sessions.length ? { ...t, sessions } : null;
  } else {
    return t;
  }
};

// A duration sort wins over the rank of a name search
const sortTasks = (filter: FilterParams, tasks: Task[], nameMatches: NameMatches | undefined): Task[] => {
  const now = filter.to?.epochMilliseconds ?? nowMilliseconds();
  if (filter.durationSort) {
    // A comparator that adds up the sessions does it about 30 times per task: 100 ms with 20,000 tasks
    const direction = filter.durationSort === 'shortestFirst' ? 1 : -1;
    return tasks
      .map((task) => ({ task, duration: taskDuration(task)(now) }))
      .sort((a, b) => direction * (a.duration - b.duration))
      .map(({ task }) => task);
  } else if (nameMatches) {
    return [...tasks].sort((a, b) => nameMatches.get(a.id)! - nameMatches.get(b.id)! || compareTasks(a, b));
  } else {
    return [...tasks].sort(compareTasks);
  }
};

const composedPredicate = (
  filter: FilterParams,
  nameMatches: NameMatches | undefined,
  t: Nullable<Task>,
): Nullable<Task> => filterByTo(filter, filterByFrom(filter, filterByName(nameMatches, filterByState(filter, t))));

/**
 * `nameMatches` holds the tasks the name search found, and without a duration sort the list follows their rank.
 * Without it, the name search is not applied.
 */
export const filterTasks = (filter: FilterParams, values: Task[], nameMatches?: NameMatches): Task[] => {
  return sortTasks(
    filter,
    values.reduce((acc: Task[], task) => {
      const result = composedPredicate(filter, nameMatches, task);
      if (result) {
        acc.push(result);
      }
      return acc;
    }, []),
    nameMatches,
  );
};

export const filterTaskSessions = (task: Task, params: Pick<FilterParams, 'from' | 'to'>): Task => {
  const sessions = filterByTo(params, filterByFrom(params, task))?.sessions;
  return sessions ? { ...task, sessions } : task;
};

export type SessionDragEvent = CdkDragDrop<undefined, undefined, [Session, TaskId]>;
