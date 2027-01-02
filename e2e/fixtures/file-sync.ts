/// <reference path="../../src/globals.d.ts" />
import { expect, test, type Page } from '@playwright/test';
import { App } from '../page-objects/app';
import { DialogCreateTask } from '../page-objects/dialog-create-task';
import { FileSync } from '../page-objects/file-sync';
import { ScreenTasks } from '../page-objects/screen-tasks';
import { Snackbar } from '../page-objects/snackbar';
import { seedTasks } from '../utils';

const FILE_NAME = 'timer-data.json';
const TIMEOUT_MS = 5_000;
const NOW = Date.UTC(2026, 10, 18, 14, 30);
const DAY_MS = 24 * 60 * 60 * 1000;

const fileText = (...names: string[]): string =>
  JSON.stringify({ version: 1, value: names.map((name) => ({ id: `id-${name}`, name, state: 0, sessions: [] })) });

/** Replaces the file from outside the app, as a sync client does. */
const writeFile = (page: Page, text: string) =>
  page.evaluate(
    async ([name, content]) => {
      const root = await navigator.storage.getDirectory();
      const writable = await (await root.getFileHandle(name!, { create: true })).createWritable();
      await writable.write(content!);
      await writable.close();
    },
    [FILE_NAME, text],
  );

const readFile = (page: Page): Promise<string> =>
  page.evaluate(async (name) => {
    const root = await navigator.storage.getDirectory();
    return (await (await root.getFileHandle(name, { create: true })).getFile()).text();
  }, FILE_NAME);

const fileTaskNames = async (page: Page): Promise<string[]> => {
  const text = await readFile(page);
  return text ? JSON.parse(text).value.map((task: { name: string }) => task.name) : [];
};

const focusWindow = (page: Page) => page.evaluate(() => window.dispatchEvent(new Event('focus')));

test.describe('File sync', () => {
  let app: App;
  let screenTasks: ScreenTasks;
  let snackbar: Snackbar;
  let fileSync: FileSync;

  const expectTasks = (...names: string[]) => expect(screenTasks.taskName()).toHaveText(names);
  const expectFileTasks = (page: Page, ...names: string[]) =>
    // Reading throws when the app replaces the file at that moment
    expect(async () => expect(await fileTaskNames(page)).toEqual(names)).toPass({ timeout: TIMEOUT_MS });
  const setUp = async (file: 'new' | 'existing') => {
    await app.buttonImportExport().click();
    await fileSync.buttonSetUp().click();
    await (file === 'new' ? fileSync.buttonNewFile() : fileSync.buttonExistingFile()).click();
    await expect(fileSync.setupDialog()).toBeHidden();
  };
  const addTask = async (page: Page, name: string) => {
    const dialog = new DialogCreateTask(page);
    await screenTasks.addTaskButton().or(screenTasks.emptyStateAddTaskButton()).click();
    // The dialog takes the focus after its first render. Text typed before that breaks the form (NG0950).
    await expect(dialog.input()).toBeFocused();
    await dialog.input().fill(name);
    await dialog.buttonSubmit().click();
    await expect(dialog.input()).toBeHidden();
  };
  /** Links a file that holds the task "One". */
  const startSynced = async (page: Page) => {
    await page.goto('/');
    await setUp('new');
    await addTask(page, 'One');
    await expectFileTasks(page, 'One');
  };
  /** Changes both sides while the app has no access to the file, so the next sync finds a conflict. */
  const changeBothSides = async (page: Page) => {
    await page.evaluate(() => sessionStorage.setItem('blocked', 'yes'));
    await addTask(page, 'From browser');
    await expect(snackbar.root()).toContainText('paused syncing');
    await writeFile(page, fileText('One', 'From file', 'Also from file'));
  };

  test.beforeEach(async ({ page }) => {
    // Playwright can't use the browser's file picker. The origin private file system gives the same kind of handle.
    await page.clock.setFixedTime(NOW);
    await page.addInitScript((name) => {
      // The disk's clock is the real one, and screenshots show this time
      Object.defineProperty(File.prototype, 'lastModified', { get: () => Date.now() });
      const handle = async () => (await navigator.storage.getDirectory()).getFileHandle(name, { create: true });
      window.showSaveFilePicker = handle;
      window.showOpenFilePicker = async () => [await handle()];
      const queryPermission = FileSystemHandle.prototype.queryPermission;
      FileSystemHandle.prototype.queryPermission = async function (descriptor) {
        return sessionStorage.getItem('blocked') ? 'prompt' : queryPermission.call(this, descriptor);
      };
      FileSystemHandle.prototype.requestPermission = async () => {
        sessionStorage.removeItem('blocked');
        return 'granted';
      };
    }, FILE_NAME);
    app = new App(page);
    screenTasks = new ScreenTasks(page);
    snackbar = new Snackbar(page);
    fileSync = new FileSync(page);
  });

  test('The sync survives a reload until the user stops it', async ({ page }) => {
    await page.goto('/');
    await app.buttonImportExport().click();
    await expect(fileSync.status()).toHaveText(/Saved in this browser\s*Only on this PC/);
    await fileSync.buttonSetUp().click();
    await expect(fileSync.setupDialog()).toBeVisible();
    await expect(page).toHaveScreenshot('file-sync-setup.webp');

    await fileSync.buttonNewFile().click();
    await expect(fileSync.setupDialog()).toBeHidden();
    await addTask(page, 'One');
    await expectFileTasks(page, 'One');
    await page.reload();
    await app.buttonImportExport().click();
    await expect(fileSync.status()).toContainText(`Synced to ${FILE_NAME}`);

    await fileSync.buttonStop().click();
    await app.buttonImportExport().click();
    await expect(fileSync.status()).toContainText('Saved in this browser');
    await page.reload();
    await expectTasks('One');
    await app.buttonImportExport().click();
    await expect(fileSync.buttonSetUp()).toBeVisible();
  });

  test('Tasks go to a new file, and later changes follow without a click', async ({ page }) => {
    await page.goto('/');
    await seedTasks(page, [{ name: 'One' }]);
    await page.reload();
    await setUp('new');
    await expectFileTasks(page, 'One');

    await page.reload();
    await expectTasks('One');
    await addTask(page, 'Two');
    await expectFileTasks(page, 'One', 'Two');
    await app.buttonImportExport().click();
    await expect(fileSync.status()).toHaveText(/Synced to timer-data\.json\s*Last saved 2026-11-18 14:30/);
    await expect(page).toHaveScreenshot('file-sync-menu-synced.webp');
  });

  test('Closing the setup dialog or the file picker links nothing', async ({ page }) => {
    await page.goto('/');
    await page.evaluate(() => {
      window.showSaveFilePicker = async () => {
        throw new DOMException('The user aborted a request.', 'AbortError');
      };
    });
    await setUp('new');
    await app.buttonImportExport().click();
    await fileSync.buttonSetUp().click();
    await expect(fileSync.setupDialog()).toBeVisible();
    await page.keyboard.press('Escape');
    await expect(fileSync.setupDialog()).toBeHidden();
    await app.buttonImportExport().click();
    await expect(fileSync.status()).toContainText('Saved in this browser');
    await expect(snackbar.root()).toBeHidden();
  });

  test('An existing file fills an empty app, and its changes show on focus and on start', async ({ page }) => {
    await page.goto('/');
    await writeFile(page, fileText('One'));
    await setUp('existing');
    await expectTasks('One');

    await writeFile(page, fileText('One', 'Two'));
    await focusWindow(page);
    await expectTasks('One', 'Two');
    // Reading a file never writes it back
    expect(await readFile(page)).toBe(fileText('One', 'Two'));

    await writeFile(page, fileText('Three'));
    await page.reload();
    await expectTasks('Three');
  });

  test('The first click on "Create a task" opens the dialog after the sync removes the open task', async ({ page }) => {
    await page.goto('/all?search=o');
    await writeFile(page, fileText('One', 'Two'));
    await setUp('existing');
    await screenTasks.taskItemByText('One').click();
    await expect(page).toHaveURL(/\/all\/id-One\?search=o$/);
    await writeFile(page, fileText('Two'));
    await focusWindow(page);
    await expectTasks('Two');

    await screenTasks.addTaskButton().click();
    await expect(new DialogCreateTask(page).input()).toBeFocused();
    await expect(page).toHaveURL(/\/all\(dialog:tasks\/create\)\?search=o$/);
  });

  test('A dialog of a removed task does not open', async ({ page }) => {
    await page.goto('/');
    await seedTasks(page, [{ name: 'Two' }]);
    await page.goto('/all/id-One(dialog:tasks/id-One/rename)?search=o');
    await expectTasks('Two');
    await expect(page).toHaveURL(/\/all\?search=o$/);
    await expect(page.locator('mat-dialog-container')).toBeHidden();
  });

  test('Linking a file with other tasks asks which to keep', async ({ page }) => {
    await page.goto('/');
    await seedTasks(page, [{ name: 'From browser' }]);
    await page.reload();
    await writeFile(page, fileText('From file'));
    await setUp('existing');
    await expect(fileSync.conflictDialog()).toContainText('have different tasks');
    await expect(fileSync.conflictCopy('file')).toContainText('1 task');
    // These tasks were stored without a time
    await expect(fileSync.conflictCopy('browser')).toHaveText(/This browser\s*1 task\s*$/);
    await expect(page).toHaveScreenshot('file-sync-conflict-first-link.webp');
    await fileSync.buttonKeep('file').click();
    await expectTasks('From file');
  });

  for (const { side, names } of [
    { side: 'file', names: ['One', 'From file', 'Also from file'] },
    { side: 'browser', names: ['One', 'From browser'] },
  ] as const) {
    test(`Changes on both sides wait for a choice: keep the ${side}`, async ({ page }) => {
      await startSynced(page);
      await changeBothSides(page);
      await page.clock.setFixedTime(NOW + DAY_MS);
      await snackbar.buttonAction().click();

      await expect(fileSync.conflictDialog()).toContainText('both changed since the last sync');
      await expect(fileSync.conflictCopy('file')).toHaveText(/timer-data\.json\s*3 tasks\s*Changed 2026-11-19 14:30/);
      await expect(fileSync.conflictCopy('browser')).toHaveText(/This browser\s*2 tasks\s*Changed 2026-11-18 14:30/);
      await expect(page).toHaveScreenshot('file-sync-conflict.webp');
      await expectTasks('One', 'From browser');
      await expectFileTasks(page, 'One', 'From file', 'Also from file');

      await fileSync.buttonKeep(side).click();
      await expectTasks(...names);
      await expectFileTasks(page, ...names);
      await app.buttonImportExport().click();
      await expect(fileSync.status()).toContainText(`Synced to ${FILE_NAME}`);
    });
  }

  test('A conflict put off changes nothing and comes back at the next start', async ({ page }) => {
    await startSynced(page);
    await changeBothSides(page);
    await snackbar.buttonAction().click();
    await fileSync.buttonDecideLater().click();
    await expect(fileSync.conflictDialog()).toBeHidden();
    await focusWindow(page);
    await app.buttonImportExport().click();
    await expect(fileSync.status()).toContainText(`Not syncing to ${FILE_NAME}`);
    await expect(page).toHaveScreenshot('file-sync-menu-conflict.webp');
    await fileSync.buttonResolve().click();
    await expect(fileSync.conflictDialog()).toBeVisible();
    await expectFileTasks(page, 'One', 'From file', 'Also from file');

    const url = page.url();
    await page.reload();
    await expect(fileSync.conflictDialog()).toBeVisible();
    expect(page.url()).toBe(url);
  });

  test('A file that changes behind the conflict dialog is not replaced unseen', async ({ page }) => {
    await startSynced(page);
    await changeBothSides(page);
    await snackbar.buttonAction().click();
    await expect(fileSync.conflictCopy('file')).toContainText('3 tasks');

    await writeFile(page, fileText('Newest'));
    await fileSync.buttonKeep('browser').click();
    await expect(fileSync.conflictCopy('file')).toContainText('1 task');
    await expectFileTasks(page, 'Newest');
    await fileSync.buttonKeep('browser').click();
    await expectFileTasks(page, 'One', 'From browser');
  });

  test('A conflict does not close a dialog the user types in', async ({ page }) => {
    const dialog = new DialogCreateTask(page);
    await startSynced(page);
    await changeBothSides(page);
    await screenTasks.addTaskButton().click();
    await expect(dialog.input()).toBeFocused();
    await dialog.input().fill('Half a na');
    await page.evaluate(() => sessionStorage.removeItem('blocked'));
    await focusWindow(page);
    await expect(snackbar.root().filter({ hasText: 'have different tasks' })).toBeVisible();
    await expect(snackbar.root()).toHaveCount(1);
    await expect(page).toHaveScreenshot('file-sync-toast-conflict.webp');
    await expect(dialog.input()).toHaveValue('Half a na');
    await expect(fileSync.conflictDialog()).toBeHidden();
  });

  test('Changes made without access reach the file after one click', async ({ page }) => {
    await startSynced(page);
    await page.evaluate(() => sessionStorage.setItem('blocked', 'yes'));
    await page.reload();
    await expect(snackbar.root()).toContainText(`paused syncing to ${FILE_NAME}`);
    await expect(page).toHaveScreenshot('file-sync-toast-paused.webp');
    await addTask(page, 'Two');
    await expectTasks('One', 'Two');
    await expectFileTasks(page, 'One');
    await app.buttonImportExport().click();
    await expect(fileSync.status()).toHaveText(/Not syncing to timer-data\.json\s*Last saved 2026-11-18 14:30/);
    await expect(page).toHaveScreenshot('file-sync-menu-paused.webp');

    await fileSync.buttonReconnect().click();
    await expectFileTasks(page, 'One', 'Two');
    await expect(snackbar.root()).toBeHidden();
  });

  test('An import into a synced app asks first', async ({ page }) => {
    const file = { name: 'backup.json', mimeType: 'application/json', buffer: Buffer.from(fileText('Imported')) };
    await startSynced(page);
    await app.buttonImportExport().click();
    await app.inputImport().setInputFiles(file);
    await expect(fileSync.importDialog()).toContainText(FILE_NAME);
    await expect(page).toHaveScreenshot('file-sync-import.webp');
    await fileSync.buttonCancelImport().click();
    await expect(fileSync.importDialog()).toBeHidden();
    await expectTasks('One');

    // The same file again
    await app.inputImport().setInputFiles(file);
    await fileSync.buttonConfirmImport().click();
    await expectTasks('Imported');
    await expectFileTasks(page, 'Imported');
  });

  test('A broken file is reported and left as it is', async ({ page }) => {
    await startSynced(page);
    await writeFile(page, '{"version":');
    await focusWindow(page);
    await expect(snackbar.root()).toContainText('JSON');
    await expect(page).toHaveScreenshot('file-sync-toast-failed.webp');
    await expectTasks('One');
    expect(await readFile(page)).toBe('{"version":');
    await app.buttonImportExport().click();
    await expect(fileSync.status()).toContainText(`Not syncing to ${FILE_NAME}`);
    await expect(page).toHaveScreenshot('file-sync-menu-failed.webp');

    await writeFile(page, fileText('Repaired'));
    await fileSync.buttonReconnect().click();
    await expectTasks('Repaired');
    await app.buttonImportExport().click();
    await expect(fileSync.status()).toContainText(`Synced to ${FILE_NAME}`);
  });

  test('Dark theme', async ({ page }) => {
    await page.emulateMedia({ colorScheme: 'dark' });
    await startSynced(page);
    await app.buttonImportExport().click();
    await expect(fileSync.status()).toContainText('Last saved');
    await expect(page).toHaveScreenshot('file-sync-dark-menu-synced.webp');
    await page.keyboard.press('Escape');
    await changeBothSides(page);
    await app.buttonImportExport().click();
    await expect(fileSync.buttonReconnect()).toBeVisible();
    await expect(page).toHaveScreenshot('file-sync-dark-menu-paused.webp');
    await fileSync.buttonReconnect().click();
    await expect(fileSync.conflictDialog()).toBeVisible();
    await expect(page).toHaveScreenshot('file-sync-dark-conflict.webp');
  });

  test('After the sync stops, changes stay in the browser', async ({ page }) => {
    await startSynced(page);
    await app.buttonImportExport().click();
    await fileSync.buttonStop().click();
    await addTask(page, 'Two');
    await expect
      .poll(() => page.evaluate(() => JSON.parse(localStorage.getItem('tasks')!).value.length), { timeout: TIMEOUT_MS })
      .toBe(2);
    await expectFileTasks(page, 'One');
  });
});
