# E-commerce UI Automation Framework

A portfolio-ready browser automation framework built with **Playwright + TypeScript**. It demonstrates Page Object Model, custom fixtures, reusable test data, cross-browser execution, trace/video/screenshot capture, tagging, HTML reporting, and GitHub Actions CI.

## Architecture

1. `playwright.config.ts` owns browser projects, retries, reporters, timeouts and diagnostics.
2. `src/pages` contains Page Object Model classes. Each class exposes user-focused actions and hides selectors.
3. `src/fixtures/test-fixtures.ts` extends Playwright's base test and injects page objects.
4. `src/config/test-data.ts` centralises reusable credentials and business data.
5. `tests` contains business-readable scenarios and tags.
6. `.github/workflows/playwright.yml` runs type checking and browser tests for pushes and pull requests.

## Application under test

This starter project targets [SauceDemo](https://www.saucedemo.com/), a public demo storefront intended for testing and practice.

Default demo credentials:

- Standard user: `standard_user`
- Password: `secret_sauce`
- Locked user: `locked_out_user`

## Setup

```bash
npm install
npx playwright install
```

Create `.env`: I am aware that this is not to be exposed but the source itself is a dummy demo website.
BASE_URL=https://www.saucedemo.com
STANDARD_USER=standard_user
LOCKED_USER=locked_out_user
TEST_PASSWORD=secret_sauce

```bash
cp .env.example .env
```

## Run tests

```bash
npm test                 # all configured browsers
npm run test:smoke       # smoke-tagged tests
npm run test:regression  # regression-tagged tests
npm run test:headed      # visible browser
npm run test:ui          # Playwright UI mode
npm run typecheck        # TypeScript type checking
npm run report           # open latest HTML report
```

Run one browser or one spec:

```bash
npx playwright test --project=chromium
npx playwright test tests/checkout.spec.ts
```

## Framework structure

```text
.
├── .github/workflows/playwright.yml
├── src
│   ├── config/test-data.ts
│   ├── fixtures/test-fixtures.ts
│   └── pages
│       ├── base.page.ts
│       ├── login.page.ts
│       ├── inventory.page.ts
│       ├── cart.page.ts
│       └── checkout.page.ts
├── tests
│   ├── authentication.spec.ts
│   ├── cart.spec.ts
│   └── checkout.spec.ts
├── playwright.config.ts
├── package.json
└── tsconfig.json
```

## Design decisions

- **Page Object Model:** page-specific selectors and actions live in page classes.
- **Custom fixtures:** page objects are injected into tests, keeping specs concise.
- **Test data separation:** credentials, products and checkout data are centralised.
- **Resilient selectors:** prefer accessible roles and stable `data-test` attributes.
- **Isolation:** each test gets a fresh browser context through Playwright Test.
- **Diagnostics:** traces, screenshots and videos are retained on failure.
- **Cross-browser:** Chromium, Firefox and WebKit projects are configured.
- **CI:** GitHub Actions installs browsers, type-checks, executes tests and uploads the report.

## Test coverage

| Area           | Scenarios                                                          |
| -------------- | ------------------------------------------------------------------ |
| Authentication | Successful login, locked account, required credentials             |
| Inventory/cart | Add products, remove products, badge count, cart contents, sorting |
| Checkout       | Successful purchase flow, required first name validation           |
