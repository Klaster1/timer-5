import { ErrorHandler, Injector, inject } from '@angular/core';
import { MatSnackBar } from '@angular/material/snack-bar';

const MAX_MESSAGE_LENGTH = 150;
const TOAST_DURATION_MS = 15_000;
const NEW_ISSUE_URL = 'https://github.com/Klaster1/timer-5/issues/new';
// GitHub answers a link that is too long with "414 URI Too Long"
const MAX_DETAILS_LENGTH = 2000;

/** The error's message without its stack trace or the folders of its URLs, cut short. */
const summary = (error: unknown): string => {
  const message = String((error as { message?: unknown } | null)?.message ?? error);
  const text = (message.split(/\n\s*at /, 1)[0] ?? '').replace(/https?:\/\/\S*\//g, '').replace(/\s+/g, ' ');
  return text.length > MAX_MESSAGE_LENGTH ? `${text.slice(0, MAX_MESSAGE_LENGTH)}…` : text;
};

/** A GitHub "new issue" link with the error filled in. The user reads the text before they send it. */
const reportUrl = (error: unknown): string => {
  // Angular wraps the error of a computed, and the wrapper's stack does not show where it started
  const cause = (error as { cause?: unknown } | null)?.cause;
  const root = (cause instanceof Error ? cause : error) as Partial<Error> | null;
  const message = String(root?.message ?? root);
  const stack = root?.stack ?? '';
  // Chrome puts the message in the stack, Safari and Firefox don't
  const details = stack.includes(message) ? stack : `${message}\n${stack}`;
  const body = [
    '**What were you doing when this appeared?**',
    '',
    '',
    '**Error**',
    '```',
    details.slice(0, MAX_DETAILS_LENGTH),
    '```',
    '',
    `**Browser:** ${navigator.userAgent}`,
  ].join('\n');
  return `${NEW_ISSUE_URL}?${new URLSearchParams({ title: summary(error), body })}`;
};

export class ToastErrorHandler extends ErrorHandler {
  private readonly injector = inject(Injector);
  private toastOpen = false;

  override handleError(error: unknown): void {
    super.handleError(error); // Logs the whole error to the console
    const message = summary(error);
    // The browser reports this when a ResizeObserver callback resizes something. It delivers the rest a frame later.
    if (message.startsWith('ResizeObserver loop')) return;
    // A broken computed throws on every read, so the first error stays on screen.
    if (this.toastOpen) return;
    this.toastOpen = true;
    const toast = this.injector
      .get(MatSnackBar)
      .open(message, 'Report issue', { duration: TOAST_DURATION_MS, panelClass: 'error-toast' });
    toast.onAction().subscribe(() => window.open(reportUrl(error), '_blank', 'noopener'));
    toast.afterDismissed().subscribe(() => (this.toastOpen = false));
  }
}

/** For a failure before the app runs, when there is no snackbar yet. */
export const showStartupError = (error: unknown): never => {
  const message = document.createElement('p');
  message.className = 'startup-error';
  message.role = 'alert';
  const report = document.createElement('a');
  report.href = reportUrl(error);
  report.target = '_blank';
  report.rel = 'noopener';
  report.textContent = 'Report issue';
  message.append(`The app failed to start: ${summary(error)} `, report);
  document.body.append(message);
  throw error;
};
