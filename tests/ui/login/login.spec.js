import { test, expect } from '@playwright/test';
const HomePage = require('../../../pages/HomePage');
const LoginPage = require('../../../pages/LoginPage');
import users from '../../../test-data/users.json';

// Testing login page with different combinations of email address and password

const ERROR_MESSAGE = "Please check your email and password and try again.";

let loginPage;

test.beforeEach(async ({ page }) => {
  loginPage = new LoginPage(page);
  await loginPage.launch();
});

test('Log in successful with valid credentials', async ({ page }) => {
  await loginPage.loginWithCredential(users["good"].email, users["good"].password);
  await expect(loginPage.getErrorMessage()).resolves.toContain(ERROR_MESSAGE);
});

test('Log in failed with no permission account', async ({ page }) => {
  await loginPage.loginWithCredential(users["no_permission"].email, users["no_permission"].password);
  await expect(loginPage.getErrorMessage()).resolves.toContain(ERROR_MESSAGE);
});

test('Log in failed with invalid email', async ({ page }) => {
  await loginPage.loginWithCredential(users["invalid_email"].email, users["invalid_email"].password);
  await expect(loginPage.getErrorMessage()).resolves.toContain(ERROR_MESSAGE);
});

test('Log in failed with wrong credentials', async ({ page }) => {
  await loginPage.loginWithCredential(users["wrong_password"].email, users["wrong_password"].password);
  await expect(loginPage.getErrorMessage()).resolves.toContain(ERROR_MESSAGE);
});

test('Log in failed with empty password', async ({ page }) => {
  await loginPage.loginWithCredential(users["empty_password"].email, users["empty_password"].password);
  const ERROR_MESSAGE = "Pleae input a password";
  await expect(loginPage.getErrorMessage()).resolves.toContain(ERROR_MESSAGE);
});

test('Log in failed with too long password', async ({ page }) => {
  await loginPage.loginWithCredential(users["too_long_password"].email, users["too_long_password"].password);
  const ERROR_MESSAGE = "Password must be within 32 characters";
  await expect(loginPage.getErrorMessage()).resolves.toContain(ERROR_MESSAGE);
});
