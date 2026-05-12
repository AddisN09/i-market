const mockSave = (obj = {}) => ({
  ...obj,
  save: jest.fn().mockResolvedValue(true),
  deleteOne: jest.fn().mockResolvedValue(true),
});

module.exports = mockSave;