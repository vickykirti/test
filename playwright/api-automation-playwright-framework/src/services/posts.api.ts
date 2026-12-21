import type { APIRequestContext, APIResponse } from "@playwright/test";
import type { Post } from "../types/post.types";

export class PostsApi {
  constructor(private readonly request: APIRequestContext) {}

  getAll(): Promise<APIResponse> {
    return this.request.get("/posts");
  }

  getById(id: number): Promise<APIResponse> {
    return this.request.get(`/posts/${id}`);
  }

  create(payload: Post): Promise<APIResponse> {
    return this.request.post("/posts", { data: payload });
  }

  replace(id: number, payload: Post): Promise<APIResponse> {
    return this.request.put(`/posts/${id}`, { data: payload });
  }

  update(id: number, payload: Partial<Post>): Promise<APIResponse> {
    return this.request.patch(`/posts/${id}`, { data: payload });
  }

  delete(id: number): Promise<APIResponse> {
    return this.request.delete(`/posts/${id}`);
  }
}
