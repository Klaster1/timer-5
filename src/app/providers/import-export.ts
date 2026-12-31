import { inject, Service } from '@angular/core';
import { fromStoredTasks, toStoredTasks } from '@app/domain/storage';
import { FileSync } from './file-sync';
import { AppStore } from './state';

// The browser reads the file after the click that starts the download, so its URL stays valid for a while.
// FileSaver.js waits the same 40 s before it frees the URL.
const REVOKE_DELAY_MS = 40_000;

@Service()
export class ImportExportService {
  private store = inject(AppStore);
  private fileSync = inject(FileSync);

  async import(event: Event) {
    const target = event.target;
    if (!(target instanceof HTMLInputElement)) return;
    const file = target?.files?.[0];
    if (!file) return;
    target.value = ''; // Without this, picking the same file again raises no event
    const engine = this.fileSync.engine();
    if (engine?.fileName() && !(await engine.confirmImport())) return;
    const fileReader = new FileReader();
    fileReader.addEventListener(
      'load',
      () => {
        if (typeof fileReader.result !== 'string') return;
        this.store.loadTasks(fromStoredTasks(JSON.parse(fileReader.result)));
      },
      { once: true },
    );
    fileReader.readAsText(file);
  }

  export() {
    const json = JSON.stringify(toStoredTasks(this.store.tasks()), null, '  ');
    const url = URL.createObjectURL(new Blob([json], { type: 'application/json;charset=utf-8;' }));
    const link = document.createElement('a');
    link.href = url;
    link.download = 'timer-data.json';
    link.click();
    setTimeout(() => URL.revokeObjectURL(url), REVOKE_DELAY_MS);
  }
}
