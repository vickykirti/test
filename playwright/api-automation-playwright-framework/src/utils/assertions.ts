import { expect } from "@playwright/test";

export function expectPostShape(value: unknown): void {
  expect(value).toEqual(
    expect.objectContaining({
      userId: expect.any(Number),
      id: expect.any(Number),
      title: expect.any(String),
      body: expect.any(String),
    }),
  );
}

export function expectCommentShape(value: unknown): void {
  expect(value).toEqual(
    expect.objectContaining({
      postId: expect.any(Number),
      id: expect.any(Number),
      name: expect.any(String),
      email: expect.any(String),
      body: expect.any(String),
    }),
  );
}
