const { mockUserApi, mockTransactionApi } = require('./mockBackEndApis');

// Mock frontend UI page for user creation
async function mockCreateUserPage(page, id = '123') {
  await mockUserApi(page, id);
  await page.setContent(`
    <h1>Create User</h1>
    <form id="userForm">
      <label>Name</label><input id="name" placeholder="Full name" />
      <label>Email</label><input id="email" placeholder="Email address" />
      <label>Account Type</label>
      <select id="type">
        <option value="">Select type</option>
        <option value="premium">Premium</option>
        <option value="regular">Regular</option>
      </select>
      <button id="createUserBtn" type="submit">Create</button>
      <p id="result" style="margin-top: 10px;"></p>
    </form>

    <script>
      const form = document.getElementById('userForm');
      form.addEventListener('submit', async (e) => {
        e.preventDefault();
        const data = {
          name: document.getElementById('name').value,
          email: document.getElementById('email').value,
          accountType: document.getElementById('type').value,
        };
        const res = await fetch('https://fq-api.floqast.app/api/v1/users', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(data),
        });
        const json = await res.json();
        document.getElementById('result').innerText = 'User [' + json.id + '] is created';
      });
    </script>`);
};

// Mock frontend UI page for transaction creation
async function mockCreateTransactionPage(page, id = '123456') {
  await mockTransactionApi(page, id);
  await page.setContent(`
    <h1>Create Transaction</h1>
    <form id="txnForm">
      <label>User ID</label><input id="userId" placeholder="User ID" />
      <label>Amount</label><input id="amount" type="number" placeholder="Amount" />
      <label>Type</label>
      <select id="type">
        <option value="">Select</option>
        <option value="deposit">Deposit</option>
        <option value="withdrawal">Withdrawal</option>
        <option value="transfer">Transfer</option>
      </select>
      <label>Receipt ID</label><input id="receiptId" placeholder="Receipt ID" />
      <button id="createTxnBtn" type="submit">Submit</button>
      <p id="result" style="margin-top: 10px;"></p>
    </form>

    <script>
      const form = document.getElementById('txnForm');
      form.addEventListener('submit', async (e) => {
        e.preventDefault();
        const data = {
          userId: document.getElementById('userId').value,
          amount: parseFloat(document.getElementById('amount').value),
          type: document.getElementById('type').value,
          receiptId: document.getElementById('receiptId').value,
        };
        const res = await fetch('https://fq-api.floqast.app/api/v1/transactions', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(data),
        });
        const json = await res.json();
        document.getElementById('result').innerText = 'Transaction [' + json.id + '] is created';
      });
    </script>`);
};

module.exports = { mockCreateUserPage, mockCreateTransactionPage };
