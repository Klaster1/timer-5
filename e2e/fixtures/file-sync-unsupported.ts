import { expect, test } from '@playwright/test';
import { App } from '../page-objects/app';
import { FileSync } from '../page-objects/file-sync';
import { ScreenTasks } from '../page-objects/screen-tasks';
import { seedTasks, watchScripts } from '../utils';

// The service worker downloads the whole app for offline use, the sync code included
test.use({ serviceWorkers: 'block' });

test.describe('A browser without file sync', () => {
  test.beforeEach(async ({ page, browserName }) => {
    // Firefox and WebKit have no file picker. Chromium stands in for them in a run without those browsers.
    if (browserName === 'chromium')
      await page.addInitScript(() => Reflect.deleteProperty(window, 'showOpenFilePicker'));
  });

  test('The menu offers no sync, and the sync code never loads', async ({ page, browserName }) => {
    const app = new App(page);
    const fileSync = new FileSync(page);
    const screenTasks = new ScreenTasks(page);
    const scripts = watchScripts(page);
    await page.goto('/');
    await seedTasks(page, [{ name: 'One' }]);
    await page.reload();
    await expect(screenTasks.taskName()).toHaveText(['One']);

    await app.buttonImportExport().click();
    await expect(fileSync.status()).toHaveText(/Saved in this browser\s*Only on this PC/);
    await expect(fileSync.buttonSetUp()).toBeHidden();
    if (browserName === 'chromium') await expect(page).toHaveScreenshot('file-sync-unsupported-menu.webp');

    await app.inputImport().setInputFiles({
      name: 'backup.json',
      mimeType: 'application/json',
      buffer: Buffer.from(
        JSON.stringify({ version: 1, value: [{ id: 'a', name: 'Imported', state: 0, sessions: [] }] }),
      ),
    });
    await expect(screenTasks.taskName()).toHaveText(['Imported']);
    expect(await scripts.withSyncCode()).toEqual([]);
  });
});
