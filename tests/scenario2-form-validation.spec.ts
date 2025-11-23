import { test, expect } from '@playwright/test';
import { HomePage } from '../pages/HomePage';
import { ProductPage } from '../pages/ProductPage';
import { CartPage } from '../pages/CartPage';
import { CheckoutPage } from '../pages/CheckoutPage';
import { TestData } from '../data/test-data';

/**
 * Scenario 2: Checkout Form Validation & Data Persistence
 * 
 * Test flow:
 * 1. Add product to cart, go to checkout
 * 2. Submit with invalid/missing fields; assert error messages
 * 3. Assert other field values persist
 * 4. Fix data and resubmit—assert validation passes, flow advances
 */
test.use({ browserName: 'chromium' });

test('Checkout Form Validation and Data Persistence', async ({ page }) => {
  // Initialize page objects
  const homePage = new HomePage(page);
  const productPage = new ProductPage(page);
  const cartPage = new CartPage(page);
  const checkoutPage = new CheckoutPage(page);

  // 1. Navigate to homepage and add product to cart
  await homePage.navigate();
  await expect(page.getByRole('navigation', { name: 'Site Navigation' })).toBeVisible();

  await homePage.clickShopNow();
  await expect(page.getByRole('navigation', { name: 'Site Navigation' })).toBeVisible();

  await homePage.searchProduct(TestData.products.inStock.name);
  await expect(page.getByRole('navigation', { name: 'Site Navigation' })).toBeVisible();

  await productPage.addToCart();
  await expect(page.getByRole('navigation', { name: 'Site Navigation' })).toBeVisible();

  await productPage.viewCart();
  await expect(page.getByRole('navigation', { name: 'Site Navigation' })).toBeVisible();

  await cartPage.goToCheckout();
  await expect(page.getByRole('navigation', { name: 'Site Navigation' })).toBeVisible();

  // 2. Fill form fields (but leave email empty to trigger validation error)
  await checkoutPage.fillFirstName(TestData.user.firstName);
  await checkoutPage.fillLastName(TestData.user.lastName);
  await checkoutPage.fillAddress(TestData.user.address);
  await checkoutPage.fillPostcode(TestData.user.postcode);
  await checkoutPage.fillCity(TestData.user.city);
  await checkoutPage.fillPhone(TestData.user.phone);

  // 3. Submit with missing email to trigger validation error
  await checkoutPage.placeOrder();

  // 4. Validate error message is displayed
  await checkoutPage.verifyErrorMessage(TestData.errors.emailRequired);

  // 5. Validate that entered values persist in other fields
  expect(await checkoutPage.getFieldValue('firstName')).toBe(TestData.user.firstName);
  expect(await checkoutPage.getFieldValue('lastName')).toBe(TestData.user.lastName);
  expect(await checkoutPage.getFieldValue('address')).toBe(TestData.user.address);
  expect(await checkoutPage.getFieldValue('postcode')).toBe(TestData.user.postcode);
  expect(await checkoutPage.getFieldValue('city')).toBe(TestData.user.city);
  expect(await checkoutPage.getFieldValue('phone')).toBe(TestData.user.phone);

  // 6. Verify country selector is visible
  await checkoutPage.clickCountrySelector();
  await checkoutPage.verifyOptionVisible(TestData.checkout.countryOption);

  // 7. Fix the missing email field
  await checkoutPage.fillEmail(TestData.user.email);

  // 8. Resubmit with valid data
  await checkoutPage.placeOrder();

  // 9. Assert validation passes and next step loads (alert/confirmation appears)
  await checkoutPage.verifyAlertVisible();
});
