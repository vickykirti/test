import { test, expect } from "../src/fixtures/api.fixture";
import { expectPostShape } from "../src/utils/assertions";

test.describe("API contract and data quality", () => {
  test("@regression verifies required post fields and types", async ({
    postsApi,
  }) => {
    const response = await postsApi.getById(5);
    expect(response.status()).toBe(200);
    const post = await response.json();
    expectPostShape(post);
    expect(Number.isInteger(post.userId)).toBeTruthy();
    expect(Number.isInteger(post.id)).toBeTruthy();
    expect(post.title.trim().length).toBeGreaterThan(0);
    expect(post.body.trim().length).toBeGreaterThan(0);
  });
});
