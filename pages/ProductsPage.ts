import { expect, type Locator, type Page } from '@playwright/test';
import type { ProductKey } from '../fixtures/productExpectations';
import { products } from '../fixtures/productExpectations';

export class ProductsPage {
  readonly page: Page;
  readonly title: Locator;
  readonly inventoryItems: Locator;
  readonly sortSelect: Locator;

  constructor(page: Page) {
    this.page = page;
    this.title = page.locator('[data-test="title"]');
    this.inventoryItems = page.locator('[data-test="inventory-item"]');
    this.sortSelect = page.locator('[data-test="product-sort-container"]');
  }

  async expectLoaded(): Promise<void> {
    await expect(this.page).toHaveURL(/.*inventory\.html/);
    await expect(this.title).toHaveText('Products');
    await expect(this.inventoryItems).toHaveCount(6);
  }

  productName(name: string): Locator {
    return this.page.locator('[data-test="inventory-item-name"]', { hasText: name });
  }

  productPrice(price: string): Locator {
    return this.page.locator('[data-test="inventory-item-price"]', { hasText: price });
  }

  productImage(product: ProductKey): Locator {
    return this.page.locator(`[data-test="inventory-item-${products[product].slug}-img"]`);
  }

  addToCart(product: ProductKey): Promise<void> {
    return this.page.locator(`[data-test="add-to-cart-${products[product].slug}"]`).click();
  }

  removeFromCart(product: ProductKey): Promise<void> {
    return this.page.locator(`[data-test="remove-${products[product].slug}"]`).click();
  }

  async sortBy(option: 'az' | 'za' | 'lohi' | 'hilo'): Promise<void> {
    await this.sortSelect.selectOption(option);
  }

  async visibleProductNames(): Promise<string[]> {
    return this.page.locator('[data-test="inventory-item-name"]').allInnerTexts();
  }

  async visibleProductPrices(): Promise<number[]> {
    const rawPrices = await this.page.locator('[data-test="inventory-item-price"]').allInnerTexts();
    return rawPrices.map((price) => Number(price.replace('$', '')));
  }
}
