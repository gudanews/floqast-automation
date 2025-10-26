const crypto = require('crypto');

/**
 * Test Data Factory for Authentication
 */
class AuthFactory {
  static generateUser(overrides = {}) {
    const random = crypto.randomBytes(4).toString('hex');
    return {
      username: `user_${random}`,
      email: `user_${random}@floqast.com`,
      password: 'password',
      role: 'user',
      ...overrides,
    };
  }

  static mockLoginResponse(user) {
    return {
      token: `fake-token-${crypto.randomBytes(8).toString('hex')}`,
      user: {
        id: crypto.randomUUID ? crypto.randomUUID() : crypto.randomBytes(8).toString('hex'),
        username: user.username,
        email: user.email,
        role: user.role,
      },
    };
  }

  static async loginWithApi(request, baseURL, credentials) {
    const response = await request.post(`${baseURL}/auth/login`, { data: credentials });
    if (!response.ok()) throw new Error(`Login failed: ${response.status()}`);
    return response.json();
  }
}

module.exports = { AuthFactory };
