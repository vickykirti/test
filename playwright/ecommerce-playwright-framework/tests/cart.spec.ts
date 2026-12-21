import { test, expect } from "../src/fixtures/test-fixtures";
import { users, products } from "../src/config/test-data";

test.describe("Shopping cart", () => {
  test.beforeEach(async ({ loginPage }) => {
    await loginPage.open();
    await loginPage.login(users.standard.username, users.standard.password);
  });

  test("@smoke @regression adds products and updates the cart badge", async ({
    inventoryPage,
  }) => {
    await inventoryPage.addProduct(products.backpack);
    await inventoryPage.addProduct(products.bikeLight);
    await expect(inventoryPage.cartBadge).toHaveText("2");
  });

  test("@regression removes a product from the inventory", async ({
    inventoryPage,
  }) => {
    await inventoryPage.addProduct(products.backpack);
    await inventoryPage.removeProduct(products.backpack);
    await expect(inventoryPage.cartBadge).toHaveCount(0);
  });

  test("@regression verifies cart contents and removes an item", async ({
    inventoryPage,
    cartPage,
  }) => {
    await inventoryPage.addProduct(products.backpack);
    await inventoryPage.addProduct(products.bikeLight);
    await inventoryPage.openCart();

    await cartPage.expectLoaded();
    await cartPage.expectItemPresent(products.backpack);
    await cartPage.expectItemPresent(products.bikeLight);
    await cartPage.removeItem(products.backpack);
    await cartPage.expectItemAbsent(products.backpack);
    await cartPage.expectItemPresent(products.bikeLight);
  });

  test("@regression sorts products alphabetically", async ({
    inventoryPage,
    page,
  }) => {
    await inventoryPage.sortBy("az");
    const names = await page.locator(".inventory_item_name").allTextContents();
    expect(names).toEqual([...names].sort((a, b) => a.localeCompare(b)));
  });
});
