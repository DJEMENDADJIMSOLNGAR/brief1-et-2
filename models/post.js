// models/post.js
class Post {
  static async create(data) {
    if (!data.title) throw new Error('Title is required');
    return { ...data, id: 'post123' };
  }
}

module.exports = Post;
