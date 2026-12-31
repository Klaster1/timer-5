import { ApplicationRef, inject, Injector, Service, signal } from '@angular/core';
import type { FileSyncEngine } from './file-sync-engine';

/** The IndexedDB database that holds the linked file. It exists only while a file is linked. */
export const FILE_SYNC_DB = 'timer';

/**
 * The part of file sync that every browser loads. The engine and its dialogs load when the user sets up the sync, or
 * at start when a file is already linked.
 */
@Service()
export class FileSync {
  private readonly injector = inject(Injector);
  private readonly appRef = inject(ApplicationRef);

  readonly supported = 'showOpenFilePicker' in window;
  readonly engine = signal<FileSyncEngine | undefined>(undefined);

  constructor() {
    if (this.supported) this.resume();
  }

  async setUp(): Promise<void> {
    await (await this.load()).setUp();
  }

  private async resume(): Promise<void> {
    // The first navigation closes every dialog that is not in its URL, and the engine may open one
    await this.appRef.whenStable();
    const databases = await indexedDB.databases();
    if (databases.some(({ name }) => name === FILE_SYNC_DB)) await this.load();
  }

  private async load(): Promise<FileSyncEngine> {
    const { FileSyncEngine } = await import('./file-sync-engine');
    const engine = this.injector.get(FileSyncEngine);
    this.engine.set(engine);
    return engine;
  }
}
