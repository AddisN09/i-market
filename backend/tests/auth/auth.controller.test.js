 jest.mock("../../models/User", () => {
    return jest.fn().mockImplementation(() => ({
        save: jest.fn().mockResolvedValue(true),
    }));
});

jest.mock("bcryptjs");
jest.mock("jsonwebtoken");

const authController = require("../../controllers/authController");
const User = require("../../models/User");
const bcrypt = require("bcryptjs");

User.findOne = jest.fn();

describe("AUTH CONTROLLER TESTS", () => {
    let req, res;

    beforeEach(() => {
        req = { body: {} };

        res = {
            status: jest.fn().mockReturnThis(),
            json: jest.fn(),
        };

        jest.clearAllMocks();
    });

    it("should register a user successfully", async () => {
        req.body = {
            name: "John",
            email: "john@mail.com",
            password: "Password@123",
            role: "student",
        };

        User.findOne.mockResolvedValue(null);
        bcrypt.hash.mockResolvedValue("hashedPassword");

        await authController.register(req, res);

        expect(User.findOne).toHaveBeenCalledWith({
            email: "john@mail.com",
        });

        expect(res.status).toHaveBeenCalledWith(201);
    });

    it("should return 400 if user already exists", async () => {
        req.body = {
            name: "John",
            email: "john@mail.com",
            password: "Password@123",
            role: "student",
        };

        User.findOne.mockResolvedValue({ email: "john@mail.com" });

        await authController.register(req, res);

        expect(res.status).toHaveBeenCalledWith(400);
        expect(res.json).toHaveBeenCalledWith({
            message: "Email already exists",
        });
    });
});