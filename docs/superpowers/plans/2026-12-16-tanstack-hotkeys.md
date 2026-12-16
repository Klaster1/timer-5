# tanstack-hotkeys — Move the keyboard shortcuts to TanStack Hotkeys

**Issue.** The app's shortcuts run on `angular2-hotkeys`, which was last published in August 2023 and wraps `mousetrap`, which has had no commits in years. Its `HotkeyModule.forRoot` setup is the app's last NgModule-style provider. Every shortcut is bound twice, once per keyboard layout (`g t` and `п е`).

**Goal.** The same shortcuts work as today, on the English and the Russian layout, through `@tanstack/angular-hotkeys`. The help dialog's "Keyboard shortcuts" tab lists them from the live registrations. `angular2-hotkeys` and `mousetrap` leave the dependencies. One difference is accepted: while a menu such as a task's "⋮" menu has focus, single-key shortcuts like `s` stop firing, because TanStack leaves letters to the menu's type-to-find. Out of scope: new shortcuts, remapping, and a setting to turn single-key shortcuts off.

## Decisions

### D1 — Use `@tanstack/angular-hotkeys`, not tinykeys or our own code

It has an official Angular adapter, so components register shortcuts with `injectHotkeys` and the shortcuts go away with the component. It also has sequences, a registration list for the help dialog, and display formatting.

- **Options:** finish the local `hotkey-refactoring` branch (tinykeys 4 behind a 110-line wrapper service of our own, and a help dialog that shows raw strings such as `Control+f`); `hotkeys-js` (its README has no multi-key sequences); our own keydown handler (it would have to repeat the sequence and layout handling both libraries already have).
- **Decided by:** user, 2026-12-16 in chat (TanStack Hotkeys over the tinykeys branch).
- **Rests on:** [Angular quick start](https://github.com/TanStack/hotkeys/blob/main/docs/framework/angular/quick-start.md), [sequences](https://github.com/TanStack/hotkeys/blob/main/docs/framework/angular/guides/sequences.md).
- **Would change if:** the 1.x line breaks the Angular adapter's API; version 1.0.0 shipped on 2026-12-16.

### D2 — Bind the Latin keys only; the Russian layout works through TanStack's key-position fallback

Today [hotkeys.ts](../../../src/app/domain/hotkeys.ts) binds every shortcut twice, such as `j` and `о`. TanStack matches a non-Latin letter by the key's position, so `J` also fires when the Russian layout types `о`. The Cyrillic bindings, and the help dialog's filter that hides them, go.

- **Decided by:** agent.
- **Rests on:** `positionStandsIn` in [`_match.ts`](https://github.com/TanStack/hotkeys/blob/main/packages/hotkeys/src/_match.ts), [key matching and layouts](https://github.com/TanStack/hotkeys/blob/main/docs/guides/key-matching-and-layouts.md) ("Non-Latin layouts").
- **Would change if:** a Russian-layout run from C1 or C2 fails after the swap; then the Cyrillic keys come back as alternates.

### D3 — Each component registers its own shortcuts with `injectHotkeys`; no wrapper service

Today [app.ts](../../../src/app/app.ts), [screen-tasks.ts](../../../src/app/screen-tasks/screen-tasks.ts) and [screen-task.ts](../../../src/app/screen-task/screen-task.ts) call `HotkeysService.add` and `remove` by hand. `injectHotkeys` ties each registration to the component's lifetime. The `hotkey()` factory in `hotkeys.ts` goes; the key constants stay there.

- **Decided by:** agent.
- **Rests on:** [Angular hotkeys guide](https://github.com/TanStack/hotkeys/blob/main/docs/framework/angular/guides/hotkeys.md).

### D4 — Shortcuts keep today's keys

Search stays `Control+F`, not `Mod+F`, so macOS keeps Command+F for the browser's own find. Help stays `?`, named "Show / hide this help menu": today `HotkeyModule.forRoot` registers it, so `app.ts` registers it itself, first, in place of the `cheatSheetToggle` subscription. Rename keeps `F2` as an alternate of `R T`, with `ignoreInputs: true`: TanStack's default lets function keys fire in a text field, and today no shortcut but search fires there. Search keeps firing in fields, as its `allowIn: ['INPUT']` does today. Next and previous task become two registrations, `J` and `K`, in place of one handler that reads `event.key`.

- **Decided by:** agent.
- **Rests on:** [hotkeys.ts](../../../src/app/domain/hotkeys.ts), `initCheatSheet` and `preventIn` in `angular2-hotkeys`, `NON_TYPING_KEY` in TanStack's [`_constants.ts`](https://github.com/TanStack/hotkeys/blob/main/packages/hotkeys/src/_constants.ts), [key matching](https://github.com/TanStack/hotkeys/blob/main/docs/guides/key-matching-and-layouts.md) ("`Mod` follows the operating system").

### D5 — Callbacks run at once; the `setTimeout` deferral goes

`hotkey()` defers every callback by a tick. [436e343](https://github.com/Klaster1/timer-5/commit/436e34394839a4e16e257b9e70cc10eb79b40391), "Fix key combos leaking into forms", added it: the key that opened a dialog was typed into the dialog's field. That can't happen today: the create and rename dialogs are lazy routes, and `RoutedDialogs` opens them after the route loads, when the key's events are over. TanStack also calls `preventDefault()` on a matched key.

- **Decided by:** agent.
- **Rests on:** the `loadComponent` dialog routes in [main.ts](../../../src/main.ts), [routed-dialogs.ts](../../../src/app/providers/routed-dialogs.ts), [sensible defaults](https://github.com/TanStack/hotkeys/blob/main/docs/guides/sensible-defaults.md) ("Browser behavior").

### D6 — The help dialog lists live registrations, formatted by TanStack

Today the "Keyboard shortcuts" tab lists `HotkeysService.hotkeys` and shows each combo as `angular2-hotkeys` formats it. It will list `injectHotkeyRegistrations()` entries that have a `meta.name`, formatted by `injectFormatForDisplay()`. Rows group by `meta.name`, because TanStack registers each alternate on its own: `J` and `K` share "Next/prev task", and `R T` and `F2` share "Rename task". The tab keeps today's rows and order, 7 on the task list and 12 with a task open. The labels look different, so the tab's screenshots change in C6.

- **Decided by:** agent.
- **Rests on:** [cheat sheets and command palettes](https://github.com/TanStack/hotkeys/blob/main/docs/framework/angular/guides/cheat-sheet-ui-helpers.md), [dialog-help.ts](../../../src/app/dialog-help/dialog-help.ts), the row counts in [general.ts](../../../e2e/fixtures/general.ts) ("Hotkey help").

### D7 — Every binding has a test on both layouts before any app code changes

The swap must not break a shortcut unseen. Today the Russian bindings `ф`, `ы`, `ь а`, `ь ф`, `к е`, `в е` are pressed only as Latin keys or not at all, and `m a` has no test. `ctrl+а` never fires: Mousetrap reads a Control combo by its key code, so Control with the Russian `а` key fires `ctrl+f`. The Russian `ctrl+f` run therefore passes today with `ctrl+а` removed; it proves D2 after the swap. Full coverage means: each binding in `hotkeys.ts`, plus `?`, is pressed with the key events of its own layout, and the test asserts its effect on screen. It also covers the field rules: in a text field, letters, sequences, `?` and `F2` do nothing, and `ctrl+f` works in the search field. `?` comes from `HotkeyModule.forRoot`, not `hotkeys.ts`, so its test fails when `disableCheatSheet` is `true`. C4 is the gate that proves it before C5 changes the app.

- **Decided by:** user, 2026-12-16 in chat ("hotkey coverage is 100% before changing anything"); agent (what full coverage means).
- **Rests on:** [hotkeys.ts](../../../src/app/domain/hotkeys.ts), `_characterFromEvent` and `_pickBestAction` in `mousetrap`, the key presses in [e2e/fixtures](../../../e2e/fixtures).

### D8 — One hotkey spec runs each shortcut test once per keyboard layout

A new spec, `e2e/fixtures/shortcuts.ts`, holds a table of each shortcut's keys on the English and the Russian layout, such as `g t` and `п е`. A `for` loop over the two layouts wraps `test.describe`, as Playwright's guide shows, so each layout runs the same test bodies and shows as its own test in the report. One helper presses keys as the given layout types them: the real `key`, `code` and typed text. The spec keeps its own table, because C3 deletes the Russian constants from `hotkeys.ts`, and the Russian run must keep pressing Cyrillic keys to prove D2.

- **Options:** a Russian test next to each English test, two bodies that can drift apart; a Playwright project per layout, which would run the whole suite and its screenshots twice; a loop over both keys inside one test, as `tasks.ts` does today, where a failure doesn't say which layout broke.
- **Decided by:** user, 2026-12-16 in chat (the same tests, parametrized per layout); agent (one spec, the table, `test.describe` over projects).
- **Rests on:** [Parameterize tests](https://playwright.dev/docs/test-parameterize), `pressRussianKeys` in [utils.ts](../../../e2e/utils.ts).

## Open questions

None.

## Chunks

### ⬜ C1 — The list shortcuts have tests on both layouts

No app change (D7, D8). Add `e2e/fixtures/shortcuts.ts` with its layout table and loop, and the layout helper in [utils.ts](../../../e2e/utils.ts), built from `pressRussianKeys` with Shift, Control and every letter the table needs.

- One test per shortcut, each asserting its effect on screen: `?`, `g t`, `g a`, `g f`, `a`, `ctrl+f`, and `j` and `k`, each with its wrap at the list's end.

**Done when:** every test passes on `angular2-hotkeys` on both layouts; each test fails on the layout whose binding is removed from `hotkeys.ts`, one binding at a time. The exceptions are named in D7: the Russian `ctrl+f` run, and `?`, which fails when `disableCheatSheet` is `true`.

### ⬜ C2 — The task shortcuts and field rules have tests

No app change (D7, D8). After C1: it adds to `shortcuts.ts`.

- One test per shortcut, on both layouts: `s`, `m f`, `m a`, `r t`, `d t`, and `F2`.
- The field rules, on both layouts, in the search field and in the "Rename task" dialog's field, with a task open: typing `s`, `d t` and `?` types those characters and starts, deletes and opens nothing; `F2` opens nothing. `ctrl+f` closes the filter panel from the search field.

**Done when:** every test passes on `angular2-hotkeys` on both layouts; each shortcut test fails as C1's do, `F2` when it leaves `KEYS_RENAME`; each field-rule test for `s`, `d t` and `F2` fails when that shortcut gets `allowIn: ['INPUT']`.

### ⬜ C3 — The other specs leave layout checks to the hotkey spec

No app change. After C2.

- The Cyrillic loops in [tasks.ts](../../../e2e/fixtures/tasks.ts) and the Russian presses in [general.ts](../../../e2e/fixtures/general.ts) go. The English presses stay: each one drives the flow its test checks.
- "Adding a task" presses `a`, the binding today, in place of `a t`. The comment in "Changing task status" that says it uses hotkeys, above menu clicks, says it uses the menu.
- The Cyrillic entries in `KEY_ALIAS`, `pressRussianKeys` and `dispatchF2` go, once the C1 helper replaces them.

**Done when:** no spec but `shortcuts.ts` presses a Cyrillic key, and `general.ts`, `tasks.ts` and `filters.ts` pass.

### ⬜ C4 — Coverage is proven complete before any app change

No app change (D7). After C3. This chunk is the gate: C5 starts only when it is ✅.

- List every binding: each constant in [hotkeys.ts](../../../src/app/domain/hotkeys.ts) and `?` from `HotkeyModule.forRoot`, on each layout, plus each field rule in D7.
- Remove each binding in turn, run `shortcuts.ts`, and record which test fails. Then put it back.
- Record the table in this chunk when it is done: binding, layout, the failing test. The Russian `ctrl+f` row names D7's exception.

**Done when:** every binding and field rule has a row with a failing test, or D7's named exception; `git diff` shows no app change.

### ⬜ C5 — The shortcuts run on TanStack Hotkeys

After C4. Install `@tanstack/angular-hotkeys` and remove `angular2-hotkeys`.

- Move the registrations in `app.ts`, `screen-tasks.ts` and `screen-task.ts` to `injectHotkeys` with `meta.name` (D2–D5). `screen-tasks.ts` registers in a field initializer: `injectHotkeys` needs an injection context, so the `afterNextRender` and `onDestroy` calls around its hotkeys go. The scroll's `afterNextRender` stays.
- Remove `HotkeyModule` from [main.ts](../../../src/main.ts) and register `?` in `app.ts` (D4).
- The help dialog lists the registrations as D6 says, with plain labels until C6.
- Remove what only the old library or the Cyrillic bindings used: the `mousetrap` entry in `allowedCommonJsDependencies` in [angular.json](../../../angular.json), the `_RU` constants and the `hotkey()` factory in `hotkeys.ts`, and [string.ts](../../../src/app/utils/string.ts), whose only export is `hasCyrillics`, with the dialog's `withoutCyrillics`.

**Done when:** `shortcuts.ts`, `general.ts`, `tasks.ts` and `filters.ts` pass unchanged with `--ignore-snapshots`, so "Hotkey help" runs past its first screenshot; a normal run fails only on the two help screenshots, until C6; the build passes with no `mousetrap` in `npm ls`.

### ⬜ C6 — The help dialog's shortcut labels are approved

### ⬜ C7 — Branch review

### ⬜ C8 — PR
