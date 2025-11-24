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
   * Add product to cart and wait for confirmation
   */
  async addToCart(): Promise<void> {
    const addToCartButton = this.page.getByRole('button', { name: 'Add to cart' }).first();
    await addToCartButton.click();
    
    // Wait for "View cart" link to appear, indicating cart was updated
    const viewCartLink = this.page.getByRole('link', { name: 'View cart' });
    await viewCartLink.waitFor({ state: 'visible' }).catch(() => {
      // Fallback: if View cart doesn't appear, wait for button to be enabled/visible again
      return addToCartButton.waitFor({ state: 'visible' });
    });
  }

  /**
   * Click View cart link and wait for cart page to load
   */
  async viewCart(): Promise<void> {
    const viewCartLink = this.page.getByRole('link', { name: 'View cart' }).first();
    await viewCartLink.click();
    
    // Wait for cart page indicator (checkout button or empty cart message)
    await Promise.race([
      this.page.getByRole('link', { name: 'Proceed to checkout' }).waitFor({ state: 'visible' }).catch(() => {}),
      this.page.getByText('Your cart is currently empty.').waitFor({ state: 'visible' }).catch(() => {})
    ]);
  }

  /**
   * Check if product is out of stock
   * Waits for product page to fully load before checking
   */
  async isOutOfStock(): Promise<boolean> {
    // Wait for product page to load (either out of stock message or add to cart button)
    const outOfStockText = this.page.getByText('Out of stock');
    const addToCartButton = this.page.getByRole('button', { name: 'Add to cart' }).first();
    
    // Wait for either element to be visible (indicates page loaded)
    await Promise.race([
      outOfStockText.waitFor({ state: 'visible' }).catch(() => {}),
      addToCartButton.waitFor({ state: 'visible' }).catch(() => {})
    ]);
    
    // Check if out of stock message is visible
    const isOutOfStockVisible = await outOfStockText.isVisible().catch(() => false);
    if (isOutOfStockVisible) {
      return true;
    }
    
    // Check if Add to Cart button is disabled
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

