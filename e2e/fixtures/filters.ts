import type { Page } from '@playwright/test';
import { expect, test } from '@playwright/test';
import { ScreenTask } from '../page-objects/screen-task';
import { ScreenTasks } from '../page-objects/screen-tasks';
import {
  getFilterParams,
  getLocationSearch,
  instantMilliseconds,
  pressCombo,
  reloadIgnoringCache,
  seedTasks,
  session,
  type SeedTask,
} from '../utils';

test.describe('Filters', () => {
  let screenTask: ScreenTask;
  let screenTasks: ScreenTasks;

  test.beforeEach(async ({ page }) => {
    await page.goto('/');
    screenTask = new ScreenTask(page);
    screenTasks = new ScreenTasks(page);
  });

  test('Name', async ({ page }) => {
    // Have some tasks with uppercase names
    await screenTasks.addTask('GAME');
    await screenTasks.addTask('FOO');
    await screenTasks.addTask('BAR');
    await screenTasks.addTask('BAZ');

    // Send "ctrl+f" keys
    await pressCombo(page, 'ctrl+f');

    // Tasks added in the app get random ids, so their colours change from run to run
    await expect(page).toHaveScreenshot('filters-empty-filter.webp', { mask: [screenTasks.taskColor()] });
    // Fill in the "Name filter", in lowercase
    await screenTasks.filter.name.input().fill('game');

    // Assert current task is still opened
    await expect(screenTask.name()).toHaveText('BAZ');
    // Assert the displayed tasks match the filter
    await expect(screenTasks.taskItem()).toHaveCount(1);
    await expect(screenTasks.taskName().nth(0)).toHaveText('GAME');
    await expect(page).toHaveScreenshot('filters-name-filled.webp', { mask: [screenTasks.taskColor()] });

    // Assert the URL ends with "?search=${value}"
    await expect.poll(async () => getLocationSearch(page)).toBe('?search=game');

    // Reload the page, assert the filter is still open and applied
    await reloadIgnoringCache(page);
    await expect(screenTasks.taskItem()).toHaveCount(1);
    await expect(screenTasks.taskName().nth(0)).toHaveText('GAME');

    // Clear the filter value with "Clear" button in the form control
    await screenTasks.filter.name.buttonClear().click();
    await expect(page).toHaveScreenshot('filters-cleared.webp', { mask: [screenTasks.taskColor()] });

    // Assert all tasks are displayed
    await expect(screenTasks.taskItem()).toHaveCount(4);
    await expect.poll(async () => getLocationSearch(page)).toBe('');
  });

  test('Date range: yesterday excludes running tasks started today', async ({ page }) => {
    const now = Temporal.Now.zonedDateTimeISO();
    const startOfToday = now.startOfDay();
    const yesterdayStart = startOfToday.subtract({ days: 1 });
    const yesterdayEnd = yesterdayStart.with({ hour: 23, minute: 59, second: 59, millisecond: 999 });
    const yesterdaySessionStart = yesterdayStart.with({ hour: 10 });
    const yesterdaySessionEnd = yesterdayStart.with({ hour: 11 });

    let todayRunningStart = now.epochMilliseconds - 60 * 1000;
    if (todayRunningStart < startOfToday.epochMilliseconds) {
      todayRunningStart = startOfToday.epochMilliseconds + 1000;
    }
    if (todayRunningStart > now.epochMilliseconds) {
      todayRunningStart = now.epochMilliseconds - 1000;
    }

    const toSec = (ms: number) => Math.floor(ms / 1000);

    await page.localStorage.setItem(
      'tasks',
      JSON.stringify({
        version: 1,
        value: [
          {
            id: 'y1',
            name: 'YESTERDAY TASK',
            state: 0,
            sessions: [[toSec(yesterdaySessionStart.epochMilliseconds), toSec(yesterdaySessionEnd.epochMilliseconds)]],
          },
          {
            id: 't1',
            name: 'TODAY RUNNING TASK',
            state: 0,
            sessions: [[toSec(todayRunningStart), null]],
          },
        ],
      }),
    );

    const from = encodeURIComponent(yesterdayStart.toInstant().toString({ fractionalSecondDigits: 3 }));
    const to = encodeURIComponent(yesterdayEnd.toInstant().toString({ fractionalSecondDigits: 3 }));

    await page.goto(`/active?from=${from}&to=${to}`);

    await expect(screenTasks.taskItemByText('TODAY RUNNING TASK')).toHaveCount(0);
    await expect(screenTasks.taskItemByText('YESTERDAY TASK')).toHaveCount(1);
  });

  test('No tasks + filters: chart is hidden', async ({ page }) => {
    await page.localStorage.setItem('tasks', JSON.stringify({ version: 1, value: [] }));

    const from = encodeURIComponent('2024-06-01T00:00:00.000Z');
    const to = encodeURIComponent('2024-06-30T23:59:59.999Z');

    await page.goto(`/all?from=${from}&to=${to}`);

    await expect(screenTasks.filter.name.input()).toBeVisible();
    await expect(screenTasks.filter.chart()).toHaveCount(0);
  });

  // Wednesday, a fixed point in time so the presets and the chart are deterministic. The tests run in UTC.
  const NOW = instantMilliseconds('2026-11-18T12:00:00.000Z');

  const filterTasksByRange = <T extends { sessions: readonly (readonly [number, number | null])[] }>(
    tasks: T[],
    from: number | null,
    to: number | null,
  ) =>
    tasks.filter((task) =>
      task.sessions.some(([start, end]) => (!from || start >= from) && (!to || (end ?? start) <= to)),
    );

  test('Duration', async ({ page }) => {
    // Have some tasks with varying duration, the most recently used one is the shortest
    await page.clock.install({ time: NOW });
    await seedTasks(page, [
      { name: 'Two hours', sessions: [session('2026-11-10T10:00:00Z', '2026-11-10T12:00:00Z')] },
      { name: 'One hour', sessions: [session('2026-11-11T10:00:00Z', '2026-11-11T11:00:00Z')] },
      { name: 'Three hours', sessions: [session('2026-11-12T10:00:00Z', '2026-11-12T13:00:00Z')] },
      { name: 'Half an hour', sessions: [session('2026-11-13T10:00:00Z', '2026-11-13T10:30:00Z')] },
    ]);
    await page.goto('/all');

    // Send "ctrl+f" keys
    await pressCombo(page, 'ctrl+f');
    // Assert the duration sort value is not set
    await expect(screenTasks.filter.duration.select()).toHaveClass(/mat-mdc-select-empty/);
    await expect(screenTasks.taskName()).toHaveText(['Half an hour', 'Three hours', 'One hour', 'Two hours']);

    // Choose the "Longest first" sort
    await screenTasks.filter.duration.choose('Longest first');
    // Assert the tasks are sorted accordingly
    await expect(screenTasks.taskName()).toHaveText(['Three hours', 'Two hours', 'One hour', 'Half an hour']);
    // Assert the URL ends with "?durationSort=longestFirst"
    await expect.poll(async () => getLocationSearch(page)).toBe('?durationSort=longestFirst');

    // Choose the "Shortest first" sort
    await screenTasks.filter.duration.choose('Shortest first');
    await expect(screenTasks.taskName()).toHaveText(['Half an hour', 'One hour', 'Two hours', 'Three hours']);
    await expect.poll(async () => getLocationSearch(page)).toBe('?durationSort=shortestFirst');

    // Reload the page, assert the sort is still applied
    await reloadIgnoringCache(page);
    await expect(screenTasks.filter.duration.select()).toContainText('Shortest first');
    await expect(screenTasks.taskName()).toHaveText(['Half an hour', 'One hour', 'Two hours', 'Three hours']);

    // Choose the "Default" sort
    await screenTasks.filter.duration.choose('Default');
    await expect(screenTasks.taskName()).toHaveText(['Half an hour', 'Three hours', 'One hour', 'Two hours']);
    // Assert the URL contains no search query
    await expect.poll(async () => getLocationSearch(page)).toBe('');
  });

  test.describe('Duration and "Esc"', () => {
    test.beforeEach(async ({ page }) => {
      await seedTasks(page, [
        { name: 'Two hours', sessions: [session('2026-11-10T10:00:00Z', '2026-11-10T12:00:00Z')] },
        { name: 'One hour', sessions: [session('2026-11-11T10:00:00Z', '2026-11-11T11:00:00Z')] },
      ]);
      await page.goto('/all');
      await pressCombo(page, 'ctrl+f');
      await expect(screenTasks.filter.panel()).toBeVisible();
    });

    test('A pick with the keyboard keeps focus, and "Esc" closes the filter', async ({ page }) => {
      const select = screenTasks.filter.duration.select();
      await select.focus();
      await page.keyboard.press('Enter');
      await expect(screenTasks.filter.duration.option('Longest first')).toBeVisible();
      await page.keyboard.press('ArrowDown');
      await page.keyboard.press('Enter');
      await expect(screenTasks.filter.duration.option('Longest first')).toBeHidden();
      await expect(select).toContainText('Longest first');
      await expect(select).toBeFocused();
      await page.keyboard.press('Escape');
      await expect(screenTasks.filter.panel()).toBeHidden();
    });

    test('One "Esc" on the open select closes the select and the filter', async ({ page }) => {
      await screenTasks.filter.duration.select().focus();
      await page.keyboard.press('Enter');
      await expect(screenTasks.filter.duration.option('Longest first')).toBeVisible();
      await page.keyboard.press('Escape');
      await expect(screenTasks.filter.duration.option('Longest first')).toBeHidden();
      await expect(screenTasks.filter.panel()).toBeHidden();
    });

    test('"Esc" after a pick with the mouse closes the filter', async ({ page }) => {
      await screenTasks.filter.duration.choose('Longest first');
      await expect(screenTasks.filter.duration.select()).toContainText('Longest first');
      await page.keyboard.press('Escape');
      await expect(screenTasks.filter.panel()).toBeHidden();
    });
  });

  test.describe('Date range', () => {
    // Task A has two sessions, the filter value lands between them or inside one of the sessions
    const tasks: SeedTask[] = [
      { name: 'C', sessions: [session('2026-11-13T14:00:00Z', '2026-11-13T15:00:00Z')] },
      {
        name: 'A',
        sessions: [
          session('2026-11-10T10:00:00Z', '2026-11-10T11:00:00Z'),
          session('2026-11-12T10:00:00Z', '2026-11-12T11:30:00Z'),
        ],
      },
      { name: 'B', sessions: [session('2026-11-11T09:00:00Z', '2026-11-11T10:00:00Z')] },
    ];

    test.beforeEach(async ({ page }) => {
      await page.clock.install({ time: NOW });
      await seedTasks(page, tasks);
      await page.goto('/all');
      await screenTasks.buttonToggleFilter().click();
      await expect(screenTasks.filter.panel()).toBeVisible();
      await expect(screenTasks.taskName()).toHaveText(['C', 'A', 'B']);
    });

    test('From', async ({ page }) => {
      await expect(screenTasks.total()).toHaveText('4h30m');

      // Choose a "From" date in the filter so it's in the middle of a task session
      await screenTasks.filter.from.input().fill('2026-11-11T09:30');

      // Assert the displayed tasks and sessions match the filter
      await expect(screenTasks.taskName()).toHaveText(['C', 'A']);
      await expect(screenTasks.taskDuration(screenTasks.taskItemByText('A'))).toHaveText('1h30m');
      await expect(screenTasks.taskDuration(screenTasks.taskItemByText('C'))).toHaveText('1h00m');
      // Assert totals are reduced in the task list and current task details
      await expect(screenTasks.total()).toHaveText('2h30m');
      await screenTasks.taskItemByText('A').getByTestId('screen-tasks__task-name').click();
      await expect(screenTask.sessionRow()).toHaveCount(1);
      await expect(screenTask.taskDuration()).toHaveText('1h30m');

      // Assert the URL has the "from" filter
      await expect.poll(async () => getFilterParams(page)).toEqual({ from: '2026-11-11T09:30:00.000Z' });

      // Reload the app, ensure the filter is still applied
      await reloadIgnoringCache(page);
      await expect(screenTasks.filter.from.input()).toHaveValue('2026-11-11T09:30');
      await expect(screenTasks.taskName()).toHaveText(['C', 'A']);
      await expect(screenTasks.total()).toHaveText('2h30m');

      // Clear the "From" value, assert all tasks are displayed
      await screenTasks.filter.from.buttonClear().click();
      await expect(screenTasks.taskName()).toHaveText(['C', 'A', 'B']);
      await expect(screenTasks.total()).toHaveText('4h30m');
      await expect.poll(async () => getLocationSearch(page)).toBe('');

      // For a task session, execute the "Skip everything before" action
      await screenTasks.taskItemByText('A').getByTestId('screen-tasks__task-name').click();
      // Sessions are listed latest first
      await screenTask.buttonSessionAction().nth(0).click();
      await screenTask.menuSession.buttonSkipBefore().click();
      // Assert the displayed tasks and sessions match the filter
      await expect(screenTasks.taskName()).toHaveText(['C', 'A']);
      await expect(screenTask.sessionRow()).toHaveCount(1);
      // Assert the "From" input is filled with session start value
      await expect(screenTasks.filter.from.input()).toHaveValue('2026-11-12T10:00');
      await expect.poll(async () => getFilterParams(page)).toEqual({ from: '2026-11-12T10:00:00.000Z' });
    });

    test('To', async ({ page }) => {
      await expect(screenTasks.total()).toHaveText('4h30m');

      // Choose a "To" date in the filter so it's in the middle of a task session
      await screenTasks.filter.to.input().fill('2026-11-12T10:45');

      // Assert the displayed tasks and sessions match the filter
      await expect(screenTasks.taskName()).toHaveText(['B', 'A']);
      await expect(screenTasks.taskDuration(screenTasks.taskItemByText('A'))).toHaveText('1h00m');
      await expect(screenTasks.taskDuration(screenTasks.taskItemByText('B'))).toHaveText('1h00m');
      // Assert totals are reduced in the task list and current task details
      await expect(screenTasks.total()).toHaveText('2h00m');
      await screenTasks.taskItemByText('A').getByTestId('screen-tasks__task-name').click();
      await expect(screenTask.sessionRow()).toHaveCount(1);
      await expect(screenTask.taskDuration()).toHaveText('1h00m');

      // Assert the URL has the "to" filter
      await expect.poll(async () => getFilterParams(page)).toEqual({ to: '2026-11-12T10:45:00.000Z' });

      // Reload the app, ensure the filter is still applied
      await reloadIgnoringCache(page);
      await expect(screenTasks.filter.to.input()).toHaveValue('2026-11-12T10:45');
      await expect(screenTasks.taskName()).toHaveText(['B', 'A']);
      await expect(screenTasks.total()).toHaveText('2h00m');

      // Clear the "To" value, assert all tasks are displayed
      await screenTasks.filter.to.buttonClear().click();
      await expect(screenTasks.taskName()).toHaveText(['C', 'A', 'B']);
      await expect(screenTasks.total()).toHaveText('4h30m');
      await expect.poll(async () => getLocationSearch(page)).toBe('');

      // For a task session, execute the "Skip everything after" action
      await screenTasks.taskItemByText('A').getByTestId('screen-tasks__task-name').click();
      // Sessions are listed latest first, take the earlier one
      await screenTask.buttonSessionAction().nth(1).click();
      await screenTask.menuSession.buttonSkipAfter().click();
      // Assert the displayed tasks and sessions match the filter
      await expect(screenTasks.taskName()).toHaveText(['A']);
      await expect(screenTask.sessionRow()).toHaveCount(1);
      // Assert the "To" input is filled with session end value
      await expect(screenTasks.filter.to.input()).toHaveValue('2026-11-10T11:00');
      await expect.poll(async () => getFilterParams(page)).toEqual({ to: '2026-11-10T11:00:00.000Z' });
    });
  });

  test('Presets', async ({ page }) => {
    // Ensure there are tasks to match all time presets, "now" is Wednesday 2026-11-18
    const tasks: SeedTask[] = [
      { name: 'Today', sessions: [session('2026-11-18T09:00:00Z', '2026-11-18T10:00:00Z')] },
      { name: 'Yesterday', sessions: [session('2026-11-17T10:00:00Z', '2026-11-17T11:00:00Z')] },
      { name: 'Monday', sessions: [session('2026-11-16T08:00:00Z', '2026-11-16T09:00:00Z')] },
      { name: 'Previous week', sessions: [session('2026-11-12T10:00:00Z', '2026-11-12T11:00:00Z')] },
      { name: 'Early this month', sessions: [session('2026-11-03T10:00:00Z', '2026-11-03T11:00:00Z')] },
      { name: 'Previous month', sessions: [session('2026-10-20T10:00:00Z', '2026-10-20T11:00:00Z')] },
      { name: 'Early this year', sessions: [session('2026-03-05T10:00:00Z', '2026-03-05T11:00:00Z')] },
      { name: 'Previous year', sessions: [session('2025-06-15T10:00:00Z', '2025-06-15T11:00:00Z')] },
    ];
    await page.clock.install({ time: NOW });
    await seedTasks(page, tasks);
    await page.goto('/all');
    await screenTasks.buttonToggleFilter().click();
    await expect(screenTasks.taskName()).toHaveCount(8);

    // A preset sets "To" to the last minute of the period, and the filter counts it to the end of that minute
    // Apply each time preset, assert matching tasks/sessions are displayed and that "from", "to" inputs and query params are correct
    const presets = [
      {
        name: 'Today',
        from: '2026-11-18T00:00:00.000',
        to: '2026-11-18T23:59',
        tasks: ['Today'],
      },
      {
        name: 'Yesterday',
        from: '2026-11-17T00:00:00.000',
        to: '2026-11-17T23:59',
        tasks: ['Yesterday'],
      },
      {
        name: 'This week',
        from: '2026-11-16T00:00:00.000',
        to: '2026-11-22T23:59',
        tasks: ['Today', 'Yesterday', 'Monday'],
      },
      {
        name: 'Previous week',
        from: '2026-11-09T00:00:00.000',
        to: '2026-11-15T23:59',
        tasks: ['Previous week'],
      },
      {
        name: 'This month',
        from: '2026-11-01T00:00:00.000',
        to: '2026-11-30T23:59',
        tasks: ['Today', 'Yesterday', 'Monday', 'Previous week', 'Early this month'],
      },
      {
        name: 'Previous month',
        from: '2026-10-01T00:00:00.000',
        to: '2026-10-31T23:59',
        tasks: ['Previous month'],
      },
      {
        name: 'This year',
        from: '2026-01-01T00:00:00.000',
        to: '2026-12-31T23:59',
        tasks: [
          'Today',
          'Yesterday',
          'Monday',
          'Previous week',
          'Early this month',
          'Previous month',
          'Early this year',
        ],
      },
      {
        name: 'Previous year',
        from: '2025-01-01T00:00:00.000',
        to: '2025-12-31T23:59',
        tasks: ['Previous year'],
      },
    ];
    for (const preset of presets) {
      await screenTasks.filter.presets.trigger().click();
      await screenTasks.filter.presets.item(preset.name).click();

      await expect(screenTasks.taskName(), preset.name).toHaveText(preset.tasks);
      await expect(screenTasks.filter.from.input(), preset.name).toHaveValue(
        preset.from.replace(/(T00:00):00\.000$/, '$1'),
      );
      await expect(screenTasks.filter.to.input(), preset.name).toHaveValue(preset.to);
      await expect
        .poll(async () => getFilterParams(page), { message: preset.name })
        .toEqual({ from: `${preset.from}Z`, to: `${preset.to}:00.000Z` });
    }

    // Apply the "Any time" preset, assert everything is displayed and the filter is empty
    await screenTasks.filter.presets.trigger().click();
    await screenTasks.filter.presets.item('Any time').click();
    await expect(screenTasks.taskName()).toHaveCount(8);
    await expect(screenTasks.filter.from.input()).toHaveValue('');
    await expect(screenTasks.filter.to.input()).toHaveValue('');
    await expect.poll(async () => getLocationSearch(page)).toBe('');
  });

  test.describe('Barchart', () => {
    // One task per day, 1st to 12th of November
    const days = Array.from({ length: 12 }, (_, i) => {
      const day = String(i + 1).padStart(2, '0');
      return {
        name: `Day ${day}`,
        sessions: [session(`2026-11-${day}T10:00:00Z`, `2026-11-${day}T11:00:00Z`)] as const,
      };
    });
    // The list shows the most recent task first
    const newestFirst = [...days].reverse();
    const expectedNames = async (page: Page) => {
      const { from, to } = await getFilterParams(page);
      return filterTasksByRange(
        newestFirst,
        from ? instantMilliseconds(from) : null,
        to ? instantMilliseconds(to) : null,
      ).map((t) => t.name);
    };

    test.beforeEach(async ({ page }) => {
      await page.clock.install({ time: NOW });
      await seedTasks(page, days);
      await page.goto('/all');
      // Have some tasks, open the filter
      await screenTasks.buttonToggleFilter().click();
      await screenTasks.waitForFilterAnimation();
    });

    const expectLegendDayAt = async (at: number, day: string) => {
      // The legend only updates on pointer moves, so move again on every attempt
      await expect
        .poll(async () => {
          await screenTasks.hoverChart(at);
          return screenTasks.filter.chartLegendDay().textContent();
        })
        .toBe(day);
    };

    test('Range', async ({ page }) => {
      // Assert the barchart is in the first-now range
      await expectLegendDayAt(0, '2026-11-01');
      await expectLegendDayAt(1, '2026-11-18');

      // Fill in the "From" filter, assert the bar chart range becomes from-now
      await screenTasks.filter.from.input().fill('2026-11-10T00:00');
      await expectLegendDayAt(0, '2026-11-10');
      await expectLegendDayAt(1, '2026-11-18');

      // Double click the barchart, assert the "From" is reset and the barchart is in the first-now range
      await screenTasks.filter.chartOverlay().dblclick();
      await expect(screenTasks.filter.from.input()).toHaveValue('');
      await expectLegendDayAt(0, '2026-11-01');
      await expectLegendDayAt(1, '2026-11-18');

      // Fill in the "To" filter, assert the bar chart range becomes first-to
      await screenTasks.filter.to.input().fill('2026-11-08T23:59');
      await expectLegendDayAt(0, '2026-11-01');
      await expectLegendDayAt(1, '2026-11-08');

      // Double click the barchart, assert the "To" is reset and the barchart is in the first-now range
      await screenTasks.filter.chartOverlay().dblclick();
      await expect(screenTasks.filter.to.input()).toHaveValue('');
      await expectLegendDayAt(0, '2026-11-01');
      await expectLegendDayAt(1, '2026-11-18');
    });

    test('Hovering a bar shows the time of each task in it', async ({ page }) => {
      // Hover the first day, assert only its task shows a hint with its time that day
      await expectLegendDayAt(0, '2026-11-01');
      await expect(screenTasks.taskChartHint()).toHaveText(['1h on 11/1']);
      // Move the pointer off the chart, assert the hint is gone
      await page.mouse.move(0, 0);
      await expect(screenTasks.taskChartHint()).toHaveCount(0);

      // Filter four hours of one day, assert the chart shows hourly bars
      await screenTasks.filter.from.input().fill('2026-11-05T09:00');
      await screenTasks.filter.to.input().fill('2026-11-05T12:59');
      await expect(screenTasks.filter.chartLegendBarSize()).toHaveText('Hour');
      // Hover the second hour, assert the task shows its time in that hour
      await expect
        .poll(async () => {
          await screenTasks.hoverChart(0.375);
          return screenTasks.taskChartHint().allTextContents();
        })
        .toEqual(['1h at 10:00']);
    });

    test('Selection', async ({ page }) => {
      // In barchart, select a middle-now range
      await screenTasks.dragChart(0.5, 1);
      // Assert "From" has a value and "To" does not
      await expect(screenTasks.filter.from.input()).not.toHaveValue('');
      await expect(screenTasks.filter.to.input()).toHaveValue('');
      // Assert the URL contains the "from" filter only
      await expect.poll(async () => Object.keys(await getFilterParams(page))).toEqual(['from']);
      // Assert the displayed tasks and sessions match the filter
      const fromOnly = await expectedNames(page);
      expect(fromOnly.length).toBeGreaterThan(0);
      expect(fromOnly.length).toBeLessThan(days.length);
      await expect(screenTasks.taskName()).toHaveText(fromOnly);

      // Reset the barchart
      await screenTasks.filter.chartOverlay().dblclick();
      await expect(screenTasks.filter.from.input()).toHaveValue('');
      await expect(screenTasks.taskName()).toHaveCount(days.length);

      // In barchart, select a first-middle range
      // Drag past the left edge of the plot so the range starts exactly at the first day
      await screenTasks.dragChart(0.5, -0.05);
      // Assert "From" has no value and "To" does
      await expect(screenTasks.filter.from.input()).toHaveValue('');
      await expect(screenTasks.filter.to.input()).not.toHaveValue('');
      // Assert the URL contains the "to" filter only
      await expect.poll(async () => Object.keys(await getFilterParams(page))).toEqual(['to']);
      const toOnly = await expectedNames(page);
      expect(toOnly.length).toBeGreaterThan(0);
      expect(toOnly.length).toBeLessThan(days.length);
      await expect(screenTasks.taskName()).toHaveText(toOnly);

      // Reset the barchart
      await screenTasks.filter.chartOverlay().dblclick();
      await expect(screenTasks.filter.to.input()).toHaveValue('');
      await expect(screenTasks.taskName()).toHaveCount(days.length);

      // In barchart, select a range between first and now
      await screenTasks.dragChart(0.25, 0.75);
      // Assert "From" and "To" have values
      await expect(screenTasks.filter.from.input()).not.toHaveValue('');
      await expect(screenTasks.filter.to.input()).not.toHaveValue('');
      // Assert the URL contains the "from" and "to" filters
      await expect.poll(async () => Object.keys(await getFilterParams(page)).sort()).toEqual(['from', 'to']);
      const both = await expectedNames(page);
      expect(both.length).toBeGreaterThan(0);
      expect(both.length).toBeLessThan(toOnly.length);
      await expect(screenTasks.taskName()).toHaveText(both);

      // Apply the "Any time" preset, assert the barchart was reset
      await screenTasks.filter.presets.trigger().click();
      await screenTasks.filter.presets.item('Any time').click();
      await expect(screenTasks.taskName()).toHaveCount(days.length);
      await expectLegendDayAt(0, '2026-11-01');
      await expectLegendDayAt(1, '2026-11-18');
    });
  });

  test('General', async ({ page }) => {
    await page.clock.install({ time: NOW });
    await seedTasks(page, [
      { name: 'One', sessions: [session('2026-11-10T10:00:00Z', '2026-11-10T11:00:00Z')] },
      { name: 'Two', sessions: [session('2026-11-11T10:00:00Z', '2026-11-11T11:00:00Z')] },
    ]);
    await page.goto('/all');

    // Open the filter
    await screenTasks.buttonToggleFilter().click();
    await expect(screenTasks.filter.panel()).toBeVisible();
    // Reload the page, assert the filter is no longer visible
    await reloadIgnoringCache(page);
    await expect(screenTasks.taskItem()).toHaveCount(2);
    await expect(screenTasks.filter.panel()).toBeHidden();

    // Open the filter, fill in all the inputs so no tasks match
    await screenTasks.buttonToggleFilter().click();
    await screenTasks.filter.name.input().fill('nothing');
    await screenTasks.filter.duration.choose('Longest first');
    await screenTasks.filter.from.input().fill('2026-11-01T00:00');
    await screenTasks.filter.to.input().fill('2026-11-30T00:00');
    // Assert the empty state is visible
    await expect(screenTasks.emptyStateNothingFound()).toBeVisible();
    await expect(screenTasks.taskItem()).toHaveCount(0);
    // Assert the URL contains all filters
    await expect
      .poll(async () => getFilterParams(page))
      .toEqual({
        search: 'nothing',
        durationSort: 'longestFirst',
        from: '2026-11-01T00:00:00.000Z',
        to: '2026-11-30T00:00:00.000Z',
      });

    // Click "Reset filter" in the empty state
    await screenTasks.buttonResetFilter().click();
    // Assert all tasks are displayed and filter panel is closed
    await expect(screenTasks.taskItem()).toHaveCount(2);
    await expect(screenTasks.filter.panel()).toBeHidden();
    await expect.poll(async () => getLocationSearch(page)).toBe('');

    // Open the filter panel, enter any filter
    await screenTasks.buttonToggleFilter().click();
    await screenTasks.filter.name.input().fill('One');
    await expect(screenTasks.taskItem()).toHaveCount(1);
    // Close the filter with "Toggle filter" button
    await screenTasks.buttonToggleFilter().click();
    // Assert the filter is closed and reset
    await expect(screenTasks.filter.panel()).toBeHidden();
    await expect(screenTasks.taskItem()).toHaveCount(2);
    await expect.poll(async () => getLocationSearch(page)).toBe('');
  });

  test('Opens at its full height', async ({ page }) => {
    await seedTasks(page, [{ name: 'One', sessions: [session('2026-11-10T10:00:00Z', '2026-11-10T11:00:00Z')] }]);
    await page.goto('/all');
    await expect(screenTasks.taskItem()).toHaveCount(1);
    // The height of the panel in each frame, from the click until the chart shows
    await page.evaluate(() => {
      const heights: number[] = [];
      Object.assign(window, { heights });
      const measure = () => {
        const height = document.querySelector('tasks-filter')?.getBoundingClientRect().height;
        if (height) heights.push(height);
        requestAnimationFrame(measure);
      };
      measure();
    });
    await screenTasks.buttonToggleFilter().click();
    await screenTasks.waitForFilterAnimation();
    const heights = await page.evaluate(() => [...new Set((window as unknown as { heights: number[] }).heights)]);
    expect(heights).toHaveLength(1);
  });

  test('Fills the list with tasks after a cleared filter closes', async ({ page }) => {
    await seedTasks(
      page,
      Array.from({ length: 200 }, (_, i) => ({
        name: `Task ${i}`,
        sessions: [session('2026-11-10T10:00:00Z', '2026-11-10T11:00:00Z')],
      })),
    );
    await page.goto('/all');
    await screenTasks.buttonToggleFilter().click();
    await screenTasks.waitForFilterAnimation();
    await screenTasks.filter.name.input().fill('Task 7');
    await expect(screenTasks.taskItem()).toHaveCount(11);
    await screenTasks.filter.name.buttonClear().click();
    await expect(screenTasks.taskItem().nth(12)).toBeAttached();
    await screenTasks.buttonToggleFilter().click();
    await expect(screenTasks.filter.panel()).toBeHidden();
    const emptySpace = () =>
      screenTasks.viewport().evaluate((viewport) => {
        const rows = [...viewport.querySelectorAll('[data-e2e="screen-tasks__task-item"]')];
        return viewport.getBoundingClientRect().bottom - rows.at(-1)!.getBoundingClientRect().bottom;
      });
    await expect.poll(emptySpace).toBeLessThanOrEqual(0);
  });

  test.describe('Name search', () => {
    const day = (d: number) =>
      session(`2026-11-${String(d).padStart(2, '0')}T10:00:00Z`, `2026-11-${String(d).padStart(2, '0')}T11:00:00Z`);
    const tasks: SeedTask[] = [
      { name: 'Standup', sessions: [day(1)] },
      { name: 'Stand-up notes', sessions: [day(2)] },
      { name: 'Write weekly report', sessions: [day(3)] },
      { name: 'Review pull requests', sessions: [day(4)] },
      { name: 'Reading Dune', state: 'finished', sessions: [day(5)] },
      { name: 'Dentist appointment', sessions: [day(6)] },
      { name: 'Database migration', sessions: [day(7)] },
      { name: 'MCDEV-1234 plan', sessions: [day(8)] },
      { name: 'MCDEV-1224 fix', sessions: [day(9)] },
      { name: 'Meeting notes', sessions: [day(10)] },
      { name: 'C++ course', sessions: [day(11)] },
      { name: 'Cat photos', sessions: [day(12)] },
    ];
    // The order of the list is not what these tests check
    const listed = async () => [...(await screenTasks.taskName().allTextContents())].sort();
    const search = async (page: Page, text: string) => {
      await screenTasks.filter.name.input().fill(text);
      // The router encodes the already encoded value once more
      const inUrl = async () => new URLSearchParams(await getLocationSearch(page)).get('search');
      await expect.poll(async () => (await inUrl()) && decodeURIComponent((await inUrl())!)).toBe(text || null);
    };

    test.beforeEach(async ({ page }) => {
      await seedTasks(page, tasks);
      await page.goto('/all');
      await screenTasks.buttonToggleFilter().click();
      await expect(screenTasks.filter.name.input()).toBeVisible();
      await expect(screenTasks.taskName()).toHaveCount(tasks.length);
      // The typo-tolerant search loads when the filter opens. The tests below need it, so wait until a typo finds a name.
      await search(page, 'stndup');
      await expect.poll(listed).toEqual(['Standup']);
      await search(page, '');
      await expect(screenTasks.taskName()).toHaveCount(tasks.length);
    });

    test('Finds a name with a typo', async ({ page }) => {
      for (const [query, found] of [
        ['stndup', ['Standup']],
        ['dentst', ['Dentist appointment']],
        ['migrtion', ['Database migration']],
        ['reding', ['Reading Dune']],
      ] as const) {
        await search(page, query);
        await expect.poll(listed, { message: query }).toEqual([...found]);
      }
    });

    test('Finds a name by parts of its words, in any order', async ({ page }) => {
      await search(page, 'rep wri');
      await expect.poll(listed).toEqual(['Write weekly report']);
      await search(page, 'wri rep');
      await expect.poll(listed).toEqual(['Write weekly report']);
      await search(page, 'pull req');
      await expect.poll(listed).toEqual(['Review pull requests']);
      // "stand up" is two words, and the name "Stand-up notes" has them both
      await search(page, 'stand up');
      await expect.poll(listed).toEqual(['Stand-up notes', 'Standup']);
    });

    test('Shows the empty state when no name matches, and all tasks again when the search is cleared', async ({
      page,
    }) => {
      await search(page, 'zzz');
      await expect(screenTasks.emptyStateNothingFound()).toBeVisible();
      await expect(screenTasks.taskItem()).toHaveCount(0);

      await search(page, '');
      await expect(screenTasks.taskItem()).toHaveCount(tasks.length);
    });

    test('Applies a search from the URL, typos included', async ({ page }) => {
      await page.goto('/all?search=stndup');
      await expect.poll(listed).toEqual(['Standup']);
      await expect(screenTasks.filter.name.input()).toHaveValue('stndup');
    });

    test('Searches within the open list only', async ({ page }) => {
      await page.goto('/finished');
      await screenTasks.buttonToggleFilter().click();
      await expect(screenTasks.taskName()).toHaveCount(1);
      await search(page, 'reding');
      await expect.poll(listed).toEqual(['Reading Dune']);
      await page.goto('/active?search=reding');
      await expect(screenTasks.emptyStateNothingFound()).toBeVisible();
    });

    test('Finds only the names that contain the search, when some do', async ({ page }) => {
      // With typos, "mcdev-1234" would find "MCDEV-1224 fix" too
      await search(page, 'mcdev-1234');
      await expect.poll(listed).toEqual(['MCDEV-1234 plan']);
      await search(page, 'NOTES');
      await expect.poll(listed).toEqual(['Meeting notes', 'Stand-up notes']);
    });

    test('Matches a word with a digit exactly, and the other words with a typo', async ({ page }) => {
      await search(page, 'mcdev 1234');
      await expect.poll(listed).toEqual(['MCDEV-1234 plan']);
      await search(page, '1234 plam');
      await expect.poll(listed).toEqual(['MCDEV-1234 plan']);
    });

    test('Lists the closest names first, and exact matches in the usual order', async ({ page }) => {
      const inOrder = () => screenTasks.taskName().allTextContents();
      // "Stand-up notes" has the newer session, so it comes first without a search
      await search(page, 'stand up');
      await expect.poll(inOrder).toEqual(['Standup', 'Stand-up notes']);
      await search(page, 'stand');
      await expect.poll(inOrder).toEqual(['Stand-up notes', 'Standup']);
    });

    test('Matches exactly after a quote', async ({ page }) => {
      // Without the quote a short word allows a different letter
      await search(page, "'mcdev-1234");
      await expect.poll(listed).toEqual(['MCDEV-1234 plan']);
      await search(page, "'meet");
      await expect.poll(listed).toEqual(['Meeting notes']);
      await search(page, "'c++");
      await expect.poll(listed).toEqual(['C++ course']);
    });

    test('Supports the search operators', async ({ page }) => {
      await search(page, '^stand');
      await expect.poll(listed).toEqual(['Stand-up notes', 'Standup']);
      await search(page, 'notes$');
      await expect.poll(listed).toEqual(['Meeting notes', 'Stand-up notes']);
      await search(page, 'notes !stand');
      await expect.poll(listed).toEqual(['Meeting notes']);
      await search(page, "'standup | cat");
      await expect.poll(listed).toEqual(['Cat photos', 'Standup']);
    });

    test('Shows the search tips from the field', async ({ page }) => {
      const help = screenTasks.filter.name.help;
      await screenTasks.filter.name.buttonHelp().click();
      await expect(help()).toContainText('stndup');
      // The chart's axis labels fall back to a different font on the CI runner and in the Playwright Server image
      await expect(page).toHaveScreenshot('filters-search-help.webp', { mask: [screenTasks.filter.chart()] });

      // Typing keeps the tips open. The button and a click outside the field close them.
      await screenTasks.filter.name.input().click();
      await expect(help()).toBeVisible();
      await screenTasks.filter.name.buttonHelp().click();
      await expect(help()).toBeHidden();
      await screenTasks.filter.name.buttonHelp().click();
      await expect(help()).toBeVisible();
      await screenTasks.total().click();
      await expect(help()).toBeHidden();

      // "Esc" closes the tips and leaves the filter panel open. The next "Esc" closes the panel.
      await screenTasks.filter.name.buttonHelp().click();
      await expect(help()).toBeVisible();
      await page.keyboard.press('Escape');
      await expect(help()).toBeHidden();
      await expect(screenTasks.filter.panel()).toBeVisible();
      await page.keyboard.press('Escape');
      await expect(screenTasks.filter.panel()).toBeHidden();
    });

    test('Finds a name by a search that has only a symbol', async ({ page }) => {
      await search(page, '-');
      await expect.poll(listed).toEqual(['MCDEV-1224 fix', 'MCDEV-1234 plan', 'Stand-up notes']);
    });

    test('Applies the first character at once and the next ones 100 ms after the last keystroke', async ({ page }) => {
      // The searches that reach the workers, in order
      await page.addInitScript(() => {
        const queries: string[] = ((window as any).__searches = []);
        const postMessage = Worker.prototype.postMessage;
        Worker.prototype.postMessage = function (this: Worker, message: any, ...rest: any[]) {
          if (message?.method === 'search' && !queries.includes(message.args[0])) queries.push(message.args[0]);
          return (postMessage as any).call(this, message, ...rest);
        };
      });
      const searches = () => page.evaluate(() => (window as any).__searches as string[]);
      // Time stands still until the test moves it. The worker answers in real time, so the test moves the clock in small steps until the page shows it.
      await page.clock.install();
      await page.goto('/all');
      await screenTasks.buttonToggleFilter().click();
      await expect(screenTasks.filter.name.input()).toBeVisible();
      await page.clock.pauseAt(Temporal.Now.instant().epochMilliseconds + 60_000);
      const stepUntil = async (done: () => Promise<boolean>) => {
        for (let step = 0; step < 100; step++) {
          if (await done()) return;
          await page.clock.runFor(10);
          await page.waitForTimeout(20);
        }
        throw new Error('The page did not reach the state in time');
      };

      // "Review pull requests" contains "q", so that search never reaches the workers
      await screenTasks.filter.name.input().fill('q');
      await stepUntil(async () => (await listed()).join() === 'Review pull requests');

      await screenTasks.filter.name.input().fill('qz');
      await page.clock.runFor(30);
      await page.waitForTimeout(100);
      // The URL has the new search, and the workers have not got it yet
      expect(new URLSearchParams(await getLocationSearch(page)).get('search')).toBe('qz');
      expect(await searches()).toEqual([]);

      await stepUntil(async () => (await searches()).length === 1);
      expect(await searches()).toEqual(['qz']);
      await stepUntil(() => screenTasks.emptyStateNothingFound().isVisible());
    });

    test('Finds a renamed task by its new name', async ({ page }) => {
      await search(page, 'dentist');
      await expect.poll(listed).toEqual(['Dentist appointment']);

      await screenTasks.taskItemByText('Dentist appointment').getByTestId('screen-tasks__task-name').click();
      await expect(screenTask.name()).toHaveText('Dentist appointment');
      await pressCombo(page, 'r t');
      await page.getByTestId('dialog-rename-task__input').fill('Orthodontist visit');
      await pressCombo(page, 'enter');

      // The old name no longer matches, and the new one does, with a typo
      await search(page, 'appointment');
      await expect(screenTasks.emptyStateNothingFound()).toBeVisible();
      await search(page, 'orthodntist');
      await expect.poll(listed).toEqual(['Orthodontist visit']);
    });
  });

  test('Loads the typo-tolerant search only when a search opens', async ({ page }) => {
    await seedTasks(page, [{ name: 'Standup', sessions: [session('2026-11-01T10:00:00Z', '2026-11-01T11:00:00Z')] }]);
    const loaded: string[] = [];
    page.on('response', async (response) => {
      if (!/\.js(\?|$)/.test(response.url())) return;
      if ((await response.text().catch(() => '')).includes('useTokenSearch')) loaded.push(response.url());
    });

    await page.goto('/all');
    await expect(screenTasks.taskItem()).toHaveCount(1);
    await page.waitForLoadState('networkidle');
    expect(loaded, 'the list alone does not load it').toEqual([]);

    await screenTasks.buttonToggleFilter().click();
    await expect.poll(() => loaded.length, { message: 'opening the filter loads it' }).toBeGreaterThan(0);
  });
});
