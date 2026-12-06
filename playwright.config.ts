import { defineConfig, devices } from '@playwright/test';

const isCI = !!process.env.CI;

export default defineConfig({
  testDir: './tests',
  fullyParallel: true,
  forbidOnly: isCI,              // fail CI if someone left test.only
  retries: isCI ? 2 : 0,         // retry only in CI to absorb network noise
  workers: isCI ? 2 : undefined,
  reporter: [['list'], ['html', { open: 'never' }]],

  use: {
    testIdAttribute: 'data-test', // saucedemo uses data-test="..." attributes
    trace: 'on-first-retry',
    screenshot: 'only-on-failure',
    video: 'retain-on-failure',
  },

  projects: [
    // 1. Logs in once and saves the session for the other UI tests
    {
      name: 'setup',
      testMatch: /auth\.setup\.ts/,
      use: { baseURL: 'https://www.saucedemo.com' },
    },
    {
      name: 'ui-chromium',
      testDir: './tests/ui',
      dependencies: ['setup'],
      use: { ...devices['Desktop Chrome'], baseURL: 'https://www.saucedemo.com' },
    },
    {
      name: 'ui-mobile',
      testDir: './tests/ui',
      dependencies: ['setup'],
      grep: /@smoke/,             // on mobile run only the critical path
      use: { ...devices['Pixel 7'], baseURL: 'https://www.saucedemo.com' },
    },
    {
      name: 'api',
      testDir: './tests/api',
      use: { baseURL: 'https://dummyjson.com' },
    },
  ],
});
