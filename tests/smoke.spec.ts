import { expect, test } from '@playwright/test';
import { checkoutUsers } from '../fixtures/checkoutData';
import { loginAsStandardUser, startCheckoutWithProduct } from './helpers';

test.describe('Smoke coverage', () => {
  test('@smoke @auth user can log in and see products', async ({ page }) => {
    const { productsPage } = await loginAsStandardUser(page);
    await expect(productsPage.title).toHaveText('Products');
  });

  test('@smoke @cart user can add an item to cart', async ({ page }) => {
    const { productsPage, header } = await loginAsStandardUser(page);
    await productsPage.addToCart('backpack');
    await header.expectCartBadgeCount(1);
  });

  test('@smoke @checkout user can complete checkout', async ({ page }) => {
    const { checkoutPage } = await startCheckoutWithProduct(page, 'backpack');
    await checkoutPage.fillInformation(
      checkoutUsers.valid.firstName,
      checkoutUsers.valid.lastName,
      checkoutUsers.valid.postalCode,
    );
    await checkoutPage.continue();
    await checkoutPage.finish();
    await checkoutPage.expectComplete();
    await page.screenshot({ path: 'evidence/screenshots/checkout-complete.png', fullPage: true });
  });
});
