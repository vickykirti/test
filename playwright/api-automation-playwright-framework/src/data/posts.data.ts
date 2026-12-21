import type { Post } from "../types/post.types";

export const validPost: Omit<Post, "id"> = {
  userId: 7,
  title: "API automation test post",
  body: "Created by the Playwright API automation portfolio framework.",
};

export const updatedPost: Partial<Post> = {
  title: "Updated API automation test title",
};
