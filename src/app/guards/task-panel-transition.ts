import { afterNextRender, inject, Injector } from '@angular/core';
import {
  ActivatedRouteSnapshot,
  CanActivateFn,
  CanDeactivateFn,
  PRIMARY_OUTLET,
  Router,
  RouterStateSnapshot,
} from '@angular/router';

const openTaskId = (route: ActivatedRouteSnapshot): string | null => {
  const child = route.children.find((c) => c.outlet === PRIMARY_OUTLET);
  return child ? openTaskId(child) : route.paramMap.get('taskId');
};

// The router's withViewTransitions starts a view transition on every navigation, filter edits and dialogs included.
// Its dev build logs an AbortError for each one that onViewTransitionCreated skips. These guards start a transition
// only when a task opens or closes. The animation itself is in styles.scss.
const animateTaskPanel = (from: RouterStateSnapshot, to: RouterStateSnapshot): Promise<true> | true => {
  const router = inject(Router);
  const injector = inject(Injector);
  const opensOrClosesTask = !openTaskId(from.root) !== !openTaskId(to.root);
  if (
    !router.navigated ||
    !opensOrClosesTask ||
    !document.startViewTransition ||
    matchMedia('(prefers-reduced-motion: reduce)').matches
  ) {
    return true;
  }
  return new Promise((resolve) => {
    const transition = document.startViewTransition(() => {
      // The browser has captured the old page. The navigation now goes on and changes the DOM.
      resolve(true);
      return new Promise<void>((rendered) => afterNextRender({ read: () => setTimeout(rendered) }, { injector }));
    });
    // A newer transition skips this one when a task opens and closes quickly. Nothing is left to clean up then.
    transition.ready.catch(() => {});
  });
};

export const animateTaskPanelOpening: CanActivateFn = (_, state) =>
  animateTaskPanel(inject(Router).routerState.snapshot, state);

export const animateTaskPanelClosing: CanDeactivateFn<unknown> = (_, __, current, next) =>
  animateTaskPanel(current, next);
