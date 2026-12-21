import { test, expect } from '../src/fixtures/api.fixture';
import { expectCommentShape } from '../src/utils/assertions';

test.describe('Comments API', () => {
  test('@smoke @regression filters comments by postId', async ({ commentsApi }) => {
    const response = await commentsApi.getByPostId(1);
    expect(response.status()).toBe(200);
    const comments = await response.json();
    expect(Array.isArray(comments)).toBeTruthy();
    for (const comment of comments) {
      expect(comment.postId).toBe(1);
      expectCommentShape(comment);
    }
  });

  test('@regression gets a comment by id', async ({ commentsApi }) => {
    const response = await commentsApi.getById(1);
    expect(response.status()).toBe(200);
    const comment = await response.json();
    expectCommentShape(comment);
    expect(comment.id).toBe(1);
  });
});