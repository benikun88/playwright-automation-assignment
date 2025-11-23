import { Page } from '@playwright/test';
import { BasePage } from './BasePage';

/**
 * Product Page Object Model
 * Handles interactions with product detail pages
 */
export class ProductPage extends BasePage {
  constructor(page: Page) {
    super(page);
  }

  /**
   * Navigate to a product page
   */
  async navigateToProduct(productUrl?: string): Promise<void> {
    if (productUrl) {
      await this.goto(productUrl);
    }
    await this.waitForPageLoad();
  }

  /**
   * Set product quantity
   */
  async setQuantity(quantity: number): Promise<void> {
    const quantityInput = this.page.getByRole('spinbutton', { name: 'Product quantity' });
    await quantityInput.click();
    await quantityInput.fill(quantity.toString());
  }

  /**
   * Add product to cart
   */
  async addToCart(): Promise<void> {
    await this.page.getByRole('button', { name: 'Add to cart' }).click();
    await this.wait(2000); // Wait for cart to update
  }

  /**
   * Click View cart link
   */
  async viewCart(): Promise<void> {
    await this.page.getByRole('link', { name: 'View cart' }).click();
    await this.waitForPageLoad();
  }

  /**
   * Check if product is out of stock
   */
  async isOutOfStock(): Promise<boolean> {
    const outOfStockText = this.page.getByText('Out of stock');
    const isVisible = await outOfStockText.isVisible({ timeout: 2000 }).catch(() => false);
    
    if (isVisible) {
      return true;
    }
    
    // Check if Add to Cart button is disabled
    const addToCartButton = this.page.getByRole('button', { name: 'Add to cart' });
    const isDisabled = await addToCartButton.isDisabled().catch(() => false);
    return isDisabled;
  }

  /**
   * Get product title
   */
  async getProductTitle(): Promise<string> {
    const title = this.page.locator('h1').first();
    return await title.textContent() || '';
  }

  /**
   * Get product price
   */
  async getProductPrice(): Promise<string> {
    const price = this.page.locator('.price, .woocommerce-Price-amount, .product-price').first();
    return await price.textContent() || '';
  }

  /**
   * Check if Add to Cart button is disabled
   */
  async isAddToCartDisabled(): Promise<boolean> {
    const addToCartButton = this.page.getByRole('button', { name: 'Add to cart' });
    return await addToCartButton.isDisabled().catch(() => false);
  }
}

