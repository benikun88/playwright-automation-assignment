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
   */
  async waitForPageLoad(): Promise<void> {
    await this.page.waitForLoadState('networkidle');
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
   * Wait for a specific amount of time
   */
  async wait(timeout: number): Promise<void> {
    await this.page.waitForTimeout(timeout);
  }
}

