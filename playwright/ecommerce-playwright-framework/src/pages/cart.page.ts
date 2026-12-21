import { expect, type Page } from '@playwright/test';
import { BasePage } from './base.page';

export class CartPage extends BasePage {
  readonly title;
  private readonly checkoutButton;
  private readonly continueShoppingButton;

  constructor(page: Page) {
    super(page);
    this.title = page.getByTestId('title');
    this.checkoutButton = page.getByTestId('checkout');
    this.continueShoppingButton = page.getByTestId('continue-shopping');
  }

  item(name: string) {
    return this.page.locator('.cart_item').filter({
      has: this.page.getByText(name, { exact: true })
    });
  }

  async expectLoaded(): Promise<void> {
    await expect(this.title).toHaveText('Your Cart');
  }

  async expectItemPresent(name: string): Promise<void> {
    await expect(this.item(name)).toBeVisible();
  }

  async expectItemAbsent(name: string): Promise<void> {
    await expect(this.item(name)).toHaveCount(0);
  }

  async removeItem(name: string): Promise<void> {
    await this.item(name).getByRole('button', { name: 'Remove' }).click();
  }

  async checkout(): Promise<void> {
    await this.checkoutButton.click();
  }

  async continueShopping(): Promise<void> {
    await this.continueShoppingButton.click();
  }
}
