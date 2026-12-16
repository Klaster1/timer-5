import { A11yModule, InputModalityDetector } from '@angular/cdk/a11y';
import { CdkConnectedOverlay, ConnectedPosition } from '@angular/cdk/overlay';
import {
  Component,
  DestroyRef,
  ElementRef,
  computed,
  effect,
  inject,
  input,
  output,
  signal,
  viewChild,
} from '@angular/core';
import { takeUntilDestroyed, toObservable } from '@angular/core/rxjs-interop';
import { FormField, FormRoot, form as signalForm } from '@angular/forms/signals';
import { MatIconButton } from '@angular/material/button';
import { MatFormField, MatLabel, MatSuffix } from '@angular/material/form-field';
import { MatIcon } from '@angular/material/icon';
import { MatInput } from '@angular/material/input';
import { MatMenu, MatMenuItem, MatMenuTrigger } from '@angular/material/menu';
import { MatOption, MatSelect } from '@angular/material/select';
import { MatTooltip } from '@angular/material/tooltip';
import { Router } from '@angular/router';
import { DatetimeLocalDirective } from '@app/directives/datetime-local';
import { ChartModel, ScaleRange } from '@app/domain/chart';
import { calendarPeriod } from '@app/domain/date-time';
import { FilterMatrixParams, encodeFilterParams } from '@app/domain/router';
import { TaskId } from '@app/domain/task';
import { AppStore } from '@app/providers/state';
import { SearchHelpComponent } from '@app/search-help/search-help';
import { deepEquals } from '@app/utils/assert';
import { debounceTime, distinctUntilChanged } from 'rxjs';
import { ButtonResetInputComponent } from '../../directives/button-reset-input';
import { HoveredBar, TimelineChartUplotComponent } from './timeline-chart-uplot';

interface FilterFormData {
  search: string;
  from: Temporal.Instant | null;
  to: Temporal.Instant | null;
  durationSort: 'longestFirst' | 'shortestFirst' | null;
}

@Component({
  selector: 'tasks-filter',
  templateUrl: './tasks-filter.html',
  styleUrls: ['./tasks-filter.scss'],
  imports: [
    MatIconButton,
    MatSelect,
    MatOption,
    MatIcon,
    MatMenu,
    MatMenuTrigger,
    MatMenuItem,
    MatFormField,
    MatSuffix,
    MatLabel,
    MatInput,
    FormField,
    FormRoot,
    DatetimeLocalDirective,
    A11yModule,
    TimelineChartUplotComponent,
    ButtonResetInputComponent,
    MatTooltip,
    CdkConnectedOverlay,
    SearchHelpComponent,
  ],
})
export class TasksFilterComponent {
  private store = inject(AppStore);
  private router = inject<Router>(Router);
  private destroyRef = inject(DestroyRef);
  private inputModality = inject(InputModalityDetector);

  // Inputs from parent (screen-tasks)
  public readonly chartModel = input<ChartModel | undefined>(undefined);
  public readonly chartHighlightedTask = input<TaskId | undefined>(undefined);
  public readonly filterRange = input<ScaleRange | undefined>(undefined);
  public readonly decodedFilterParams = input<FilterMatrixParams>({});
  public readonly hoveredBarChange = output<HoveredBar | null>();

  private searchHelpOpened = signal(false);
  // Under the field, or above it when the space below is short
  private searchHelpPositions: ConnectedPosition[] = [
    { originX: 'start', originY: 'bottom', overlayX: 'start', overlayY: 'top', offsetY: 4 },
    { originX: 'start', originY: 'top', overlayX: 'start', overlayY: 'bottom', offsetY: -4 },
  ];

  private hasAnyTasks = computed(() => this.store.allTasks().length > 0);

  private dataRange = computed(() => {
    const model = this.chartModel();
    const range = this.filterRange();
    if (!model?.days.length || !range) return undefined;
    return { model, range } as const;
  });

  private filterModel = signal<FilterFormData>({
    search: '',
    from: null,
    to: null,
    durationSort: null,
  });
  private form = signalForm(this.filterModel);

  constructor() {
    this.destroyRef.onDestroy(() => {
      this.router.navigate([], { queryParams: {} });
    });
    effect(() => {
      const params = this.decodedFilterParams();
      this.filterModel.set({
        search: params.search ?? '',
        from: params.from ?? null,
        to: params.to ?? null,
        durationSort: params.durationSort ?? null,
      });
    });
    // TODO: replace with debounced() from @angular/core once its async timing
    // is compatible with the URL↔form sync loop (currently breaks filter tests).
    toObservable(this.filterModel)
      .pipe(debounceTime(10), distinctUntilChanged(deepEquals), takeUntilDestroyed())
      .subscribe((value) => this.router.navigate([], { queryParams: encodeFilterParams(this.toFilterParams(value)) }));
  }

  public readonly filterForm = viewChild.required('filterForm', { read: ElementRef<HTMLFormElement> });
  /**
   * TanStack leaves letters to a focused combobox, for its type-to-find, so while the select keeps focus after a pick
   * the letter shortcuts do nothing. After a pick with the mouse or a finger, focus moves to the form: TanStack leaves
   * it no keys, and Escape there still closes the filter, which it would not from the page body. A keyboard user keeps
   * focus on the select. The select returns focus to itself when its panel closes, before
   * `closed` emits, and the modality changes only on a key, mouse or touch press, so it is still the pick's own.
   */
  private releaseDurationSelect() {
    const modality = this.inputModality.mostRecentModality;
    if (modality === 'mouse' || modality === 'touch') this.filterForm().nativeElement.focus();
  }

  // The overlay closes the tips on the "Esc" keydown. The keyup that follows must not close the filter panel as well,
  // which the task list does on "Esc".
  private escapeClosedSearchHelp = false;
  private onEscapeKeyup(event: Event) {
    if (!this.escapeClosedSearchHelp) return;
    this.escapeClosedSearchHelp = false;
    event.stopPropagation();
  }

  private toFilterParams(data: FilterFormData): FilterMatrixParams {
    return {
      search: data.search || undefined,
      from: data.from ?? undefined,
      to: data.to ?? undefined,
      durationSort: data.durationSort ?? undefined,
    };
  }

  private onChartRangeChange(e: ScaleRange) {
    this.filterModel.update((m) => ({ ...m, from: e[0], to: e[1] }));
  }

  private setAnyTime() {
    this.filterModel.update((m) => ({ ...m, from: null, to: null }));
  }
  private setToday() {
    this.filterModel.update((m) => ({ ...m, ...calendarPeriod('day') }));
  }
  private setYesterday() {
    this.filterModel.update((m) => ({ ...m, ...calendarPeriod('day', 1) }));
  }
  private setThisWeek() {
    this.filterModel.update((m) => ({ ...m, ...calendarPeriod('week') }));
  }
  private setPreviousWeek() {
    this.filterModel.update((m) => ({ ...m, ...calendarPeriod('week', 1) }));
  }
  private setThisMonth() {
    this.filterModel.update((m) => ({ ...m, ...calendarPeriod('month') }));
  }
  private setPreviousMonth() {
    this.filterModel.update((m) => ({ ...m, ...calendarPeriod('month', 1) }));
  }
  private setThisYear() {
    this.filterModel.update((m) => ({ ...m, ...calendarPeriod('year') }));
  }
  private setPreviousYear() {
    this.filterModel.update((m) => ({ ...m, ...calendarPeriod('year', 1) }));
  }
}
