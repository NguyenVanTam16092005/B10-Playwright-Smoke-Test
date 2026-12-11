import { expect, type Page } from "@playwright/test";

export class InventoryPage {
  constructor(private readonly page: Page) {}

  async expectLoaded() {
    await expect(this.page.locator('[data-test="title"]')).toHaveText("Products");
  }

  async sortByPriceAscending() {
    await this.page.locator('[data-test="product-sort-container"]').selectOption("lohi");
  }

  async prices() {
    const values = await this.page.locator('[data-test="inventory-item-price"]').allTextContents();
    return values.map((value) => Number(value.replace("$", "")));
  }

  async addProduct(slug: string) {
    await this.page.locator(`[data-test="add-to-cart-${slug}"]`).click();
  }

  async openCart() {
    await this.page.locator('[data-test="shopping-cart-link"]').click();
  }

  async expectCartCount(count: number) {
    await expect(this.page.locator('[data-test="shopping-cart-badge"]')).toHaveText(String(count));
  }

  async expectCartEmpty() {
    await expect(this.page.locator('[data-test="shopping-cart-badge"]')).toHaveCount(0);
  }
}
