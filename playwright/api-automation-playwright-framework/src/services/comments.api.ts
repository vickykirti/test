import type { APIRequestContext, APIResponse } from "@playwright/test";

export class CommentsApi {
  constructor(private readonly request: APIRequestContext) {}

  getByPostId(postId: number): Promise<APIResponse> {
    return this.request.get("/comments", { params: { postId } });
  }

  getById(id: number): Promise<APIResponse> {
    return this.request.get(`/comments/${id}`);
  }
}
