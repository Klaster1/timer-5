import { expect, test, type Page } from '@playwright/test';
import { App } from '../page-objects/app';
import { DialogCreateTask } from '../page-objects/dialog-create-task';
import { DialogHelp } from '../page-objects/dialog-help';
import { ScreenTask } from '../page-objects/screen-task';
import { ScreenTasks } from '../page-objects/screen-tasks';
import { getLocationPathname, pressLayoutKeys, seedTasks, session, type KeyboardLayout } from '../utils';

// The keys of each shortcut as the layout types them. The table is this spec's own: the app's key constants
// carry the Russian letters only until the TanStack swap, and the Russian run must keep pressing Cyrillic keys.
const SHORTCUTS = {
  help: { en: '?', ru: '?' },
  goAll: { en: 'g t', ru: 'п е' },
  goActive: { en: 'g a', ru: 'п ф' },
  goFinished: { en: 'g f', ru: 'п а' },
  add: { en: 'a', ru: 'ф' },
  search: { en: 'ctrl+f', ru: 'ctrl+а' },
  next: { en: 'j', ru: 'о' },
  prev: { en: 'k', ru: 'л' },
} as const satisfies Record<string, Record<KeyboardLayout, string>>;

const LAYOUTS: readonly KeyboardLayout[] = ['en', 'ru'];

// The tasks in list order: the newest session comes first
const TASKS = [
  { id: 'first', name: 'First task' },
  { id: 'middle', name: 'Middle task' },
  { id: 'last', name: 'Last task' },
] as const;

for (const layout of LAYOUTS) {
  test.describe(`Shortcuts, ${layout} layout`, () => {
    let app: App;
    let dialogCreateTask: DialogCreateTask;
    let dialogHelp: DialogHelp;
    let screenTask: ScreenTask;
    let screenTasks: ScreenTasks;

    const press = (page: Page, action: keyof typeof SHORTCUTS) =>
      pressLayoutKeys(page, layout, SHORTCUTS[action][layout]);

    // CI serves the app under /timer-5/
    const pathname = (page: Page, route: string) =>
      expect.poll(async () => getLocationPathname(page)).toMatch(new RegExp('/' + route + '$'));

    // The tasks are in localStorage and each test opens its state by URL, so no shortcut sets up another
    const open = async (page: Page, path: string) => {
      await seedTasks(
        page,
        TASKS.map(({ id, name }, index) => ({
          id,
          name,
          state: 'active',
          sessions: [
            session(`2026-01-0${TASKS.length - index}T10:00:00Z`, `2026-01-0${TASKS.length - index}T11:00:00Z`),
          ],
        })),
      );
      await page.goto(path);
      await expect(app.buttonAllTasks()).toBeVisible();
      // All seeded tasks are active: the other states have no list to wait for
      if (path.startsWith('/active')) await expect(screenTasks.taskName()).toHaveText(TASKS.map(({ name }) => name));
    };

    const expectOpenTask = async (name: string) => {
      await expect(screenTask.name()).toHaveText(name);
      await expect(screenTasks.taskItemByText(name)).toHaveClass(/mdc-list-item--activated/);
    };

    test.beforeEach(async ({ page }) => {
      // localStorage belongs to the app's origin
      await page.goto('/');
      app = new App(page);
      dialogCreateTask = new DialogCreateTask(page);
      dialogHelp = new DialogHelp(page);
      screenTask = new ScreenTask(page);
      screenTasks = new ScreenTasks(page);
    });

    test('? opens the help at the keyboard shortcuts', async ({ page }) => {
      await open(page, '/active');
      await expect(dialogHelp.dialog()).toBeHidden();

      await press(page, 'help');
      await expect(dialogHelp.tab('Keyboard shortcuts')).toHaveAttribute('aria-selected', 'true');
    });

    test('g t opens all tasks', async ({ page }) => {
      await open(page, '/finished');
      await pathname(page, 'finished');

      await press(page, 'goAll');
      await pathname(page, 'all');
    });

    test('g a opens active tasks', async ({ page }) => {
      await open(page, '/finished');
      await pathname(page, 'finished');

      await press(page, 'goActive');
      await pathname(page, 'active');
    });

    test('g f opens finished tasks', async ({ page }) => {
      await open(page, '/active');
      await pathname(page, 'active');

      await press(page, 'goFinished');
      await pathname(page, 'finished');
    });

    test('a opens the dialog to add a task', async ({ page }) => {
      await open(page, '/active');
      await expect(dialogCreateTask.title()).toBeHidden();

      await press(page, 'add');
      await expect(dialogCreateTask.title()).toHaveText('Create task');
    });

    test('ctrl+f opens the filter panel', async ({ page }) => {
      await open(page, '/active');
      await expect(screenTasks.filter.panel()).toBeHidden();

      await press(page, 'search');
      await expect(screenTasks.filter.panel()).toBeVisible();
      await expect(screenTasks.filter.name.input()).toBeVisible();
    });

    test('j opens the next task and wraps at the list end', async ({ page }) => {
      await open(page, '/active');

      // With no task open, "j" opens the first one
      await press(page, 'next');
      await expectOpenTask('First task');
      // "j" again opens the second one
      await press(page, 'next');
      await expectOpenTask('Middle task');

      // At the last task, "j" opens the first one
      await open(page, '/active/last');
      await expectOpenTask('Last task');
      await press(page, 'next');
      await expectOpenTask('First task');
    });

    test('k opens the previous task and wraps at the list start', async ({ page }) => {
      await open(page, '/active/middle');
      await expectOpenTask('Middle task');

      // "k" opens the first one
      await press(page, 'prev');
      await expectOpenTask('First task');

      // At the first task, "k" opens the last one
      await open(page, '/active/first');
      await expectOpenTask('First task');
      await press(page, 'prev');
      await expectOpenTask('Last task');
    });
  });
}
