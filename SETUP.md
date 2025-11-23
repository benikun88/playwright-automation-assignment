# Quick Setup Guide

## ⚠️ Important: Node.js Version Requirement

**You need Node.js version 18 or higher to run Playwright tests.**

Your current Node.js version: 14.15.0 (too old)

## Step-by-Step Setup

### Step 1: Upgrade Node.js

**Option A: Direct Download (Recommended for Windows)**
1. Go to https://nodejs.org/
2. Download the **LTS version** (18.x or 20.x)
3. Run the installer
4. Restart your terminal/PowerShell

**Option B: Using nvm-windows**
1. Download nvm-windows: https://github.com/coreybutler/nvm-windows/releases
2. Install nvm-windows
3. Open new terminal and run:
   ```powershell
   nvm install 18
   nvm use 18
   ```

### Step 2: Verify Installation

After upgrading, open a **new terminal** and verify:

```powershell
node --version
# Should show v18.x.x or higher

npm --version
# Should show 9.x.x or higher
```

### Step 3: Navigate to Project Directory

```powershell
cd C:\Users\benik\playwright-automation-assignment
```

### Step 4: Install Dependencies

```powershell
npm install
```

### Step 5: Install Playwright Browsers

```powershell
npx playwright install
```

This will download Chromium, Firefox, and WebKit browsers (may take a few minutes).

### Step 6: Run Tests

```powershell
# Run all tests
npm test

# Or run in headed mode (see the browser)
npm run test:headed

# Or run in UI mode (interactive)
npm run test:ui
```

## Troubleshooting

### "Playwright requires Node.js 18 or higher"

- Make sure you upgraded Node.js to version 18+
- **Close and reopen your terminal** after installing Node.js
- Verify with `node --version`

### "Command not found: npx"

- Make sure npm is installed: `npm --version`
- If npm is not found, reinstall Node.js

### Tests fail with selector errors

- The website structure may be different than expected
- Use Playwright's codegen to find correct selectors:
  ```powershell
  npx playwright codegen https://atid.store
  ```

## Project Location

Your project is located at:
```
C:\Users\benik\playwright-automation-assignment
```

## Next Steps

1. ✅ Upgrade Node.js to version 18+
2. ✅ Install dependencies: `npm install`
3. ✅ Install browsers: `npx playwright install`
4. ✅ Run tests: `npm test`

For more details, see [README.md](README.md)

