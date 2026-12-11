import { expect, test } from "@playwright/test";
import { CartPage } from "./pages/CartPage";
import { CheckoutPage } from "./pages/CheckoutPage";
import { InventoryPage } from "./pages/InventoryPage";
import { LoginPage } from "./pages/LoginPage";

const username = process.env.TEST_USER ?? "standard_user";
const password = process.env.SWAG_LABS_PASSWORD ?? "secret_sauce";

async function loginAsConfiguredUser(page: import("@playwright/test").Page) {
  const login = new LoginPage(page);
  await login.open();
  await login.login(username, password);
  await new InventoryPage(page).expectLoaded();
}

test("01 - đăng nhập thành công", async ({ page }) => {
  await loginAsConfiguredUser(page);
  await expect(page).toHaveURL(/inventory\.html/);
});

test("02 - tài khoản bị khóa bị từ chối", async ({ page }) => {
  const login = new LoginPage(page);
  await login.open();
  await login.login("locked_out_user", password);
  await login.expectError("Sorry, this user has been locked out.");
});

test("03 - sai mật khẩu bị từ chối", async ({ page }) => {
  const login = new LoginPage(page);
  await login.open();
  await login.login("standard_user", "wrong_password");
  await login.expectError("Username and password do not match");
});

test("04 - sắp xếp giá từ thấp đến cao", async ({ page }) => {
  await loginAsConfiguredUser(page);
  const inventory = new InventoryPage(page);
  await inventory.sortByPriceAscending();
  const prices = await inventory.prices();
  expect(prices).toEqual([...prices].sort((a, b) => a - b));
});

test("05 - thêm hai sản phẩm thì giỏ hiển thị hai", async ({ page }) => {
  await loginAsConfiguredUser(page);
  const inventory = new InventoryPage(page);
  await inventory.addProduct("sauce-labs-backpack");
  await inventory.addProduct("sauce-labs-bike-light");
  await inventory.expectCartCount(2);
});

test("06 - xóa sản phẩm khỏi giỏ", async ({ page }) => {
  await loginAsConfiguredUser(page);
  const inventory = new InventoryPage(page);
  await inventory.addProduct("sauce-labs-backpack");
  await inventory.openCart();
  const cart = new CartPage(page);
  await cart.expectItemCount(1);
  await cart.removeProduct("sauce-labs-backpack");
  await cart.expectItemCount(0);
});

test("07 - thiếu Postal Code thì báo lỗi", async ({ page }) => {
  await loginAsConfiguredUser(page);
  const inventory = new InventoryPage(page);
  await inventory.addProduct("sauce-labs-backpack");
  await inventory.openCart();
  await new CartPage(page).checkout();
  const checkout = new CheckoutPage(page);
  await checkout.enterCustomer("Van Tam", "Nguyen", "");
  await checkout.continue();
  await checkout.expectPostalCodeError();
});

test("08 - mua hai sản phẩm và kiểm tra tổng tiền", async ({ page }) => {
  await loginAsConfiguredUser(page);
  const inventory = new InventoryPage(page);
  await inventory.addProduct("sauce-labs-backpack");
  await inventory.addProduct("sauce-labs-bike-light");
  await inventory.openCart();
  await new CartPage(page).checkout();
  const checkout = new CheckoutPage(page);
  await checkout.enterCustomer("Van Tam", "Nguyen", "700000");
  await checkout.continue();
  await checkout.expectTotals();
  await checkout.finishOrder();
});
