const mockPopulate = require("../helpers/mockPopulate");

const createModelMock = () => ({
  find: jest.fn(),
  findOne: jest.fn(),
  findById: jest.fn(),
  create: jest.fn(),
  findByIdAndUpdate: jest.fn(),
  findByIdAndDelete: jest.fn(),
  findOneAndUpdate: jest.fn(),
  updateMany: jest.fn(),
  deleteMany: jest.fn(),
  countDocuments: jest.fn(),
});

module.exports = {
  User: createModelMock(),
  InternshipPost: createModelMock(),
  InternshipApplication: createModelMock(),
  Chat: createModelMock(),
  ChatRoom: createModelMock(),
  Notification: createModelMock(),
  Report: createModelMock(),
  CV: createModelMock(),
  Payment: createModelMock(),
  UniversityApplication: createModelMock(),
  Profile: createModelMock(),
};