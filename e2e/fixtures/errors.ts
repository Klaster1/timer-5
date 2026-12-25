import { expect, test, type Page } from '@playwright/test';
import { App } from '../page-objects/app';
import { ScreenTasks } from '../page-objects/screen-tasks';
import { seedTasks, session } from '../utils';

const toast = (page: Page) => page.locator('mat-snack-bar-container');
const reportButton = (page: Page) => toast(page).getByRole('button', { name: 'Report issue' });

/** Raises an error as one that nothing caught. */
const raise = (page: Page, message: string) => page.evaluate((text) => reportError(new Error(text)), message);

/** The issue page that the toast's button opens. */
const openReport = async (page: Page): Promise<URL> => {
  const [tab] = await Promise.all([page.context().waitForEvent('page'), reportButton(page).click()]);
  await tab.waitForURL('https://github.com/**');
  const url = new URL(tab.url());
  // GitHub gets no handle on the app's window
  expect(await tab.evaluate(() => window.opener)).toBeNull();
  await tab.close();
  return url;
};

const issueBody = async (page: Page): Promise<string> => (await openReport(page)).searchParams.get('body')!;

test.describe('Errors', () => {
  test.beforeEach(async ({ page }) => {
    await page.context().route('https://github.com/**', (route) => route.fulfill({ body: 'GitHub' }));
    await page.goto('/');
    await expect(new ScreenTasks(page).emptyStateAddTaskButton()).toBeVisible();
  });

  test('The toast shows a short message, its button reports the whole error', async ({ page }) => {
    await raise(page, `${'x'.repeat(500)}\n    at frame (app.js:1:1)`);
    await expect(toast(page)).toContainText(`${'x'.repeat(150)}…`);
    await expect(toast(page)).not.toContainText('x'.repeat(151));
    await expect(toast(page)).not.toContainText('at frame');

    const url = await openReport(page);
    expect(url.origin + url.pathname).toBe('https://github.com/Klaster1/timer-5/issues/new');
    expect(url.searchParams.get('title')).toBe(`${'x'.repeat(150)}…`);
    expect(url.searchParams.get('body')).toContain('x'.repeat(500));
    expect(url.searchParams.get('body')).toContain('at frame');
    expect(url.searchParams.get('body')).toContain('**Browser:** Mozilla');
    await expect(toast(page)).toBeHidden();
  });

  test('The toast leaves out a trace inside a short message', async ({ page }) => {
    await raise(page, 'Short\n    at frame (app.js:1:1)');
    await expect(toast(page)).toContainText('Short');
    await expect(toast(page)).not.toContainText('at frame');
  });

  test('A message loses the folders of its URLs', async ({ page }) => {
    await raise(page, 'Failed to load https://example.com/a/b/chunk.js');
    await expect(toast(page)).toContainText('Failed to load chunk.js');
  });

  test('A huge trace is cut, so that GitHub accepts the link', async ({ page }) => {
    await page.evaluate(() => {
      const error = new Error('Deep');
      error.stack = `Error: Deep\n${'    at frame (app.js:1:1)\n'.repeat(1000)}`;
      reportError(error);
    });
    expect((await openReport(page)).href.length).toBeLessThan(8000);
  });

  test('The report names the message when the trace does not, as in Safari', async ({ page }) => {
    await page.evaluate(() => {
      const error = new Error('No such thing');
      error.stack = 'render@app.js:1:1';
      reportError(error);
    });
    expect(await issueBody(page)).toContain('No such thing\nrender@app.js:1:1');
  });

  test('The report follows a wrapped error to its cause', async ({ page }) => {
    await page.evaluate(() => reportError(new Error('Wrapper', { cause: new Error('The real reason') })));
    const body = await issueBody(page);
    expect(body).toContain('The real reason');
    expect(body).not.toContain('Wrapper');
  });

  test('A rejected promise with a plain value shows too', async ({ page }) => {
    await page.evaluate(() => void Promise.reject('Just a string'));
    await expect(toast(page)).toContainText('Just a string');
  });

  test('One toast at a time, closed after 15 seconds', async ({ page }) => {
    await page.clock.install();
    await page.reload();
    await expect(new ScreenTasks(page).emptyStateAddTaskButton()).toBeVisible();

    await raise(page, 'First');
    await page.clock.runFor(1000);
    await raise(page, 'Second');
    await page.clock.runFor(1000);
    await expect(toast(page)).toContainText('First');
    await expect(toast(page)).toHaveCount(1);

    await page.clock.runFor(11_000);
    await expect(toast(page)).toBeVisible();
    await page.clock.runFor(5000);
    await expect(toast(page)).toBeHidden();

    await raise(page, 'Third');
    await page.clock.runFor(1000);
    await expect(toast(page)).toContainText('Third');
  });

  test('A ResizeObserver loop notice shows nothing', async ({ page }) => {
    // What the browser sends: an error event that has a message and no error
    await page.evaluate(() =>
      window.dispatchEvent(
        new ErrorEvent('error', { message: 'ResizeObserver loop completed with undelivered notifications.' }),
      ),
    );
    await raise(page, 'A real error');
    await expect(toast(page)).toContainText('A real error');
  });

  test('An import of a file that is not JSON says so', async ({ page }) => {
    const app = new App(page);
    await app.buttonImportExport().click();
    await app.inputImport().setInputFiles({ name: 'bad.json', mimeType: 'application/json', buffer: Buffer.from('{') });
    await expect(toast(page)).toContainText('JSON');
  });

  test('A save that fails says so', async ({ page }) => {
    await page.evaluate(() => {
      Storage.prototype.setItem = () => {
        throw new DOMException('The quota has been exceeded.', 'QuotaExceededError');
      };
    });
    await new ScreenTasks(page).addTask('Lost on reload');
    await expect(toast(page)).toContainText('The quota has been exceeded.');
  });

  test('Stored tasks that cannot be read say so, once', async ({ page }) => {
    await page.evaluate(() => localStorage.setItem('tasks', '{'));
    await page.reload();
    await expect(page.getByRole('alert').filter({ hasText: 'The app failed to start:' })).toContainText('JSON');
    // The handler gets this error too, and its toast would cover the message
    await expect(toast(page)).toBeHidden();
  });

  test('A crash while drawing the list still shows the toast', async ({ page }) => {
    await seedTasks(page, [{ name: 'One', sessions: [session('2026-11-10T10:00:00Z', '2026-11-10T11:00:00Z')] }]);
    await page.addInitScript(() => Object.assign(globalThis, { Temporal: {} }));
    await page.goto('/all');

    await expect(reportButton(page)).toBeVisible();
    // At the bottom, where a snackbar belongs, although Material never gets to place it
    await expect
      .poll(async () => (await toast(page).boundingBox())?.y)
      .toBeGreaterThan(page.viewportSize()!.height / 2);
  });

  test.describe('without the service worker', () => {
    // It would serve the reload, and the test could not change what the page downloads
    test.use({ serviceWorkers: 'block' });

    test('A failed bootstrap says so', async ({ page }) => {
      // Angular cannot start without its root element
      await page.route('**/*', async (route) => {
        if (route.request().resourceType() !== 'document') return route.fallback();
        const response = await route.fetch();
        return route.fulfill({ response, body: (await response.text()).replace('<app-root></app-root>', '') });
      });
      await page.reload();

      await expect(page.getByRole('alert')).toContainText('The app failed to start:');
    });

    test('A failed start says so, with a report link', async ({ page }) => {
      // The polyfill does not download. PlainMonthDay is a name only its file has.
      await page.addInitScript(() => delete (globalThis as { Temporal?: unknown }).Temporal);
      await page.route(/\.js/, async (route) => {
        const response = await route.fetch();
        return (await response.text()).includes('PlainMonthDay') ? route.abort() : route.fulfill({ response });
      });
      await page.reload();

      const alert = page.getByRole('alert');
      await expect(alert).toContainText('The app failed to start:');
      await expect(page.locator('.boot')).toBeHidden();
      const link = alert.getByRole('link', { name: 'Report issue' });
      await expect(link).toHaveAttribute('target', '_blank');
      await expect(link).toHaveAttribute('href', /^https:\/\/github\.com\/Klaster1\/timer-5\/issues\/new\?title=/);
    });
  });
});
