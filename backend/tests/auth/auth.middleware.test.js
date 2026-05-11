 const jwt = require("jsonwebtoken");
const User = require("../../models/User.js");
const { protect, allowRoles } = require("../../middlewares/authMiddleware.js");

// mock external dependencies
jest.mock("jsonwebtoken");
jest.mock("../../models/User.js");

// optional: silence console.error noise during tests
jest.spyOn(console, "error").mockImplementation(() => {});

describe("AUTH MIDDLEWARE TESTS", () => {
  let req, res, next;

  beforeEach(() => {
    jest.clearAllMocks();

    req = { headers: {} };

    res = {
      status: jest.fn().mockReturnThis(),
      json: jest.fn(),
    };

    next = jest.fn();
  });

  // ================= NO TOKEN =================
  test("should return 401 if no token provided", async () => {
    await protect(req, res, next);

    expect(res.status).toHaveBeenCalledWith(401);
    expect(next).not.toHaveBeenCalled();
  });

  // ================= INVALID TOKEN =================
  test("should return 401 if token is invalid", async () => {
    req.headers.authorization = "Bearer badtoken";

    jwt.verify.mockImplementation(() => {
      throw new Error("Invalid token");
    });

    await protect(req, res, next);

    expect(res.status).toHaveBeenCalledWith(401);
    expect(next).not.toHaveBeenCalled();
  });

  // ================= VALID TOKEN =================
  test("should allow request with valid token", async () => {
    req.headers.authorization = "Bearer goodtoken";

    jwt.verify.mockReturnValue({
      id: "123",
      role: "student",
    });

    // 🔥 IMPORTANT: mock mongoose chain properly
    User.findById.mockReturnValue({
      select: jest.fn().mockResolvedValue({
        _id: "123",
        role: "student",
      }),
    });

    await protect(req, res, next);

    expect(next).toHaveBeenCalled();
  });

  // ================= ROLE ALLOWED =================
  test("should allow correct role access", () => {
    req.user = { role: "admin" };

    const middleware = allowRoles("admin", "supervisor");

    middleware(req, res, next);

    expect(next).toHaveBeenCalled();
  });

  // ================= ROLE BLOCKED =================
  test("should block incorrect role access", () => {
    req.user = { role: "student" };

    const middleware = allowRoles("admin");

    middleware(req, res, next);

    expect(res.status).toHaveBeenCalledWith(403);
    expect(next).not.toHaveBeenCalled();
  });
});