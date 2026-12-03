import { inject, Service } from '@angular/core';
import { MatSnackBar } from '@angular/material/snack-bar';
import { getTaskRunningSession, Task, TaskState } from '@app/domain/task';
import { TaskStatePipe } from '@app/pipes/task-state';
import { AppStore } from '@app/providers/state';

const UNDO_DURATION_MS = 6000;

@Service()
export class TaskStateChanger {
  private readonly store = inject(AppStore);
  private readonly snackbar = inject(MatSnackBar);

  change(task: Task, state: TaskState): void {
    const runningSession = getTaskRunningSession(task);
    const previousState = task.state;
    this.store.updateTaskState(task.id, state);
    if (!runningSession || state === TaskState.active) return;
    const label = new TaskStatePipe().transform(state);
    this.snackbar
      .open(`Stopped “${task.name}” and moved it to ${label}`, 'Undo', { duration: UNDO_DURATION_MS })
      .onAction()
      .subscribe(() => this.store.reopenTask(task.id, previousState, runningSession.start));
  }
}
