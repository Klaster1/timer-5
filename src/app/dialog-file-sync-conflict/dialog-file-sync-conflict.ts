import { DecimalPipe } from '@angular/common';
import { Component, inject, Signal } from '@angular/core';
import { MatButton } from '@angular/material/button';
import {
  MAT_DIALOG_DATA,
  MatDialogActions,
  MatDialogClose,
  MatDialogContent,
  MatDialogTitle,
} from '@angular/material/dialog';
import { formatDayAndTime } from '@app/domain/date-time';
import type { SyncConflict } from '@app/providers/file-sync-engine';

/** Closes with the side to keep, or nothing. */
@Component({
  selector: 'dialog-file-sync-conflict',
  templateUrl: './dialog-file-sync-conflict.html',
  styleUrl: './dialog-file-sync-conflict.scss',
  imports: [MatDialogTitle, MatDialogContent, MatDialogActions, MatDialogClose, MatButton, DecimalPipe],
})
export default class DialogFileSyncConflictComponent {
  // A signal: the file can change again while the dialog is open
  private conflict = inject<Signal<SyncConflict | undefined>>(MAT_DIALOG_DATA);
  private formatDayAndTime = formatDayAndTime;
}
