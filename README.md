# Playwright Automation Assignment

Automated e-commerce checkout flow tests using Playwright and TypeScript.

## Quick Start

### Prerequisites
- **Node.js 18+** (check with `node --version`)
- **npm** (comes with Node.js)

### Setup (3 Steps)

1. **Install Dependencies**
   ```bash
   npm install
   ```

2. **Install Playwright Browsers**
   ```bash
   npx playwright install
   ```

3. **Run Tests**
   ```bash
   npm test
   ```

That's it! You're ready to go.

---

## Running Tests

### Basic Commands

```bash
# Run all tests
npm test

# Run with visible browser
npm run test:headed

# Run in interactive UI mode
npm run test:ui

# Run in debug mode
npm run test:debug

# View test report
npm run test:report
```

### Run Specific Tests

```bash
# Run a specific test file
npx playwright test tests/scenario1-guest-checkout.spec.ts

# Run tests matching a pattern
npx playwright test scenario1

# Run only failed tests
npx playwright test --last-failed
```

### Advanced Options

```bash
# Run in headed mode (see browser)
npx playwright test --headed

# Run with specific browser
npx playwright test --project=chromium

# Run with specific workers (parallelism)
npx playwright test --workers=2

# Run with retries
npx playwright test --retries=2
```

---

## Test Scenarios

### Scenario 1: Guest Checkout Journey
**File:** `tests/scenario1-guest-checkout.spec.ts`

Complete guest checkout flow:
- Search and add product to cart
- Change shipping methods
- Fill checkout form
- Return to cart and clear it

### Scenario 2: Form Validation & Data Persistence
**File:** `tests/scenario2-form-validation.spec.ts`

Form validation testing:
- Submit with missing fields
- Verify error messages
- Verify data persistence
- Fix and resubmit

### Scenario 3: Out-of-Stock & Session Isolation
**File:** `tests/scenario3-session-isolation.spec.ts`

Two separate tests:
- **Out-of-Stock Validation**: Verify out-of-stock products can't be added
- **Session Isolation**: Verify cart independence across browser contexts

---

## Project Structure

```
playwright-automation-assignment/
├── data/
│   └── test-data.ts              # Centralized test data
├── pages/                         # Page Object Model classes
│   ├── BasePage.ts               # Base class with common functionality
│   ├── HomePage.ts               # Home page interactions
│   ├── ProductPage.ts            # Product page interactions
│   ├── CartPage.ts               # Shopping cart interactions
│   └── CheckoutPage.ts           # Checkout form interactions
├── tests/                         # Test files
│   ├── scenario1-guest-checkout.spec.ts
│   ├── scenario2-form-validation.spec.ts
│   └── scenario3-session-isolation.spec.ts
├── playwright.config.ts          # Playwright configuration
├── package.json                   # Dependencies and scripts
└── README.md                      # This file
```

---

## Configuration

### Browser Configuration
Tests run in **Chrome (Chromium)** by default. Configured in `playwright.config.ts`:

```typescript
projects: [
  {
    name: 'chromium',
    use: { ...devices['Desktop Chrome'] },
  },
]
```

### Base URL
Tests run against `https://atid.store` by default. Change in `playwright.config.ts`:

```typescript
use: {
  baseURL: 'https://atid.store',
}
```

### Test Data
All test data is centralized in `data/test-data.ts`. Update test data there instead of in test files.

---

## Troubleshooting

### Node.js Version Issues

**Check your version:**
```bash
node --version
```

**If version is below 18:**
- Download from [nodejs.org](https://nodejs.org/) (LTS version)
- Or use nvm: `nvm install 18 && nvm use 18`

### Browser Installation Issues

```bash
# Reinstall browsers with dependencies
npx playwright install --with-deps

# Install only Chromium
npx playwright install chromium
```

### Test Failures

1. **Selector Issues**: Update selectors in `pages/` directory (not test files)
2. **Timeout Issues**: Increase timeout in test or config
3. **Network Issues**: Check internet connection and website availability

### Generate New Selectors

Use Playwright's codegen tool:
```bash
npx playwright codegen https://atid.store
```

---

## Key Features

- ✅ **Page Object Model (POM)** - Clean, maintainable code structure
- ✅ **getByRole()** - Accessibility-first selectors
- ✅ **Centralized Test Data** - All data in `data/test-data.ts`
- ✅ **TypeScript** - Type-safe test code
- ✅ **Chrome Only** - Configured for Chromium browser

---

## Additional Resources

- [Playwright Documentation](https://playwright.dev/)
- [TypeScript Documentation](https://www.typescriptlang.org/)
- [Playwright Best Practices](https://playwright.dev/docs/best-practices)
