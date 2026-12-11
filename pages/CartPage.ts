import { expect, type Page } from "@playwright/test";

export class CartPage {
  constructor(private readonly page: Page) {}

  async expectItemCount(count: number) {
    await expect(this.page.locator('[data-test="inventory-item"]')).toHaveCount(count);
  }

  async removeProduct(slug: string) {
    await this.page.locator(`[data-test="remove-${slug}"]`).click();
  }

  async checkout() {
    await this.page.locator('[data-test="checkout"]').click();
  }
}
