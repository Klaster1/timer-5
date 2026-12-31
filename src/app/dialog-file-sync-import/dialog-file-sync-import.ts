import { Component, inject } from '@angular/core';
import { MatButton } from '@angular/material/button';
import {
  MAT_DIALOG_DATA,
  MatDialogActions,
  MatDialogClose,
  MatDialogContent,
  MatDialogTitle,
} from '@angular/material/dialog';

/** Closes with `true` when the user confirms. */
@Component({
  selector: 'dialog-file-sync-import',
  templateUrl: './dialog-file-sync-import.html',
  imports: [MatDialogTitle, MatDialogContent, MatDialogActions, MatDialogClose, MatButton],
})
export default class DialogFileSyncImportComponent {
  private fileName = inject<string>(MAT_DIALOG_DATA);
}
