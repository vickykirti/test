import { test, expect } from "../src/fixtures/test-fixtures";
import { users, products, checkoutCustomer } from "../src/config/test-data";

test.describe("Checkout", () => {
  test.beforeEach(async ({ loginPage, inventoryPage }) => {
    await loginPage.open();
    await loginPage.login(users.standard.username, users.standard.password);
    await inventoryPage.addProduct(products.backpack);
    await inventoryPage.openCart();
  });

  test("@smoke @regression completes an order successfully", async ({
    cartPage,
    checkoutPage,
  }) => {
    await cartPage.checkout();
    await checkoutPage.enterCustomerDetails(
      checkoutCustomer.firstName,
      checkoutCustomer.lastName,
      checkoutCustomer.postalCode,
    );
    await checkoutPage.expectOverview();
    await checkoutPage.finishOrder();
    await checkoutPage.expectOrderComplete();
  });

  test("@regression requires first name during checkout", async ({
    cartPage,
    checkoutPage,
  }) => {
    await cartPage.checkout();
    await checkoutPage.enterCustomerDetails(
      "",
      checkoutCustomer.lastName,
      checkoutCustomer.postalCode,
    );
    await checkoutPage.expectCheckoutError("First Name is required");
  });
});
