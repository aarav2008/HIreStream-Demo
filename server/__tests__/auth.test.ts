import { describe, it, expect } from "vitest";
import { hashPassword, comparePassword } from "../auth";

describe("Auth logic", () => {
  it("should hash a password and confirm it", async () => {
    const password = "test-password-123";
    const hash = await hashPassword(password);
    
    expect(hash).not.toBe(password);
    expect(hash.length).toBeGreaterThan(20);
    
    const isValid = await comparePassword(password, hash);
    expect(isValid).toBe(true);
  });

  it("should fail for incorrect password", async () => {
    const password = "correct-password";
    const hash = await hashPassword(password);
    
    const isValid = await comparePassword("wrong-password", hash);
    expect(isValid).toBe(false);
  });
});
