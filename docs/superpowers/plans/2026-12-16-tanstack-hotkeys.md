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
- **Would change if:** the real Russian-layout test in C1 fails after the swap; then the Cyrillic keys come back as alternates.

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

Today the "Keyboard shortcuts" tab lists `HotkeysService.hotkeys` and shows each combo as `angular2-hotkeys` formats it. It will list `injectHotkeyRegistrations()` entries that have a `meta.name`, formatted by `injectFormatForDisplay()`. Rows group by `meta.name`, because TanStack registers each alternate on its own: `J` and `K` share "Next/prev task", and `R T` and `F2` share "Rename task". The tab keeps today's rows and order, 7 on the task list and 12 with a task open. The labels look different, so the tab's screenshots change in C3.

- **Decided by:** agent.
- **Rests on:** [cheat sheets and command palettes](https://github.com/TanStack/hotkeys/blob/main/docs/framework/angular/guides/cheat-sheet-ui-helpers.md), [dialog-help.ts](../../../src/app/dialog-help/dialog-help.ts), the row counts in [general.ts](../../../e2e/fixtures/general.ts) ("Hotkey help").

## Open questions

None.

## Chunks

### ⬜ C1 — Every shortcut has an e2e test before the swap

No app change. `master` already presses most shortcuts: `g t`, `g a`, `g f`, `j`, `k` and the wrap in [general.ts](../../../e2e/fixtures/general.ts), with real Russian-layout keys through `pressRussianKeys` in [utils.ts](../../../e2e/utils.ts). Add what is missing:

- an `m a` test;
- a Russian-layout `ctrl+а` test that opens the filter panel, with a modifier added to `pressRussianKeys`;
- the Cyrillic loops in [tasks.ts](../../../e2e/fixtures/tasks.ts) (`ф е`, `ы`, `к е`, `в е`) move from `pressCombo`, which maps them to Latin keys, to `pressRussianKeys`.

**Done when:** the new and moved tests pass on `angular2-hotkeys`, and each Russian-layout test fails when its Cyrillic binding is removed from `hotkeys.ts`.

### ⬜ C2 — The shortcuts run on TanStack Hotkeys

After C1. Install `@tanstack/angular-hotkeys` and remove `angular2-hotkeys`.

- Move the registrations in `app.ts`, `screen-tasks.ts` and `screen-task.ts` to `injectHotkeys` with `meta.name` (D2–D5). `screen-tasks.ts` registers in a field initializer: `injectHotkeys` needs an injection context, so the `afterNextRender` and `onDestroy` calls around its hotkeys go. The scroll's `afterNextRender` stays.
- Remove `HotkeyModule` from [main.ts](../../../src/main.ts) and register `?` in `app.ts` (D4).
- The help dialog lists the registrations as D6 says, with plain labels until C3.
- Remove what only the old library or the Cyrillic bindings used: the `mousetrap` entry in `allowedCommonJsDependencies` in [angular.json](../../../angular.json), the `_RU` constants and the `hotkey()` factory in `hotkeys.ts`, and `hasCyrillics` in [string.ts](../../../src/app/utils/string.ts) with the dialog's `withoutCyrillics`.

**Done when:** every test in `general.ts`, `tasks.ts` and `filters.ts` passes, the two help screenshots excepted until C3; F2 in the search field, with a task open, opens no dialog (D4); the build passes with no `mousetrap` in `npm ls`.

### ⬜ C3 — The help dialog's shortcut labels are approved

### ⬜ C4 — Branch review

### ⬜ C5 — PR
