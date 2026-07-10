import { expect, test } from '@playwright/test';
import { addProductAndOpenCart, loginAsStandardUser } from './helpers';

test.describe('Cart behavior', () => {
  test('@regression @cart user can add one item to the cart', async ({ page }) => {
    const { productsPage, header } = await loginAsStandardUser(page);
    await productsPage.addToCart('backpack');
    await header.expectCartBadgeCount(1);
  });

  test('@regression @cart user can remove an item from the product page', async ({ page }) => {
    const { productsPage, header } = await loginAsStandardUser(page);
    await productsPage.addToCart('backpack');
    await header.expectCartBadgeCount(1);

    await productsPage.removeFromCart('backpack');
    await header.expectCartBadgeHidden();
  });

  test('@regression @cart cart badge updates when multiple items are added', async ({ page }) => {
    const { productsPage, header } = await loginAsStandardUser(page);
    await productsPage.addToCart('backpack');
    await productsPage.addToCart('bikeLight');
    await header.expectCartBadgeCount(2);
  });

  test('@regression @cart cart page shows selected item', async ({ page }) => {
    const { cartPage } = await addProductAndOpenCart(page, 'backpack');
    await cartPage.expectProductVisible('backpack');
  });

  test('@regression @cart user can remove item from cart page', async ({ page }) => {
    const { cartPage, header } = await addProductAndOpenCart(page, 'backpack');
    await cartPage.removeProduct('backpack');
    await expect(cartPage.cartItems).toHaveCount(0);
    await header.expectCartBadgeHidden();
  });

  test('@regression @cart continue shopping returns to product listing', async ({ page }) => {
    const { cartPage } = await addProductAndOpenCart(page, 'backpack');
    await cartPage.continueShopping();
    await expect(page).toHaveURL(/.*inventory\.html/);
  });

  test('@regression @cart multiple items persist on cart page', async ({ page }) => {
    const { productsPage, header } = await loginAsStandardUser(page);
    await productsPage.addToCart('backpack');
    await productsPage.addToCart('bikeLight');
    await header.openCart();

    await expect(page.locator('[data-test="inventory-item-name"]')).toContainText([
      'Sauce Labs Backpack',
      'Sauce Labs Bike Light',
    ]);
  });
});
