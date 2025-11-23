import { Page } from '@playwright/test';
import { BasePage } from './BasePage';

/**
 * Home Page Object Model
 * Handles interactions with the homepage
 */
export class HomePage extends BasePage {
  constructor(page: Page) {
    super(page);
  }

  /**
   * Navigate to homepage
   */
  async navigate(): Promise<void> {
    await this.goto();
    await this.waitForPageLoad();
  }

  /**
   * Click on Shop Now button
   */
  async clickShopNow(): Promise<void> {
    await this.page.getByRole('button', { name: 'Shop Now' }).first().click();
    await this.waitForPageLoad();
  }

  /**
   * Search for a product
   */
  async searchProduct(searchTerm: string): Promise<void> {
    await this.page.getByPlaceholder('Search products…').click();
    await this.page.getByPlaceholder('Search products…').fill(searchTerm);
    await this.page.getByRole('button', { name: 'Search' }).click();
    await this.waitForPageLoad();
  }

  /**
   * Click on Cart link
   */
  async goToCart(): Promise<void> {
    const cartLink = this.page.getByRole('link', { name: /cart/i }).first();
    await cartLink.click();
    await this.waitForPageLoad();
  }
}

