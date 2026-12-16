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
  static dialogConfig: MatDialogConfig = { autoFocus: 'dialog' };
  /** The tab that opens first, from the route: `help/hotkeys` */
  public readonly tab = input<HelpTab>('search');
  private registrations = injectHotkeyRegistrations();
  private formatForDisplay = injectFormatForDisplay();
  private selectedIndex = computed(() => (this.tab() === 'hotkeys' ? 1 : 0));
  /** One row per `meta.name`: the registrations of a shortcut's alternates, such as `R T` and `F2`, share a row */
  private rows = computed(() => {
    const rows = new Map<string, string[]>();
    for (const registration of this.registrations()) {
      const name = registration.options.meta?.name;
      if (!name) continue;
      rows.set(name, [...(rows.get(name) ?? []), this.formatForDisplay(registration.hotkey)]);
    }
    return [...rows].map(([name, keys]) => ({ name, keys }));
  });
}
