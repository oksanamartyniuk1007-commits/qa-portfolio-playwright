import { test, expect } from '../../src/fixtures';
import { CheckoutPage } from '../../src/pages/CheckoutPage';
import { STORAGE_STATE } from '../../src/data/users';

test.use({ storageState: STORAGE_STATE });

const customer = { firstName: 'Test', lastName: 'QA', postalCode: '10001' };

test.describe('Checkout', () => {
  test.beforeEach(async ({ inventoryPage, cartPage }) => {
    await inventoryPage.open();
    await inventoryPage.addToCart('Sauce Labs Backpack');
    await inventoryPage.addToCart('Sauce Labs Bolt T-Shirt');
    await inventoryPage.openCart();
    await cartPage.checkout();
  });

  test('user completes an order end-to-end @smoke', async ({ page, checkoutPage }) => {
    await checkoutPage.fillCustomerInfo(customer);
    await expect(page).toHaveURL(/checkout-step-two/);

    await checkoutPage.finishButton.click();
    await expect(checkoutPage.completeHeader).toHaveText('Thank you for your order!');
    await expect(page.getByTestId('shopping-cart-badge')).toBeHidden();
  });

  test('order total = sum of item prices + tax', async ({ checkoutPage }) => {
    await checkoutPage.fillCustomerInfo(customer);

    const prices = (await checkoutPage.itemPrices.allInnerTexts()).map(CheckoutPage.money);
    const itemsSum = prices.reduce((a, b) => a + b, 0);
    const subtotal = CheckoutPage.money(await checkoutPage.subtotal.innerText());
    const tax = CheckoutPage.money(await checkoutPage.tax.innerText());
    const total = CheckoutPage.money(await checkoutPage.total.innerText());

    expect(subtotal).toBeCloseTo(itemsSum, 2);   // toBeCloseTo: avoid float rounding issues
    expect(total).toBeCloseTo(subtotal + tax, 2);
  });

  // Form validation: each required field checked separately
  const missingField = [
    { field: 'First Name', data: { ...customer, firstName: '' } },
    { field: 'Last Name', data: { ...customer, lastName: '' } },
    { field: 'Postal Code', data: { ...customer, postalCode: '' } },
  ];

  for (const { field, data } of missingField) {
    test(`requires ${field}`, async ({ page, checkoutPage }) => {
      await checkoutPage.fillCustomerInfo(data);
      await expect(checkoutPage.error).toHaveText(`Error: ${field} is required`);
      await expect(page).toHaveURL(/checkout-step-one/);
    });
  }
});
