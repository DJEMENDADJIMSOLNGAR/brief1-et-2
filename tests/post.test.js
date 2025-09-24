// tests/post.test.js
const Post = require('../models/post');

describe('Post model', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('should create a post with valid data', async () => {
    const mockPost = { title: 'Titre', content: 'Contenu', authorId: '123' };
    const result = await Post.create(mockPost);
    expect(result).toEqual({ ...mockPost, id: 'post123' });
  });

  it('should fail if title is missing', async () => {
    const mockPost = { content: 'Contenu', authorId: '123' };
    await expect(Post.create(mockPost)).rejects.toThrow('Title is required');
  });
});
