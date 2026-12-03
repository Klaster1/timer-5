import { Component, computed, inject, input } from '@angular/core';
import { MatButton } from '@angular/material/button';
import {
  MatDialogActions,
  MatDialogClose,
  MatDialogConfig,
  MatDialogContent,
  MatDialogTitle,
} from '@angular/material/dialog';
import { MatTab, MatTabGroup } from '@angular/material/tabs';
import { MapPipe } from '@app/pipes/map';
import { SearchHelpComponent } from '@app/search-help/search-help';
import { hasCyrillics } from '@app/utils/string';
import { HotkeysService } from 'angular2-hotkeys';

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
    MapPipe,
    SearchHelpComponent,
  ],
})
export default class DialogHelpComponent {
  // The dialog focuses itself, not the first tab, so no tab looks pressed when it opens
  static dialogConfig: MatDialogConfig = { autoFocus: 'dialog' };
  /** The tab that opens first, from the route: `help/hotkeys` */
  public readonly tab = input<HelpTab>('search');
  private hotkeysService = inject(HotkeysService);
  private selectedIndex = computed(() => (this.tab() === 'hotkeys' ? 1 : 0));
  private get keys() {
    return this.hotkeysService.hotkeys.filter((key) => key.description);
  }
  private withoutCyrillics = (values: string[]): string[] => [...values].filter((value) => !hasCyrillics(value));
}
