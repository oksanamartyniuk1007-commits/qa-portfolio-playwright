import { test, expect } from '../../src/fixtures';
import { users, PASSWORD } from '../../src/data/users';

test.describe('Login', () => {
  test.beforeEach(async ({ loginPage }) => {
    await loginPage.open();
  });

  test('standard user logs in successfully @smoke', async ({ page, loginPage }) => {
    await loginPage.login(users.standard, PASSWORD);
    await expect(page).toHaveURL(/inventory\.html/);
    await expect(page.getByTestId('title')).toHaveText('Products');
  });

  test('locked out user sees a clear error', async ({ loginPage }) => {
    await loginPage.login(users.lockedOut, PASSWORD);
    await loginPage.expectError('Epic sadface: Sorry, this user has been locked out.');
  });

  // Data-driven negative tests: one test definition, many input combinations
  const invalidCases = [
    { title: 'empty username', username: '', password: PASSWORD, error: 'Epic sadface: Username is required' },
    { title: 'empty password', username: users.standard, password: '', error: 'Epic sadface: Password is required' },
    { title: 'wrong password', username: users.standard, password: 'wrong', error: 'Epic sadface: Username and password do not match any user in this service' },
    { title: 'unknown user', username: 'no_such_user', password: PASSWORD, error: 'Epic sadface: Username and password do not match any user in this service' },
  ];

  for (const c of invalidCases) {
    test(`shows validation error: ${c.title}`, async ({ page, loginPage }) => {
      await loginPage.login(c.username, c.password);
      await loginPage.expectError(c.error);
      await expect(page).not.toHaveURL(/inventory\.html/);
    });
  }

  test('protected page redirects anonymous user to login', async ({ page }) => {
    await page.goto('/inventory.html');
    await expect(page.getByTestId('error')).toContainText("You can only access '/inventory.html' when you are logged in");
  });
});
