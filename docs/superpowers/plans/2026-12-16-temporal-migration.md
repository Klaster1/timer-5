# temporal-migration — Temporal in place of date-fns and Date

**Issue.** The app computes, parses and formats time with `date-fns` and `Date`. The build
carries 57 `date-fns` modules. Temporal now ships in every major browser, so the library and the
old API can go.

**Goal.** The app uses Temporal for time. `date-fns` leaves `package.json`, and our code has no
`Date`. The user sees no change: stored data, URLs, WebMCP output and screenshots stay the same.
Out of scope: uPlot's internal `Date` (D1), and new tests for days with a daylight-saving change.
No commit or PR title is `feat`, `fix` or `perf`, since users see no change and those types make a
release.

## Decisions

### D1 — Temporal replaces date-fns and Date in our code; uPlot keeps its own Date

The x axis uses uPlot's `time: true`, and uPlot builds tick labels with `Date` inside the library.
Our code passes it seconds only.

- **Options:** our own x-axis tick logic for days, months and years, weighed in chat on
  2026-12-16. It lost: a lot of work for no visible change.
- **Decided by:** user, 2026-12-16 in chat (switch completely, drop the library and `Date`);
  agent (the uPlot exception).
- **Rests on:** [timeline-chart-uplot.ts](../../../src/app/screen-tasks/tasks-filter/timeline-chart-uplot.ts)

### D2 — Times stay epoch seconds in storage and epoch milliseconds in the store

Sessions are numbers today: storage keeps epoch seconds and the store keeps epoch milliseconds.
The user's data holds about 40,000 sessions (measured 2026-11-19). Temporal objects appear only
where code does calendar math, parses, formats or reads the current time.

- **Decided by:** agent.
- **Rests on:** [storage.ts](../../../src/app/domain/storage.ts),
  [date-time.ts](../../../src/app/domain/date-time.ts)

### D3 — Absolute times that are `Date` today become `Temporal.Instant`

This covers the filter's `from` and `to`, the chart range, the task screen's route inputs and the
`datetime-local` fields. Calendar math uses a `Temporal.ZonedDateTime` in
`Temporal.Now.timeZoneId()`, read at each call, as `date-fns` does. An instant made from
milliseconds truncates them first, as `new Date` does: a chart drag-zoom gives fractional seconds.

- **Options:** millisecond numbers, weighed in this plan's review, 2026-12-16. They lost: an
  instant can't be invalid, and its `toString` gives the URL string (D4).
- **Decided by:** agent.
- **Rests on:** [router.ts](../../../src/app/domain/router.ts),
  [tasks-filter.ts](../../../src/app/screen-tasks/tasks-filter/tasks-filter.ts),
  [datetime-local.ts](../../../src/app/directives/datetime-local.ts)

### D4 — URLs, WebMCP output and field values keep their exact strings

URL params keep `2026-11-11T09:30:00.000Z`, WebMCP keeps `2026-11-18T14:00:00.000+02:00`, and
the `datetime-local` value keeps `2026-11-18T14:00:00.000`. Temporal's `toString` gives each with
`fractionalSecondDigits: 3`, and the WebMCP form also with `timeZoneName: 'never'`.

- **Decided by:** agent.
- **Rests on:** the `.000Z` assertions in [filters.ts](../../../e2e/fixtures/filters.ts);
  a Node 26 check of each string, 2026-12-16.

### D5 — One parser turns every input string into an instant

It tries `Temporal.Instant.from` (a string with `Z` or an offset), then
`Temporal.PlainDateTime.from` in the current zone (no offset, or a date at local midnight).
Temporal throws a `RangeError` on bad input, `2026-02-30` included, and the parser returns
`undefined`. Forms that `parseISO` accepted and the parser now rejects are a year alone (`2026`),
a year and month (`2026-11`), an ordinal date (`2026-309`), `T24:00`, a decimal hour and a week
date (`2026-W45-1`). The parser returns `undefined` for any string with a `[`, before either
`from` call, so a bracketed time zone (`[Asia/Tokyo]`) fails as today.

- **Decided by:** agent.
- **Rests on:** `TIME_INPUT_NOTE` in [webmcp-tools.ts](../../../src/app/providers/webmcp-tools.ts);
  `parseISO` in `date-fns`

### D6 — Fixed-pattern helpers and our own pipe replace `format()` and `DatePipe`

Temporal has no pattern formatter, and `DatePipe` takes no Temporal values. Helpers cover
`HH:mm`, `M/d`, `yyyy-MM-dd`, `yyyy-MM-dd H:mm` (session tables) and `yyyy-MM-dd HH:mm` (chart
legend), padding with `pad2`. The pipe gives an empty string for `null` and `undefined`, so a
running session's end stays empty.

- **Options:** `Intl.DateTimeFormat`: locale formats change the text on screen. Angular's
  `DatePipe` and `formatDate` on the numbers, weighed in this plan's review, 2026-12-16: they
  format through `Date`, against the user's goal.
- **Decided by:** agent.
- **Rests on:** [screen-task.html](../../../src/app/screen-task/screen-task.html),
  [screen-tasks.ts](../../../src/app/screen-tasks/screen-tasks.ts),
  [utils/number.ts](../../../src/app/utils/number.ts)

### D7 — The chart computes bar edges once and finds bars by binary search

`chartBars` calls `startOfDay` for every slice of every session today. The edges become one
Temporal pass, a few thousand days at most, then plain number lookups.

- **Options:** a Temporal call per slice, weighed in chat on 2026-12-16. It lost: 40,000
  start-of-day calls take 71 ms with Temporal and 13 ms with `Date` (Chromium 158, 2026-12-16).
- **Decided by:** agent.
- **Rests on:** [chart.ts](../../../src/app/domain/chart.ts)

### D8 — Tests call Playwright's clock directly; our time-faking helpers go

Our helpers fake `Date.now` only, and the app will read `Temporal.Now`. `page.clock.setFixedTime`
fixes both in a loaded page, and a second call moves the time, so each test adds its delta to its
own start time. Timers keep firing in real time, but the fake clock also takes over new timers,
`performance` and `Intl`; C1's snapshot check covers that.

- **Options:** keep the `Date.now` override (it misses Temporal); keep our helpers as wrappers of
  the page clock (the user chose direct calls); `page.clock.fastForward` (no effect while the time
  is fixed, probe 2026-12-16). Weighed 2026-12-16.
- **Decided by:** user, 2026-12-16 in chat (no helpers, the page clock in every test); agent
  (`setFixedTime` with start time plus delta).
- **Rests on:** [e2e/utils.ts](../../../e2e/utils.ts); the clock code in `playwright-core` 1.65,
  read 2026-12-16; the tests that already use the page clock,
  [tasks.ts](../../../e2e/fixtures/tasks.ts) and [filters.ts](../../../e2e/fixtures/filters.ts).

### D9 — The repo runs on the latest stable Node and npm: 26.15.0 and 12.2.3

Node 22 and 24 lack Temporal, and CI runs 22.22.3 today. Node 26.15.0 is the newest stable Node
and the LTS, and it bundles npm 11.21.3. A `.node-version` file pins 26.15.0 for fnm and CI's
`setup-node`, and CI then installs npm 12.2.3. In `package.json`, `engines` becomes `>=26.15.0`,
and `devEngines` makes npm require Node 26.15.0 and npm 12.2.3 or newer. The Node lines in
`CLAUDE.md` and `README.md` follow.

- **Options:** a Temporal polyfill with Node 22, or `Date` in Node-side code, weighed in chat on
  2026-12-16. The user chose new versions.
- **Decided by:** user, 2026-12-16 in chat (the latest stable Node and npm); agent
  (`.node-version`, `devEngines`, the CI npm step).
- **Rests on:** [package.json](../../../package.json),
  [cicd.yaml](../../../.github/workflows/cicd.yaml); npm's `devEngines` docs; `fnm list-remote`
  and `npm view npm`, 2026-12-16.

## Chunks

### ✅ C1 — Tests fake time with Playwright's clock

The e2e tests and the screenshot script fake time with `page.clock.setFixedTime`, and `Temporal.Now` follows it.
Later tests set the time to the test's start time plus the elapsed time; the repo has no time helpers or restore hooks.

### ✅ C2 — Current time and unit conversions use Temporal

`date-time.ts` has `nowMilliseconds` (reads `Temporal.Now` at each call), `toSeconds` (truncates) and `toMilliseconds`; `src/` has no `Date.now` or date-fns seconds conversion.
Later chunks use `nowMilliseconds` for the current time and never cache `Temporal` in a module-level constant, so the test clock applies.

### ✅ C3 — Filter, route, chart range and form times are instants

The filter, route, chart range and form times are `Temporal.Instant`; `src/` has no `new Date` or `instanceof Date`.
`date-time.ts` now has `parseInstant` (D5), `instantFromMilliseconds` (truncates), `instantToString` (D4), `calendarPeriod` for the presets and `endOfMinute`; C4 moves the WebMCP parsing onto `parseInstant`.

### ✅ C4 — Times format and parse with Temporal

`src/` imports no `format`, `parseISO` or `isValid` from `date-fns` and no `DatePipe`; `date-time.ts` has the `format*` helpers, and `SessionTimePipe` (`sessionTime`) shows session times.
`webmcp-tools.ts` reads its inputs with `parseInstant`; C6 can drop `date-fns` once C5's bar helpers go.

### ✅ C5 — Chart bars found by binary search

`chartBars` builds the bar edges once with `Temporal` and finds each session's bar by binary search; its output is identical in five time zones, and `chartDays` on 38,327 sessions takes about 12 ms, down from 17 ms.
`chart.ts` imports no `date-fns`, so C6 can drop the library.

### ✅ C6 — date-fns leaves the dependencies

`date-fns` is gone from `package.json` and the lockfile. The production JavaScript went from
1,418,577 to 1,383,170 bytes (2026-12-16).

### ✅ C7 — The repo runs on Node 26 and npm 12

`.node-version` pins Node 26.15.0 for fnm and CI, and `devEngines` refuses older Node or npm.
npm 12 dropped the optional peers `rollup` and nested `chokidar@6` from the lockfile; the build uses neither.

### ✅ C8 — Node-side test dates use Temporal

`e2e/` and `scripts/` have no `Date`; `e2e/utils.ts` has `instantMilliseconds` (a string with an offset) and `localMilliseconds` (a local string), and `page.clock` takes epoch milliseconds.
The full `npx playwright test` passed with no snapshot change. About one full run in six fails one screenshot test, also on the code before C8.

### ✅ C9 — Branch review

Four reviewers found no blocker; two Nits were fixed (the npm version in the docs, the dialog wait in its page object).
`npm run e2e` passed 54 of 54 and `npm run e2e:docker` 50 of 50, with no snapshot change (2026-12-16).

### ✅ C10 — Pull request

[Klaster1/timer-5#70](https://github.com/Klaster1/timer-5/pull/70), titled `refactor: move from date-fns and Date to Temporal`.
