/** Colors the title bar and picks the manifest for the theme. A script in index.html defines it. */
declare function setBrowserColors(dark: boolean): void;

// TypeScript's DOM types leave out the parts of the File System Access API that only Chromium has.
type FilePickerType = { description?: string; accept: Record<string, `.${string}`[]> };
interface Window {
  showOpenFilePicker(options?: { types?: FilePickerType[] }): Promise<FileSystemFileHandle[]>;
  showSaveFilePicker(options?: { suggestedName?: string; types?: FilePickerType[] }): Promise<FileSystemFileHandle>;
}
interface FileSystemHandle {
  queryPermission(descriptor: { mode: 'read' | 'readwrite' }): Promise<PermissionState>;
  requestPermission(descriptor: { mode: 'read' | 'readwrite' }): Promise<PermissionState>;
}
