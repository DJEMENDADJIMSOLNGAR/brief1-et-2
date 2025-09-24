module.exports = {
  connect: jest.fn(),
  disconnect: jest.fn(),
  User: {
    create: jest.fn(),
    findById: jest.fn(),
  },
  Post: {
    create: jest.fn(),
    findById: jest.fn(),
  },
};
