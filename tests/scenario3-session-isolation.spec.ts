import { test, expect } from '@playwright/test';
import { HomePage } from '../pages/HomePage';
import { ProductPage } from '../pages/ProductPage';
import { CartPage } from '../pages/CartPage';
import { TestData } from '../data/test-data';

/**
 * Scenario 3: Out-of-Stock Behavior & Session Isolation
 * 
 * Test 1: Out-of-Stock Product Validation
 * - Navigate to out-of-stock product (e.g., ATID Red Shoes)
 * - Validate "Add to cart" button is disabled or error message appears
 * 
 * Test 2: Session Isolation
 * - Open two browser contexts (A + B)
 * - In A, add an in-stock product to cart
 * - In B, add the same product to cart
 * - Validate each context's cart count and totals are independent
 * - In A, remove the item; ensure B's cart is unchanged
 */
test.use({ browserName: 'chromium' });

test('Out-of-Stock Product Validation', async ({ page }) => {
  // Initialize page objects
  const homePage = new HomePage(page);
  const productPage = new ProductPage(page);

  // Navigate to homepage and search for out-of-stock product
  await homePage.navigate();
  await expect(page.getByRole('navigation', { name: 'Site Navigation' })).toBeVisible();

  await homePage.clickShopNow();
  await expect(page.getByRole('navigation', { name: 'Site Navigation' })).toBeVisible();

  // Search product - method now waits for results to load
  await homePage.searchProduct(TestData.products.outOfStock.name);
  await expect(page.getByRole('navigation', { name: 'Site Navigation' })).toBeVisible();

  // Validate out-of-stock message appears (using auto-waiting, no explicit timeout)
  await expect(page.getByText(TestData.messages.outOfStock)).toBeVisible();

  // Validate that "Add to cart" button is disabled or not available for out-of-stock product
  // isOutOfStock() now waits for page to load before checking
  const isOutOfStock = await productPage.isOutOfStock();
  expect(isOutOfStock).toBeTruthy();
});

test('Session Isolation - Cart Independence', async ({ browser }) => {
  // Create two separate browser contexts for session isolation
  const contextA = await browser.newContext();
  const contextB = await browser.newContext();

  const pageA = await contextA.newPage();
  const pageB = await contextB.newPage();

  try {
    // Initialize page objects for context B
    const homePageB = new HomePage(pageB);
    const productPageB = new ProductPage(pageB);
    const cartPageB = new CartPage(pageB);

    // 1. Add in-stock product to cart in context B
    // All methods now use conditional waits instead of explicit timeouts
    await homePageB.navigate();
    await expect(pageB.getByRole('navigation', { name: 'Site Navigation' })).toBeVisible();

    await homePageB.clickShopNow();
    await expect(pageB.getByRole('navigation', { name: 'Site Navigation' })).toBeVisible();

    await homePageB.searchProduct(TestData.products.inStock.name);
    await expect(pageB.getByRole('navigation', { name: 'Site Navigation' })).toBeVisible();

    // addToCart() now waits for cart update confirmation
    await productPageB.addToCart();
    await expect(pageB.getByRole('navigation', { name: 'Site Navigation' })).toBeVisible();

    // viewCart() now waits for cart page to load
    await productPageB.viewCart();

    // Get cart count/total for context B - check if cart has items
    const isEmptyB = await cartPageB.isEmpty();
    expect(isEmptyB).toBeFalsy(); // Cart should have items

    // Initialize page objects for context A
    const homePageA = new HomePage(pageA);
    const productPageA = new ProductPage(pageA);
    const cartPageA = new CartPage(pageA);

    // 2. Add same product to cart in context A
    await homePageA.navigate();
    await expect(pageA.getByRole('navigation', { name: 'Site Navigation' })).toBeVisible();

    await homePageA.clickShopNow();
    await expect(pageA.getByRole('navigation', { name: 'Site Navigation' })).toBeVisible();

    await homePageA.searchProduct(TestData.products.inStock.name);
    await expect(pageA.getByRole('navigation', { name: 'Site Navigation' })).toBeVisible();

    // addToCart() now waits for cart update confirmation
    await productPageA.addToCart();
    await expect(pageA.getByRole('navigation', { name: 'Site Navigation' })).toBeVisible();

    // viewCart() now waits for cart page to load
    await productPageA.viewCart();

    // Get cart count/total for context A - check if cart has items
    const isEmptyA = await cartPageA.isEmpty();
    expect(isEmptyA).toBeFalsy(); // Cart should have items

    // 3. Validate carts are independent - both should have items
    expect(isEmptyA).toBeFalsy();
    expect(isEmptyB).toBeFalsy();

    // 4. Remove item in context A
    // removeItemByProductName() now waits for removal to complete
    await cartPageA.removeItemByProductName(TestData.products.inStock.name);

    // Navigate to cart page to verify it's empty
    // navigate() now waits for cart page to load
    await cartPageA.navigate();

    // Assert cart is empty (uses auto-waiting)
    await cartPageA.verifyEmptyCart();

    // 5. Verify context B cart still has items (unchanged)
    await cartPageB.navigate();
    const isEmptyBAfter = await cartPageB.isEmpty();
    expect(isEmptyBAfter).toBeFalsy(); // Context B should still have items

  } finally {
    // Clean up contexts
    await contextA.close();
    await contextB.close();
  }
});
