import { DragDropModule } from '@angular/cdk/drag-drop';
import { CdkVirtualScrollViewport, ScrollingModule } from '@angular/cdk/scrolling';
import {
  Component,
  Injector,
  TrackByFunction,
  afterNextRender,
  afterRenderEffect,
  computed,
  debounced,
  effect,
  inject,
  input,
  linkedSignal,
  signal,
  untracked,
  viewChild,
} from '@angular/core';
import { MatButton, MatFabButton, MatIconButton } from '@angular/material/button';
import { MatIcon } from '@angular/material/icon';
import { MatListItem, MatListItemIcon, MatListItemMeta, MatListItemTitle, MatNavList } from '@angular/material/list';
import { MatToolbar } from '@angular/material/toolbar';
import { MatTooltip } from '@angular/material/tooltip';
import { Router, RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { ButtonTaskActionsComponent } from '@app/button-task-actions/button-task-actions';
import { DurationComponent } from '@app/directives/duration';
import { ToolbarWidthSyncDirective } from '@app/directives/toolbar-width-sync';
import { ChartModel, chartDays, taskColor } from '@app/domain/chart';
import { formatClockTime, formatDurationShort, formatMonthDay } from '@app/domain/date-time';
import { KEYS_ADD, KEYS_NEXT, KEYS_PREV, KEYS_SEARCH } from '@app/domain/hotkeys';
import { decodeFilterMatrixParams, decodeTaskState } from '@app/domain/router';
import {
  NameMatches,
  SessionDragEvent,
  Task,
  TaskId,
  TaskState,
  filterTasks,
  isTaskRunning,
  taskDuration,
  tasksDuration,
} from '@app/domain/task';
import { MapPipe } from '@app/pipes/map';
import { TaskStatePipe } from '@app/pipes/task-state';
import { TaskStateIconPipe } from '@app/pipes/task-state-icon';
import { DialogLinkDirective, RoutedDialogs } from '@app/providers/routed-dialogs';
import { AppStore } from '@app/providers/state';
import { TaskNameSearch } from '@app/providers/task-name-search';
import type ScreenTaskComponent from '@app/screen-task/screen-task';
import { TypeSafeCdkVirtualForDirective } from '@app/screen-task/type-safe-virtual-for';
import { deepEquals } from '@app/utils/assert';
import { injectHotkeys } from '@tanstack/angular-hotkeys';
import { CheckViewportSizeWhenValueChangesDirective } from './checkViewportSizeWhenValueChanges';
import { EmptyStateComponent } from './empty-state/empty-state';
import { ScrollToIndexDirective } from './scrollToIndex';
import { TasksFilterComponent } from './tasks-filter/tasks-filter';
import { HoveredBar } from './tasks-filter/timeline-chart-uplot';

const SEARCH_DEBOUNCE_MS = 100;
const sleep = (ms: number) => new Promise<void>((resolve) => setTimeout(resolve, ms));
const nextFrame = () => new Promise<void>((resolve) => requestAnimationFrame(() => resolve()));

type FilterChart = { model: ChartModel; highlighted?: TaskId };

@Component({
  selector: 'screen-tasks',
  templateUrl: './screen-tasks.html',
  styleUrls: ['./screen-tasks.scss'],
  imports: [
    EmptyStateComponent,
    TasksFilterComponent,
    TaskStatePipe,
    TaskStateIconPipe,
    DialogLinkDirective,
    RouterLink,
    RouterOutlet,
    RouterLinkActive,
    ScrollingModule,
    MatToolbar,
    MatIcon,
    MatButton,
    MatIconButton,
    MatFabButton,
    MatNavList,
    MatListItemIcon,
    MatListItemTitle,
    MatListItemMeta,
    MatListItem,
    MatTooltip,
    ButtonTaskActionsComponent,
    MapPipe,
    DragDropModule,
    CheckViewportSizeWhenValueChangesDirective,
    ScrollToIndexDirective,
    TypeSafeCdkVirtualForDirective,
    DurationComponent,
    ToolbarWidthSyncDirective,
  ],
})
export default class ScreenTasksComponent {
  private store = inject(AppStore);
  private nameSearch = inject(TaskNameSearch);
  private router = inject(Router);
  private routedDialogs = inject(RoutedDialogs);
  public viewport = viewChild(CdkVirtualScrollViewport);
  private injector = inject(Injector);

  // Route inputs
  public readonly state = input(undefined, { transform: decodeTaskState });
  public readonly search = input<string>();
  public readonly from = input<string>();
  public readonly to = input<string>();
  public readonly durationSort = input<string>();

  // Derived from route inputs
  private decodedFilterParams = computed(() =>
    decodeFilterMatrixParams({
      search: this.search(),
      from: this.from(),
      to: this.to(),
      durationSort: this.durationSort(),
    }),
  );
  // The list follows the search 100 ms after the last keystroke: the form and the URL stay immediate, since the filter panel
  // reads decodedFilterParams. The first character and a cleared search apply at once.
  private listSearch = debounced(
    () => this.decodedFilterParams().search,
    (value, last) => (!value || last.status === 'error' || !last.value ? undefined : sleep(SEARCH_DEBOUNCE_MS)),
  );
  // The name search is not part of these: `nameMatches` carries it
  private taskFilterParams = computed(
    () => {
      const { search, ...filter } = this.decodedFilterParams();
      return { ...filter, state: this.state() };
    },
    { equal: deepEquals },
  );
  // Until the first result arrives, a search from the URL shows every task. After that the list keeps the last result
  // until the next one arrives, so it never flashes
  private nameMatches = signal<NameMatches | undefined>(undefined);
  private currentTasks = computed(() =>
    filterTasks(this.taskFilterParams(), this.store.allTasks(), this.nameMatches()),
  );
  // The list follows `currentTasks` one frame later. The count and the chart update in the first frame, and the list swap,
  // the most expensive part with thousands of tasks, in the next one. The first value applies at once.
  private listedTasks = debounced(() => this.currentTasks(), nextFrame);
  private listTasks = computed(() => this.listedTasks.value() ?? []);
  private chartDays = computed(() => chartDays(this.store.allTasks()));
  private chartModel = computed(
    (): ChartModel => ({
      days: this.chartDays(),
      allTasks: this.store.allTasks(),
      current: new Set(this.currentTasks().map((task) => task.id)),
    }),
  );
  private filterRange = computed(
    () => [this.decodedFilterParams().from ?? null, this.decodedFilterParams().to ?? null] as const,
  );

  private filterPresent = computed(() => !!Object.keys(this.decodedFilterParams()).length);
  private filterToggles = signal<boolean | undefined>(undefined);
  private searchOpened = computed(() => {
    const filterPresent = this.filterPresent();
    const filterToggles = this.filterToggles();
    return filterToggles !== undefined ? filterToggles : filterPresent;
  });
  private filterTogglePointed = signal(false);
  private hoveredBar = signal<HoveredBar | null>(null);
  /** While the pointer is on a chart bar: each task of that bar, with its time there, such as "30m on 11/17" */
  private chartHints = computed(() => {
    const hovered = this.searchOpened() ? this.hoveredBar() : null;
    if (!hovered) return null;
    const when =
      hovered.size === 'hour' ? `at ${formatClockTime(hovered.bar.start)}` : `on ${formatMonthDay(hovered.bar.start)}`;
    return new Map([...hovered.bar.tasks].map(([id, duration]) => [id, `${formatDurationShort(duration)} ${when}`]));
  });

  // The currently open task detail component, set by the <router-outlet> activate/deactivate events
  private readonly openTask = signal<ScreenTaskComponent | undefined>(undefined);

  // For scrollToIndex in the template — index of the currently open task
  private currentTaskIndex = computed(() => {
    const taskId = this.openTask()?.taskId();
    return taskId ? this.listTasks().findIndex((t) => t.id === taskId) : -1;
  });

  private isCurrentTaskOpened = computed(() => !!this.openTask());
  /** The list item with keyboard focus on it or inside it, such as on its actions button */
  private focusedTaskId = signal<TaskId | undefined>(undefined);
  /** The list item under the pointer */
  private pointedTaskId = signal<TaskId | undefined>(undefined);
  /** The task the chart shows in its colour, with every other task in grey: the pointed one, else the focused one, else the open one */
  private chartHighlightedTask = computed(
    () => this.pointedTaskId() ?? this.focusedTaskId() ?? this.openTask()?.taskId(),
  );

  /**
   * What the chart in the filter panel shows. The closed panel stays in the page, so its chart keeps the last values and
   * costs nothing while tasks change. It catches up when the pointer reaches the toggle button, before the click.
   */
  private filterChart = linkedSignal<FilterChart | undefined, FilterChart>({
    source: () =>
      this.searchOpened() || this.filterTogglePointed()
        ? { model: this.chartModel(), highlighted: this.chartHighlightedTask() }
        : undefined,
    computation: (current, previous) => current ?? previous?.value ?? { model: untracked(this.chartModel) },
  });

  constructor() {
    // When the filter opens, Fuse loads and gets the names, so the first keystroke does not wait for them. When it closes,
    // the search workers stop.
    effect(() => {
      if (this.searchOpened()) this.nameSearch.prepare(this.store.allTasks()).catch((error) => console.error(error));
      else this.nameSearch.release().catch((error) => console.error(error));
    });
    effect((onCleanup) => {
      const text = (this.listSearch.value() ?? '').trim();
      const tasks = this.store.allTasks();
      if (!text) return void this.nameMatches.set(undefined);
      let current = true;
      onCleanup(() => (current = false));
      this.nameSearch.search(text, tasks).then(
        (ids) => current && this.nameMatches.set(ids),
        (error) => console.error(error),
      );
    });
    injectHotkeys([
      {
        hotkey: KEYS_ADD,
        callback: () => this.routedDialogs.navigate(['tasks', 'create']),
        options: { meta: { name: 'Add task', group: 'General' } },
      },
      {
        hotkey: KEYS_NEXT,
        callback: () => this.openAdjacentTask(1),
        options: { meta: { name: 'Next/prev task', group: 'Navigation' } },
      },
      {
        hotkey: KEYS_PREV,
        callback: () => this.openAdjacentTask(-1),
        options: { meta: { name: 'Next/prev task', group: 'Navigation' } },
      },
      {
        hotkey: KEYS_SEARCH,
        callback: () => this.toggleFilter(),
        options: { meta: { name: 'Toggle search', group: 'General' } },
      },
    ]);
    // The list gets taller when the filter closes, and the virtual scroll does not notice that by itself. This reads the
    // height before the filter panel changes it for the length of its slide.
    afterRenderEffect({
      earlyRead: () => {
        this.searchOpened();
        this.viewport()?.checkViewportSize();
      },
    });
    // Scroll to top when tasks change
    effect(() => {
      this.listTasks();
      afterNextRender(
        {
          read: () => {
            this.viewport()?.scrollToIndex(0);
          },
        },
        {
          injector: this.injector,
        },
      );
    });
  }

  private taskDuration = taskDuration;
  private taskColor = taskColor;
  private tasksDuration = tasksDuration;
  private taskState = TaskState;
  private isTaskRunning = isTaskRunning;
  private taskId: TrackByFunction<Task> = (_, task) => task.id;

  private openAdjacentTask(delta: 1 | -1) {
    const state = this.state();
    const tasks = this.currentTasks();
    const currentIndex = tasks.findIndex((t) => t.id === this.openTask()?.taskId());
    const len = tasks.length;
    // Wrap around the list; with no task open, next opens the first and prev the last
    const from = currentIndex < 0 ? (delta > 0 ? -1 : 0) : currentIndex;
    const nextTaskId = len ? tasks[(from + delta + len) % len]?.id : null;
    if (state && nextTaskId) this.router.navigate([state, nextTaskId], { queryParamsHandling: 'merge' });
  }
  private toggleFilter(opened?: boolean) {
    this.filterToggles.update(() => opened ?? !this.searchOpened());
  }
  private onDrop(
    {
      item: {
        data: [session, fromTaskid],
      },
    }: SessionDragEvent,
    item: Task,
  ) {
    if (session && fromTaskid) this.store.moveSessionToTask(fromTaskid, item.id, session);
  }
}
