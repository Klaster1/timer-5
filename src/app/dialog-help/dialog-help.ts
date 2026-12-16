import { Component, computed, input } from '@angular/core';
import { MatButton } from '@angular/material/button';
import {
  MatDialogActions,
  MatDialogClose,
  MatDialogConfig,
  MatDialogContent,
  MatDialogTitle,
} from '@angular/material/dialog';
import { MatTab, MatTabGroup } from '@angular/material/tabs';
import { SearchHelpComponent } from '@app/search-help/search-help';
import { injectFormatForDisplay, injectHotkeyRegistrations } from '@tanstack/angular-hotkeys';

export type HelpTab = 'search' | 'hotkeys';

@Component({
  selector: 'dialog-help',
  templateUrl: './dialog-help.html',
  styleUrls: ['./dialog-help.scss'],
  imports: [
    MatDialogTitle,
    MatDialogContent,
    MatDialogActions,
    MatDialogClose,
    MatButton,
    MatTabGroup,
    MatTab,
    SearchHelpComponent,
  ],
})
export default class DialogHelpComponent {
  // The dialog focuses itself, not the first tab, so no tab looks pressed when it opens
  static dialogConfig: MatDialogConfig = { autoFocus: 'dialog', panelClass: 'dialog-help-panel', width: '760px' };
  /** The tab that opens first, from the route: `help/hotkeys` */
  public readonly tab = input<HelpTab>('search');
  private registrations = injectHotkeyRegistrations();
  private formatForDisplay = injectFormatForDisplay();
  private selectedIndex = computed(() => (this.tab() === 'hotkeys' ? 1 : 0));
  /**
   * One section per `meta.group` and one row per `meta.name`, in registration order: the registrations of a
   * shortcut's alternates, such as `R T` and `F2`, share a row
   */
  private sections = computed(() => {
    const sections = new Map<string, Map<string, string[]>>();
    for (const registration of this.registrations()) {
      const { name, group = '' } = registration.options.meta ?? {};
      if (!name) continue;
      const rows = sections.get(group) ?? new Map<string, string[]>();
      rows.set(name, [...(rows.get(name) ?? []), this.formatForDisplay(registration.hotkey)]);
      sections.set(group, rows);
    }
    return [...sections].map(([group, rows]) => ({ group, rows: [...rows].map(([name, keys]) => ({ name, keys })) }));
  });
}
