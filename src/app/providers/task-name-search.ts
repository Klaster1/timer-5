import { DestroyRef, inject, Service } from '@angular/core';
import { NameMatches, Task, TaskId } from '@app/domain/task';
import type { FuseWorker } from 'fuse.js/worker';

// About one typo per three letters: "stndup" finds "Standup", but "red" does not find "Write report".
const NAME_FUZZINESS = 0.3;
// The Fuse docs name four workers as the sweet spot: more adds memory, not speed.
const WORKERS = 4;

// A word with a digit, such as a ticket key or a version, gets the exact operator: a typo there names another ticket.
// A word that already starts with an operator, or ends with "$", stays as it is.
const exactNumbers = (text: string): string =>
  text
    .split(/(\s+)/)
    .map((word) => (/\d/.test(word) && !/^['=!^"]/.test(word) && !word.endsWith('$') ? `'${word}` : word))
    .join('');

/**
 * The search over task names. When some names contain the whole search, case-insensitive, it finds only those.
 * Otherwise it runs the typo-tolerant search in Fuse's own `FuseWorker`: the workers hold the names, build the index
 * and search it, so none of that runs on the main thread. Fuse and the workers load the first time a search needs
 * them. The worker script is copied to `assets` by angular.json, as the Fuse docs describe.
 */
@Service()
export class TaskNameSearch {
  private worker?: FuseWorker<string>;
  private ids: TaskId[] = [];
  private names: string[] = [];
  private synced?: Task[];
  private lowerNames: string[] = [];
  private lowered?: Task[];
  private queue: Promise<unknown> = Promise.resolve();

  constructor() {
    inject(DestroyRef).onDestroy(() => this.worker?.terminate());
  }

  /** Gives the workers the names of the tasks, so the first search of a search box does not wait for them. */
  prepare(tasks: Task[]): Promise<void> {
    return this.enqueue(async () => void (await this.sync(tasks)));
  }

  /** Stops the workers and drops the names: four workers take about 22 MB with 20,000 tasks. The next search starts them again. */
  release(): Promise<void> {
    return this.enqueue(async () => {
      this.worker?.terminate();
      this.worker = undefined;
      this.ids = [];
      this.names = [];
      this.synced = undefined;
      this.lowerNames = [];
      this.lowered = undefined;
    });
  }

  /**
   * The tasks whose name matches the search, each with its rank. Fuse's extended search syntax applies: `'exact`,
   * `^start`, `end$`, `!not`, `a | b`.
   */
  search(text: string, tasks: Task[]): Promise<NameMatches> {
    // An exact match does not wait for the workers to load
    const exact = this.exactMatches(text, tasks);
    if (exact.size) return Promise.resolve(exact);
    return this.enqueue(async () => {
      const worker = await this.sync(tasks);
      const results = await worker.search(exactNumbers(text));
      return new Map(results.map(({ refIndex, score }) => [this.ids[refIndex]!, score ?? 0]));
    });
  }

  // Every exact match ranks the same, so the list keeps its usual order
  private exactMatches(text: string, tasks: Task[]): NameMatches {
    if (this.lowered !== tasks) {
      this.lowerNames = tasks.map((task) => task.name.toLowerCase());
      this.lowered = tasks;
    }
    const lowerText = text.toLowerCase();
    const matches: NameMatches = new Map();
    this.lowerNames.forEach((name, index) => name.includes(lowerText) && matches.set(tasks[index]!.id, 0));
    return matches;
  }

  // The workers take one request at a time: the names a search runs against must be the ones `ids` maps back.
  private enqueue<T>(job: () => Promise<T>): Promise<T> {
    const run = this.queue.then(job, job);
    this.queue = run.catch(() => undefined);
    return run;
  }

  private async sync(tasks: Task[]): Promise<FuseWorker<string>> {
    if (this.worker && this.synced === tasks) return this.worker;
    const names = tasks.map((task) => task.name);
    // Starting or stopping a task changes no name, and a new collection makes every worker build its index again
    const sameNames =
      names.length === this.names.length &&
      tasks.every((task, index) => task.id === this.ids[index] && names[index] === this.names[index]);
    if (this.worker && sameNames) {
      this.synced = tasks;
      return this.worker;
    }
    if (this.worker) {
      await this.worker.setCollection(names);
    } else {
      const { FuseWorker } = await import('fuse.js/worker');
      this.worker = new FuseWorker(
        names,
        // Extended search: the words are ANDed and each allows a typo. An operator makes a word exact: a quote before
        // it (include), "^" before it (starts with), "$" after it (ends with), "!" before it (excludes), "|" between words (either).
        // The list sorts by the score, so the workers skip their own sort.
        {
          useExtendedSearch: true,
          threshold: NAME_FUZZINESS,
          ignoreLocation: true,
          shouldSort: false,
          includeScore: true,
        },
        { numWorkers: WORKERS, workerUrl: new URL('assets/fuse.worker.mjs', document.baseURI) },
      );
    }
    this.ids = tasks.map((task) => task.id);
    this.names = names;
    this.synced = tasks;
    return this.worker;
  }
}
