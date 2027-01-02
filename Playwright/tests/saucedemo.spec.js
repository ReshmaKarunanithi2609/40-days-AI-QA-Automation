const { test, expect } = require('@playwright/test');

async function login(page) {
  await page.goto('https://www.saucedemo.com/');

  await page.getByPlaceholder('Username').fill('standard_user');
  await page.getByPlaceholder('Password').fill('secret_sauce');
  await page.getByRole('button', { name: 'Login' }).click();
}

test.describe('SauceDemo practice', () => {
  test('Day 1 - login', async ({ page }) => {
    await login(page);
  });

  test('Add an item and open the cart', async ({ page }) => {
    await login(page);

    await page.getByRole('button', { name: 'Add to cart' }).first().click();
    await page.locator('.shopping_cart_link').click();
  });

  test('Check successful login', async ({ page }) => {
    await login(page);

    await expect(page).toHaveURL(/inventory.html/);
    await expect(
      page.getByText('Products', { exact: true })
    ).toBeVisible();
  });
});