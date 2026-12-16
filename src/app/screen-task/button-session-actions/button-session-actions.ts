import { Component, computed, inject, input } from '@angular/core';
import { MatIconButton } from '@angular/material/button';
import { MatIcon } from '@angular/material/icon';
import { MatMenu, MatMenuContent, MatMenuItem, MatMenuTrigger } from '@angular/material/menu';
import { RouterLink } from '@angular/router';
import { instantFromMilliseconds, nowMilliseconds } from '@app/domain/date-time';
import { encodeFilterParams } from '@app/domain/router';
import { Session, Task, getSessionId, isSessionRunning } from '@app/domain/task';
import { DialogLinkDirective } from '@app/providers/routed-dialogs';
import { AppStore } from '@app/providers/state';

@Component({
  templateUrl: './button-session-actions.html',
  styleUrls: ['./button-session-actions.scss'],
  selector: 'button-session-actions',
  imports: [
    MatMenu,
    MatMenuContent,
    MatMenuItem,
    MatMenuTrigger,
    MatIconButton,
    MatIcon,
    RouterLink,
    DialogLinkDirective,
  ],
})
export class ButtonSessionActionsComponent {
  private store = inject(AppStore);

  public task = input.required<Task>();
  public session = input.required<Session>();
  private sessionIndex = computed(() => this.task().sessions.indexOf(this.session()));

  private isSplitDisabled = computed(() => isSessionRunning(this.session()));

  private remove() {
    this.store.deleteSession(this.task().id, getSessionId(this.session()));
  }
  private get skipBeforeParams() {
    return encodeFilterParams({ from: instantFromMilliseconds(this.session().start) });
  }
  private get skipAfterParams() {
    return encodeFilterParams({ to: instantFromMilliseconds(this.session()?.end ?? nowMilliseconds()) });
  }
}
