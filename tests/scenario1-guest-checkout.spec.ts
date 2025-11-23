import { test, expect } from '@playwright/test';
import { HomePage } from '../pages/HomePage';
import { ProductPage } from '../pages/ProductPage';
import { CartPage } from '../pages/CartPage';
import { CheckoutPage } from '../pages/CheckoutPage';
import { TestData } from '../data/test-data';

/**
 * Scenario 1: Guest Checkout Journey (Cart, Checkout UX)
 * 
 * Test flow:
 * 1. Open homepage; find any in-stock product
 * 2. Set quantity = 2 if variants exist
 * 3. Add to cart; validate subtotal/shipping options
 * 4. Change shipping method
 * 5. Go to checkout; validate form (name, email, address)
 * 6. Fill all fields, but don't perform payment
 * 7. Return to cart, clear it, and assert cart is empty
 */
test.use({ browserName: 'chromium' });

test('Guest Checkout Journey', async ({ page }) => {
  // Initialize page objects
  const homePage = new HomePage(page);
  const productPage = new ProductPage(page);
  const cartPage = new CartPage(page);
  const checkoutPage = new CheckoutPage(page);

  // 1. Navigate to homepage
  await homePage.navigate();

  // 2. Click Shop Now and search for product
  await homePage.clickShopNow();
  await homePage.searchProduct(TestData.products.inStock.name);

  // 3. Set quantity and add to cart
  await productPage.setQuantity(TestData.products.inStock.quantity);
  await productPage.addToCart();
  await productPage.viewCart();

  // 4. Validate cart and change shipping methods
  await cartPage.verifyPriceVisible(TestData.products.inStock.expectedPrice);
  await cartPage.selectShippingMethod(TestData.shipping.express);
  await cartPage.selectShippingMethod(TestData.shipping.registered);

  // 5. Go to checkout and fill form
  await cartPage.goToCheckout();
  await checkoutPage.validateFormFieldsVisible();

  await checkoutPage.fillFirstName(TestData.user.firstName);
  await checkoutPage.fillLastName(TestData.user.lastName);
  await checkoutPage.fillAddress(TestData.user.address);
  await checkoutPage.fillPostcode(TestData.user.postcode);
  await checkoutPage.fillCity(TestData.user.city);
  await checkoutPage.fillPhone(TestData.user.phone);
  await checkoutPage.clickHeading(TestData.checkout.heading);
  await checkoutPage.fillEmail(TestData.user.email);

  // 6. Return to cart
  await cartPage.clickCartLink(TestData.checkout.cartLinkText);

  // 7. Remove item and verify cart is empty
  await cartPage.removeItemByProductName(TestData.products.inStock.name);
  await cartPage.verifyEmptyCart();

  // Navigate to cart page to verify it's empty
  await cartPage.navigate();
  await cartPage.verifyEmptyCart();
});
