 const adminController = require("../../controllers/adminController.js");
const User = require("../../models/User.js");

jest.mock("../../models/User");

User.findByIdAndDelete = jest.fn();
User.find = jest.fn();

describe("ADMIN CONTROLLER TESTS", () => {
  let req, res;

  beforeEach(() => {
    req = {};
    res = {
      json: jest.fn(),
      status: jest.fn().mockReturnThis(),
    };

    jest.clearAllMocks();
  });

  // ================= GET ALL USERS =================
  it("should get all users", async () => {
    const mockUsers = [
      { _id: "u1", name: "John" },
      { _id: "u2", name: "Jane" },
    ];

    User.find.mockReturnValue({
      populate: jest.fn().mockReturnValue({
        select: jest.fn().mockResolvedValue(mockUsers),
      }),
    });

    await adminController.getAllUsers(req, res);

    expect(User.find).toHaveBeenCalled();
    expect(res.json).toHaveBeenCalledWith(mockUsers);
  });

  // ================= DELETE USER NOT FOUND =================
  it("should handle delete user (even if user not found)", async () => {
  req = { params: { id: "123" } };

  User.findByIdAndDelete.mockResolvedValue(null);

  await adminController.deleteUser(req, res);

  expect(User.findByIdAndDelete).toHaveBeenCalledWith("123");

  // controller always responds success
  expect(res.json).toHaveBeenCalledWith({
    message: "User deleted",
  });
});
   });