import { expect, test } from '@playwright/test';
import { expectedProductNames, products } from '../fixtures/productExpectations';
import { loginAsStandardUser } from './helpers';

test.describe('Product listing', () => {
  test('@regression product list loads all expected product names', async ({ page }) => {
    const { productsPage } = await loginAsStandardUser(page);
    await expect(productsPage.inventoryItems).toHaveCount(6);

    for (const productName of expectedProductNames) {
      await expect(productsPage.productName(productName)).toBeVisible();
    }
  });

  test('@regression product prices are visible', async ({ page }) => {
    const { productsPage } = await loginAsStandardUser(page);
    await expect(productsPage.productPrice(products.backpack.price)).toBeVisible();
    await expect(productsPage.productPrice(products.bikeLight.price)).toBeVisible();
    await expect(productsPage.productPrice(products.fleeceJacket.price)).toBeVisible();
  });

  test('@regression product images are visible', async ({ page }) => {
    const { productsPage } = await loginAsStandardUser(page);
    await expect(productsPage.productImage('backpack')).toBeVisible();
    await expect(productsPage.productImage('bikeLight')).toBeVisible();
  });

  test('@regression product sort A-Z orders names ascending', async ({ page }) => {
    const { productsPage } = await loginAsStandardUser(page);
    await productsPage.sortBy('az');

    const names = await productsPage.visibleProductNames();
    expect(names).toEqual([...names].sort());
  });

  test('@regression product sort Z-A orders names descending', async ({ page }) => {
    const { productsPage } = await loginAsStandardUser(page);
    await productsPage.sortBy('za');

    const names = await productsPage.visibleProductNames();
    expect(names).toEqual([...names].sort().reverse());
  });

  test('@regression product sort price low-high orders prices ascending', async ({ page }) => {
    const { productsPage } = await loginAsStandardUser(page);
    await productsPage.sortBy('lohi');

    const prices = await productsPage.visibleProductPrices();
    expect(prices).toEqual([...prices].sort((a, b) => a - b));
  });

  test('@regression product sort price high-low orders prices descending', async ({ page }) => {
    const { productsPage } = await loginAsStandardUser(page);
    await productsPage.sortBy('hilo');

    const prices = await productsPage.visibleProductPrices();
    expect(prices).toEqual([...prices].sort((a, b) => b - a));
  });
});
