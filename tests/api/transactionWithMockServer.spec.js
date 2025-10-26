const { test, expect } = require('@playwright/test');
const { startMockServer, stopMockServer } = require('../../utils/mockApiServer');

test.describe('Mocked CRUD API Tests', () => {
  const TRANSACTION_PAYLOAD = {
          transactionId: '123456', userId: '123', amount: 100.50,
          type: 'transfer', receiptId: '456' };
  let transactionId = '123';
  let mockServer;
  let baseURL;

  test.beforeAll(async () => {
    const serverData = await startMockServer();
    mockServer = serverData.server;
    baseURL = serverData.baseURL;
  });

  test.afterAll(async () => {
    await stopMockServer(mockServer);
  });

  // Create Transaction
  test('should create a new transaction', async ({ page }) => {
    const response = await page.request.post(`${baseURL}/api/transactions`, {
      data: TRANSACTION_PAYLOAD,
    });
    const body = await response.json();

    expect(response.status()).toBe(201);
    expect(body.id).toBe('123456');
  });

 // Get transaction details
  test('should get transaction details', async ({ page }) => {
    const response = await page.request.get(`${baseURL}/api/transactions/${transactionId}`);
    const body = await response.json();

    expect(response.status()).toBe(200);
    expect(body.id).toBe('123456');
    expect(body.userId).toBe('123');
    expect(body.amount).toBe('100.50');
    expect(body.type).toBe('transfer');
    expect(body.receiptId).toBe('456');
  });

  // Update a transaction info
  test('should update transaction info', async ({ page }) => {
    const response = await page.request.put(`${baseURL}/api/transactions/${transactionId}`, {
      data: { amount: 200.00, type: 'withdrawal', receiptId: '' },
    });
    const body = await response.json();

    expect(response.status()).toBe(200);
    expect(body.amount).toBe(200);
    expect(body.type).toBe('withdrawal');
    expect(body.receiptId).toBe('');
  });

  // Delete transaction
  test('should delete transaction', async ({ page }) => {
    const response = await page.request.delete(`${baseURL}/api/transactions/${transactionId}`);
    expect(response.status()).toBe(204);
  });
});
