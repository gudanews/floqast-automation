const http = require('http');
const { platform } = require('os');

const ALLOWED_RESOURCES = ['/api/users', '/api/transactions']
const USER_PAYLOAD =  {
        id: '123', name: 'John Doe',
        email: 'john@example.com', accountType: 'premium' };
const TRANSACTION_PAYLOAD = {
        id:'123456', userId: '123', amount: 100.50,
        type: 'transfer', receiptId: '456' };

/**
 * Start a local mock API server for CRUD operations.
 * Returns { server, baseURL }
 */
async function startMockServer() {
  let payload;

  const server = http.createServer((req, res) => {
    if (startsWithAny(req.url, ALLOWED_RESOURCES)) {
      // Post
      if (req.method === 'POST') {
        if (req.url === '/api/users') {
          payload = USER_PAYLOAD;
        } else if (req.url === '/api/transactions') {
          payload = TRANSACTION_PAYLOAD
        }
        res.writeHead(201, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify(payload));
        return;
      }

      // Get
      if (req.method === 'GET') {
        let payload;
        if (req.url.startsWith('/api/users/')) {
          payload = USER_PAYLOAD;
        }
        if (req.url.startsWith('/api/transactions/')) {
          payload = TRANSACTION_PAYLOAD;
        }
        res.writeHead(200, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify(payload));
        return;
      }

      // Update
      if (req.method === 'PUT') {
        let body = '';
        req.on('data', chunk => (body += chunk.toString()));
        req.on('end', () => {
          const updated = JSON.parse(body || '{}');
          res.writeHead(200, { 'Content-Type': 'application/json' });
        if (req.url.startsWith('/api/users/')) {
          res.end(JSON.stringify({ id: '123', ...updated }));
        }
        if (req.url.startsWith('/api/transactions/')) {
          res.end(JSON.stringify({ id: '123456', ...updated }));
        }
        });
        return;
      }

      // Delete
      if (req.method === 'DELETE') {
        res.writeHead(204);
        res.end();
        return;
      }
    }

    // Error Handling
    res.writeHead(404);
    res.end(JSON.stringify({ message: 'Not found' }));
  });

  return new Promise(resolve => {
    server.listen(0, () => {
      const { port } = server.address();
      const baseURL = `http://localhost:${port}`;
      console.log(`Mock API server running at ${baseURL}`);
      resolve({ server, baseURL });
    });
  });
}

async function stopMockServer(server) {
  return new Promise(resolve => {
    server.close(() => {
      console.log('Mock API server stopped.');
      resolve();
    });
  });
}

function startsWithAny(str, substrings) {
  return substrings.some(sub => str.startsWith(sub));
}

module.exports = { startMockServer, stopMockServer };
