import { expect, test, type Page } from '@playwright/test';
import { App } from '../page-objects/app';
import { ScreenTasks } from '../page-objects/screen-tasks';

const LIGHT = 'rgb(250, 250, 242)';
const DARK = 'rgb(18, 20, 16)';

const screen = (page: Page) => page.locator('.boot');

/** Opens the app and holds its script back, so that it stays loading until the returned function runs. */
const openLoading = async (page: Page): Promise<() => void> => {
  let release!: () => void;
  const released = new Promise<void>((resolve) => (release = resolve));
  await page.route(/\/main[^/]*\.js$/, async (route) => {
    await released;
    await route.continue();
  });
  await page.goto('/', { waitUntil: 'commit' });
  await expect(screen(page)).toBeVisible();
  return release;
};

const saveTheme = (page: Page, mode: 'auto' | 'manual', variant: 'light' | 'dark') =>
  page.addInitScript((theme) => localStorage.setItem('theme', theme), JSON.stringify({ mode, variant }));

test.describe('Loading screen', () => {
  // It would serve the script, and the test could not hold it back
  test.use({ serviceWorkers: 'block' });

  const themes = [
    { chosen: 'dark', mode: 'manual', variant: 'dark', system: 'light', color: DARK },
    { chosen: 'light', mode: 'manual', variant: 'light', system: 'dark', color: LIGHT },
    // "Auto" saves the last variant, which the system may have left since
    { chosen: 'auto', mode: 'auto', variant: 'light', system: 'dark', color: DARK },
  ] as const;
  for (const { chosen, mode, variant, system, color } of themes) {
    test(`Has the color of the ${chosen} theme while the system is ${system}`, async ({ page }) => {
      await page.emulateMedia({ colorScheme: system });
      await saveTheme(page, mode, variant);
      const release = await openLoading(page);
      await expect(screen(page)).toHaveCSS('background-color', color);
      release();
      // The same color as the page of the app, so the fade does not flash
      await expect(page.locator('mat-drawer-container')).toHaveCSS('background-color', color);
    });
  }

  test('Shows the logo only after a second', async ({ page }) => {
    await openLoading(page);
    const logo = screen(page).locator('img');
    /** The logo's opacity at a time after the page opened. */
    const opacityAt = (ms: number) =>
      logo.evaluate((img, time) => {
        for (const animation of img.getAnimations()) {
          animation.pause();
          animation.currentTime = time;
        }
        return Number(getComputedStyle(img).opacity);
      }, ms);
    expect(await opacityAt(900)).toBe(0);
    expect(await opacityAt(1300)).toBe(1);
  });

  test('Fades into the app, then stops animating', async ({ page }) => {
    await page.addInitScript(() =>
      addEventListener('transitionend', (event) => {
        if ((event.target as Element).matches('.boot') && event.propertyName === 'opacity') {
          document.documentElement.dataset['faded'] = 'true';
        }
      }),
    );
    const release = await openLoading(page);
    release();

    await expect(screen(page)).toBeHidden();
    await expect(page.locator('html')).toHaveAttribute('data-faded', 'true');
    const states = await screen(page)
      .locator('img')
      .evaluate((img) => img.getAnimations().map((animation) => animation.playState));
    expect(states).not.toContain('running');
    // Clicks reach the app
    const screenTasks = new ScreenTasks(page);
    await screenTasks.emptyStateAddTaskButton().click();
    await expect(page).toHaveURL(/create/);
  });

  test('Draws the icons in the first frame of the app', async ({ page }) => {
    await page.addInitScript(() => {
      new MutationObserver((_, observer) => {
        if (!document.querySelector('mat-drawer-container mat-icon')) return;
        observer.disconnect();
        requestAnimationFrame(() => {
          const empty = [...document.querySelectorAll('mat-icon')].filter((icon) => !icon.querySelector('svg'));
          document.documentElement.dataset['emptyIcons'] = String(empty.length);
        });
      }).observe(document, { childList: true, subtree: true });
    });
    await page.goto('/');

    await expect(page.locator('html')).toHaveAttribute('data-empty-icons', '0');
  });

  test.describe('without JavaScript', () => {
    test.use({ javaScriptEnabled: false });

    test('Does not cover the message that asks for it', async ({ page }) => {
      await page.goto('/');
      // The browser draws the message. Playwright's text search skips `noscript`.
      await expect(page.locator('body > noscript')).toBeVisible();
      await expect(screen(page)).toBeHidden();
    });
  });
});

/** `#rrggbb` as computed styles write it. */
const rgb = (hex: string) => `rgb(${[1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16)).join(', ')})`;

/** The colors that the page gives the browser: its title bar, and the manifest that colors the installed app. */
const browserColors = async (page: Page) => {
  const cdp = await page.context().newCDPSession(page);
  const manifest = JSON.parse((await cdp.send('Page.getAppManifest')).data!);
  await cdp.detach();
  const titleBar = await page.locator('meta[name="theme-color"]').getAttribute('content');
  return { titleBar: rgb(titleBar!), appTitleBar: rgb(manifest.theme_color), splash: rgb(manifest.background_color) };
};

/** The same three colors as the app on screen has them. */
const appColors = async (page: Page) => {
  const color = (selector: string) =>
    page.locator(selector).evaluate((element) => getComputedStyle(element).backgroundColor);
  const header = await color('mat-drawer');
  return { titleBar: header, appTitleBar: header, splash: await color('mat-drawer-container') };
};

const expectColorsOfTheApp = async (page: Page, dark: boolean) => {
  await expect(page.locator('body')).toHaveClass(dark ? /theme-dark/ : /^(?!.*theme-dark)/);
  const expected = await appColors(page);
  await expect.poll(() => browserColors(page)).toEqual(expected);
};

test.describe('Browser colors', () => {
  const choices = [
    { choice: 'Light', system: 'dark', dark: false },
    { choice: 'Dark', system: 'light', dark: true },
    { choice: 'System', system: 'dark', dark: true },
  ] as const;
  for (const { choice, system, dark } of choices) {
    test(`Follow the ${choice} choice while the system is ${system}`, async ({ page }) => {
      await page.emulateMedia({ colorScheme: system });
      await page.goto('/');
      const app = new App(page);
      await app.buttonSwitchTheme().click();
      await app.buttonTheme(choice).click();
      await expectColorsOfTheApp(page, dark);

      // The saved choice is there from the start of the next visit
      await page.reload();
      await expectColorsOfTheApp(page, dark);
    });
  }

  test('Follow the system while the app is open', async ({ page }) => {
    await page.emulateMedia({ colorScheme: 'light' });
    await page.goto('/');
    await expectColorsOfTheApp(page, false);
    await page.emulateMedia({ colorScheme: 'dark' });
    await expectColorsOfTheApp(page, true);
  });

  test('The two manifests differ in their colors only', async ({ page }) => {
    const read = async (name: string) => {
      const { theme_color, background_color, ...rest } = await (await page.request.get(name)).json();
      return rest;
    };
    await page.goto('/');
    expect(await read('manifest-dark.webmanifest')).toEqual(await read('manifest.webmanifest'));
  });
});
