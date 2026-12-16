import { expect, test, type Page } from '@playwright/test';
import { App } from '../page-objects/app';
import { DialogCreateTask } from '../page-objects/dialog-create-task';
import { DialogHelp } from '../page-objects/dialog-help';
import { DialogRenameTask } from '../page-objects/dialog-rename-task';
import { MenuTaskActions } from '../page-objects/menu-task-actions';
import { ScreenTask } from '../page-objects/screen-task';
import { ScreenTasks } from '../page-objects/screen-tasks';
import { getLocationPathname, holdLayoutKey, pressLayoutKeys, seedTasks, session, type KeyboardLayout } from '../utils';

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
  startStop: { en: 's', ru: 'ы' },
  markFinished: { en: 'm f', ru: 'ь а' },
  markActive: { en: 'm a', ru: 'ь ф' },
  rename: { en: 'r t', ru: 'к е' },
  // F2 is the same key on both layouts
  renameAlt: { en: 'f2', ru: 'f2' },
  deleteTask: { en: 'd t', ru: 'в е' },
} as const satisfies Record<string, Record<KeyboardLayout, string>>;

const LAYOUTS: readonly KeyboardLayout[] = ['en', 'ru'];

// A letter that no shortcut uses, to prove a field still takes typed text after a shortcut key
const PLAIN_LETTER = { en: 'x', ru: 'ч' } as const satisfies Record<KeyboardLayout, string>;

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
    let dialogRenameTask: DialogRenameTask;
    let menuTaskActions: MenuTaskActions;
    let screenTask: ScreenTask;
    let screenTasks: ScreenTasks;

    const press = (page: Page, action: keyof typeof SHORTCUTS) =>
      pressLayoutKeys(page, layout, SHORTCUTS[action][layout]);

    // CI serves the app under /timer-5/
    const pathname = (page: Page, route: string) =>
      expect.poll(async () => getLocationPathname(page)).toMatch(new RegExp('/' + route + '$'));

    // The tasks are in localStorage and each test opens its state by URL, so no shortcut sets up another
    const open = async (page: Page, path: string, state: 'active' | 'finished' = 'active') => {
      await seedTasks(
        page,
        TASKS.map(({ id, name }, index) => ({
          id,
          name,
          state,
          sessions: [
            session(`2026-01-0${TASKS.length - index}T10:00:00Z`, `2026-01-0${TASKS.length - index}T11:00:00Z`),
          ],
        })),
      );
      await page.goto(path);
      await expect(app.buttonAllTasks()).toBeVisible();
      // The seeded tasks are all in one state: the other states have no list to wait for
      if (path.startsWith(`/${state}`)) await expect(screenTasks.taskName()).toHaveText(TASKS.map(({ name }) => name));
    };

    // The create dialog is a lazy route. Load its chunk once and give a dialog that a stray "a" opens a bounded time to
    // show, so that "hidden" can fail.
    const loadCreateChunk = async (page: Page) => {
      await press(page, 'add');
      await expect(dialogCreateTask.title()).toBeVisible();
      await page.keyboard.press('Escape');
      await expect(dialogCreateTask.title()).toBeHidden();
      await expect.poll(() => page.url()).not.toContain('dialog:');
    };
    const expectNoCreateDialog = async (page: Page) => {
      await page.waitForTimeout(300);
      await expect(dialogCreateTask.title()).toBeHidden();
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
      dialogRenameTask = new DialogRenameTask(page);
      menuTaskActions = new MenuTaskActions(page);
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

      await loadCreateChunk(page);
      await press(page, 'goActive');
      await pathname(page, 'active');
      // The second key is not "a" on its own
      await expectNoCreateDialog(page);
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

    test('s starts the open task and stops it again', async ({ page }) => {
      await open(page, '/active/middle');
      await expect(screenTask.stateIcon()).toHaveAttribute('data-mat-icon-name', 'play_circle');

      await press(page, 'startStop');
      await expect(screenTask.stateIcon()).toHaveAttribute('data-mat-icon-name', 'pause_circle');
      await expect(screenTask.buttonStop()).toBeVisible();

      await press(page, 'startStop');
      await expect(screenTask.stateIcon()).toHaveAttribute('data-mat-icon-name', 'play_circle');
      await expect(screenTask.buttonStart()).toBeVisible();
    });

    test('m f marks the open task as finished', async ({ page }) => {
      await open(page, '/active/middle');
      await expect(screenTask.stateIcon()).toHaveAttribute('data-mat-icon-name', 'play_circle');

      await press(page, 'markFinished');
      await expect(screenTask.stateIcon()).toHaveAttribute('data-mat-icon-name', 'check_circle');
    });

    test('m a marks a finished task as active', async ({ page }) => {
      await open(page, '/finished/middle', 'finished');
      await expect(screenTask.stateIcon()).toHaveAttribute('data-mat-icon-name', 'check_circle');

      await loadCreateChunk(page);
      await press(page, 'markActive');
      await expect(screenTask.stateIcon()).toHaveAttribute('data-mat-icon-name', 'play_circle');
      // The second key is not "a" on its own
      await expectNoCreateDialog(page);
    });

    test('r t opens the dialog to rename the task', async ({ page }) => {
      await open(page, '/active/middle');
      await expect(dialogRenameTask.title()).toBeHidden();

      await press(page, 'rename');
      await expect(dialogRenameTask.title()).toHaveText('Rename task');
      await expect(dialogRenameTask.input()).toHaveValue('Middle task');
    });

    test('F2 opens the dialog to rename the task', async ({ page }) => {
      await open(page, '/active/middle');
      await expect(dialogRenameTask.title()).toBeHidden();

      await press(page, 'renameAlt');
      await expect(dialogRenameTask.title()).toHaveText('Rename task');
      await expect(dialogRenameTask.input()).toHaveValue('Middle task');
    });

    test('d t deletes the open task', async ({ page }) => {
      await open(page, '/active/middle');

      // The delete has no confirm step: the task leaves the list and its details close
      await press(page, 'deleteTask');
      await expect(screenTasks.taskName()).toHaveText(['First task', 'Last task']);
      await expect(screenTask.screen()).toBeHidden();
      await pathname(page, 'active');
    });

    test('j opens a task after a sort order is picked with the mouse', async ({ page }) => {
      await open(page, '/active');
      await screenTasks.buttonToggleFilter().click();
      await expect(screenTasks.filter.panel()).toBeVisible();

      // The select takes focus on the pick and must give it up: a focused combobox keeps letters for its type-to-find
      await screenTasks.filter.duration.choose('Longest first');
      await expect(screenTasks.filter.duration.select()).toContainText('Longest first');

      await press(page, 'next');
      await expect(screenTask.screen()).toBeVisible();
    });

    test('a held s leaves one running session', async ({ page }) => {
      await open(page, '/active/middle');
      await expect(screenTask.sessionRow()).toHaveCount(1);

      // The first key down and four auto repeats: without a reset in between, the task would start and stop each time
      await holdLayoutKey(page, layout, SHORTCUTS.startStop[layout], 4);
      await expect(screenTask.stateIcon()).toHaveAttribute('data-mat-icon-name', 'pause_circle');
      await expect(screenTask.sessionRow()).toHaveCount(2);
    });

    test('d t with the help open deletes nothing', async ({ page }) => {
      await open(page, '/active/middle');
      await press(page, 'help');
      await expect(dialogHelp.tab('Keyboard shortcuts')).toHaveAttribute('aria-selected', 'true');

      await press(page, 'deleteTask');
      // The page's shortcuts pause while the help is open
      await page.waitForTimeout(300);
      await expect(dialogHelp.dialog()).toBeVisible();
      await expect(screenTasks.taskName()).toHaveText(TASKS.map(({ name }) => name));
      await expect(screenTask.name()).toHaveText('Middle task');

      // The shortcuts work again once the help is closed
      await dialogHelp.buttonDismiss().click();
      await expect(dialogHelp.dialog()).toBeHidden();
      await press(page, 'deleteTask');
      await expect(screenTasks.taskName()).toHaveText(['First task', 'Last task']);
    });

    test('? with the help open closes it', async ({ page }) => {
      await open(page, '/active/middle');
      await press(page, 'help');
      await expect(dialogHelp.dialog()).toBeVisible();

      await press(page, 'help');
      await expect(dialogHelp.dialog()).toBeHidden();
      await pathname(page, 'middle');
    });

    // Load the help route's chunk once, so that a help a shortcut opens later has nothing to wait for
    const loadHelpChunk = async () => {
      await app.buttonHelp().click();
      await expect(dialogHelp.dialog()).toBeVisible();
      await dialogHelp.buttonDismiss().click();
      await expect(dialogHelp.dialog()).toBeHidden();
    };

    // A shortcut does not fire while a text field has focus. The task "first" is open behind each field, so a
    // shortcut that fired would start, rename or delete it.
    const fields = {
      'search field': {
        open: async (page: Page) => {
          await open(page, '/active/first');
          await loadHelpChunk();
          await screenTasks.buttonToggleFilter().click();
          const input = screenTasks.filter.name.input();
          await input.click();
          return input;
        },
        // The typed text filters the list: clear it to see the tasks again
        close: async () => {
          await screenTasks.filter.name.input().fill('');
        },
      },
      'rename dialog field': {
        // The dialog is for another task than the open one, so a shortcut that fired would change the dialog
        open: async (page: Page) => {
          await open(page, '/active/first');
          await loadHelpChunk();
          // Rename the middle task from its row, so that a dialog a shortcut opens for the open task shows
          await screenTasks.buttonTaskAction().nth(1).click();
          await menuTaskActions.buttonRename().click();
          await expect(dialogRenameTask.title()).toBeVisible();
          const input = dialogRenameTask.input();
          await input.fill('');
          return input;
        },
        close: async (page: Page) => {
          await page.keyboard.press('Escape');
          await expect(dialogRenameTask.title()).toBeHidden();
        },
      },
    };

    const typedKeys = (...actions: (keyof typeof SHORTCUTS)[]) =>
      actions.map((action) => SHORTCUTS[action][layout].replaceAll(' ', '')).join('');

    for (const [fieldName, field] of Object.entries(fields)) {
      const expectNothingHappened = async () => {
        await expect(dialogHelp.dialog()).toBeHidden();
        await expect(dialogRenameTask.title()).toBeHidden();
        await expect(screenTasks.taskName()).toHaveText(TASKS.map(({ name }) => name));
        await expect(screenTask.name()).toHaveText('First task');
        await expect(screenTask.stateIcon()).toHaveAttribute('data-mat-icon-name', 'play_circle');
      };

      // The help is a lazy route: give it a short, bounded time to open before the field closes
      const expectNoHelp = async (page: Page) => {
        await page.waitForTimeout(300);
        await expect(dialogHelp.dialog()).toBeHidden();
      };

      const typedCases = [
        { title: 's', actions: ['startStop'] },
        { title: 'd t', actions: ['deleteTask'] },
        { title: '?', actions: ['help'] },
      ] as const;
      for (const { title, actions } of typedCases) {
        test(`${fieldName}: "${title}" is typed and starts nothing`, async ({ page }) => {
          const input = await field.open(page);
          for (const action of actions) await press(page, action);
          await expect(input).toHaveValue(typedKeys(...actions));

          await expectNoHelp(page);
          await field.close(page);
          await expectNothingHappened();
        });
      }

      test(`${fieldName}: F2 opens nothing`, async ({ page }) => {
        const input = await field.open(page);
        await press(page, 'renameAlt');
        await pressLayoutKeys(page, layout, PLAIN_LETTER[layout]);
        await expect(input).toHaveValue(PLAIN_LETTER[layout]);

        await expectNoHelp(page);
        await field.close(page);
        await expectNothingHappened();
      });
    }

    test('search field: ctrl+f closes the filter panel', async ({ page }) => {
      await fields['search field'].open(page);
      await expect(screenTasks.filter.panel()).toBeVisible();

      await press(page, 'search');
      await expect(screenTasks.filter.panel()).toBeHidden();
    });
  });
}
