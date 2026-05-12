const mockPopulate = (data) => ({
  populate: jest.fn().mockReturnThis(),
  sort: jest.fn().mockReturnThis(),
  lean: jest.fn().mockResolvedValue(data),
  exec: jest.fn().mockResolvedValue(data),
  then: (resolve) => resolve(data),
});

module.exports = mockPopulate;