import { expect, test } from '@playwright/test';
import { loginErrors, users } from '../fixtures/users';
import { HeaderComponent } from '../pages/HeaderComponent';
import { LoginPage } from '../pages/LoginPage';
import { ProductsPage } from '../pages/ProductsPage';
import { loginAsStandardUser } from './helpers';

test.describe('Authentication', () => {
  test('@regression @auth valid standard user can log in', async ({ page }) => {
    await loginAsStandardUser(page);
  });

  test('@negative @auth invalid password is rejected', async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.goto();
    await loginPage.login(users.invalid.username, users.invalid.password);
    await loginPage.expectError(loginErrors.invalidCredentials);
  });

  test('@negative @auth locked-out user is rejected', async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.goto();
    await loginPage.login(users.lockedOut.username, users.lockedOut.password);
    await loginPage.expectError(loginErrors.lockedOut);
  });

  test('@negative @auth missing username shows validation', async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.goto();
    await loginPage.submitEmptyLogin();
    await loginPage.expectError(loginErrors.missingUsername);
  });

  test('@negative @auth missing password shows validation', async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.goto();
    await loginPage.usernameInput.fill(users.standard.username);
    await loginPage.loginButton.click();
    await loginPage.expectError(loginErrors.missingPassword);
  });

  test('@regression @auth user can recover from a visible login error', async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.goto();
    await loginPage.login(users.invalid.username, users.invalid.password);
    await loginPage.expectError(loginErrors.invalidCredentials);

    await loginPage.login(users.standard.username, users.standard.password);
    const productsPage = new ProductsPage(page);
    await productsPage.expectLoaded();
  });

  test('@regression @auth logout returns user to login screen', async ({ page }) => {
    const { header } = await loginAsStandardUser(page);
    await header.logout();
    await expect(page).toHaveURL(/.*saucedemo\.com\/?$/);
  });

  test('@regression @auth authenticated user reaches inventory page', async ({ page }) => {
    await loginAsStandardUser(page);
    const header = new HeaderComponent(page);
    await expect(header.cartLink).toBeVisible();
  });
});
