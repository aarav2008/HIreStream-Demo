import { test, expect } from "@playwright/test";

test("landing page has title and login button", async ({ page }) => {
  await page.goto("/");
  
  // Check title
  await expect(page).toHaveTitle(/HP Overseas Job Portal/);
  
  // Check for login button
  const loginButton = page.getByRole("button", { name: /Login \/ Register/i });
  await expect(loginButton).toBeVisible();
});

test("navigation to login page works", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("button", { name: /Login \/ Register/i }).click();
  
  // Should be on auth page
  await expect(page).toHaveURL(/\/auth/);
  await expect(page.getByRole("heading", { name: /HP Overseas Job Portal/i })).toBeVisible();
  await expect(page.getByText(/Government of Himachal Pradesh/i).first()).toBeVisible();
});
