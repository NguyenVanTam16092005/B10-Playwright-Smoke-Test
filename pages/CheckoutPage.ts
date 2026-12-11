import { expect, type Page } from "@playwright/test";

export class CheckoutPage {
  constructor(private readonly page: Page) {}

  async enterCustomer(firstName: string, lastName: string, postalCode: string) {
    await this.page.locator('[data-test="firstName"]').fill(firstName);
    await this.page.locator('[data-test="lastName"]').fill(lastName);
    await this.page.locator('[data-test="postalCode"]').fill(postalCode);
  }

  async continue() {
    await this.page.locator('[data-test="continue"]').click();
  }

  async expectPostalCodeError() {
    await expect(this.page.locator('[data-test="error"]')).toContainText("Postal Code is required");
  }

  async expectTotals() {
    await expect(this.page.locator('[data-test="subtotal-label"]')).toHaveText("Item total: $39.98");
    await expect(this.page.locator('[data-test="tax-label"]')).toHaveText("Tax: $3.20");
    await expect(this.page.locator('[data-test="total-label"]')).toHaveText("Total: $43.18");
  }

  async finishOrder() {
    await this.page.locator('[data-test="finish"]').click();
    await expect(this.page.locator('[data-test="complete-header"]')).toHaveText(
      "Thank you for your order!",
    );
  }
}
