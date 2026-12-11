import { expect, test } from "@playwright/test";
import { InventoryPage } from "./pages/InventoryPage";
import { LoginPage } from "./pages/LoginPage";

const password = process.env.SWAG_LABS_PASSWORD ?? "secret_sauce";

test("problem_user - kiểm tra thao tác thêm Backpack vào giỏ", async ({ page }) => {
  const login = new LoginPage(page);
  await login.open();
  await login.login("problem_user", password);
  const inventory = new InventoryPage(page);
  await inventory.expectLoaded();
  await inventory.addProduct("sauce-labs-backpack");
  await expect(page.locator('[data-test="shopping-cart-badge"]')).toHaveText("1");
});
