import { provideHttpClient } from '@angular/common/http';
import {
  APP_INITIALIZER,
  DestroyRef,
  ErrorHandler,
  enableProdMode,
  inject,
  isDevMode,
  provideBrowserGlobalErrorListeners,
  provideExperimentalWebMcpTools,
  provideZonelessChangeDetection,
} from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { MAT_DIALOG_DEFAULT_OPTIONS, MatDialogConfig } from '@angular/material/dialog';
import { MatIconRegistry } from '@angular/material/icon';
import { MatSnackBar } from '@angular/material/snack-bar';
import { MAT_TOOLTIP_DEFAULT_OPTIONS, MatTooltipDefaultOptions } from '@angular/material/tooltip';
import { DomSanitizer, bootstrapApplication } from '@angular/platform-browser';
import { provideRouter, withComponentInputBinding } from '@angular/router';
import { SwUpdate, provideServiceWorker } from '@angular/service-worker';
import { AppComponent } from '@app/app';
import { toMilliseconds } from '@app/domain/date-time';
import { gameStateGuard } from '@app/guards/game-state';
import { taskExistsGuard } from '@app/guards/task-exists';
import { animateTaskPanelClosing, animateTaskPanelOpening } from '@app/guards/task-panel-transition';
import { ICONS } from '@app/icons/icons';
import { ToastErrorHandler, showStartupError } from '@app/providers/error-handler';
import { provideDialogRoutes } from '@app/providers/routed-dialogs';
import { webMcpTools } from '@app/providers/webmcp-tools';
import { interval } from 'rxjs';
import ScreenTaskComponent from './app/screen-task/screen-task';
import ScreenTasksComponent from './app/screen-tasks/screen-tasks';
import { environment } from './environments/environment';

if (environment.production) {
  enableProdMode();
}

// Safari before 27.3 has no Temporal.
// TODO: on 2029-06-14, check whether to remove this line, temporal-polyfill and its e2e test.
// Temporal is then 30 months in every major browser, which is Baseline "widely available".
if (!('Temporal' in globalThis)) await import('temporal-polyfill/global').catch(showStartupError);

bootstrapApplication(AppComponent, {
  providers: [
    provideZonelessChangeDetection(),
    provideBrowserGlobalErrorListeners(),
    { provide: ErrorHandler, useClass: ToastErrorHandler },
    provideExperimentalWebMcpTools(webMcpTools),
    provideRouter(
      [
        { path: '', redirectTo: 'active', pathMatch: 'full' },
        {
          path: ':state',
          component: ScreenTasksComponent,
          canActivate: [gameStateGuard],
          children: [
            {
              path: ':taskId',
              component: ScreenTaskComponent,
              canActivate: [taskExistsGuard, animateTaskPanelOpening],
              canDeactivate: [animateTaskPanelClosing],
              runGuardsAndResolvers: 'always',
            },
          ],
        },
      ],
      withComponentInputBinding(),
    ),
    provideDialogRoutes([
      {
        path: 'tasks',
        children: [
          {
            path: 'create',
            loadComponent: () => import('./app/dialog-create-task/dialog-create-task'),
          },
          {
            path: ':taskId',
            children: [
              {
                path: 'rename',
                loadComponent: () => import('./app/dialog-rename-task/dialog-rename-task'),
              },
              {
                path: 'sessions/:sessionIndex',
                children: [
                  {
                    path: 'split',
                    loadComponent: () => import('./app/dialog-split-session/dialog-split-session'),
                  },
                  {
                    path: 'edit',
                    loadComponent: () => import('./app/dialog-edit-session/dialog-edit-session'),
                  },
                ],
              },
            ],
          },
        ],
      },
      {
        path: 'help',
        loadComponent: () => import('./app/dialog-help/dialog-help'),
      },
      {
        path: 'help/:tab',
        loadComponent: () => import('./app/dialog-help/dialog-help'),
      },
    ]),
    {
      provide: MAT_DIALOG_DEFAULT_OPTIONS,
      useFactory(): MatDialogConfig<any> {
        return { width: '600px', autoFocus: true };
      },
    },
    {
      provide: MAT_TOOLTIP_DEFAULT_OPTIONS,
      useValue: { disableTooltipInteractivity: true } as MatTooltipDefaultOptions,
    },
    provideServiceWorker('ngsw-worker.js', {
      enabled: !isDevMode(),
      registrationStrategy: 'registerWhenStable:30000',
    }),
    provideHttpClient(),
    {
      provide: APP_INITIALIZER,
      multi: true,
      useFactory: () => {
        const sw = inject(SwUpdate);
        const destroyRef = inject(DestroyRef);
        const snackbar = inject(MatSnackBar);
        return () => {
          if (!sw.isEnabled) return;

          interval(toMilliseconds(60))
            .pipe(takeUntilDestroyed(destroyRef))
            .subscribe(() => sw.checkForUpdate());
          sw.versionUpdates.pipe(takeUntilDestroyed(destroyRef)).subscribe((evt) => {
            if (evt.type === 'VERSION_READY') {
              snackbar
                .open('New version available', 'Reload')
                .onAction()
                .subscribe(() => {
                  location.reload();
                });
            }
          });
        };
      },
    },
    {
      provide: APP_INITIALIZER,
      multi: true,
      useFactory: () => {
        const iconRegistry = inject(MatIconRegistry);
        const sanitizer = inject(DomSanitizer);
        return () => {
          for (const [name, svg] of Object.entries(ICONS)) {
            iconRegistry.addSvgIconLiteral(name, sanitizer.bypassSecurityTrustHtml(svg));
          }
        };
      },
    },
  ],
}).catch(showStartupError);
