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

This covers the filter's `from` and `to`, the chart range (`ScaleRange`), the task screen's route
inputs and the `datetime-local` form fields. Calendar math converts an instant to a
`Temporal.ZonedDateTime` in `Temporal.Now.timeZoneId()`, read at each call, as `date-fns` reads
the system zone at each call. An instant made from a millisecond count truncates it first, as
`new Date` does today, because a drag-zoom on the chart gives uPlot fractional seconds.

- **Options:** millisecond numbers, as D2 keeps for sessions, weighed in this plan's review on
  2026-12-16. They lost: an instant can't be invalid, so the `NaN` checks go, and its `toString`
  gives the URL string (D4).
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

The app shows fixed patterns (`HH:mm`, `M/d`, `yyyy-MM-dd`, `yyyy-MM-dd H:mm`,
`yyyy-MM-dd HH:mm`). The session tables show an unpadded hour (`H:mm`), the chart legend a padded
one (`HH:mm`). Temporal has no pattern formatter, and Angular's `DatePipe` takes no Temporal
values. The pipe gives an empty string for `null` and `undefined`, as `DatePipe` does, so a
running session's end stays empty. The helpers pad with `pad2`.

- **Options:** `Intl.DateTimeFormat`. It lost: locale formats change the text on screen and the
  screenshots. Angular's `DatePipe` and `formatDate`, which take the millisecond numbers as they
  are, weighed in this plan's review on 2026-12-16. It lost: the user asked to switch to Temporal
  completely, and Angular formats through `Date`. The five patterns are a few lines, and D1's
  uPlot exception exists only because its replacement is large.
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

Our helpers replace `Date.now` only, so they stop working once the app reads `Temporal.Now`.
`page.clock.setFixedTime` fixes both `Date` and `Temporal` in a loaded page. A second call moves
the time, so each test adds its delta to its own start time. Timers keep firing in real time, but
the fake clock also takes over new timers, `performance` and `Intl`; C1's snapshot check covers
that.

- **Options:** keep the `Date.now` override, weighed while writing this plan, 2026-12-16. It lost
  for the reason above. Keep our helpers as wrappers of the page clock: the user chose direct
  calls. `page.clock.fastForward` to move the time: it has no effect while the time is fixed
  (probe, 2026-12-16).
- **Decided by:** user, 2026-12-16 in chat (no helpers, the page clock in every test); agent
  (`setFixedTime` with start time plus delta).
- **Rests on:** [e2e/utils.ts](../../../e2e/utils.ts); the clock code in `playwright-core` 1.65,
  read 2026-12-16; the tests that already use the page clock,
  [tasks.ts](../../../e2e/fixtures/tasks.ts) and [filters.ts](../../../e2e/fixtures/filters.ts).

### D9 — The repo runs on the latest stable Node and npm: 26.15.0 and 12.2.3

Node-side test and script code needs Temporal, and Node 22 and 24 lack it. Today the repo needs
Node 22.14 or newer, and CI runs 22.22.3 with its bundled npm. Node 26.15.0 is the newest
non-prerelease Node and the current LTS. It has Temporal, Angular 22 accepts it, and it bundles
npm 11.21.3, so npm 12.2.3 needs its own install step. `engines` in `package.json` becomes
`>=26.15.0`. A `.node-version` file pins 26.15.0 for fnm and for CI's `setup-node`
(`node-version-file`). `devEngines` in `package.json` requires Node 26.15.0 and npm 12.2.3 or
newer; npm checks it before `install`, `ci` and `run`. CI installs npm 12.2.3 after `setup-node`.
The Node lines in `CLAUDE.md` and `README.md` follow.

- **Options:** a Temporal polyfill as a dev dependency with Node 22 kept, and `Date` kept in
  Node-side code, both weighed in chat on 2026-12-16. They lost to the user's choice.
- **Decided by:** user, 2026-12-16 in chat (the latest stable Node and npm); agent
  (`.node-version`, `devEngines`, the CI npm step).
- **Rests on:** [package.json](../../../package.json),
  [cicd.yaml](../../../.github/workflows/cicd.yaml), [CLAUDE.md](../../../CLAUDE.md),
  [README.md](../../../README.md); `fnm list-remote` and `npm view npm`,
  2026-12-16; npm's `devEngines` docs.

## Chunks

### ⬜ C1 — Tests fake time with Playwright's clock

Per D8. [e2e/fixtures/tasks.ts](../../../e2e/fixtures/tasks.ts),
[e2e/fixtures/webmcp.ts](../../../e2e/fixtures/webmcp.ts) and
[scripts/generate-screenshots.ts](../../../scripts/generate-screenshots.ts) call the page clock.
The three time-faking helpers leave [e2e/utils.ts](../../../e2e/utils.ts), and the two
`afterEach` hooks that restore the time go: each test gets a new page. No app change.
The user sees no change. **Done when:** `npm run e2e` passes with no snapshot change; in a test
page, `Temporal.Now` gives the faked time after the time is set and after it moves;
`npm run generate-screenshots` runs to the end.

### ⬜ C2 — Current time and unit conversions use Temporal

After C1. [date-time.ts](../../../src/app/domain/date-time.ts) gets only the current time and the
seconds conversions (milliseconds to seconds truncates, and seconds to milliseconds keeps the
fraction, both as `date-fns` does). Each other helper D3–D6 need lands in the chunk that first
calls it. `Date.now()` and the seconds conversions in `storage.ts`, `main.ts`, `duration.ts`,
`state.ts`, `screen-task.ts`, `webmcp-tools.ts`, `chart.ts` and `timeline-chart-uplot.ts` use them.
The user sees no change.
**Done when:** `src/` has no `Date.now`, `millisecondsToSeconds` or `secondsToMilliseconds`.

### ⬜ C3 — Filter, route, chart range and form times are instants

After C2. C3 owns the parser for the route params.

### ⬜ C4 — Times format and parse with Temporal

After C3.

### ⬜ C5 — Chart bars found by binary search

After C4.

### ⬜ C6 — date-fns leaves the dependencies

After C3, C4, C5.

### ⬜ C7 — The repo runs on Node 26 and npm 12

Per D9. Independent of C1–C6.

### ⬜ C8 — Node-side test dates use Temporal

After C1, C7.

### ⬜ C9 — Branch review

After C1–C8. Runs `npm run e2e` and `npm run e2e:docker` once.

### ⬜ C10 — Pull request

After C9.
