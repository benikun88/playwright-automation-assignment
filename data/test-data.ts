/**
 * Test Data
 * Centralized test data for all test scenarios
 */

export const TestData = {
  // Product data
  products: {
    inStock: {
      name: 'ATID Black Shoes',
      quantity: 2,
      expectedPrice: '61.00 ₪',
    },
    outOfStock: {
      name: 'ATID red shoes',
    },
  },

  // User/billing data
  user: {
    firstName: 'beni',
    lastName: 'kun',
    email: 'benikun88@gmail.com',
    phone: '+972523485067',
    address: 'hamoraim 10',
    city: 'Yavne',
    postcode: '1234',
  },

  // Shipping methods
  shipping: {
    express: 'Delivery Express (1 - 3 days',
    registered: 'Registered Mail (5 - 8 days',
  },

  // Checkout form elements
  checkout: {
    heading: 'Ship to a different address?',
    countryOption: 'Afghanistan',
    cartLinkText: '₪ 2',
  },

  // Error messages
  errors: {
    emailRequired: 'Billing Email address is a',
  },

  // Messages
  messages: {
    outOfStock: 'Out of stock',
    emptyCart: 'Your cart is currently empty.',
  },
};

