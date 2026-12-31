# Timer

Angular 22 time tracker. The app keeps all data in `localStorage`. Chromium browsers can also sync it to a file on disk.

## Angular

A component member that only its own template or host bindings read is `private`. Inputs, outputs, models and queries stay public.

## Styles

- Use native CSS: custom properties, `light-dark()`, nesting. Do not read colors from the Sass theme with `mat.get-theme-color` or insert Sass values with `#{…}`.
- Take colors from the `--mat-*` variables that Angular Material already sets on `:root`, such as `var(--mat-form-field-error-text-color)`. They follow the light and the dark theme.
- Take the color of a status from the `--status-level-*` variables in `styles.scss`, never from a theme color. A new theme color must not change what a status looks like.
- The styles of a feature live in its own component, not in `app.scss`.

## E2E tests

- The repo has only end-to-end tests: `npm run e2e`. Start `npm start` first.
- Each screenshot has a Windows and a Linux snapshot. CI compares the Linux one.
- `npm run e2e:update-snapshots` rewrites the Windows snapshots, and `npm run e2e:docker:update-snapshots` the Linux ones. `npm run e2e:docker` checks the Linux ones. Both `docker` scripts need Docker, a free port 3333 and the dev server.
- Every distinct state of a new feature has a screenshot test: each menu state, dialog, message, empty state and error. Add the dark theme when the feature sets its own colors. Commit the Windows and the Linux snapshots together. A feature without them is not done. Screens from before this rule keep the coverage they have.
- Test ids use the `data-e2e` attribute.
- Do not update snapshots to make a failing test pass. Find the visual change first.

## Commits and versions

The version, `CHANGELOG.md` and the releases come from the commit titles, through [release-please](https://github.com/googleapis/release-please). Never edit `version` in `package.json` or `package-lock.json`, or `CHANGELOG.md`, by hand.

- Write every commit title and pull request title as a [Conventional Commit](https://www.conventionalcommits.org): `type(scope): subject`, with the scope optional.
- `feat` bumps the minor version, `fix` the patch version. `feat!`, `fix!` or a `BREAKING CHANGE:` footer bumps the major version.
- `feat`, `fix`, `perf` and `revert` go into the changelog. `build`, `chore`, `ci`, `docs`, `refactor`, `style` and `test` do not, and do not make a release on their own.
- For `feat` and `fix`, the subject is the changelog line: one user-visible change in user terms, with no internals.
- A `feat`, `fix`, `perf` or `revert` on `master` is released at once, and deployed when its tests pass. Check the title before you merge.
- Merge pull requests with a squash. GitHub takes the title from the commit when the PR has one commit, and from the PR title otherwise, so keep both conventional.

## Plans

Write plans to `docs/superpowers/plans/` as `YYYY-MM-DD-<slug>.md`.
