import { Component } from '@angular/core';
import { MatButton } from '@angular/material/button';
import { MatDialogActions, MatDialogClose, MatDialogContent, MatDialogTitle } from '@angular/material/dialog';

/** Closes with `new`, `existing` or nothing. */
@Component({
  selector: 'dialog-file-sync-setup',
  templateUrl: './dialog-file-sync-setup.html',
  imports: [MatDialogTitle, MatDialogContent, MatDialogActions, MatDialogClose, MatButton],
})
export default class DialogFileSyncSetupComponent {}
