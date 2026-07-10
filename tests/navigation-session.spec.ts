import { expect, test } from '@playwright/test';
import { loginErrors } from '../fixtures/users';
import { HeaderComponent } from '../pages/HeaderComponent';
import { LoginPage } from '../pages/LoginPage';
import { loginAsStandardUser } from './helpers';

test.describe('Navigation and session behavior', () => {
  test('@regression menu opens and closes', async ({ page }) => {
    const { header } = await loginAsStandardUser(page);
    await header.openMenu();
    await header.closeMenu();
  });

  test('@regression logout clears the active session', async ({ page }) => {
    const { header } = await loginAsStandardUser(page);
    await header.logout();
    await page.goto('/inventory.html');

    const loginPage = new LoginPage(page);
    await loginPage.expectError(loginErrors.protectedRoute);
  });

  test('@negative unauthenticated inventory access is blocked', async ({ page }) => {
    await page.goto('/inventory.html');
    const loginPage = new LoginPage(page);
    await loginPage.expectError(loginErrors.protectedRoute);
  });

  test('@regression cart navigation is available after login', async ({ page }) => {
    await loginAsStandardUser(page);
    const header = new HeaderComponent(page);
    await header.openCart();
    await expect(page).toHaveURL(/.*cart\.html/);
  });
});
