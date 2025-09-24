// tests/user.test.js
const User = require('../models/user');

describe('User model', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('should create a user with valid data', async () => {
    const mockUser = { name: 'Amina', email: 'amina@example.com' };
    const result = await User.create(mockUser);
    expect(result).toEqual({ ...mockUser, id: 'user123' });
  });

  it('should fail with invalid email', async () => {
    const mockUser = { name: 'Amina', email: 'invalid-email' };
    await expect(User.create(mockUser)).rejects.toThrow('Invalid email');
  });
});
