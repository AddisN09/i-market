module.exports = (overrides = {}) => ({
  body: {},
  params: {},
  query: {},
  file: null,

  user: {
    _id: "user123",
    id: "user123",
    role: "student",
  },

  app: {
    get: jest.fn(),
  },

  ...overrides,
});