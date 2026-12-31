import { FILE_SYNC_DB } from '@app/providers/file-sync';

/** The linked file and what the last sync left on both sides. */
export type LinkedFile = {
  handle: FileSystemFileHandle;
  /** The file's text as the app last read or wrote it. */
  fileText: string;
  /** The browser's tasks as text at that moment. Undefined when the two sides never matched. */
  browserText: string | undefined;
  /** When the file last changed, in epoch milliseconds. Undefined before the first sync. */
  savedAt: number | undefined;
};

// localStorage holds only strings. IndexedDB can hold a file handle.
const STORE_NAME = 'linked-file';
const KEY = 'current';

const toPromise = <T>(request: IDBRequest<T>): Promise<T> =>
  new Promise((resolve, reject) => {
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });

const withStore = async <T>(mode: IDBTransactionMode, run: (store: IDBObjectStore) => IDBRequest<T>): Promise<T> => {
  const open = indexedDB.open(FILE_SYNC_DB, 1);
  open.onupgradeneeded = () => open.result.createObjectStore(STORE_NAME);
  const db = await toPromise(open);
  try {
    return await toPromise(run(db.transaction(STORE_NAME, mode).objectStore(STORE_NAME)));
  } finally {
    db.close();
  }
};

export const readLinkedFile = async (): Promise<LinkedFile | undefined> => {
  const databases = await indexedDB.databases();
  if (!databases.some(({ name }) => name === FILE_SYNC_DB)) return undefined; // Opening it would create it
  return withStore('readonly', (store) => store.get(KEY) as IDBRequest<LinkedFile | undefined>);
};
export const storeLinkedFile = (file: LinkedFile) => withStore('readwrite', (store) => store.put(file, KEY));
export const forgetLinkedFile = () => toPromise(indexedDB.deleteDatabase(FILE_SYNC_DB));
