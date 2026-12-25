import { expect, test } from '@playwright/test';
import { App } from '../page-objects/app';
import { DialogHelp } from '../page-objects/dialog-help';
import { ScreenTask } from '../page-objects/screen-task';
import { ScreenTasks } from '../page-objects/screen-tasks';
import { Tooltip } from '../page-objects/tooltip';
import {
  closeOverlays,
  forceSystemTheme,
  getLocationPathname,
  pressKeys,
  reloadIgnoringCache,
  seedTasks,
  session,
} from '../utils';

test.describe('General', () => {
  let app: App;
  let dialogHelp: DialogHelp;
  let screenTask: ScreenTask;
  let screenTasks: ScreenTasks;
  let tooltip: Tooltip;

  test.beforeEach(async ({ page }) => {
    await page.goto('/');
    app = new App(page);
    dialogHelp = new DialogHelp(page);
    screenTask = new ScreenTask(page);
    screenTasks = new ScreenTasks(page);
    tooltip = new Tooltip(page);
  });

  test('Hotkey help', async ({ page }) => {
    // Send "shift+?", assert the help opens at the keyboard shortcuts
    await page.keyboard.press('Shift+?');
    await expect(dialogHelp.tab('Keyboard shortcuts')).toHaveAttribute('aria-selected', 'true');
    // Assert it displays all hotkeys, in english only
    await expect(dialogHelp.names()).toHaveCount(7);
    await expect(page).toHaveScreenshot('general-hotkeys-only-tasks.webp');

    // Assert "Close" closes the dialog
    await dialogHelp.buttonDismiss().click();
    await expect(dialogHelp.dialog()).toBeHidden();

    // Open a session, assert session hotkeys are displayed
    await screenTasks.addTask('Keys');
    await page.keyboard.press('Shift+?');

    await expect(dialogHelp.names()).toHaveCount(12);
    await expect(page).toHaveScreenshot('general-hotkeys-task-opened.webp');

    // Open the dialog again, assert "Esc" closes the dialog
    await page.keyboard.press('Escape');
    await expect(dialogHelp.dialog()).toBeHidden();
  });

  test('Help button', async ({ page }) => {
    // The left panel button opens the help at the search tips
    await app.buttonHelp().click();
    await expect(dialogHelp.tab('Search')).toHaveAttribute('aria-selected', 'true');
    await expect(dialogHelp.searchHelp()).toContainText('stndup');
    await expect(page).toHaveScreenshot('general-help-search.webp');

    // The other tab has the keyboard shortcuts
    await dialogHelp.tab('Keyboard shortcuts').click();
    await expect(dialogHelp.names()).toHaveCount(7);

    await dialogHelp.buttonDismiss().click();
    await expect(dialogHelp.dialog()).toBeHidden();
  });

  test('Esc does not close left navigation drawer', async ({ page }) => {
    await page.goto('/all');
    await expect(app.buttonActiveTasks()).toBeInViewport();

    await app.buttonImportExport().focus();
    await expect(app.buttonImportExport()).toBeFocused();
    await page.keyboard.press('Escape');

    await expect(app.buttonActiveTasks()).toBeInViewport();
  });

  test('Theme switcher', async ({ page }) => {
    // Switch to dark theme
    await app.buttonSwitchTheme().click();
    await expect(app.buttonTheme('Dark')).toBeVisible();
    await expect(page).toHaveScreenshot('general-themes-menu.webp');

    await app.buttonTheme('Dark').click();
    // Assert the theme is applied
    await expect(page).toHaveScreenshot('general-theme-dark.webp');

    // Switch to light theme
    await app.buttonSwitchTheme().click();
    await expect(app.buttonTheme('Light')).toBeVisible();
    await app.buttonTheme('Light').click();
    // Assert the theme is applied
    await expect(page).toHaveScreenshot('general-theme-light.webp');
    await app.buttonSwitchTheme().hover();
    await expect(tooltip.root()).toHaveText('Theme: Light');
    await closeOverlays(page);

    // Switch to system theme
    await app.buttonSwitchTheme().click();
    await expect(app.buttonTheme('System')).toBeVisible();
    await app.buttonTheme('System').click();

    // Override the system theme to dark
    await forceSystemTheme(page, 'dark');
    await closeOverlays(page);
    // Assert the theme is applied
    await expect(page).toHaveScreenshot('general-theme-system-dark.webp');

    // Override the system theme to light
    await forceSystemTheme(page, 'light');
    await closeOverlays(page);
    // Assert the theme is applied
    await expect(page).toHaveScreenshot('general-theme-system-light.webp');

    // Assert the tooltip and the checked menu item follow the system theme
    for (const scheme of ['dark', 'light'] as const) {
      await forceSystemTheme(page, scheme);
      await app.buttonSwitchTheme().hover();
      await expect(tooltip.root()).toHaveText(`Theme: System (${scheme} now)`);
      await app.buttonSwitchTheme().click();
      await expect(app.buttonTheme('System')).toContainText(`System · ${scheme} now`);
      await expect(app.buttonThemeChecked()).toHaveCount(1);
      await expect(app.buttonTheme('System').getByTestId('theme-button-check')).toBeVisible();
      await closeOverlays(page);
    }

    // Reload the page
    await reloadIgnoringCache(page);
    // Assert the theme is preserved
    await expect(page.locator('body')).not.toHaveClass(/theme-dark/);
  });

  test('Navigation', async ({ page }) => {
    // Have several screens worth of tasks of all statuses, "Task 59" is the newest
    const states = ['active', 'finished', 'dropped'] as const;
    const hour = (i: number, h: number) =>
      Temporal.ZonedDateTime.from({ timeZone: 'UTC', year: 2026, month: 1, day: 1, hour: h })
        .add({ days: i })
        .toInstant()
        .toString({ fractionalSecondDigits: 3 });
    const taskName = (i: number) => `Task ${String(i).padStart(2, '0')}`;
    await seedTasks(
      page,
      Array.from({ length: 60 }, (_, i) => ({
        name: taskName(i),
        state: states[i % 3],
        sessions: [session(hour(i, 10), hour(i, 11))],
      })),
    );
    await page.goto('/active');
    // CI serves the app under /timer-5/
    const pathname = (route: string) =>
      expect.poll(async () => getLocationPathname(page)).toMatch(new RegExp('/' + route + '$'));

    // Click the app logo, assert all tasks open and the URL ends with "/all"
    await app.buttonAllTasks().click();
    await pathname('all');
    await expect(screenTasks.taskName().first()).toHaveText(taskName(59));
    await expect.poll(async () => (await screenTasks.renderedStateIcons()).length).toBe(3);

    // Send "j", assert the first task in the list is opened and the row is marked as selected
    await pressKeys(page, 'j');
    await expect(screenTask.name()).toHaveText(taskName(59));
    await expect(screenTasks.taskItemByText(taskName(59))).toHaveClass(/mdc-list-item--activated/);

    // Send "j" again, assert the second task is opened
    await pressKeys(page, 'j');
    await expect(screenTask.name()).toHaveText(taskName(58));
    await expect(screenTasks.taskItemByText(taskName(58))).toHaveClass(/mdc-list-item--activated/);

    // Send "k" twice, assert the last task is opened and is visible in the task list
    await pressKeys(page, 'k');
    await expect(screenTask.name()).toHaveText(taskName(59));
    await pressKeys(page, 'k');
    await expect(screenTask.name()).toHaveText(taskName(0));
    await expect(screenTasks.taskItemByText(taskName(0))).toBeInViewport();
    await expect(screenTasks.taskItemByText(taskName(0))).toHaveClass(/mdc-list-item--activated/);

    // Send "j", assert the first task is visible in the task list
    await pressKeys(page, 'j');
    await expect(screenTask.name()).toHaveText(taskName(59));
    await expect(screenTasks.taskItemByText(taskName(59))).toBeInViewport();

    // Click "Active tasks", assert only active tasks are visible, the "Active" route is opened
    await app.buttonActiveTasks().click();
    await pathname('active');
    await expect.poll(async () => screenTasks.renderedStateIcons()).toEqual(['play_circle']);

    // Click "Finished tasks", assert only finished tasks are visible, the "Finished" route is opened
    await app.buttonFinishedTasks().click();
    await pathname('finished');
    await expect.poll(async () => screenTasks.renderedStateIcons()).toEqual(['check_circle']);

    // Click "Dropped tasks", assert only dropped tasks are visible, the "Dropped" route is opened
    await app.buttonDroppedTasks().click();
    await pathname('dropped');
    await expect.poll(async () => screenTasks.renderedStateIcons()).toEqual(['delete']);

    // Send "g t" keys, assert the "All tasks" are opened
    await pressKeys(page, 'g t');
    await pathname('all');
    // Send "g a" keys, assert the "Active tasks" are opened
    await pressKeys(page, 'g a');
    await pathname('active');
    // Send "g f" keys, assert the "Finished tasks" are opened
    await pressKeys(page, 'g f');
    await pathname('finished');
  });

  test('Navigation: the open task is scrolled to the center of the list', async ({ page }) => {
    const hour = (i: number, h: number) =>
      Temporal.ZonedDateTime.from({ timeZone: 'UTC', year: 2026, month: 1, day: 1, hour: h })
        .add({ days: i })
        .toInstant()
        .toString({ fractionalSecondDigits: 3 });
    const taskName = (i: number) => `Task ${String(i).padStart(2, '0')}`;
    await seedTasks(
      page,
      Array.from({ length: 60 }, (_, i) => ({ name: taskName(i), sessions: [session(hour(i, 10), hour(i, 11))] })),
    );
    // A row is 48px high and the open row's top edge goes to the center, so its middle is 24px below the center
    const roughlyCentered = 36;

    // Go to all tasks
    await page.goto('/all');
    await expect(screenTasks.taskName().first()).toHaveText(taskName(59));

    // Click a task towards the screen end
    const nearEnd = await screenTasks.lastFullyVisibleTask();
    const nearEndName = (await nearEnd.getByTestId('screen-tasks__task-name').textContent()) ?? '';
    const index = Number(nearEndName.replace('Task ', ''));
    expect(await screenTasks.distanceFromViewportCenter(nearEnd)).toBeGreaterThan(roughlyCentered * 3);
    await nearEnd.getByTestId('screen-tasks__task-name').click();
    await expect(screenTask.name()).toHaveText(nearEndName);
    // Assert it becomes roughly centered in the task list
    await expect
      .poll(async () => screenTasks.distanceFromViewportCenter(screenTasks.taskItemByText(nearEndName)))
      .toBeLessThan(roughlyCentered);

    // Click the next task, assert it becomes roughly centered in the task list
    const next = taskName(index - 1);
    expect(await screenTasks.distanceFromViewportCenter(screenTasks.taskItemByText(next))).toBeGreaterThan(
      roughlyCentered,
    );
    await screenTasks.taskItemByText(next).getByTestId('screen-tasks__task-name').click();
    await expect(screenTask.name()).toHaveText(next);
    await expect
      .poll(async () => screenTasks.distanceFromViewportCenter(screenTasks.taskItemByText(next)))
      .toBeLessThan(roughlyCentered);

    // Click the previous task, assert it becomes roughly centered in the task list
    await screenTasks.taskItemByText(nearEndName).getByTestId('screen-tasks__task-name').click();
    await expect(screenTask.name()).toHaveText(nearEndName);
    await expect
      .poll(async () => screenTasks.distanceFromViewportCenter(screenTasks.taskItemByText(nearEndName)))
      .toBeLessThan(roughlyCentered);
  });

  test('A browser without Temporal gets the polyfill', async ({ page }) => {
    // Safari before 27.3 has no Temporal
    await seedTasks(page, [{ name: 'One', sessions: [session('2026-11-10T10:00:00Z', '2026-11-10T11:30:00Z')] }]);
    await page.addInitScript(() => delete (globalThis as { Temporal?: unknown }).Temporal);
    const errors: string[] = [];
    page.on('pageerror', (error) => errors.push(error.message));
    page.on('console', (message) => message.type() === 'error' && errors.push(message.text()));
    await page.goto('/all/seed-0');

    // Assert the list and the task screen show the seeded times
    await expect(screenTasks.taskItemByText('One')).toBeVisible();
    await expect(screenTask.matTable()).toContainText('2026-11-10 10:00');
    await expect(screenTask.matTable()).toContainText('2026-11-10 11:30');
    // The filter panel's chart does calendar math
    await screenTasks.buttonToggleFilter().click();
    await expect(screenTasks.filter.chartLegendDay()).toBeVisible();
    // Assert the app runs on the polyfill, not on the browser's own Temporal
    expect(await page.evaluate(() => String(Temporal.Instant).includes('[native code]'))).toBe(false);
    expect(errors).toEqual([]);
  });

  test('An unexpected error shows a short message with a report button', async ({ page }) => {
    await page.context().route('https://github.com/**', (route) => route.fulfill({ body: 'GitHub' }));
    const toast = page.locator('mat-snack-bar-container');
    const report = toast.getByRole('button', { name: 'Report issue' });
    // The issue page the button opens
    const openReport = async () => {
      const [tab] = await Promise.all([page.context().waitForEvent('page'), report.click()]);
      await tab.waitForURL('https://github.com/**');
      const url = new URL(tab.url());
      await tab.close();
      return url;
    };

    // Import a file that is not JSON
    await app.buttonImportExport().click();
    await app.inputImport().setInputFiles({ name: 'bad.json', mimeType: 'application/json', buffer: Buffer.from('{') });
    await expect(toast).toContainText('JSON');
    await openReport();
    await expect(toast).toBeHidden();

    // Throw an error with a long first line and a trace in its message
    await page.evaluate(() =>
      setTimeout(() => {
        throw new Error(`${'x'.repeat(500)}\n${'at frame\n'.repeat(20)}`);
      }),
    );
    await expect(toast).toContainText(`${'x'.repeat(150)}…`);
    await expect(toast).not.toContainText('x'.repeat(151));
    await expect(toast).not.toContainText('at frame');

    // Assert the button opens a new GitHub issue with the error filled in, the trace included
    const url = await openReport();
    expect(url.origin + url.pathname).toBe('https://github.com/Klaster1/timer-5/issues/new');
    expect(url.searchParams.get('title')).toBe(`${'x'.repeat(150)}…`);
    expect(url.searchParams.get('body')).toContain('at frame');
    expect(url.searchParams.get('body')).toContain('**Browser:** Mozilla');
    expect(url.href.length).toBeLessThan(8000);
  });

  test('A crash while drawing the list still shows the toast', async ({ page }) => {
    await seedTasks(page, [{ name: 'One', sessions: [session('2026-11-10T10:00:00Z', '2026-11-10T11:00:00Z')] }]);
    await page.addInitScript(() => Object.assign(globalThis, { Temporal: {} }));
    await page.goto('/all');

    const toast = page.locator('mat-snack-bar-container');
    await expect(toast.getByRole('button', { name: 'Report issue' })).toBeVisible();
    // At the bottom, where a snackbar belongs, although Material never gets to place it
    await expect.poll(async () => (await toast.boundingBox())?.y).toBeGreaterThan(page.viewportSize()!.height / 2);
  });

  test.describe('without the service worker', () => {
    // It would serve the reload, and the test could not block a download
    test.use({ serviceWorkers: 'block' });

    test('A failed start says so', async ({ page }) => {
      // The polyfill does not download. PlainMonthDay is a name only its file has.
      await page.addInitScript(() => delete (globalThis as { Temporal?: unknown }).Temporal);
      await page.route(/\.js/, async (route) => {
        const response = await route.fetch();
        return (await response.text()).includes('PlainMonthDay') ? route.abort() : route.fulfill({ response });
      });
      await page.reload();

      await expect(page.getByRole('alert')).toContainText('The app failed to start:');
      await expect(page.getByRole('alert').getByRole('link', { name: 'Report issue' })).toBeVisible();
    });
  });

  test('Opening a dialog does not move the icons', async ({ page }) => {
    // Material loads global button styles when the first dialog renders its buttons
    await seedTasks(page, [{ name: 'One', sessions: [session('2026-11-10T10:00:00Z', '2026-11-10T11:00:00Z')] }]);
    await page.goto('/all/seed-0');
    await expect(screenTask.name()).toHaveText('One');
    const iconBoxes = () =>
      page.locator('mat-icon').evaluateAll((icons) =>
        icons.map((icon) => {
          const { x, y, width, height } = icon.getBoundingClientRect();
          return { name: icon.getAttribute('data-mat-icon-name'), x, y, width, height };
        }),
      );
    const before = await iconBoxes();
    expect(before.length).toBeGreaterThan(5);

    // Open the hotkeys dialog, assert every icon stays where it was
    await page.keyboard.press('Shift+?');
    await expect(dialogHelp.dialog()).toBeVisible();
    expect(await iconBoxes()).toEqual(before);

    // Close it, assert the icons are still in place
    await page.keyboard.press('Escape');
    await expect(dialogHelp.dialog()).toBeHidden();
    expect(await iconBoxes()).toEqual(before);
  });
});
