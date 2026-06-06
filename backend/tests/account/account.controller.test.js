const mockRequest = require("../helpers/mockRequest.js");
const mockResponse = require("../helpers/mockResponse.js");
const resetMocks = require("../helpers/resetMocks.js");

const User = require("../__mocks__/mockModels.js").User;
const { deleteAccount } = require("../../services/accountDeletionService.js");

jest.mock("../../services/accountDeletionService.js", () => ({
  deleteAccount: jest.fn(),
}));

const accountController = require("../../controllers/accountController.js");

describe("ACCOUNT CONTROLLER TESTS", () => {
  let req;
  let res;

  beforeEach(() => {
    resetMocks();

    req = mockRequest({
      user: { _id: "user123", email: "test@mail.com" },
      body: {},
    });

    res = mockResponse();
  });

  // ================= DELETE ACCOUNT SUCCESS =================
  it("should delete account successfully", async () => {
    deleteAccount.mockResolvedValue(true);

    req.body.password = "password123";

    await accountController.deleteMyAccount(req, res);

    expect(deleteAccount).toHaveBeenCalledWith(req.user, "password123");
    expect(res.status).toHaveBeenCalledWith(200);
    expect(res.json).toHaveBeenCalledWith({
      message: "Account deleted successfully",
    });
  });

  // ================= MISSING PASSWORD =================
  it("should return 400 if password is missing", async () => {
    req.body.password = undefined;

    await accountController.deleteMyAccount(req, res);

    expect(res.status).toHaveBeenCalledWith(400);
    expect(res.json).toHaveBeenCalledWith({
      message: "Password is required",
    });
  });

  // ================= SERVICE ERROR =================
  it("should return 400 if deleteAccount fails", async () => {
    req.body.password = "wrongpass";

    deleteAccount.mockRejectedValue(new Error("Invalid password"));

    await accountController.deleteMyAccount(req, res);

    expect(res.status).toHaveBeenCalledWith(400);
    expect(res.json).toHaveBeenCalledWith({
      message: "Invalid password",
    });
  });
});