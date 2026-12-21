import { expect, type Page } from '@playwright/test';
import { BasePage } from './base.page';

export class CheckoutPage extends BasePage {
  private readonly firstName;
  private readonly lastName;
  private readonly postalCode;
  private readonly continueButton;
  private readonly finishButton;
  private readonly confirmationHeader;
  private readonly errorMessage;
  readonly summaryTitle;

  constructor(page: Page) {
    super(page);
    this.firstName = page.getByTestId('firstName');
    this.lastName = page.getByTestId('lastName');
    this.postalCode = page.getByTestId('postalCode');
    this.continueButton = page.getByTestId('continue');
    this.finishButton = page.getByTestId('finish');
    this.confirmationHeader = page.getByTestId('complete-header');
    this.errorMessage = page.getByTestId('error');
    this.summaryTitle = page.getByTestId('title');
  }

  async enterCustomerDetails(first: string, last: string, postal: string): Promise<void> {
    await this.firstName.fill(first);
    await this.lastName.fill(last);
    await this.postalCode.fill(postal);
    await this.continueButton.click();
  }

  async expectCheckoutError(message: string): Promise<void> {
    await expect(this.errorMessage).toContainText(message);
  }

  async expectOverview(): Promise<void> {
    await expect(this.summaryTitle).toHaveText('Checkout: Overview');
  }

  async finishOrder(): Promise<void> {
    await this.finishButton.click();
  }

  async expectOrderComplete(): Promise<void> {
    await expect(this.confirmationHeader).toHaveText('Thank you for your order!');
  }
}
