import { Page } from '@playwright/test';
import { BasePage } from './BasePage';

/**
 * Cart Page Object Model
 * Handles interactions with the shopping cart page
 */
export class CartPage extends BasePage {
  constructor(page: Page) {
    super(page);
  }

  /**
   * Navigate to cart page
   */
  async navigate(): Promise<void> {
    // Try /cart-2/ first (ATID store specific), then fallback to /cart
    try {
      await this.goto('/cart-2');
      await this.waitForPageLoad();
    } catch {
      await this.goto('/cart');
      await this.waitForPageLoad();
    }
  }

  /**
   * Get number of items in cart
   */
  async getCartItemCount(): Promise<number> {
    const cartItems = this.page.locator('.cart-item, .woocommerce-cart-form__cart-item, tr.cart_item');
    return await cartItems.count();
  }

  /**
   * Check if cart is empty
   */
  async isEmpty(): Promise<boolean> {
    const emptyMessage = this.page.getByText('Your cart is currently empty.');
    return await emptyMessage.isVisible({ timeout: 2000 }).catch(() => false);
  }

  /**
   * Get subtotal amount
   */
  async getSubtotal(): Promise<string> {
    const subtotal = this.page.locator('.cart-subtotal, .subtotal, .woocommerce-cart-subtotal').first();
    if (await subtotal.isVisible({ timeout: 2000 }).catch(() => false)) {
      return await subtotal.textContent() || '';
    }
    return '';
  }

  /**
   * Get total amount
   */
  async getTotal(): Promise<string> {
    const total = this.page.locator('.order-total, .total, .woocommerce-cart-total').first();
    if (await total.isVisible({ timeout: 2000 }).catch(() => false)) {
      return await total.textContent() || '';
    }
    return '';
  }

  /**
   * Change shipping method by radio button name
   */
  async selectShippingMethod(methodName: string): Promise<void> {
    await this.page.getByRole('radio', { name: methodName }).check();
    await this.wait(1000); // Wait for shipping to update
  }

  /**
   * Go to checkout
   */
  async goToCheckout(): Promise<void> {
    await this.page.getByRole('link', { name: 'Proceed to checkout' }).click();
    await this.waitForPageLoad();
  }

  /**
   * Remove item by product name
   */
  async removeItemByProductName(productName: string): Promise<void> {
    await this.page.getByRole('cell', { name: `Remove ${productName} from` }).click();
    await this.wait(2000);
  }

  /**
   * Remove all items from cart
   */
  async clearCart(): Promise<void> {
    const removeButtons = this.page.getByRole('cell', { name: /Remove/ });
    const count = await removeButtons.count();
    
    for (let i = 0; i < count; i++) {
      const removeButton = removeButtons.first();
      if (await removeButton.isVisible({ timeout: 2000 }).catch(() => false)) {
        await removeButton.click();
        await this.wait(2000);
      }
    }
  }

  /**
   * Verify cart price is visible
   */
  async verifyPriceVisible(price: string): Promise<void> {
    const priceElement = this.page.getByText(price).first();
    await priceElement.waitFor({ state: 'visible', timeout: 10000 });
  }

  /**
   * Verify empty cart message is visible
   */
  async verifyEmptyCart(): Promise<void> {
    const emptyMessage = this.page.getByText('Your cart is currently empty.').first();
    await emptyMessage.waitFor({ state: 'visible', timeout: 10000 });
  }

  /**
   * Click on cart link (e.g., price link to return to cart)
   */
  async clickCartLink(linkText: string): Promise<void> {
    await this.page.getByRole('link', { name: linkText }).click();
    await this.waitForPageLoad();
  }
}

