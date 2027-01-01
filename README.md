[![Stand With Ukraine](https://raw.githubusercontent.com/vshymanskyy/StandWithUkraine/main/banner2-direct.svg)](https://vshymanskyy.github.io/StandWithUkraine)
[![Support Ukraine Badge](https://bit.ly/support-ukraine-now)](https://github.com/support-ukraine/support-ukraine)

<div align="center"><img src="src/assets/favicon.svg" width='64' height='64'></div>

# Timer

[Timer](https://klaster1.github.io/timer-5) is a simple time tracking tool. Create a task, click "Start"/"Stop", see how much the task took, repeat. The filter panel finds tasks by name and date, and its chart shows the time of each task per day, or per hour for a day or two.

All the data is kept in the `localStorage`, it does not leave your device unless you sync it to a file in a folder that does. To manage the data, use "Export" (to JSON) and "Import" features. A test data set can be found [here](https://gist.githubusercontent.com/Klaster1/a456beaf5384924fa960790160286d8a/raw/179c67dad43c66d48fb7c766f1e19b58df4c64cf/games.json).

<a href="https://raw.githubusercontent.com/Klaster1/Klaster1/timer-5/master/screenshot.png"><img src="screenshot.png"></a>

Originally created back in 2011 to track my time spent on video games, it eventually turned into sorts of Todo MVC, the project gets rewritten from scracth every several years as a learning excercise. This is the fifth iteration. Some of previous Timer iterations:

- https://github.com/Klaster1/timer
- https://github.com/Klaster1/timer2

# Sync to a file

In Chrome and other Chromium browsers, the Import/Export menu has "Sync to a file…". In Firefox, install [fs-access-polyfill](https://github.com/Klaster1/fs-access-polyfill#install) first: an extension and a small companion program. The app then saves every change to that file and loads changes made to it elsewhere. Put the file in a folder that Google Drive, Dropbox or a similar app syncs, and every PC gets the same tasks.

- The app loads changes from the file when it starts and when its window gets the focus.
- When the file and the browser both changed, the app asks which tasks to keep. It does not merge them.
- Chrome may ask for access to the file again after a restart. Pick "Allow on every visit", or click "Reconnect" in the menu.

Without the extension, Firefox doesn't let a page write to a file on your disk, and neither does Safari. The menu entry is missing there.

# Development

You will need Node.js 26.15 and npm 12.2.3 or newer. Node.js 26.15 comes with npm 11, so install npm 12 once:

```sh
npm install -g npm@12.2.3
```

## Running the app for development locally

1. Install packages with `npm i`.
2. Run `npx ng serve`. The app will start at [http://localhost:4200](http://localhost:4200).
3. Change the Angular app, the web page will live reload.

## Building the app

1. Install packages with `npm i` if you haven't already.
2. Run `npm run build`. Static files will be placed in the `dist` directory.

# WebMCP

The app registers tools with WebMCP, so an AI agent in the browser can read and change the tasks:

- `list_tasks`: lists tasks, filtered by state and name.
- `get_task`: returns one task with its sessions.
- `get_time_report`: sums the time per task in a date range.
- `create_task`: creates a task, optionally started.
- `start_task`, `stop_task`: start or end a session.
- `rename_task`, `set_task_state`: rename a task or move it to the active, finished or dropped list.
- `edit_session`, `delete_session`: change or remove one session.
- `delete_task`: removes a task. The agent asks you first.

WebMCP is an experimental Chrome feature. The deployed site carries an origin-trial token. On `localhost`, turn on `chrome://flags/#enable-webmcp-testing` and restart Chrome.
