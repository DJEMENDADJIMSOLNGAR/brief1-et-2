// models/user.js
class User {
  static async create(data) {
    if (!data.email.includes('@')) throw new Error('Invalid email');
    return { ...data, id: 'user123' };
  }
}

module.exports = User;
