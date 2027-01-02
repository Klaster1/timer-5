import { inject } from '@angular/core';
import { ActivatedRouteSnapshot, CanActivateFn, createUrlTreeFromSnapshot } from '@angular/router';
import { DIALOG_OUTLET_NAME } from '@app/providers/routed-dialogs';
import { AppStore } from '@app/providers/state';
import { getAllChildren } from '@app/utils/router';

export const taskExistsGuard: CanActivateFn = (next: ActivatedRouteSnapshot) => {
  const store = inject(AppStore);
  const taskId = next.params['taskId'];
  if (store.tasks().has(taskId)) return true;
  // The list URL keeps the dialog: the navigation that runs this guard can be the one that opens it.
  const listUrl = createUrlTreeFromSnapshot(next, ['..'], next.queryParams);
  // A dialog of the missing task, such as "Rename", would open empty.
  const isTaskDialog = getAllChildren(next.root).some((route) => route !== next && route.params['taskId'] === taskId);
  if (isTaskDialog) delete listUrl.root.children[DIALOG_OUTLET_NAME];
  return listUrl;
};
