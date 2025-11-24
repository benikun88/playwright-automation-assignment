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
   * Search for a product and wait for results
   */
  async searchProduct(searchTerm: string): Promise<void> {
    const searchInput = this.page.getByPlaceholder('Search products…');
    await searchInput.click();
    await searchInput.fill(searchTerm);
    await this.page.getByRole('button', { name: 'Search' }).click();
    
    // Wait for search results to load (either product found or out of stock message)
    await Promise.race([
      this.page.getByRole('button', { name: 'Add to cart' }).waitFor({ state: 'visible' }).catch(() => {}),
      this.page.getByText('Out of stock').waitFor({ state: 'visible' }).catch(() => {}),
      this.page.getByRole('heading', { level: 1 }).waitFor({ state: 'visible' }).catch(() => {})
    ]);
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

