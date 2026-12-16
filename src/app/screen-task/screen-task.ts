import { CdkDrag, CdkDropList } from '@angular/cdk/drag-drop';
import { CdkVirtualScrollViewport, ScrollingModule } from '@angular/cdk/scrolling';
import { Component, computed, effect, inject, input, viewChild } from '@angular/core';
import { MatFabButton, MatIconButton } from '@angular/material/button';
import { MatIcon } from '@angular/material/icon';
import { MatTableModule } from '@angular/material/table';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatTooltip } from '@angular/material/tooltip';
import { RouterLink } from '@angular/router';
import { ButtonTaskActionsComponent } from '@app/button-task-actions/button-task-actions';
import { DurationComponent } from '@app/directives/duration';
import { ToolbarWidthSyncDirective } from '@app/directives/toolbar-width-sync';
import { nowMilliseconds } from '@app/domain/date-time';
import {
  KEYS_DELETE_TASK,
  KEYS_MARK_ACTIVE,
  KEYS_MARK_FINISHED,
  KEYS_RENAME,
  KEYS_START_STOP,
} from '@app/domain/hotkeys';
import {
  Task,
  TaskState,
  filterTaskSessions,
  isTaskRunning,
  sessionDuration,
  sortSessions,
  taskDuration,
} from '@app/domain/task';
import { MapPipe } from '@app/pipes/map';
import { SessionTimePipe } from '@app/pipes/session-time';
import { TaskStateIconPipe } from '@app/pipes/task-state-icon';
import { RoutedDialogs } from '@app/providers/routed-dialogs';
import { AppStore } from '@app/providers/state';
import { TaskStateChanger } from '@app/providers/task-state-changer';
import { optionalDate } from '@app/utils/date';
import { injectHotkeys } from '@tanstack/angular-hotkeys';
import { ButtonSessionActionsComponent } from './button-session-actions/button-session-actions';

@Component({
  selector: 'screen-task',
  templateUrl: './screen-task.html',
  styleUrls: ['./screen-task.scss'],
  imports: [
    TaskStateIconPipe,
    MatToolbarModule,
    MatIcon,
    MatTooltip,
    ButtonTaskActionsComponent,
    ButtonSessionActionsComponent,
    MapPipe,
    CdkDrag,
    CdkDropList,
    SessionTimePipe,
    RouterLink,
    MatIconButton,
    MatFabButton,
    ScrollingModule,
    MatTableModule,
    DurationComponent,
    ToolbarWidthSyncDirective,
  ],
})
export default class ScreenTaskComponent {
  private store = inject(AppStore);
  private taskStateChanger = inject(TaskStateChanger);
  private routedDialogs = inject(RoutedDialogs);

  // Route inputs
  public readonly taskId = input<string>();
  public readonly from = input(undefined, { transform: optionalDate });
  public readonly to = input(undefined, { transform: optionalDate });

  private currentTask = computed(() => {
    const taskId = this.taskId();
    if (!taskId) return undefined;
    const task = this.store.tasks().get(taskId);
    if (!task) return undefined;
    return filterTaskSessions(task, { from: this.from(), to: this.to() });
  });

  private taskIsInProgress = computed(() => isTaskRunning(this.currentTask()));
  viewport = viewChild(CdkVirtualScrollViewport);
  private taskDuration = taskDuration;
  private sessionDuration = sessionDuration;
  private sortSessions = sortSessions;
  private trackSession = (_: number, session: Task['sessions'][number]) =>
    `${session.start}-${session.end ?? 'running'}`;

  private displayedColumns = ['start', 'end', 'duration', 'action'];

  constructor() {
    injectHotkeys([
      {
        hotkey: KEYS_START_STOP,
        callback: () => {
          const task = this.currentTask();
          const inProgress = this.taskIsInProgress();
          if (!task) return;
          if (inProgress) {
            this.stop(task.id);
          } else {
            this.start(task.id);
          }
        },
        // A held key toggles the task on every repeat, which leaves sessions of a few milliseconds
        options: { requireReset: true, meta: { name: 'Start/stop task', group: 'Open task' } },
      },
      {
        hotkey: KEYS_MARK_FINISHED,
        callback: () => {
          const task = this.currentTask();
          if (task) this.taskStateChanger.change(task, TaskState.finished);
        },
        options: { meta: { name: 'Mark as finished', group: 'Open task' } },
      },
      {
        hotkey: KEYS_MARK_ACTIVE,
        callback: () => {
          const task = this.currentTask();
          if (task) this.store.updateTaskState(task.id, TaskState.active);
        },
        options: { meta: { name: 'Mark as active', group: 'Open task' } },
      },
      {
        hotkey: KEYS_RENAME,
        callback: () => {
          const task = this.currentTask();
          if (task) this.routedDialogs.navigate(['tasks', task.id, 'rename']);
        },
        // TanStack lets function keys fire in a text field by default; F2 must not
        options: { ignoreInputs: true, meta: { name: 'Rename task', group: 'Open task' } },
      },
      {
        hotkey: KEYS_DELETE_TASK,
        callback: () => {
          const task = this.currentTask();
          if (task) this.store.deleteTask(task.id);
        },
        options: { meta: { name: 'Delete task', group: 'Open task' } },
      },
    ]);
    effect(() => {
      this.taskId();
      this.viewport()?.scrollToIndex(0);
    });
  }
  private start(taskId: string) {
    this.store.startTask(taskId, nowMilliseconds());
  }
  private stop(taskId: string) {
    this.store.stopTask(taskId, nowMilliseconds());
  }
}
