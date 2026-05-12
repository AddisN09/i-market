const mockRequest = ({
  body = {},
  params = {},
  query = {},
  user = {},
  file = null,
  app = null,
} = {}) => ({
  body,
  params,
  query,
  user,
  file,
  app: app || {
    get: jest.fn().mockReturnValue({
      to: jest.fn().mockReturnValue({
        emit: jest.fn(),
      }),
      emit: jest.fn(),
    }),
  },
});

module.exports = mockRequest;