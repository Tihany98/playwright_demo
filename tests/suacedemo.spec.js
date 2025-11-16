import { test, expect, chromium } from '@playwright/test';

test('Run in Chrome', async () => {
  const browser = await chromium.launch({
    channel: 'chrome',  
    headless: false,
    slowMo: 500
  });

  const context = await browser.newContext();
  const page = await context.newPage();

  // Test steps
  await page.goto('https://www.saucedemo.com/');
  // Login with valid user
  await page.fill('#user-name', 'standard_user');
  await page.fill('#password', 'secret_sauce');
  await page.click('#login-button');
  await expect(page).toHaveURL(/inventory/);

  // Select first product name
  const productName = await page.locator('.inventory_item_name').first().innerText();
    // Add first product to cart
  await page.locator('.inventory_item button').first().click();
  // Go to Cart
  await page.click('.shopping_cart_link');

   // Verify product in cart
  const cartItem = await page.locator('.inventory_item_name').innerText();
  expect(cartItem).toBe(productName);

  await page.click('#react-burger-menu-btn');
  await page.click('#logout_sidebar_link');
  await expect(page).toHaveURL('https://www.saucedemo.com/');

  // Close browser
  await browser.close();
});
