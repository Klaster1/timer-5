import { animate, style, transition, trigger } from '@angular/animations';
import { A11yModule } from '@angular/cdk/a11y';
import { CdkConnectedOverlay, ConnectedPosition } from '@angular/cdk/overlay';
import { Component, DestroyRef, computed, effect, inject, input, output, signal } from '@angular/core';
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
import { FilterMatrixParams, encodeFilterParams } from '@app/domain/router';
import { TaskId } from '@app/domain/task';
import { AppStore } from '@app/providers/state';
import { SearchHelpComponent } from '@app/search-help/search-help';
import { deepEquals } from '@app/utils/assert';
import { endOfDay } from 'date-fns/endOfDay';
import { endOfMonth } from 'date-fns/endOfMonth';
import { endOfWeek } from 'date-fns/endOfWeek';
import { endOfYear } from 'date-fns/endOfYear';
import { startOfDay } from 'date-fns/startOfDay';
import { startOfMinute } from 'date-fns/startOfMinute';
import { startOfMonth } from 'date-fns/startOfMonth';
import { startOfWeek } from 'date-fns/startOfWeek';
import { startOfYear } from 'date-fns/startOfYear';
import { subDays } from 'date-fns/subDays';
import { subMonths } from 'date-fns/subMonths';
import { subWeeks } from 'date-fns/subWeeks';
import { subYears } from 'date-fns/subYears';
import { debounceTime, distinctUntilChanged } from 'rxjs';
import { ButtonResetInputComponent } from '../../directives/button-reset-input';
import { HoveredBar, TimelineChartUplotComponent } from './timeline-chart-uplot';

interface FilterFormData {
  search: string;
  from: Date | null;
  to: Date | null;
  durationSort: 'longestFirst' | 'shortestFirst' | null;
}

@Component({
  selector: 'tasks-filter',
  templateUrl: './tasks-filter.html',
  styleUrls: ['./tasks-filter.scss'],
  animations: [
    trigger('inOutAnimation', [
      transition(':enter', [style({ opacity: 0 }), animate('300ms ease-out', style({ opacity: 1 }))]),
    ]),
  ],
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

  // Inputs from parent (screen-tasks)
  public readonly chartModel = input<ChartModel | undefined>(undefined);
  public readonly chartHighlightedTask = input<TaskId | undefined>(undefined);
  public readonly filterRange = input<readonly [Date | null, Date | null] | undefined>(undefined);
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
    this.filterModel.update((m) => ({
      ...m,
      from: startOfDay(new Date()),
      to: startOfMinute(endOfDay(new Date())),
    }));
  }
  private setYesterday() {
    this.filterModel.update((m) => ({
      ...m,
      from: startOfDay(subDays(new Date(), 1)),
      to: startOfMinute(endOfDay(subDays(new Date(), 1))),
    }));
  }
  private setThisWeek() {
    this.filterModel.update((m) => ({
      ...m,
      from: startOfWeek(new Date(), { weekStartsOn: 1 }),
      to: startOfMinute(endOfWeek(new Date(), { weekStartsOn: 1 })),
    }));
  }
  private setPreviousWeek() {
    this.filterModel.update((m) => ({
      ...m,
      from: startOfWeek(subWeeks(new Date(), 1), { weekStartsOn: 1 }),
      to: startOfMinute(endOfWeek(subWeeks(new Date(), 1), { weekStartsOn: 1 })),
    }));
  }
  private setThisMonth() {
    this.filterModel.update((m) => ({
      ...m,
      from: startOfMonth(new Date()),
      to: startOfMinute(endOfMonth(new Date())),
    }));
  }
  private setPreviousMonth() {
    this.filterModel.update((m) => ({
      ...m,
      from: startOfMonth(subMonths(new Date(), 1)),
      to: startOfMinute(endOfMonth(subMonths(new Date(), 1))),
    }));
  }
  private setThisYear() {
    this.filterModel.update((m) => ({
      ...m,
      from: startOfYear(new Date()),
      to: startOfMinute(endOfYear(new Date())),
    }));
  }
  private setPreviousYear() {
    this.filterModel.update((m) => ({
      ...m,
      from: startOfYear(subYears(new Date(), 1)),
      to: startOfMinute(endOfYear(subYears(new Date(), 1))),
    }));
  }
}
