import type { Page } from '@playwright/test';

const KEY_ALIAS: Record<string, string> = {
  esc: 'Escape',
  enter: 'Enter',
  tab: 'Tab',
  delete: 'Delete',
  ф: 'a',
  е: 't',
  ы: 's',
  ь: 'm',
  а: 'f',
  к: 'r',
  в: 'd',
};

const toPlaywrightKey = (key: string): string => {
  const lower = key.toLowerCase();
  const alias = KEY_ALIAS[lower];
  if (alias !== undefined) return alias;
  if (lower.startsWith('ctrl+')) {
    const suffix = key.slice('ctrl+'.length);
    const mappedSuffix = toPlaywrightKey(suffix);
    return `Control+${mappedSuffix}`;
  }
  return key;
};

export const pressCombo = async (page: Page, combo: string): Promise<void> => {
  for (const key of combo.split(' ')) {
    await page.keyboard.press(toPlaywrightKey(key));
    await page.waitForTimeout(80);
  }
};

export const getLocationPathname = async (page: Page): Promise<string> => page.evaluate(() => window.location.pathname);

export const getLocationSearch = async (page: Page): Promise<string> => page.evaluate(() => window.location.search);

export const closeOverlays = async (page: Page): Promise<void> => {
  await page.locator('body').click({ position: { x: 0, y: 0 } });
};

export const forceSystemTheme = async (page: Page, scheme: 'dark' | 'light'): Promise<void> => {
  await page.emulateMedia({ colorScheme: scheme });
};

export const reloadIgnoringCache = async (page: Page): Promise<void> => {
  const cdpSession = await page.context().newCDPSession(page);
  await cdpSession.send('Page.reload', { ignoreCache: true });
};

export const setDeviceMetrics = async (
  page: Page,
  options: {
    width: number;
    height: number;
    mobile: boolean;
    deviceScaleFactor: number;
    screenOrientation: { angle: number; type: 'portraitPrimary' | 'landscapePrimary' };
  },
): Promise<void> => {
  const cdpSession = await page.context().newCDPSession(page);
  await cdpSession.send('Emulation.setDeviceMetricsOverride', options);
};

export const clearDeviceMetrics = async (page: Page): Promise<void> => {
  const cdpSession = await page.context().newCDPSession(page);
  await cdpSession.send('Emulation.clearDeviceMetricsOverride');
};

export const setCPUThrottlingRate = async (page: Page, rate: number): Promise<void> => {
  const cdpSession = await page.context().newCDPSession(page);
  await cdpSession.send('Emulation.setCPUThrottlingRate', { rate });
};

export const dispatchF2 = async (page: Page): Promise<void> => {
  const cdpSession = await page.context().newCDPSession(page);
  await cdpSession.send('Input.dispatchKeyEvent', {
    type: 'keyDown',
    key: 'F2',
    windowsVirtualKeyCode: 113,
  });
};

const RUSSIAN_LAYOUT: Record<string, { code: string; keyCode: number }> = {
  п: { code: 'KeyG', keyCode: 71 },
  е: { code: 'KeyT', keyCode: 84 },
  ф: { code: 'KeyA', keyCode: 65 },
  а: { code: 'KeyF', keyCode: 70 },
  о: { code: 'KeyJ', keyCode: 74 },
  л: { code: 'KeyK', keyCode: 75 },
};

/** Types keys as the Russian keyboard layout does: the physical key is Latin, the typed character is Cyrillic. */
export const pressRussianKeys = async (page: Page, combo: string): Promise<void> => {
  const cdpSession = await page.context().newCDPSession(page);
  for (const key of combo.split(' ')) {
    const physicalKey = RUSSIAN_LAYOUT[key];
    if (!physicalKey) throw new Error(`No physical key for "${key}"`);
    const event = { key, code: physicalKey.code, windowsVirtualKeyCode: physicalKey.keyCode };
    await cdpSession.send('Input.dispatchKeyEvent', { ...event, type: 'keyDown', text: key, unmodifiedText: key });
    await cdpSession.send('Input.dispatchKeyEvent', { ...event, type: 'keyUp' });
    await page.waitForTimeout(80);
  }
};

export type KeyboardLayout = 'en' | 'ru';

type PhysicalKey = { code: string; keyCode: number; plain: string; shifted: string };

const LATIN_LETTER_KEYS = 'abcdefghijklmnopqrstuvwxyz';
// The Russian letter on each of the 26 physical letter keys. The other Russian letters sit on punctuation keys.
const RUSSIAN_LETTERS = Object.fromEntries(
  [...'qwertyuiopasdfghjklzxcvbnm'].map((latin, i) => [latin, [...'йцукенгшщзфывапролдячсмить'][i]!]),
);

const letterKeys = (letterOf: (latin: string) => string): PhysicalKey[] =>
  [...LATIN_LETTER_KEYS].map((latin) => ({
    code: `Key${latin.toUpperCase()}`,
    keyCode: latin.toUpperCase().charCodeAt(0),
    plain: letterOf(latin),
    shifted: letterOf(latin).toUpperCase(),
  }));

const digitKeys = (shiftedDigits: string): PhysicalKey[] =>
  [...'0123456789'].map((digit, i) => ({
    code: `Digit${digit}`,
    keyCode: 48 + i,
    plain: digit,
    shifted: shiftedDigits[i]!,
  }));

const LAYOUTS: Record<KeyboardLayout, PhysicalKey[]> = {
  en: [
    ...letterKeys((latin) => latin),
    ...digitKeys(')!@#$%^&*('),
    { code: 'Slash', keyCode: 191, plain: '/', shifted: '?' },
  ],
  ru: [
    ...letterKeys((latin) => RUSSIAN_LETTERS[latin]!),
    ...digitKeys(')!"№;%:?*('),
    { code: 'Slash', keyCode: 191, plain: '.', shifted: ',' },
  ],
};

type NamedKey = { key: string; code: string; keyCode: number; text?: string };

const NAMED_KEYS: Record<string, NamedKey> = {
  esc: { key: 'Escape', code: 'Escape', keyCode: 27 },
  escape: { key: 'Escape', code: 'Escape', keyCode: 27 },
  enter: { key: 'Enter', code: 'Enter', keyCode: 13, text: '\r' },
  tab: { key: 'Tab', code: 'Tab', keyCode: 9 },
  f2: { key: 'F2', code: 'F2', keyCode: 113 },
};

const SHIFT = { key: 'Shift', code: 'ShiftLeft', keyCode: 16, mask: 8 } as const;
const CONTROL = { key: 'Control', code: 'ControlLeft', keyCode: 17, mask: 2 } as const;
const MODIFIER_KEYS = { shift: SHIFT, ctrl: CONTROL } as const;

type ResolvedKey = {
  key: string;
  code: string;
  keyCode: number;
  text?: string;
  unmodifiedText?: string;
  shift: boolean;
};

const resolveKey = (layout: KeyboardLayout, name: string): ResolvedKey => {
  const named = NAMED_KEYS[name.toLowerCase()];
  if (named) return { ...named, unmodifiedText: named.text, shift: false };
  for (const physical of LAYOUTS[layout]) {
    const shift = physical.shifted === name && physical.plain !== name;
    if (physical.plain === name || shift) {
      return {
        key: name,
        code: physical.code,
        keyCode: physical.keyCode,
        text: name,
        unmodifiedText: physical.plain,
        shift,
      };
    }
  }
  throw new Error(`The "${layout}" layout has no key for "${name}"`);
};

/**
 * Types a combo as the given keyboard layout does: each key carries the layout's real `key`, `code`,
 * `windowsVirtualKeyCode` and typed `text`. Keys are separated by a space, modifiers by `+`: `g t`, `ctrl+f`, `?`.
 * A character that needs Shift on the layout, such as `?`, is typed with Shift held.
 * With Control held, a key sends no `text`, as Playwright's keyboard does.
 */
export const pressLayoutKeys = async (page: Page, layout: KeyboardLayout, combo: string): Promise<void> => {
  const cdpSession = await page.context().newCDPSession(page);
  const send = (params: Record<string, unknown>) => cdpSession.send('Input.dispatchKeyEvent', params as never);
  try {
    for (const chord of combo.split(' ')) {
      const names = chord.split('+');
      const target = resolveKey(layout, names.pop()!);
      const held: (typeof SHIFT | typeof CONTROL)[] = names.map((name) => {
        const modifier = MODIFIER_KEYS[name.toLowerCase() as keyof typeof MODIFIER_KEYS];
        if (!modifier) throw new Error(`Unknown modifier "${name}"`);
        return modifier;
      });
      if (target.shift && !held.includes(SHIFT)) held.push(SHIFT);

      let modifiers = 0;
      for (const modifier of held) {
        modifiers |= modifier.mask;
        await send({
          type: 'rawKeyDown',
          key: modifier.key,
          code: modifier.code,
          windowsVirtualKeyCode: modifier.keyCode,
          location: 1,
          modifiers,
        });
      }
      const types = (modifiers & ~SHIFT.mask) === 0 && target.text !== undefined;
      const event = { key: target.key, code: target.code, windowsVirtualKeyCode: target.keyCode, modifiers };
      await send({
        ...event,
        type: types ? 'keyDown' : 'rawKeyDown',
        ...(types ? { text: target.text, unmodifiedText: target.unmodifiedText } : {}),
      });
      await send({ ...event, type: 'keyUp' });
      for (const modifier of held.reverse()) {
        modifiers &= ~modifier.mask;
        await send({
          type: 'keyUp',
          key: modifier.key,
          code: modifier.code,
          windowsVirtualKeyCode: modifier.keyCode,
          location: 1,
          modifiers,
        });
      }
      await page.waitForTimeout(80);
    }
  } finally {
    await cdpSession.detach();
  }
};

export const pressKeys = async (page: Page, combo: string): Promise<void> => {
  for (const key of combo.split(' ')) {
    await page.keyboard.press(key);
    await page.waitForTimeout(80);
  }
};

export const getFilterParams = async (page: Page): Promise<Record<string, string>> => {
  const params = new URLSearchParams(await getLocationSearch(page));
  // The router encodes the date values a second time
  return Object.fromEntries(
    [...params].map(([key, value]) => [key, key === 'from' || key === 'to' ? decodeURIComponent(value) : value]),
  );
};

type SeedSession = readonly [start: number, end: number | null];

export type SeedTask = {
  id?: string;
  name: string;
  state?: 'active' | 'finished' | 'dropped';
  sessions?: readonly SeedSession[];
};

const STORED_STATES = { active: 0, finished: 1, dropped: 2 } as const;

/** Stores the tasks in `localStorage`. Session times are in milliseconds. Call before navigating. */
export const seedTasks = async (page: Page, tasks: readonly SeedTask[]): Promise<void> => {
  const toSeconds = (ms: number): number => Math.floor(ms / 1000);
  await page.localStorage.setItem(
    'tasks',
    JSON.stringify({
      version: 1,
      value: tasks.map((task, index) => ({
        id: task.id ?? `seed-${index}`,
        name: task.name,
        state: STORED_STATES[task.state ?? 'active'],
        sessions: (task.sessions ?? []).map(([start, end]) => [toSeconds(start), end === null ? null : toSeconds(end)]),
      })),
    }),
  );
};

/** The epoch milliseconds of an ISO string with an offset or `Z`. */
export const instantMilliseconds = (value: string): number => Temporal.Instant.from(value).epochMilliseconds;

/** The epoch milliseconds of a string with no offset, read in the runner's time zone. */
export const localMilliseconds = (value: string): number =>
  Temporal.PlainDateTime.from(value).toZonedDateTime(Temporal.Now.timeZoneId()).epochMilliseconds;

/** A session from ISO timestamps. */
export const session = (start: string, end: string | null): readonly [number, number | null] => [
  instantMilliseconds(start),
  end === null ? null : instantMilliseconds(end),
];
