 jest.mock("../../models/Chat", () => ({
  create: jest.fn(),
  find: jest.fn(),
  findById: jest.fn(),
}));

jest.mock("../../models/ChatRoom", () => ({
  findById: jest.fn(),
  findOne: jest.fn(),
  create: jest.fn(),
}));

// ✅ MOCK NOTIFICATIONS (IMPORTANT FIX)
jest.mock("../../utils/notificationEngine", () =>
  jest.fn().mockResolvedValue(true)
);

jest.mock("../../utils/createNotification", () =>
  jest.fn().mockResolvedValue(true)
);

const chatController = require("../../controllers/chatController");
const Chat = require("../../models/Chat");
const ChatRoom = require("../../models/ChatRoom");

describe("CHAT CONTROLLER TESTS", () => {
  let req, res;

  beforeEach(() => {
    res = {
      status: jest.fn().mockReturnThis(),
      json: jest.fn(),
    };

    jest.clearAllMocks();
  });

  // ================= SEND MESSAGE =================
  it("should send message", async () => {
    req = {
      body: {
        roomId: "room1",
        message: "Hello",
      },
      user: {
        _id: "u1",
      },
      file: null,
      app: {
        get: jest.fn().mockReturnValue({
          to: jest.fn().mockReturnThis(),
          emit: jest.fn(),
        }),
      },
    };

    ChatRoom.findById.mockReturnValue({
      populate: jest.fn().mockResolvedValue({
        members: [
          { _id: "u1", name: "John" },
          { _id: "u2", name: "Jane" },
        ],
      }),
    });

    Chat.create.mockResolvedValue({
      _id: "msg1",
      sender: "u1",
      message: "Hello",
    });

    Chat.findById.mockReturnValue({
      populate: jest.fn().mockResolvedValue({
        _id: "msg1",
        sender: { _id: "u1", name: "John" },
        message: "Hello",
      }),
    });

    await chatController.sendMessage(req, res);

    expect(Chat.create).toHaveBeenCalled();
    expect(res.status).toHaveBeenCalledWith(201);
  });

  // ================= GET CHAT BY ID =================
  it("should get chat by id", async () => {
    req = {
      params: { id: "room1" },
    };

    const mockChat = { _id: "room1", members: [] };
    const mockMessages = [{ message: "Hi", sender: { name: "John" } }];

    ChatRoom.findById.mockReturnValue({
      populate: jest.fn().mockReturnValue({
        lean: jest.fn().mockResolvedValue(mockChat),
      }),
    });

    Chat.find.mockReturnValue({
      populate: jest.fn().mockReturnValue({
        sort: jest.fn().mockReturnValue({
          lean: jest.fn().mockResolvedValue(mockMessages),
        }),
      }),
    });

    await chatController.getChatById(req, res);

    expect(res.json).toHaveBeenCalledWith({
      ...mockChat,
      messages: mockMessages,
    });
  });

  // ================= ERROR CASE =================
  it("should return 400 if missing message and roomId", async () => {
    req = {
      body: {},
      user: { _id: "u1" },
      file: null,
    };

    await chatController.sendMessage(req, res);

    expect(res.status).toHaveBeenCalledWith(400);
  });
});