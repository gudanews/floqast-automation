const { test, expect } = require('@playwright/test');
const { startMockServer, stopMockServer } = require('../../utils/mockApiServer');

test.describe('Mocked CRUD API Tests', () => {
  const USER_PAYLOAD =  {
          id: '123', name: 'John Doe',
          email: 'john@example.com', accountType: 'premium' };
  let userId = '123';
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

  // Create User
  test('should create a new user', async ({ page }) => {
    const response = await page.request.post(`${baseURL}/api/users`, {
      data: USER_PAYLOAD,
    });
    const body = await response.json();

    expect(response.status()).toBe(201);
    expect(body.id).toBe('123');
  });

 // Get user details
  test('should get user details', async ({ page }) => {
    const response = await page.request.get(`${baseURL}/api/users/${userId}`);
    const body = await response.json();

    expect(response.status()).toBe(200);
    expect(body.id).toBe('123');
    expect(body.name).toBe('John Doe');
    expect(body.email).toBe('john@example.com');
    expect(body.accountType).toBe('premium');
  });

  // Update a user info
  test('should update user info', async ({ page }) => {
    const response = await page.request.put(`${baseURL}/api/users/${userId}`, {
      data: { name: 'John Cena', accountType: 'regular' },
    });
    const body = await response.json();

    expect(response.status()).toBe(200);
    expect(body.name).toBe('John Cena');
    expect(body.accountType).toBe('regular');
  });

  // Delete user
  test('should delete user', async ({ page }) => {
    const response = await page.request.delete(`${baseURL}/api/users/${userId}`);
    expect(response.status()).toBe(204);
  });

  // Invalid calls
  test('should return 404 for invalid API calls', async ({ page }) => {
    const response = await page.request.delete(`${baseURL}/api/getusers`);
    expect(response.status()).toBe(404);
  });

});
