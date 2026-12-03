import { Component, inject, input } from '@angular/core';
import { MatIconButton } from '@angular/material/button';
import { MatIcon } from '@angular/material/icon';
import { MatMenu, MatMenuContent, MatMenuItem, MatMenuTrigger } from '@angular/material/menu';
import { MatTooltip } from '@angular/material/tooltip';
import { RouterLink } from '@angular/router';
import { Task, TaskState } from '@app/domain/task';
import { TaskStatePipe } from '@app/pipes/task-state';
import { TaskStateIconPipe } from '@app/pipes/task-state-icon';
import { DialogLinkDirective } from '@app/providers/routed-dialogs';
import { AppStore } from '@app/providers/state';
import { TaskStateChanger } from '@app/providers/task-state-changer';

@Component({
  templateUrl: './button-task-actions.html',
  styleUrls: ['./button-task-actions.scss'],
  selector: 'button-task-actions',
  imports: [
    MatMenu,
    MatMenuTrigger,
    MatMenuContent,
    MatMenuItem,
    MatIconButton,
    MatIcon,
    MatTooltip,
    TaskStateIconPipe,
    TaskStatePipe,
    RouterLink,
    DialogLinkDirective,
  ],
})
export class ButtonTaskActionsComponent {
  private store = inject(AppStore);
  private taskStateChanger = inject(TaskStateChanger);
  task = input<Task>();
  private taskState = TaskState;

  private deleteTask() {
    const task = this.task();
    if (task) this.store.deleteTask(task.id);
  }
  private changeTaskState(state: TaskState) {
    const task = this.task();
    if (task) this.taskStateChanger.change(task, state);
  }
}
