import { test, expect } from "../src/fixtures/api.fixture";
import { validPost, updatedPost } from "../src/data/posts.data";
import { expectPostShape } from "../src/utils/assertions";

test.describe("Posts API", () => {
  test("@smoke @regression GET /posts returns a collection", async ({
    postsApi,
  }) => {
    const response = await postsApi.getAll();
    expect(response.status()).toBe(200);
    expect(Array.isArray(await response.json())).toBeTruthy();
    const rows = await response.json();
    expect(rows.length).toBeGreaterThan(0);
    expectPostShape(rows[0]);
  });

  test("@smoke @regression GET /posts/:id returns the requested post", async ({
    postsApi,
  }) => {
    const response = await postsApi.getById(1);
    expect(response.status()).toBe(200);
    const body = await response.json();
    expectPostShape(body);
    expect(body.id).toBe(1);
  });

  test("@regression GET /posts/:id returns 404 for an unknown resource", async ({
    postsApi,
  }) => {
    const response = await postsApi.getById(999999);
    expect(response.status()).toBe(404);
  });

  test("@smoke @regression POST /posts accepts a valid payload", async ({
    postsApi,
  }) => {
    const response = await postsApi.create(validPost);
    expect(response.status()).toBe(201);
    const body = await response.json();
    expect(body).toEqual(expect.objectContaining(validPost));
    expect(body.id).toEqual(expect.any(Number));
  });

  test("@regression PUT /posts/:id accepts a replacement representation", async ({
    postsApi,
  }) => {
    const payload = {
      userId: 3,
      title: "Replacement title",
      body: "Replacement body",
    };
    const response = await postsApi.replace(1, payload);
    expect(response.status()).toBe(200);
    expect(await response.json()).toEqual(
      expect.objectContaining({ ...payload, id: 1 }),
    );
  });

  test("@regression PATCH /posts/:id updates selected fields", async ({
    postsApi,
  }) => {
    const response = await postsApi.update(1, updatedPost);
    expect(response.status()).toBe(200);
    const body = await response.json();
    expect(body.id).toBe(1);
    expect(body.title).toBe(updatedPost.title);
  });

  test("@regression DELETE /posts/:id returns a successful delete response", async ({
    postsApi,
  }) => {
    const response = await postsApi.delete(1);
    expect([200, 204]).toContain(response.status());
  });

  test("@regression validates JSON response content type", async ({
    postsApi,
  }) => {
    const response = await postsApi.getById(1);
    expect(response.headers()["content-type"]).toContain("application/json");
  });
});
