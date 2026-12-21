import { expect, type Page } from '@playwright/test';
import { BasePage } from './base.page';

export class InventoryPage extends BasePage {
  readonly title;
  readonly cartBadge;
  private readonly cartLink;
  private readonly sortSelect;

  constructor(page: Page) {
    super(page);
    this.title = page.getByTestId('title');
    this.cartBadge = page.getByTestId('shopping-cart-badge');
    this.cartLink = page.getByTestId('shopping-cart-link');
    this.sortSelect = page.getByTestId('product-sort-container');
  }

  product(name: string) {
    return this.page.locator('.inventory_item').filter({
      has: this.page.getByText(name, { exact: true })
    });
  }

  async expectLoaded(): Promise<void> {
    await expect(this.title).toHaveText('Products');
  }

  async addProduct(name: string): Promise<void> {
    const item = this.product(name);
    await expect(item).toBeVisible();
    await item.getByRole('button', { name: 'Add to cart' }).click();
  }

  async removeProduct(name: string): Promise<void> {
    const item = this.product(name);
    await item.getByRole('button', { name: 'Remove' }).click();
  }

  async sortBy(value: 'az' | 'za' | 'lohi' | 'hilo'): Promise<void> {
    await this.sortSelect.selectOption(value);
  }

  async openCart(): Promise<void> {
    await this.cartLink.click();
  }
}
