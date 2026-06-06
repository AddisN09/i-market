jest.mock("../../models/User", () =>
  require("../__mocks__/mockModels").User
);

jest.mock("../../models/InternshipPost", () =>
  require("../__mocks__/mockModels").InternshipPost
);

jest.mock("../../models/InternshipApplication", () =>
  require("../__mocks__/mockModels").InternshipApplication
);

jest.mock("../../models/Chat", () =>
  require("../__mocks__/mockModels").Chat
);

jest.mock("../../models/ChatRoom", () =>
  require("../__mocks__/mockModels").ChatRoom
);

jest.mock("../../models/Notification", () =>
  require("../__mocks__/mockModels").Notification
);

jest.mock("../../models/Report", () =>
  require("../__mocks__/mockModels").Report
);

jest.mock("../../models/CV", () =>
  require("../__mocks__/mockModels").CV
);

jest.mock("../../models/Payment", () =>
  require("../__mocks__/mockModels").Payment
);

jest.mock("../../models/Profile", () =>
  require("../__mocks__/mockModels").Profile
);

jest.mock("axios", () =>
  require("../__mocks__/mockAxios")
);

jest.mock("bcryptjs", () =>
  require("../__mocks__/mockBcrypt")
);

jest.mock("nodemailer", () =>
  require("../__mocks__/mockNodemailer")
);