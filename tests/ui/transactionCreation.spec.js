const { test, expect } = require('@playwright/test');
const { mockCreateTransactionPage } = require('../../utils/mockFrontEndPages');
test.describe('User Creation Test ', () => {

  test('should allow creating a deposit transaction successfully', async ({ page }) => {
    mockCreateTransactionPage(page, '123000');
    await page.fill('#userId', '123');
    await page.fill('#amount', '100');
    await page.selectOption('#type', 'deposit');
    await page.click('#createTxnBtn');
    await expect(page.locator('#result')).toContainText('Transaction', '123000', 'created');
  });

  test('should create a transfer transaction successfully', async ({ page }) => {
    mockCreateTransactionPage(page, '123456');
    await page.fill('#userId', '123');
    await page.fill('#amount', '200');
    await page.selectOption('#type', 'transfer');
    await page.fill('#receiptId', '456');
    await page.click('#createTxnBtn');
    await expect(page.locator('#result')).toContainText('Transaction', '123456', 'created');
  });

  test('should show no message if required fields missing', async ({ page }) => {
    mockCreateTransactionPage(page);
    await page.click('#createTxnBtn');
    const message = await page.locator('#result').innerText();
    expect(message).toBe('');
  });
});