import { test, expect } from '../../src/fixtures';
import { STORAGE_STATE } from '../../src/data/users';

test.use({ storageState: STORAGE_STATE }); // start already logged in

test.describe('Inventory & cart', () => {
  test.beforeEach(async ({ inventoryPage }) => {
    await inventoryPage.open();
  });

  test('shows 6 products with name and price', async ({ inventoryPage }) => {
    await expect(inventoryPage.items).toHaveCount(6);
    for (const price of await inventoryPage.prices()) {
      expect(price).toBeGreaterThan(0);
    }
  });

  test('sorts products by price low to high', async ({ inventoryPage }) => {
    await inventoryPage.sortBy('lohi');
    const prices = await inventoryPage.prices();
    expect(prices).toEqual([...prices].sort((a, b) => a - b));
  });

  test('sorts products by name Z to A', async ({ inventoryPage }) => {
    await inventoryPage.sortBy('za');
    const names = await inventoryPage.names();
    expect(names).toEqual([...names].sort().reverse());
  });

  test('add and remove items updates the cart badge @smoke', async ({ inventoryPage }) => {
    await inventoryPage.addToCart('Sauce Labs Backpack');
    await inventoryPage.addToCart('Sauce Labs Bike Light');
    await expect(inventoryPage.cartBadge).toHaveText('2');

    await inventoryPage.removeFromCart('Sauce Labs Backpack');
    await expect(inventoryPage.cartBadge).toHaveText('1');

    await inventoryPage.removeFromCart('Sauce Labs Bike Light');
    await expect(inventoryPage.cartBadge).toBeHidden();
  });

  test('cart keeps items after page reload', async ({ page, inventoryPage, cartPage }) => {
    await inventoryPage.addToCart('Sauce Labs Onesie');
    await page.reload();
    await inventoryPage.openCart();
    await expect(cartPage.itemNames).toHaveText(['Sauce Labs Onesie']);
  });
});
