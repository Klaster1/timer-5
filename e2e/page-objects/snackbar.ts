import type { Locator, Page } from '@playwright/test';

export class Snackbar {
  public constructor(private readonly page: Page) {}

  public root(): Locator {
    return this.page.locator('mat-snack-bar-container');
  }

  public buttonAction(): Locator {
    return this.root().getByRole('button');
  }
}
