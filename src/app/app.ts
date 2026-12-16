import { DragDropModule } from '@angular/cdk/drag-drop';
import { Component, DestroyRef, computed, effect, inject } from '@angular/core';
import { MatIcon } from '@angular/material/icon';
import { MatActionList, MatListItem, MatNavList } from '@angular/material/list';
import { MatMenu, MatMenuItem, MatMenuTrigger } from '@angular/material/menu';
import { MatDrawer, MatDrawerContainer, MatDrawerContent } from '@angular/material/sidenav';
import { MatTooltip } from '@angular/material/tooltip';
import { DomSanitizer } from '@angular/platform-browser';
import { Router, RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { injectHotkeys } from '@tanstack/angular-hotkeys';
import { ButtonThemeSwitcherComponent } from './button-theme-switcher/button-theme-switcher';
import type { HelpTab } from './dialog-help/dialog-help';
import { KEYS_GO_ACTIVE, KEYS_GO_ALL, KEYS_GO_FINISHED, KEYS_HELP } from './domain/hotkeys';
import { toStoredTasks } from './domain/storage';
import { TaskState } from './domain/task';
import { TaskStateIconPipe } from './pipes/task-state-icon';
import { FaviconService } from './providers/favicon';
import { ImportExportService } from './providers/import-export';
import { RoutedDialogs } from './providers/routed-dialogs';
import { AppStore } from './providers/state';

@Component({
  selector: 'app-root',
  templateUrl: './app.html',
  styleUrls: ['./app.scss'],
  imports: [
    MatDrawerContainer,
    MatDrawer,
    MatDrawerContent,
    MatMenuTrigger,
    MatMenu,
    MatMenuItem,
    MatNavList,
    MatListItem,
    MatActionList,
    MatIcon,
    MatTooltip,
    TaskStateIconPipe,
    DragDropModule,
    RouterLink,
    RouterLinkActive,
    RouterOutlet,
    ButtonThemeSwitcherComponent,
  ],
})
export class AppComponent {
  private router = inject<Router>(Router);
  private importExport = inject<ImportExportService>(ImportExportService);
  private favicon = inject<FaviconService>(FaviconService);
  private destroyRef = inject(DestroyRef);
  private store = inject(AppStore);
  private sanitizer = inject(DomSanitizer);
  private routedDialogs = inject(RoutedDialogs);

  private exportUrl = computed(() => {
    const tasks = this.store.tasks();
    const url = URL.createObjectURL(
      new Blob([JSON.stringify(toStoredTasks(tasks), null, '  ')], { type: 'application/json;charset=utf-8;' }),
    );
    return this.sanitizer.bypassSecurityTrustResourceUrl(url);
  });

  private taskState = TaskState;

  constructor() {
    injectHotkeys([
      {
        hotkey: KEYS_HELP,
        callback: () => this.routedDialogs.navigate(['help', 'hotkeys' satisfies HelpTab]),
        options: { meta: { name: 'Show / hide this help menu', group: 'General' } },
      },
      {
        hotkey: KEYS_GO_ALL,
        callback: () => this.router.navigate(['all'], { queryParamsHandling: 'merge' }),
        options: { meta: { name: 'Go to all tasks', group: 'Navigation' } },
      },
      {
        hotkey: KEYS_GO_ACTIVE,
        callback: () => this.router.navigate([TaskState.active], { queryParamsHandling: 'merge' }),
        options: { meta: { name: 'Go to active tasks', group: 'Navigation' } },
      },
      {
        hotkey: KEYS_GO_FINISHED,
        callback: () => this.router.navigate([TaskState.finished], { queryParamsHandling: 'merge' }),
        options: { meta: { name: 'Go to finished tasks', group: 'Navigation' } },
      },
    ]);
    effect(() => {
      const anyTaskActive = this.store.isAnyTaskActive();
      if (anyTaskActive) {
        this.favicon.setIcon('assets/favicon-active.svg');
      } else {
        this.favicon.setIcon('assets/favicon.svg');
      }
    });
    this.destroyRef.onDestroy(() => {
      const exportUrl = this.exportUrl();
      if (exportUrl) URL.revokeObjectURL(exportUrl.toString());
    });
  }
  private import(event: Event) {
    this.importExport.import(event);
  }
  private openHelp() {
    this.routedDialogs.navigate(['help']);
  }
}
