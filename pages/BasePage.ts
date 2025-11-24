import { Page, Locator } from '@playwright/test';

/**
 * Base Page Object Model class
 * Contains common functionality shared across all pages
 */
export class BasePage {
  readonly page: Page;

  constructor(page: Page) {
    this.page = page;
  }

  /**
   * Navigate to a specific URL
   */
  async goto(url: string = ''): Promise<void> {
    const baseUrl = 'https://atid.store';
    const fullUrl = url ? `${baseUrl}${url}` : baseUrl;
    await this.page.goto(fullUrl);
  }

  /**
   * Wait for page to load completely
   * Uses smart waiting with fallback to avoid timeouts
   */
  async waitForPageLoad(): Promise<void> {
    await this.waitForNetworkIdle();
  }

  /**
   * Click on an element with retry logic
   */
  async clickElement(selector: Locator, timeout: number = 5000): Promise<void> {
    await selector.waitFor({ state: 'visible', timeout });
    await selector.click();
  }

  /**
   * Fill input field with text
   */
  async fillInput(selector: Locator, text: string, timeout: number = 5000): Promise<void> {
    await selector.waitFor({ state: 'visible', timeout });
    await selector.fill(text);
  }

  /**
   * Get text content of an element
   */
  async getText(selector: Locator, timeout: number = 5000): Promise<string> {
    await selector.waitFor({ state: 'visible', timeout });
    return await selector.textContent() || '';
  }

  /**
   * Check if element is visible
   */
  async isVisible(selector: Locator, timeout: number = 5000): Promise<boolean> {
    try {
      await selector.waitFor({ state: 'visible', timeout });
      return true;
    } catch {
      return false;
    }
  }

  /**
   * Wait for a specific amount of time (use sparingly, prefer conditional waits)
   */
  async wait(timeout: number): Promise<void> {
    await this.page.waitForTimeout(timeout);
  }

  /**
   * Wait for navigation to complete by waiting for specific element
   */
  async waitForNavigationComplete(selector: Locator): Promise<void> {
    await selector.waitFor({ state: 'visible' });
  }

  /**
   * Wait for element to be in a specific state (visible, hidden, attached, detached)
   */
  async waitForElementState(selector: Locator, state: 'visible' | 'hidden' | 'attached' | 'detached'): Promise<void> {
    await selector.waitFor({ state });
  }

  /**
   * Wait for network to be idle (with fallback)
   */
  async waitForNetworkIdle(timeout: number = 10000): Promise<void> {
    await this.page.waitForLoadState('networkidle', { timeout }).catch(() => {
      // Fallback: if networkidle times out, just wait for domcontentloaded
      return this.page.waitForLoadState('domcontentloaded');
    });
  }
}

