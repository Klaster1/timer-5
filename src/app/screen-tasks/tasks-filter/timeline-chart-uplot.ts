import {
  Component,
  DestroyRef,
  ElementRef,
  ViewEncapsulation,
  afterNextRender,
  effect,
  inject,
  input,
  output,
} from '@angular/core';
import { Bar, BarSize, ChartModel, ScaleRange, chartBars, splitBar, taskColor } from '@app/domain/chart';
import { Milliseconds, daysToMilliseconds, formatDurationShort } from '@app/domain/date-time';
import { TaskId } from '@app/domain/task';
import { AppStore } from '@app/providers/state';
import { isNumber } from '@app/utils/assert';
import { format } from 'date-fns/format';
import { millisecondsToSeconds } from 'date-fns/millisecondsToSeconds';
import { secondsToMilliseconds } from 'date-fns/secondsToMilliseconds';
import uPlot, { AlignedData } from 'uplot';

export type HoveredBar = { bar: Bar; size: BarSize };

const MINUTE = 60_000;
const HOUR = 60 * MINUTE;
/** Hourly bars when this much time or less is in view */
const HOURLY_BARS_MAX_RANGE: Milliseconds = daysToMilliseconds(2);
/** The lowest top of the Y axis, so a short time reads as short */
const MIN_Y_MAX: Record<BarSize, Milliseconds> = { day: HOUR, hour: 15 * MINUTE };
const Y_STEPS: Milliseconds[] = [
  MINUTE,
  5 * MINUTE,
  15 * MINUTE,
  30 * MINUTE,
  HOUR,
  2 * HOUR,
  4 * HOUR,
  6 * HOUR,
  12 * HOUR,
  24 * HOUR,
];
const MAX_Y_TICKS = 5;
// The app's font. uPlot's default, system-ui, is a different font on each OS and on each Linux machine
const AXIS_FONT = '12px Roboto, "Helvetica Neue", sans-serif';
/** The mark under each bar with time of the highlighted task, in CSS pixels */
const HIGHLIGHT_MARK_OFFSET = 6;
const HIGHLIGHT_MARK_RADIUS = 3;
/** The highlighted task's parts are at least this wide, in CSS pixels */
const HIGHLIGHT_MIN_WIDTH = 2;
/** A bar with any time is at least this high, in CSS pixels */
const MIN_BAR_HEIGHT = 3;

const yStep = (max: Milliseconds): Milliseconds => Y_STEPS.find((step) => max / step <= MAX_Y_TICKS) ?? Y_STEPS.at(-1)!;

const emptyData: AlignedData = [[], [], [], []];

@Component({
  selector: 'timeline-chart-uplot',
  template: ``,
  styleUrl: '../../../../node_modules/uplot/dist/uPlot.min.css',
  encapsulation: ViewEncapsulation.None,
  styles: [
    `
      timeline-chart-uplot {
        display: block;
        width: 100%;
        height: 100%;
        position: relative;
        overflow: hidden;

        .uplot {
          position: absolute;
          font-family: Roboto, 'Helvetica Neue', sans-serif !important;

          & th {
            font-weight: 400 !important;
          }
          .u-value {
            vertical-align: -1px;
          }
          .u-marker {
            display: none;
          }
        }
        .hidden {
          display: none !important;
        }
        .chart-message {
          position: absolute;
          inset: 0;
          display: flex;
          align-items: center;
          justify-content: center;
          opacity: 0.7;
          pointer-events: none;

          &[hidden] {
            display: none;
          }
        }
      }
    `,
  ],
})
export class TimelineChartUplotComponent {
  private elementRef = inject<ElementRef<HTMLElement>>(ElementRef);
  private destroyRef = inject(DestroyRef);
  private store = inject(AppStore);

  public model = input<ChartModel>();
  /** A task of the list to show in its colour, with every other task in grey */
  public highlighted = input<TaskId>();
  public range = input<ScaleRange>();
  public rangeChange = output<ScaleRange>();
  /** The bar under the pointer, or `null` when the pointer leaves the bars */
  public hoveredBarChange = output<HoveredBar | null>();

  private uplot?: uPlot;
  private readonly headerHeight = 31;
  private resizeObserver?: ResizeObserver;
  /** Set while the chart changes its own scales, so only a zoom by the user changes the filter */
  private programmatic = false;
  private colors = { stroke: '', other: '' };
  /** The bars in view: hourly when zoomed in to a day or two, daily otherwise */
  private view: { size: BarSize; bars: Bar[]; hasCurrentTime: boolean } = {
    size: 'day',
    bars: [],
    hasCurrentTime: false,
  };
  private hoveredBar: Bar | null = null;
  private message?: HTMLElement;

  constructor() {
    effect(() => {
      this.store.theme();
      const style = window.getComputedStyle(this.elementRef.nativeElement);
      this.colors = {
        stroke: style.color,
        other: style.getPropertyValue('--mat-form-field-filled-container-color'),
      };
      const u = this.uplot;
      if (!u) return;
      u.axes.forEach((a) => (a.stroke = () => this.colors.stroke));
      u.redraw(false);
    });
    effect(() => {
      const data = this.chartData(this.model());
      this.withoutRangeChange((u) => {
        u.setData(data, false);
        this.updateView(u);
      });
    });
    effect(() => this.setRange(this.range()));
    effect(() => {
      this.highlighted();
      this.uplot?.redraw(false);
    });
    this.destroyRef.onDestroy(() => {
      this.resizeObserver?.disconnect();
      this.uplot?.destroy();
    });
    afterNextRender(() => this.createChart());
  }

  /** One point at the start and one at the end of each day: the X scale and the zoom work on days */
  private chartData(model: ChartModel | undefined): AlignedData {
    if (!model?.days.length) return emptyData;
    const times: number[] = [];
    const zeros: number[] = [];
    for (const bar of model.days) {
      times.push(millisecondsToSeconds(bar.start), millisecondsToSeconds(bar.end) - 1);
      zeros.push(0, 0);
    }
    return [times, zeros, zeros, zeros];
  }

  private withoutRangeChange(fn: (u: uPlot) => void) {
    const u = this.uplot;
    if (!u) return;
    this.programmatic = true;
    try {
      u.batch(() => fn(u));
    } finally {
      this.programmatic = false;
    }
  }

  private setRange(value: ScaleRange | undefined) {
    const u = this.uplot;
    if (!value || !u) return;
    const times = u.data[0];
    const dataMin = times[0];
    const dataMax = times.at(-1);
    const now = millisecondsToSeconds(Date.now());
    const newMin = value[0] instanceof Date ? millisecondsToSeconds(value[0].valueOf()) : (dataMin ?? now);
    const newMax = value[1] instanceof Date ? millisecondsToSeconds(value[1].valueOf()) : (dataMax ?? now);
    if (Math.round(u.scales.x?.min ?? -1) === newMin && Math.round(u.scales.x?.max ?? -1) === newMax) return;
    this.withoutRangeChange((u) => u.setScale('x', { min: newMin, max: newMax }));
  }

  /**
   * Picks the bars for the X range in view, and the top of the Y scale that fits them. Inside uPlot's own scale update,
   * the Y scale waits for the next microtask: uPlot commits a scale set during its commit only with the next change.
   */
  private updateView(u: uPlot, deferY = false) {
    const model = this.model();
    const min = u.scales.x?.min;
    const max = u.scales.x?.max;
    if (!model?.days.length || !isNumber(min) || !isNumber(max)) {
      this.view = { size: 'day', bars: [], hasCurrentTime: false };
    } else {
      const from = secondsToMilliseconds(min);
      const to = secondsToMilliseconds(max);
      const size: BarSize = to - from <= HOURLY_BARS_MAX_RANGE ? 'hour' : 'day';
      const bars =
        size === 'hour'
          ? chartBars(model.allTasks, 'hour', from, to)
          : model.days.filter((bar) => bar.end > from && bar.start < to);
      const hasCurrentTime = bars.some((bar) => splitBar(bar, model.current).current > 0);
      this.view = { size, bars, hasCurrentTime };
    }
    const highest = Math.max(MIN_Y_MAX[this.view.size], ...this.view.bars.map((bar) => bar.duration));
    const step = yStep(highest);
    const yMax = Math.ceil(highest / step) * step;
    if (deferY) queueMicrotask(() => u.scales.m?.max !== yMax && u.setScale('m', { min: 0, max: yMax }));
    else u.setScale('m', { min: 0, max: yMax });

    const legendRows = u.root.querySelectorAll('.u-legend .u-series');
    const label = legendRows[0]?.querySelector('.u-label');
    if (label) label.textContent = this.view.size === 'hour' ? 'Hour' : 'Day';
    const hasOtherTime = !!model && model.days.some((bar) => splitBar(bar, model.current).other > 0);
    legendRows[2]?.classList.toggle('hidden', !hasOtherTime);
    if (this.message) this.message.hidden = !model?.current.size || this.view.hasCurrentTime;
  }

  private barAtCursor(u: uPlot): Bar | null {
    const left = u.cursor.left;
    if (!isNumber(left) || left < 0) return null;
    const time = secondsToMilliseconds(u.posToVal(left, 'x'));
    return this.view.bars.find((bar) => bar.start <= time && time < bar.end) ?? null;
  }

  private drawBars(u: uPlot) {
    const model = this.model();
    if (!model) return;
    const { ctx, bbox } = u;
    const pxRatio = uPlot.pxRatio;
    const highlighted = model.current.has(this.highlighted() ?? '') ? this.highlighted() : undefined;
    const base = u.valToPos(0, 'm', true);
    ctx.save();
    ctx.beginPath();
    // The clip leaves room under the plot for the highlight marks
    const markRoom = (HIGHLIGHT_MARK_OFFSET + HIGHLIGHT_MARK_RADIUS) * pxRatio;
    ctx.rect(bbox.left, bbox.top, bbox.width, bbox.height + markRoom);
    ctx.clip();
    // The highlighted task's parts, drawn after every bar: on a long range several days share one pixel column, and a
    // later bar would paint over them
    const highlights: { x: number; width: number; height: number }[] = [];
    for (const bar of this.view.bars) {
      if (!bar.duration) continue;
      const x0 = Math.round(u.valToPos(millisecondsToSeconds(bar.start), 'x', true));
      const x1 = Math.round(u.valToPos(millisecondsToSeconds(bar.end), 'x', true));
      const gap = x1 - x0 > 3 * pxRatio ? pxRatio : 0;
      const width = Math.max(x1 - x0 - gap, pxRatio);
      const height = Math.max(base - u.valToPos(bar.duration, 'm', true), MIN_BAR_HEIGHT * pxRatio);
      const pxPerMs = height / bar.duration;
      let top = base;
      // The tasks of the list in their colours, and the other tasks in grey on top. With a highlighted task, every
      // task is grey, and the highlighted one goes over it at the bottom of the bar in its colour.
      if (highlighted) {
        const highlightedTime = bar.tasks.get(highlighted);
        if (highlightedTime) highlights.push({ x: x0 + gap, width, height: highlightedTime * pxPerMs });
      } else {
        for (const [id, duration] of bar.tasks) {
          if (!model.current.has(id)) continue;
          ctx.fillStyle = taskColor(id);
          ctx.fillRect(x0 + gap, top - duration * pxPerMs, width, duration * pxPerMs);
          top -= duration * pxPerMs;
        }
      }
      if (top > base - height) {
        ctx.fillStyle = this.colors.other;
        ctx.fillRect(x0 + gap, base - height, width, top - (base - height));
      }
    }
    if (highlighted) {
      ctx.fillStyle = taskColor(highlighted);
      for (const { x, width, height } of highlights) {
        // A part too thin or too short to see still shows as a line
        const visibleWidth = Math.max(width, HIGHLIGHT_MIN_WIDTH * pxRatio);
        const visibleHeight = Math.max(height, MIN_BAR_HEIGHT * pxRatio);
        ctx.fillRect(x + (width - visibleWidth) / 2, base - visibleHeight, visibleWidth, visibleHeight);
        // A mark under the axis finds the bar on a long range
        ctx.beginPath();
        ctx.arc(x + width / 2, base + HIGHLIGHT_MARK_OFFSET * pxRatio, HIGHLIGHT_MARK_RADIUS * pxRatio, 0, 2 * Math.PI);
        ctx.fill();
      }
    }
    ctx.restore();
  }

  private createChart() {
    const host = this.elementRef.nativeElement;
    this.resizeObserver = new ResizeObserver(([entry]) => {
      if (entry)
        this.withoutRangeChange((u) =>
          u.setSize({
            width: Math.floor(entry.contentRect.width),
            height: Math.floor(entry.contentRect.height - this.headerHeight),
          }),
        );
    });
    this.resizeObserver.observe(host);
    const grid = { stroke: 'rgba(128, 128, 128, 0.1)', width: 1 };
    const legendValue = (fn: (bar: Bar, model: ChartModel) => string) => (u: uPlot) => {
      const bar = this.barAtCursor(u);
      const model = this.model();
      return bar && model ? fn(bar, model) : '-';
    };
    this.programmatic = true;
    this.uplot = new uPlot(
      {
        width: host.offsetWidth,
        height: host.offsetHeight - this.headerHeight,
        cursor: { y: false, points: { show: false } },
        hooks: {
          draw: [(u) => this.drawBars(u)],
          setCursor: [
            (u) => {
              const bar = this.barAtCursor(u);
              if (bar === this.hoveredBar) return;
              this.hoveredBar = bar;
              // The legend follows the bar: uPlot updates it only when the nearest data point changes, a day apart
              u.setLegend({}, false);
              this.hoveredBarChange.emit(bar?.duration ? { bar, size: this.view.size } : null);
            },
          ],
          setScale: [
            (u, key) => {
              if (key !== 'x') return;
              this.updateView(u, true);
              const scale = u.scales.x;
              if (this.programmatic || !scale || !isNumber(scale.min) || !isNumber(scale.max)) return;
              const dataMin = u.data[0][0];
              const dataMax = u.data[0].at(-1);
              const min = scale.min === dataMin ? null : new Date(secondsToMilliseconds(scale.min));
              const max = scale.max === dataMax ? null : new Date(secondsToMilliseconds(scale.max));
              this.rangeChange.emit([min, max]);
            },
          ],
        },
        scales: {
          m: { auto: false },
          x: {
            time: true,
            auto: true,
            range: (self, min, max) => {
              // A range from the filter fields shows as it is, in hourly bars when it is short
              if (this.programmatic && max > min) return [min, max];
              const currentMin = self.scales.x!.min!;
              const currentMax = self.scales.x!.max!;
              const minRangeWidth = millisecondsToSeconds(daysToMilliseconds(0.99));
              const missingRange = max - min;
              return missingRange <= minRangeWidth
                ? [currentMin - missingRange * 0.5, currentMax + missingRange * 0.5]
                : [min, max];
            },
          },
        },
        series: [
          {
            label: 'Day',
            value: legendValue((bar) =>
              this.view.size === 'hour'
                ? `${format(bar.start, 'yyyy-MM-dd HH:mm')}–${format(bar.end, 'HH:mm')}`
                : format(bar.start, 'yyyy-MM-dd'),
            ),
          },
          {
            label: 'Time',
            scale: 'm',
            paths: () => null,
            points: { show: false },
            value: legendValue((bar, model) => formatDurationShort(splitBar(bar, model.current).current)),
          },
          {
            label: 'Other tasks',
            scale: 'm',
            paths: () => null,
            points: { show: false },
            value: legendValue((bar, model) => formatDurationShort(splitBar(bar, model.current).other)),
          },
          {
            label: 'Tasks',
            scale: 'm',
            paths: () => null,
            points: { show: false },
            value: legendValue((bar, model) =>
              String([...bar.tasks.keys()].filter((id) => model.current.has(id)).length),
            ),
          },
        ],
        axes: [
          { grid, ticks: grid, font: AXIS_FONT },
          {
            scale: 'm',
            size: 50,
            label: 'Time',
            font: AXIS_FONT,
            labelFont: AXIS_FONT,
            grid,
            ticks: grid,
            splits: (_u, _axis, min, max) => {
              const step = yStep(max);
              const splits: number[] = [];
              for (let tick = min; tick <= max; tick += step) splits.push(tick);
              return splits;
            },
            values: (_u, ticks) => ticks.map(formatDurationShort),
          },
        ],
      },
      this.chartData(this.model()),
      host,
    );
    // The canvas draws the fallback font until the web font loads
    document.fonts.load(AXIS_FONT).then(() => this.uplot?.redraw(false));
    // uPlot sets its first scales in a microtask
    queueMicrotask(() => (this.programmatic = false));
    this.message = document.createElement('div');
    this.message.className = 'chart-message';
    this.message.textContent = 'No time recorded for the tasks in this list';
    this.message.hidden = true;
    this.uplot.over.appendChild(this.message);
    this.withoutRangeChange((u) => {
      u.axes.forEach((a) => (a.stroke = () => this.colors.stroke));
      this.updateView(u);
    });
    this.setRange(this.range());
  }
}
