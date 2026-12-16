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

`hotkey()` defers every callback by a tick. [436e343](https://github.com/Klaster1/timer-5/commit/436e34394839a4e16e257b9e70cc10eb79b40391), "Fix key combos leaking into forms", added it: the key that opened a dialog was typed into the dialog's field. That can't happen today: the create and rename dialogs are lazy routes, and `RoutedDialogs` opens them after the route loads, when the key's events are over. TanStack also calls `preventDefault()` and `stopPropagation()` on a matched key; the app has no window or document key listener that the second would starve.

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

### D9 — The shortcuts tab groups its rows into sections, in two columns

The tab shows sections, General, Navigation and Open task, from each registration's `meta.group`. It lays them out in two columns, as YouTube's keyboard shortcuts dialog does: the action on the left, its keys on the right in a monospace font, and a line between rows. Two columns need more than Material's 560px, so the help dialog is 760px wide; below 720px the sections stack.

- **Decided by:** user, 2026-12-16 in chat (the layout, after screenshots); agent (the sections and their members).
- **Rests on:** `meta.group` in `@tanstack/hotkeys` `hotkey.types.d.ts`, [dialog-help.ts](../../../src/app/dialog-help/dialog-help.ts).

### D10 — The sort select gives up focus once the user picks an order with the mouse

TanStack leaves letters to a focused combobox, its type-to-find, so after a pick with the mouse `J`, `S` and `G T` did nothing until a click elsewhere. Today, under Mousetrap, they fire there. A closed Material select also picks an option on a letter, so letting the shortcuts fire there would do both. After a mouse or touch pick, the "Sort by duration" select therefore hands focus to the filter form when its panel closes. The form owns no keys in TanStack, so the shortcuts fire again, and Escape there still closes the filter. A keyboard user keeps focus on the select, and Escape there still closes the select and the filter, as before the swap.

- **Options:** accept it, as the Goal does for menus, which lost: the user wants the shortcuts back; `ignoreInputs: false` on the letter shortcuts, which lost: it also fires them in text fields; a blur after every close, which lost: a keyboard pick left focus on the page body, and Escape no longer closed the filter; a blur after a pointer pick only, which lost: Escape after a mouse pick no longer closed the filter.
- **Decided by:** user, 2026-12-16 in chat (fix it); agent (focus to the form after a pointer pick).
- **Rests on:** `getOwnedKeys` for `combobox` in `@tanstack/hotkeys` `_event-target.js`, `InputModalityDetector` in `@angular/cdk/a11y`, [tasks-filter.html](../../../src/app/screen-tasks/tasks-filter/tasks-filter.html).

### D11 — Three old shortcut bugs are fixed with TanStack's own options

They predate the swap, and the base build shows each.

- Holding `S` toggles the task on every key repeat, leaving near-empty sessions: `S` gets `requireReset: true`. `J` and `K` keep repeating, to walk the list.
- With the help dialog open, `D T` deletes the task behind it: the dialog provides an exclusive hotkeys scope, so the page's shortcuts pause while it is open.
- `?`, "Show / hide this help menu", doesn't hide the help: the dialog registers its own `?`, with no name, that closes it.
- **Decided by:** user, 2026-12-16 in chat (fix them); agent (the options).
- **Rests on:** `requireReset` in `hotkey-manager.d.ts`, `provideHotkeys` in `@tanstack/angular-hotkeys` `hotkeys-provider.d.ts`.

## Open questions

None.

## Chunks

### ✅ C1 — The list shortcuts have tests on both layouts

`e2e/fixtures/shortcuts.ts` runs 8 tests per layout through `pressLayoutKeys` in [utils.ts](../../../e2e/utils.ts); each fails when its binding is removed, except D7's Russian `ctrl+f`. C2 adds its tests to the same spec and table.

### ✅ C2 — The task shortcuts and field rules have tests

`shortcuts.ts` now runs 23 tests per layout, field rules in the search and rename fields included; each shortcut test fails when its binding is removed, and the `s`, `d t` and `F2` field tests fail under `allowIn: ['INPUT']`. `F2` shares one registration with `r t` today, so its `allowIn` check covers all three keys.

### ✅ C3 — The other specs leave layout checks to the hotkey spec

Only `shortcuts.ts` presses Cyrillic keys; `pressRussianKeys`, `dispatchF2` and the Cyrillic `KEY_ALIAS` entries are gone, and `pressLayoutKeys` presses `F2` in `tasks.ts`.

### ✅ C4 — Coverage is proven complete before any app change

Run on `shortcuts.ts` at 74bf3b3, one change at a time; each failed only the tests named. The `?` rename-field race it found is fixed in 74bf3b3.

| Change                                                                                               | Fails                                                                                                                                                                                    |
| ---------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Remove any `_EN` or `_RU` key of `j`, `k`, `a`, `g t`, `g a`, `g f`, `s`, `m f`, `m a`, `r t`, `d t` | that shortcut's test, on that layout only                                                                                                                                                |
| Remove `ctrl+f`                                                                                      | both `ctrl+f` tests, on both layouts (Mousetrap fires it for Control+`а`)                                                                                                                |
| Remove `ctrl+а`                                                                                      | nothing: D7's exception                                                                                                                                                                  |
| Remove `f2`                                                                                          | the `F2` test, on both layouts                                                                                                                                                           |
| `disableCheatSheet: true`                                                                            | the `?` test, on both layouts                                                                                                                                                            |
| `allowIn: ['INPUT']` on `s`, `d t` or rename                                                         | that key's field tests, both fields, both layouts                                                                                                                                        |
| Search without `allowIn`                                                                             | the `ctrl+f` field test, both layouts                                                                                                                                                    |
| `?` allowed in fields                                                                                | the rename-field `?` test, 10 of 10 runs; in the search field the typed `?` wins the navigation, so the test guards the typed character, which TanStack's `preventDefault` would swallow |

### ✅ C5 — The shortcuts run on TanStack Hotkeys

Every spec passes unchanged with `--ignore-snapshots`; a normal run fails only on the help screenshots, whose keys now print in capitals. The components register in their constructors, an injection context like a field initializer, because `injectHotkeys` returns nothing to keep.

### ✅ C6 — The help dialog's shortcut labels are approved

The user approved the capitalised keys and the grouped layout (D9); the three help screenshots are updated on Windows and Linux.

### ✅ C7 — The review's fixes land

D10 and D11 are in, with four tests per layout; each fails with its fix removed.

### ✅ C8 — Branch review

Four rounds found no blocker. Their fixes are in; the full suite passes on Windows and Linux.

### ✅ C9 — PR

[PR 74](https://github.com/Klaster1/timer-5/pull/74), green on CI, squash-merged.
