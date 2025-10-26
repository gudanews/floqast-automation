const { test, expect } = require('@playwright/test');
const { mockUserApi } = require('../../utils/mockBackEndApis');

test.describe('Mocked CRUD API Tests', () => {
  let createdUserId = '123';

  test.beforeEach(async ({ page }) => {
    await mockUserApi(page);
  });

  // Create user test
  test('should create a new user', async ({ page }) => {
    const response = await page.evaluate(async () => {
      const res = await fetch('https://fq-api.floqast.app/api/v1/users', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: 'John Doe', email: 'john@example.com', accountType: 'premium'
         }),
      });
      return res.json()
    });
    expect(response.id).toBe('123');
  });

  // Get user test
  test('should get user info', async ({ page }) => {
    const response = await page.evaluate(async () => {
      const res = await fetch('https://fq-api.floqast.app/api/v1/users/123', {
        method: 'GET',
        headers: { 'Content-Type': 'application/json' },
      });
      return res.json()
    });
    expect(response.id).toBe('123');
    expect(response.name).toBe('John Doe');
    expect(response.email).toBe('john@example.com');
    expect(response.accountType).toBe('premium');
  });

  // Update user test
  test('should update user info', async ({ page }) => {
    const response = await page.evaluate(async () => {
      const res = await fetch('https://fq-api.floqast.app/api/v1/users/123', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: 'John Cena', accountType: 'regular'
         }),
      });
      return res.json()
    });
    expect(response.id).toBe('123');
    expect(response.name).toBe('John Cena');
    expect(response.accountType).toBe('regular');
  });

  // Delete user test
  test('should delete user info', async ({ page }) => {
    const response = await page.evaluate(async () => {
      const res = await fetch('https://fq-api.floqast.app/api/v1/users/123', {
        method: 'DELETE',
        headers: { 'Content-Type': 'application/json' },
      });
      return res.status;
    });
    expect(response).toBe(204);
  });

  // Create duplicate user with new id
  test('should not create duplicate user with new id', async ({ page }) => {
    await mockUserApi(page, '234');
    const response = await page.evaluate(async () => {
      const res = await fetch('https://fq-api.floqast.app/api/v1/users', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: 'John Doe', email: 'john@example.com', accountType: 'premium'
         }),
      });
      return res.json()
    });
    expect(response.id).toBe('234');
  });
  

});