import { DestroyRef, effect, ErrorHandler, inject, Service, signal, untracked } from '@angular/core';
import { MatSnackBar, MatSnackBarRef, TextOnlySnackBar } from '@angular/material/snack-bar';
import { forgetLinkedFile, LinkedFile, readLinkedFile, storeLinkedFile } from '@app/domain/linked-file-db';
import { fromStoredTasks, toStoredTasks } from '@app/domain/storage';
import { AppStore, NormalizedTasks } from './state';

/**
 * - `synced`: the file and the browser hold the same tasks.
 * - `blocked`: the browser needs a click from the user before the app can use the file.
 * - `conflict`: both sides changed since the last sync, and the user picks one.
 * - `failed`: the last sync raised an error, such as for a deleted or broken file. The next sync tries again.
 */
type FileStatus = 'synced' | 'blocked' | 'conflict' | 'failed';

const FILE_TYPES = [{ description: 'Timer data', accept: { 'application/json': ['.json' as const] } }];

const toText = (tasks: NormalizedTasks): string => JSON.stringify(toStoredTasks(tasks));

/** Undefined when the user closes the file picker. */
const pick = async <T>(open: () => Promise<T>): Promise<T | undefined> => {
  try {
    return await open();
  } catch (error) {
    if (error instanceof DOMException && error.name === 'AbortError') return undefined;
    throw error;
  }
};

/**
 * Keeps the tasks in a file on disk, next to the copy in `localStorage`. The app starts from the `localStorage` copy,
 * then takes over what changed in the file.
 */
@Service()
export class FileStorageService {
  private readonly store = inject(AppStore);
  private readonly snackbar = inject(MatSnackBar);
  private readonly errorHandler = inject(ErrorHandler);

  readonly supported = 'showOpenFilePicker' in window;
  readonly fileName = signal<string | undefined>(undefined);
  readonly status = signal<FileStatus>('synced');

  private file: LinkedFile | undefined;
  private storedFile: LinkedFile | undefined;
  private queue: Promise<void> = Promise.resolve();
  private toast: MatSnackBarRef<TextOnlySnackBar> | undefined;

  constructor() {
    if (!this.supported) return;
    this.enqueue(async () => {
      this.file = this.storedFile = await readLinkedFile();
      this.fileName.set(this.file?.handle.name);
    });
    effect(() => {
      this.store.savedTasks();
      this.enqueue(() => this.sync());
    });
    const destroy = new AbortController();
    inject(DestroyRef).onDestroy(() => destroy.abort());
    window.addEventListener('focus', () => this.enqueue(() => this.sync()), { signal: destroy.signal });
  }

  async linkNewFile(): Promise<void> {
    const handle = await pick(() => window.showSaveFilePicker({ suggestedName: 'timer-data.json', types: FILE_TYPES }));
    if (handle) await this.link(handle);
  }

  async linkExistingFile(): Promise<void> {
    const handles = await pick(() => window.showOpenFilePicker({ types: FILE_TYPES }));
    if (handles?.[0]) await this.link(handles[0]);
  }

  async allowAccess(): Promise<void> {
    await this.file?.handle.requestPermission({ mode: 'readwrite' });
    await this.enqueue(() => this.sync());
  }

  /** Ends a conflict. The other side's tasks are replaced. */
  keep(side: 'file' | 'browser'): Promise<void> {
    return this.enqueue(async () => {
      if (!this.file) return;
      if (side === 'file') this.file = { ...this.file, browserText: toText(this.store.savedTasks()) };
      else this.file = { ...this.file, fileText: await this.readText(this.file) };
      await this.sync();
    });
  }

  unlink(): Promise<void> {
    return this.enqueue(async () => {
      await forgetLinkedFile();
      this.file = this.storedFile = undefined;
      this.fileName.set(undefined);
      this.setStatus('synced');
    });
  }

  private async link(handle: FileSystemFileHandle): Promise<void> {
    // A file from the "open" picker can only be read until the user allows changes to it
    await handle.requestPermission({ mode: 'readwrite' }).catch(() => undefined);
    await this.enqueue(async () => {
      const tasks = this.store.savedTasks();
      this.file = { handle, fileText: '', browserText: tasks.size ? undefined : toText(tasks) };
      this.fileName.set(handle.name);
      await this.sync();
      await this.storeFile();
    });
  }

  /** Runs one step at a time, so two syncs never read and write the file at once. */
  private enqueue(step: () => Promise<void>): Promise<void> {
    this.queue = this.queue.then(step).catch((error) => {
      if (this.file) this.setStatus('failed');
      this.errorHandler.handleError(error);
    });
    return this.queue;
  }

  private async readText(file: LinkedFile): Promise<string> {
    return (await file.handle.getFile()).text();
  }

  private async sync(): Promise<void> {
    const file = this.file;
    if (!file) return;
    if ((await file.handle.queryPermission({ mode: 'readwrite' })) !== 'granted') return this.setStatus('blocked');

    const fileText = await this.readText(file);
    const tasks = this.store.savedTasks();
    // An unsaved edit starts another sync when it reaches localStorage. Until then the file must not get ahead of
    // localStorage: after a crash, the older tasks there would look like a new edit and replace the file's.
    if (this.store.tasks() !== tasks) return;
    const browserText = toText(tasks);

    if (fileText === browserText) {
      this.file = { ...file, fileText, browserText };
    } else {
      const fileChanged = fileText !== file.fileText;
      const browserChanged = browserText !== file.browserText;
      if (fileChanged && browserChanged) return this.setStatus('conflict');
      if (fileChanged) {
        const loaded = fromStoredTasks(JSON.parse(fileText));
        this.file = { ...file, fileText, browserText: toText(loaded) };
        this.store.loadTasks(loaded);
        // The sync that follows the save of these tasks to localStorage stores the new state
        return this.setStatus('synced');
      }
      if (browserChanged) {
        const writable = await file.handle.createWritable();
        await writable.write(browserText);
        await writable.close();
        this.file = { ...file, fileText: browserText, browserText };
      }
    }
    await this.storeFile();
    this.setStatus('synced');
  }

  private async storeFile(): Promise<void> {
    const { file, storedFile } = this;
    if (!file) return;
    const unchanged =
      file.handle === storedFile?.handle &&
      file.fileText === storedFile.fileText &&
      file.browserText === storedFile.browserText;
    if (unchanged) return;
    await storeLinkedFile(file);
    this.storedFile = file;
  }

  private setStatus(status: FileStatus): void {
    if (status === untracked(this.status)) return;
    this.status.set(status);
    this.toast?.dismiss();
    this.toast = undefined;
    const name = this.file?.handle.name;
    if (status === 'blocked') {
      this.toast = this.snackbar.open(`Changes are not saved to ${name} until you allow access`, 'Allow');
      this.toast.onAction().subscribe(() => this.allowAccess());
    }
    if (status === 'conflict') {
      this.toast = this.snackbar.open(
        `${name} and this browser have different tasks. Pick which to keep in the Import/Export menu.`,
        'Close',
      );
    }
  }
}
