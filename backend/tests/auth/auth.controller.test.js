const {
    login,
    register,
    forgotPassword,
    changePassword,
} = require("../../controllers/authController.js");

const User = require("../../models/User");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const nodemailer = require("nodemailer");

// ================= MOCKS =================
jest.mock("../../models/User");
jest.mock("bcryptjs");
jest.mock("jsonwebtoken");
jest.mock("nodemailer");

// mock email system
const sendMailMock = jest.fn().mockResolvedValue(true);

nodemailer.createTransport = jest.fn(() => ({
    sendMail: sendMailMock,
}));

// ================= SETUP =================
describe("AUTH CONTROLLER TESTS", () => {
    let req, res;

    beforeEach(() => {
        jest.clearAllMocks();

        res = {
            status: jest.fn().mockReturnThis(),
            json: jest.fn(),
        };
    });

    // ================= LOGIN TESTS =================
    describe("LOGIN", () => {
        beforeEach(() => {
            req = {
                body: {
                    email: "test@gmail.com",
                    password: "123456",
                },
            };
        });

        test("should login successfully and return token", async () => {
            const fakeUser = {
                _id: "1",
                name: "John",
                email: "test@gmail.com",
                role: "student",
                password: "hashed",
                status: "approved",
            };

            User.findOne.mockResolvedValue(fakeUser);
            bcrypt.compare.mockResolvedValue(true);
            jwt.sign.mockReturnValue("fakeToken");

            await login(req, res);

            expect(res.json).toHaveBeenCalled();
        });

        test("should return error if user not found", async () => {
            User.findOne.mockResolvedValue(null);

            await login(req, res);

            expect(res.status).toHaveBeenCalledWith(400);
        });

        test("should return error if password is wrong", async () => {
            User.findOne.mockResolvedValue({
                password: "hashed",
                status: "approved",
                role: "student",
            });

            bcrypt.compare.mockResolvedValue(false);

            await login(req, res);

            expect(res.status).toHaveBeenCalledWith(400);
        });

        test("should block rejected users", async () => {
            User.findOne.mockResolvedValue({
                status: "rejected",
                role: "student",
            });

            await login(req, res);

            expect(res.status).toHaveBeenCalledWith(403);
        });
    });

    // ================= REGISTER TESTS =================
    describe("REGISTER", () => {
        test("should fail if required fields missing", async () => {
            req = {
                body: { email: "" },
                file: null,
            };

            await register(req, res);

            expect(res.status).toHaveBeenCalledWith(400);
        });

        test("should fail if email exists", async () => {
            req = {
                body: {
                    name: "John",
                    email: "test@gmail.com",
                    password: "Strong@123",
                    role: "student",
                },
                file: null,
            };

            User.findOne.mockResolvedValue({ email: "test@gmail.com" });

            await register(req, res);

            expect(res.status).toHaveBeenCalledWith(400);
        });

        test("should fail if password is weak", async () => {
            req = {
                body: {
                    name: "John",
                    email: "test@gmail.com",
                    password: "123",
                    role: "student",
                },
                file: null,
            };

            User.findOne.mockResolvedValue(null);

            await register(req, res);

            expect(res.status).toHaveBeenCalledWith(400);
        });

        test("should register successfully", async () => {
            req = {
                body: {
                    name: "John",
                    email: "test@gmail.com",
                    password: "Strong@123",
                    role: "student",
                },
                file: null,
                app: { get: () => null },
            };

            User.findOne.mockResolvedValue(null);

            const saveMock = jest.fn().mockResolvedValue(true);

            User.mockImplementation(() => ({
                save: saveMock,
            }));

            await register(req, res);

            expect(res.status).toHaveBeenCalled();
        });
    });

    // ================= FORGOT PASSWORD =================
    describe("FORGOT PASSWORD", () => {
        test("should return 404 if user not found", async () => {
            req = {
                body: { email: "notfound@gmail.com" },
            };

            User.findOne.mockResolvedValue(null);

            await forgotPassword(req, res);

            expect(res.status).toHaveBeenCalledWith(404);
        });

        test("should send email successfully", async () => {
            req = {
                body: { email: "test@gmail.com" },
            };

            const fakeUser = {
                email: "test@gmail.com",
                save: jest.fn(),
            };

            User.findOne.mockResolvedValue(fakeUser);

            await forgotPassword(req, res);

            expect(res.status).toHaveBeenCalledWith(200);
        });
    });

    // ================= CHANGE PASSWORD =================
    describe("CHANGE PASSWORD", () => {
        test("should fail if current password is wrong", async () => {
            req = {
                user: { id: "1" },
                body: {
                    currentPassword: "wrong",
                    newPassword: "Strong@123",
                    confirmPassword: "Strong@123",
                },
            };

            const fakeUser = { password: "hashed" };

            User.findById.mockResolvedValue(fakeUser);
            bcrypt.compare.mockResolvedValue(false);

            await changePassword(req, res);

            expect(res.status).toHaveBeenCalledWith(400);
        });

        test("should fail if passwords do not match", async () => {
            req = {
                user: { id: "1" },
                body: {
                    currentPassword: "old",
                    newPassword: "New@123",
                    confirmPassword: "Wrong@123",
                },
            };

            const fakeUser = { password: "hashed" };

            User.findById.mockResolvedValue(fakeUser);
            bcrypt.compare.mockResolvedValue(true);

            await changePassword(req, res);

            expect(res.status).toHaveBeenCalledWith(400);
        });
    });
});