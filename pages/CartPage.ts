import { expect, type Locator, type Page } from '@playwright/test';
import type { ProductKey } from '../fixtures/productExpectations';
import { products } from '../fixtures/productExpectations';

export class CartPage {
  readonly page: Page;
  readonly title: Locator;
  readonly continueShoppingButton: Locator;
  readonly checkoutButton: Locator;
  readonly cartItems: Locator;

  constructor(page: Page) {
    this.page = page;
    this.title = page.locator('[data-test="title"]');
    this.continueShoppingButton = page.locator('[data-test="continue-shopping"]');
    this.checkoutButton = page.locator('[data-test="checkout"]');
    this.cartItems = page.locator('[data-test="inventory-item"]');
  }

  async expectLoaded(): Promise<void> {
    await expect(this.page).toHaveURL(/.*cart\.html/);
    await expect(this.title).toHaveText('Your Cart');
  }

  async expectProductVisible(product: ProductKey): Promise<void> {
    await expect(this.page.locator('[data-test="inventory-item-name"]', { hasText: products[product].name })).toBeVisible();
  }

  async removeProduct(product: ProductKey): Promise<void> {
    await this.page.locator(`[data-test="remove-${products[product].slug}"]`).click();
  }

  async continueShopping(): Promise<void> {
    await this.continueShoppingButton.click();
  }

  async checkout(): Promise<void> {
    await this.checkoutButton.click();
  }
}
