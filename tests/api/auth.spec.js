const { test, expect } = require('@playwright/test');
const { AuthFactory } = require('../../utils/authFactory');

test.describe('Authentication Tests', () => {
  test('should generate a valid test user', async () => {
    const user = AuthFactory.generateUser();
    console.log('Generated test user:', user);

    expect(user.username).toContain('user_');
    expect(user.email).toMatch(/@example\.com$/);
    expect(user.password).toBe('Password123!');
  });

  test('should able to mock a login response', async () => {
    const user = AuthFactory.generateUser();
    const mockResponse = AuthFactory.mockLoginResponse(user);

    expect(mockResponse.token).toContain('fake-token');
    expect(mockResponse.user.email).toBe(user.email);
  });

  // Actual test can include verification of actual token generation.
  // Attach the token to other API request and complete request successfully etc.
  
});
