/// <reference path="../../src/globals.d.ts" />
import { expect, test, type Page } from '@playwright/test';
import { App } from '../page-objects/app';
import { DialogCreateTask } from '../page-objects/dialog-create-task';
import { ScreenTasks } from '../page-objects/screen-tasks';
import { Snackbar } from '../page-objects/snackbar';
import { seedTasks } from '../utils';

const FILE_NAME = 'timer-data.json';
const TIMEOUT_MS = 5_000;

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

test.describe('File storage', () => {
  let app: App;
  let screenTasks: ScreenTasks;
  let snackbar: Snackbar;

  const expectTasks = (...names: string[]) => expect(screenTasks.taskName()).toHaveText(names);
  const expectFileTasks = (page: Page, ...names: string[]) =>
    expect.poll(() => fileTaskNames(page), { timeout: TIMEOUT_MS }).toEqual(names);
  const chooseInMenu = async (page: Page, id: string) => {
    await app.buttonImportExport().click();
    await page.getByTestId(`file-storage__${id}`).click();
  };
  const addTask = async (page: Page, name: string) => {
    const dialog = new DialogCreateTask(page);
    await screenTasks.addTaskButton().or(screenTasks.emptyStateAddTaskButton()).click();
    await dialog.input().fill(name);
    await dialog.buttonSubmit().click();
    await expect(dialog.input()).toBeHidden();
  };

  test.beforeEach(async ({ page }) => {
    // Playwright can't use the browser's file picker. The origin private file system gives the same kind of handle.
    await page.addInitScript((name) => {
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
  });

  test('Tasks go to a new file, and later changes follow without a click', async ({ page }) => {
    await page.goto('/');
    await seedTasks(page, [{ name: 'One' }]);
    await page.reload();
    await chooseInMenu(page, 'button-new');
    await expectFileTasks(page, 'One');

    await page.reload();
    await expectTasks('One');
    await addTask(page, 'Two');
    await expectFileTasks(page, 'One', 'Two');
  });

  test('An existing file fills an empty app, and its changes show on focus and on start', async ({ page }) => {
    await page.goto('/');
    await writeFile(page, fileText('One'));
    await chooseInMenu(page, 'button-existing');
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

  for (const { side, names } of [
    { side: 'file', names: ['From file'] },
    { side: 'browser', names: ['From browser'] },
  ]) {
    test(`Different tasks on both sides wait for a choice: keep the ${side}`, async ({ page }) => {
      await page.goto('/');
      await seedTasks(page, [{ name: 'From browser' }]);
      await page.reload();
      await writeFile(page, fileText('From file'));
      await chooseInMenu(page, 'button-existing');
      await expect(snackbar.root()).toContainText('have different tasks');
      await expectTasks('From browser');
      await expectFileTasks(page, 'From file');

      await chooseInMenu(page, `button-keep-${side}`);
      await expectTasks(...names);
      await expectFileTasks(page, ...names);
      await expect(snackbar.root()).toBeHidden();
    });
  }

  test('Changes made without access reach the file after one click', async ({ page }) => {
    await page.goto('/');
    await chooseInMenu(page, 'button-new');
    await addTask(page, 'One');
    await expectFileTasks(page, 'One');

    await page.evaluate(() => sessionStorage.setItem('blocked', 'yes'));
    await page.reload();
    await expect(snackbar.root()).toContainText('until you allow access');
    await addTask(page, 'Two');
    await expectTasks('One', 'Two');
    await expectFileTasks(page, 'One');

    await snackbar.buttonAction().click();
    await expectFileTasks(page, 'One', 'Two');
  });

  test('A broken file is reported and left as it is', async ({ page }) => {
    await page.goto('/');
    await chooseInMenu(page, 'button-new');
    await addTask(page, 'One');
    await expectFileTasks(page, 'One');

    await writeFile(page, '{"version":');
    await focusWindow(page);
    await expect(snackbar.root()).toContainText('JSON');
    await expectTasks('One');
    expect(await readFile(page)).toBe('{"version":');
    await app.buttonImportExport().click();
    await expect(page.getByTestId('file-storage__status')).toHaveText(`Not saved to ${FILE_NAME}`);

    await writeFile(page, fileText('Repaired'));
    await focusWindow(page);
    await expectTasks('Repaired');
    await expect(page.getByTestId('file-storage__status')).toHaveText(`Saved in ${FILE_NAME}`);
  });

  test('After unlinking, changes stay in the browser', async ({ page }) => {
    await page.goto('/');
    await chooseInMenu(page, 'button-new');
    await addTask(page, 'One');
    await expectFileTasks(page, 'One');
    await chooseInMenu(page, 'button-unlink');
    await addTask(page, 'Two');
    await expect
      .poll(() => page.evaluate(() => JSON.parse(localStorage.getItem('tasks')!).value.length), { timeout: TIMEOUT_MS })
      .toBe(2);
    await expectFileTasks(page, 'One');
  });
});
