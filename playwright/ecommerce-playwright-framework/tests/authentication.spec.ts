import { test, expect } from "../src/fixtures/test-fixtures";
import { users } from "../src/config/test-data";

test.describe("Authentication", () => {
  test("@smoke @regression allows a standard user to sign in", async ({
    page,
    loginPage,
    inventoryPage,
  }) => {
    await loginPage.open();
    await loginPage.login(users.standard.username, users.standard.password);
    await inventoryPage.expectLoaded();
    await expect(page).toHaveURL("inventory.html");
  });

  test("@regression blocks a locked-out user", async ({ loginPage }) => {
    await loginPage.open();
    await loginPage.login(users.locked.username, users.locked.password);
    await loginPage.expectLoginError("Sorry, this user has been locked out.");
  });

  test("@regression validates required credentials", async ({ loginPage }) => {
    await loginPage.open();
    await loginPage.login("", "");
    await loginPage.expectLoginError("Username is required");
  });
});
