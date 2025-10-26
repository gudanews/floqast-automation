
const DEFAULT_USER = { 
  id: '123', name: 'John Doe', email: 'john@example.com',
  accountType: 'premium'};

const DEFAULT_TRANSACTION = { 
  id: '123456', userId: '123', amount: 100.50, type: 'transfer',
  recipientId: '456'};

async function mockUserApi(page, id = '123') {

  await page.route('**/users', async (route, request) => {
    if (request.method() === 'POST') {
      const data = request.postDataJSON();
      await route.fulfill({
        status: 201,
        contentType: 'application/json',
        body: JSON.stringify({ id }),
      });
    } else {
      await route.fallback();
    }
  });

  await page.route(`**/users/${id}`, async (route, request) => {
    const method = request.method();
    if (method === 'GET') {
      await route.fulfill({
        status: 200,
        contentType: 'application/json',
        body: JSON.stringify(DEFAULT_USER),
      });
    } else if (method === 'PUT') {
      const update = request.postDataJSON();
      await route.fulfill({
        status: 200,
        contentType: 'application/json',
        body: JSON.stringify({ id, ...update }),
      });
    } else if (method === 'DELETE') {
      await route.fulfill({ status: 204, body: '' });
    } else {
      await route.fallback();
    }
  });
}

async function mockTransactionApi(page, id = '123456') {

  await page.route('**/transactions', async (route, request) => {
    if (request.method() === 'POST') {
      const data = request.postDataJSON();
      await route.fulfill({
        status: 201,
        contentType: 'application/json',
        body: JSON.stringify({ id }),
      });
    } else {
      await route.fallback();
    }
  });

  await page.route(`**/transactions/${id}`, async (route, request) => {
    const method = request.method();
    if (method === 'GET') {
      await route.fulfill({
        status: 200,
        contentType: 'application/json',
        body: JSON.stringify(DEFAULT_TRANSACTION),
      });
    } else if (method === 'PUT') {
      const update = request.postDataJSON();
      await route.fulfill({
        status: 200,
        contentType: 'application/json',
        body: JSON.stringify({ id, ...update }),
      });
    } else if (method === 'DELETE') {
      await route.fulfill({ status: 204, body: '' });
    } else {
      await route.fallback();
    }
  });
}

module.exports = { mockUserApi, mockTransactionApi };
