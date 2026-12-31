import { Component, inject } from '@angular/core';
import { MatDivider } from '@angular/material/divider';
import { MatIcon } from '@angular/material/icon';
import { MatListItem } from '@angular/material/list';
import { MatMenuModule } from '@angular/material/menu';
import { MatTooltip } from '@angular/material/tooltip';
import { formatDateTime } from '@app/domain/date-time';
import { FileSync } from '@app/providers/file-sync';
import { ImportExportService } from '@app/providers/import-export';

@Component({
  selector: 'button-import-export',
  templateUrl: './button-import-export.html',
  styleUrl: './button-import-export.scss',
  imports: [MatTooltip, MatIcon, MatListItem, MatMenuModule, MatDivider],
})
export class ButtonImportExportComponent {
  private importExport = inject(ImportExportService);
  private fileSync = inject(FileSync);
  private formatDateTime = formatDateTime;
}
