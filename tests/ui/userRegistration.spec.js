const { test, expect } = require('@playwright/test');
const { mockUserApi } = require('../../utils/mockBackEndApis');
const { mockCreateUserPage } = require('../../utils/mockFrontEndPages');

test.describe('User Creation Test ', () => {
  test.beforeEach(async ({ page }) => {
    await mockUserApi(page);
  });

  test('should allow creating a premium user successfully', async ({ page }) => {
    await mockCreateUserPage(page, '123');
    await page.fill('#name', 'John Doe');
    await page.fill('#email', 'john@example.com');
    await page.selectOption('#type', 'premium');
    await page.click('#createUserBtn');
    await expect(page.locator('#result')).toContainText('User', '123', 'created');
  });

  test('should allow creating a regular user successfully', async ({ page }) => {
    await mockCreateUserPage(page, '234');
    await page.fill('#name', 'John Cena');
    await page.fill('#email', 'john@example.com');
    await page.selectOption('#type', 'regular');
    await page.click('#createUserBtn');
    await expect(page.locator('#result')).toContainText('User', '234', 'created');
  });

  test('should show no message if required fields missing', async ({ page }) => {
    await mockCreateUserPage(page)
    await page.click('#createUserBtn');
    const message = await page.locator('#id').innerText();
    expect(message).toBe('');
  });
});