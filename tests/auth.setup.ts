import { test as setup, expect } from '@playwright/test';
import { LoginPage } from '../src/pages/LoginPage';
import { users, PASSWORD, STORAGE_STATE } from '../src/data/users';

// Runs once before UI tests: logs in and saves cookies/localStorage,
// so other tests start already authenticated (faster, less flaky).
setup('authenticate as standard user', async ({ page }) => {
  const loginPage = new LoginPage(page);
  await loginPage.open();
  await loginPage.login(users.standard, PASSWORD);
  await expect(page).toHaveURL(/inventory\.html/);
  await page.context().storageState({ path: STORAGE_STATE });
});
