import { ActivatedRouteSnapshot, PRIMARY_OUTLET, ViewTransitionInfo } from '@angular/router';

const openTaskId = (route: ActivatedRouteSnapshot): string | null => {
  const child = route.children.find((c) => c.outlet === PRIMARY_OUTLET);
  return child ? openTaskId(child) : route.paramMap.get('taskId');
};

// The router starts a view transition on every navigation, filter edits and dialogs included.
// Only opening and closing a task animate. The animation itself is in styles.scss.
export const animateTaskPanelOnly = ({ transition, from, to }: ViewTransitionInfo): void => {
  const opensOrClosesTask = !openTaskId(from) !== !openTaskId(to);
  if (!opensOrClosesTask || matchMedia('(prefers-reduced-motion: reduce)').matches) transition.skipTransition();
};
