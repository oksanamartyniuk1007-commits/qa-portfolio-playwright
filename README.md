# QA Automation Portfolio — Playwright + TypeScript

![Playwright Tests](../../actions/workflows/playwright.yml/badge.svg)

UI and API test automation framework built with **Playwright** and **TypeScript**.

| Layer | Application under test | What is covered |
|---|---|---|
| UI | [Sauce Demo](https://www.saucedemo.com) (demo e-commerce) | login, product list & sorting, cart, checkout, form validation, order total calculation |
| API | [DummyJSON](https://dummyjson.com) (public REST API) | CRUD, pagination, search, 404 handling, auth with Bearer token, response schema validation |

## Highlights

- **Page Object Model** — locators and actions live in `src/pages`, tests read like scenarios.
- **Custom fixtures** — tests receive ready page objects (`async ({ inventoryPage }) => ...`).
- **Authenticated session reuse** — `auth.setup.ts` logs in once and saves `storageState`; UI tests start already logged in.
- **Data-driven tests** — negative login and checkout validation cases generated from data tables.
- **API contract testing** — responses validated against [Zod](https://zod.dev) schemas.
- **Cross-device** — full suite on Desktop Chrome, `@smoke` subset on mobile (Pixel 7 emulation).
- **CI** — GitHub Actions on every push/PR + weekly schedule; HTML report uploaded as an artifact.
- **Debuggability** — screenshots, video and trace captured on failure; retries only in CI.
- Stable locators via `data-test` attributes, web-first assertions (no manual waits / `sleep`).

## Project structure

```
src/
  pages/        Page Objects (LoginPage, InventoryPage, CartPage, CheckoutPage)
  fixtures/     Custom Playwright fixtures
  api/          Zod schemas for API responses
  data/         Test data
tests/
  auth.setup.ts Login once, save session
  ui/           UI tests
  api/          API tests
playwright.config.ts   Projects: setup, ui-chromium, ui-mobile, api
```

## Run locally

```bash
npm ci
npx playwright install chromium
npm test              # all tests
npm run test:ui       # UI only
npm run test:api      # API only
npm run test:smoke    # @smoke tagged tests
npm run report        # open HTML report
```

## Author

Oksana Martyniuk — QA Engineer (Manual + Automation) · [LinkedIn](https://www.linkedin.com/in/oksana-martyniuk-qa/)
