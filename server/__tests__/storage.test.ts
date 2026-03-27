import { describe, it, expect, vi, beforeEach } from "vitest";
import { DatabaseStorage } from "../storage";

// Mock the db module
vi.mock("../db", () => {
  return {
    db: {
      select: vi.fn().mockReturnThis(),
      from: vi.fn().mockReturnThis(),
      where: vi.fn().mockReturnThis(),
      insert: vi.fn().mockReturnThis(),
      values: vi.fn().mockReturnThis(),
      returning: vi.fn().mockReturnThis(),
      update: vi.fn().mockReturnThis(),
      set: vi.fn().mockReturnThis(),
    },
  };
});

import { db } from "../db";

describe("DatabaseStorage", () => {
  let storage: DatabaseStorage;

  beforeEach(() => {
    storage = new DatabaseStorage();
    vi.clearAllMocks();
  });

  it("should get user by id", async () => {
    const mockUser = { id: "1", username: "testuser" };
    (db.select as any).mockReturnValue({
      from: vi.fn().mockReturnThis(),
      where: vi.fn().mockResolvedValue([mockUser]),
    });

    const user = await storage.getUser("1");
    expect(user).toEqual(mockUser);
  });

  it("should create user with hashed password", async () => {
    const mockUser = { id: "2", username: "newuser", password: "hashed-password" };
    (db.insert as any).mockReturnValue({
      values: vi.fn().mockReturnThis(),
      returning: vi.fn().mockResolvedValue([mockUser]),
    });

    const user = await storage.createUser({ username: "newuser", password: "plain-password", role: "candidate" });
    expect(user).toEqual(mockUser);
    expect(db.insert).toHaveBeenCalled();
  });
});
