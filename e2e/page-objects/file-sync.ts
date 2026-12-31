import type { Locator, Page } from '@playwright/test';

export class FileSync {
  public constructor(private readonly page: Page) {}

  public status(): Locator {
    return this.page.getByTestId('file-sync__status');
  }

  public buttonSetUp(): Locator {
    return this.page.getByTestId('file-sync__button-set-up');
  }

  public buttonReconnect(): Locator {
    return this.page.getByTestId('file-sync__button-reconnect');
  }

  public buttonResolve(): Locator {
    return this.page.getByTestId('file-sync__button-resolve');
  }

  public buttonStop(): Locator {
    return this.page.getByTestId('file-sync__button-stop');
  }

  public setupDialog(): Locator {
    return this.page.getByTestId('dialog-file-sync-setup__content');
  }

  public buttonNewFile(): Locator {
    return this.page.getByTestId('dialog-file-sync-setup__button-new');
  }

  public buttonExistingFile(): Locator {
    return this.page.getByTestId('dialog-file-sync-setup__button-existing');
  }

  public conflictDialog(): Locator {
    return this.page.getByTestId('dialog-file-sync-conflict__content');
  }

  public conflictCopy(side: 'file' | 'browser'): Locator {
    return this.page.getByTestId('dialog-file-sync-conflict__copy').nth(side === 'file' ? 0 : 1);
  }

  public buttonKeep(side: 'file' | 'browser'): Locator {
    return this.page.getByTestId(`dialog-file-sync-conflict__button-${side}`);
  }

  public buttonDecideLater(): Locator {
    return this.page.getByTestId('dialog-file-sync-conflict__button-dismiss');
  }

  public importDialog(): Locator {
    return this.page.getByTestId('dialog-file-sync-import__content');
  }

  public buttonConfirmImport(): Locator {
    return this.page.getByTestId('dialog-file-sync-import__button-submit');
  }

  public buttonCancelImport(): Locator {
    return this.page.getByTestId('dialog-file-sync-import__button-dismiss');
  }
}
