import { test as base, expect, APIRequestContext } from "@playwright/test";
import { env } from "../config/env";
import { PostsApi } from "../services/posts.api";
import { CommentsApi } from "../services/comments.api";

type ApiFixtures = {
  api: APIRequestContext;
  postsApi: PostsApi;
  commentsApi: CommentsApi;
};

export const test = base.extend<ApiFixtures>({
  api: async ({ playwright }, use) => {
    const api = await playwright.request.newContext({
      baseURL: env.baseUrl,
      timeout: env.timeout,
      extraHTTPHeaders: {
        Accept: "application/json",
        "Content-Type": "application/json",
      },
    });
    await use(api);
    await api.dispose();
  },

  postsApi: async ({ api }, use) => {
    await use(new PostsApi(api));
  },

  commentsApi: async ({ api }, use) => {
    await use(new CommentsApi(api));
  },
});

export { expect };
