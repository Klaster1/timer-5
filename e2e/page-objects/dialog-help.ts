import type { Locator, Page } from '@playwright/test';

const ROOT = 'dialog-help';

export class DialogHelp {
  public constructor(private readonly page: Page) {}

  public dialog(): Locator {
    return this.page.locator(ROOT);
  }

  public tab(name: 'Search' | 'Keyboard shortcuts'): Locator {
    return this.page.locator(ROOT).getByRole('tab', { name });
  }

  public searchHelp(): Locator {
    return this.page.locator(`${ROOT} [data-e2e="search-help"]`);
  }

  public descriptions(): Locator {
    return this.page.locator(`${ROOT} [data-e2e="dialog-help__shortcut-name"]`);
  }

  public buttonDismiss(): Locator {
    return this.page.locator(`${ROOT} button`).filter({ hasText: 'Close' });
  }
}
