import { computed, DestroyRef, effect, ErrorHandler, inject, Service, signal } from '@angular/core';
import { MatDialog, MatDialogRef, MatDialogState } from '@angular/material/dialog';
import { MatSnackBar, MatSnackBarRef, TextOnlySnackBar } from '@angular/material/snack-bar';
import { forgetLinkedFile, LinkedFile, readLinkedFile, storeLinkedFile } from '@app/domain/linked-file-db';
import { fromStoredTasks, toStoredTasks } from '@app/domain/storage';
import { firstValueFrom } from 'rxjs';
import { AppStore, NormalizedTasks } from './state';

/**
 * - `synced`: the file and the browser hold the same tasks.
 * - `blocked`: the browser needs a click from the user before the app can use the file.
 * - `conflict`: both sides changed since the last sync, and the user picks one.
 * - `failed`: the last sync raised an error, such as for a deleted or broken file. The next sync tries again.
 */
type SyncStatus = 'synced' | 'blocked' | 'conflict' | 'failed';

export type SyncSide = 'file' | 'browser';

export type SyncConflict = {
  fileName: string;
  fileText: string;
  /** False when a file with other tasks was just linked. */
  syncedBefore: boolean;
  file: { taskCount: number; changedAt: number };
  browser: { taskCount: number; changedAt: number | undefined };
};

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
 *
 * Its dialogs have no routes, unlike the app's other dialogs: they show a state that a URL can't restore.
 */
@Service()
export class FileSyncEngine {
  private readonly store = inject(AppStore);
  private readonly dialog = inject(MatDialog);
  private readonly snackbar = inject(MatSnackBar);
  private readonly errorHandler = inject(ErrorHandler);

  private readonly file = signal<LinkedFile | undefined>(undefined);
  readonly fileName = computed(() => this.file()?.handle.name);
  readonly savedAt = computed(() => this.file()?.savedAt);
  readonly status = signal<SyncStatus>('synced');
  private readonly conflict = signal<SyncConflict | undefined>(undefined);

  private storedFile: LinkedFile | undefined;
  private queue: Promise<void> = Promise.resolve();
  private toast: MatSnackBarRef<TextOnlySnackBar> | undefined;
  private conflictDialog: MatDialogRef<unknown, SyncSide> | undefined;

  constructor() {
    this.enqueue(async () => {
      this.storedFile = await readLinkedFile();
      this.file.set(this.storedFile);
    });
    effect(() => {
      this.store.savedTasks();
      this.enqueue(() => this.sync());
    });
    const destroy = new AbortController();
    inject(DestroyRef).onDestroy(() => destroy.abort());
    window.addEventListener('focus', () => this.enqueue(() => this.sync()), { signal: destroy.signal });
  }

  async setUp(): Promise<void> {
    const { default: DialogFileSyncSetupComponent } =
      await import('@app/dialog-file-sync-setup/dialog-file-sync-setup');
    const choice = await firstValueFrom(this.dialog.open(DialogFileSyncSetupComponent).afterClosed());
    if (!choice) return;
    const handle = await pick(async () =>
      choice === 'new'
        ? window.showSaveFilePicker({ suggestedName: 'timer-data.json', types: FILE_TYPES })
        : (await window.showOpenFilePicker({ types: FILE_TYPES }))[0],
    );
    if (handle) await this.link(handle);
  }

  /** Asks the browser for access again. Also tries again after a failed sync. */
  async reconnect(): Promise<void> {
    await this.file()?.handle.requestPermission({ mode: 'readwrite' });
    await this.enqueue(() => this.sync());
  }

  async resolveConflict(): Promise<void> {
    const { default: DialogFileSyncConflictComponent } =
      await import('@app/dialog-file-sync-conflict/dialog-file-sync-conflict');
    if (!this.conflict()) return;
    this.conflictDialog = this.dialog.open<unknown, unknown, SyncSide>(DialogFileSyncConflictComponent, {
      data: this.conflict,
    });
    const side = await firstValueFrom(this.conflictDialog.afterClosed());
    if (side) await this.keep(side);
  }

  /** Imported tasks replace the ones in the file too, so the user confirms that first. */
  async confirmImport(): Promise<boolean> {
    const { default: DialogFileSyncImportComponent } =
      await import('@app/dialog-file-sync-import/dialog-file-sync-import');
    const dialog = this.dialog.open(DialogFileSyncImportComponent, { data: this.fileName() });
    return (await firstValueFrom(dialog.afterClosed())) === true;
  }

  unlink(): Promise<void> {
    return this.enqueue(async () => {
      await forgetLinkedFile();
      this.storedFile = undefined;
      this.file.set(undefined);
      this.setStatus('synced');
    });
  }

  private async link(handle: FileSystemFileHandle): Promise<void> {
    // A file from the "open" picker can only be read until the user allows changes to it
    await handle.requestPermission({ mode: 'readwrite' }).catch(() => undefined);
    await this.enqueue(async () => {
      const tasks = this.store.savedTasks();
      const browserText = tasks.size ? undefined : toText(tasks);
      this.file.set({ handle, fileText: '', browserText, savedAt: undefined });
      await this.sync();
      await this.storeFile();
    });
  }

  /** Ends a conflict. The other side's tasks are replaced. */
  private keep(side: SyncSide): Promise<void> {
    return this.enqueue(async () => {
      const file = this.file();
      const conflict = this.conflict();
      if (!file || !conflict) return;
      this.file.set(
        side === 'file'
          ? { ...file, browserText: toText(this.store.savedTasks()) }
          : { ...file, fileText: conflict.fileText },
      );
      await this.sync();
      // The file changed again after the dialog showed it, so the user has not seen what they would replace
      if (this.conflict() && this.conflict() !== conflict) this.resolveConflict();
    });
  }

  /** Runs one step at a time, so two syncs never read and write the file at once. */
  private enqueue(step: () => Promise<void>): Promise<void> {
    this.queue = this.queue.then(step).catch((error) => {
      if (this.file()) this.setStatus('failed');
      this.errorHandler.handleError(error);
    });
    return this.queue;
  }

  private async sync(): Promise<void> {
    const file = this.file();
    if (!file) return;
    if ((await file.handle.queryPermission({ mode: 'readwrite' })) !== 'granted') return this.setStatus('blocked');

    const content = await file.handle.getFile();
    const fileText = await content.text();
    const savedAt = content.lastModified;
    const tasks = this.store.savedTasks();
    // An unsaved edit starts another sync when it reaches localStorage. Until then the file must not get ahead of
    // localStorage: after a crash, the older tasks there would look like a new edit and replace the file's.
    if (this.store.tasks() !== tasks) return;
    const browserText = toText(tasks);

    if (fileText === browserText) {
      this.file.set({ ...file, fileText, browserText, savedAt });
    } else {
      const fileChanged = fileText !== file.fileText;
      const browserChanged = browserText !== file.browserText;
      if (fileChanged && browserChanged) {
        return this.setStatus('conflict', {
          fileName: file.handle.name,
          fileText,
          syncedBefore: file.browserText !== undefined,
          file: { taskCount: fromStoredTasks(JSON.parse(fileText)).size, changedAt: savedAt },
          browser: { taskCount: tasks.size, changedAt: this.store.savedAt() },
        });
      }
      if (fileChanged) {
        const loaded = fromStoredTasks(JSON.parse(fileText));
        this.file.set({ ...file, fileText, browserText: toText(loaded), savedAt });
        this.store.loadTasks(loaded);
        // The sync that follows the save of these tasks to localStorage stores the new state
        return this.setStatus('synced');
      }
      if (browserChanged) {
        const writable = await file.handle.createWritable();
        await writable.write(browserText);
        await writable.close();
        const { lastModified } = await file.handle.getFile();
        this.file.set({ ...file, fileText: browserText, browserText, savedAt: lastModified });
      }
    }
    await this.storeFile();
    this.setStatus('synced');
  }

  private async storeFile(): Promise<void> {
    const file = this.file();
    const { storedFile } = this;
    if (!file) return;
    const unchanged =
      file.handle === storedFile?.handle &&
      file.fileText === storedFile.fileText &&
      file.browserText === storedFile.browserText &&
      file.savedAt === storedFile.savedAt;
    if (unchanged) return;
    await storeLinkedFile(file);
    this.storedFile = file;
  }

  private setStatus(status: SyncStatus, conflict?: SyncConflict): void {
    // An open conflict dialog shows the newest state, or closes when nothing is left to pick
    if (!conflict) this.conflictDialog?.close();
    this.conflict.set(conflict);
    if (status === this.status()) return;
    this.status.set(status);
    this.toast?.dismiss();
    this.toast = undefined;
    if (status === 'blocked') {
      this.toast = this.snackbar.open(`Your browser paused syncing to ${this.fileName()}`, 'Reconnect');
      this.toast.onAction().subscribe(() => this.reconnect());
    }
    if (status === 'conflict') {
      const isDialogOpen = this.dialog.openDialogs.some((dialog) => dialog.getState() === MatDialogState.OPEN);
      if (!isDialogOpen) {
        this.resolveConflict();
        return;
      }
      // The user may be typing in the open dialog
      this.toast = this.snackbar.open(`${this.fileName()} and this browser have different tasks`, 'Choose');
      this.toast.onAction().subscribe(() => this.resolveConflict());
    }
  }
}
