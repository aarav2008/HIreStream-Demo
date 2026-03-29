import { test as base } from "@playwright/test";

export const test = base.extend<{
  candidatePage: any;
  agentPage: any;
  employerPage: any;
  adminPage: any;
}>({
  candidatePage: async ({ page, context }, use) => {
    // Navigate to a page to bypass CORS/origin issues when setting cookies/storage
    await page.goto("/");
    
    // Login via API
    await page.request.post("/api/auth/dev-login", {
      data: { role: "candidate" },
    });
    
    // Refresh page to load session state via /api/auth/me query
    await page.goto("/");
    
    // Wait for auth to resolve
    await page.waitForLoadState("networkidle");

    await use(page);
  },
  
  agentPage: async ({ page, context }, use) => {
    await page.goto("/");
    await page.request.post("/api/auth/dev-login", {
      data: { role: "agent" },
    });
    await page.goto("/");
    await page.waitForLoadState("networkidle");
    await use(page);
  },
  
  employerPage: async ({ page, context }, use) => {
    await page.goto("/");
    await page.request.post("/api/auth/dev-login", {
      data: { role: "employer" },
    });
    await page.goto("/");
    await page.waitForLoadState("networkidle");
    await use(page);
  },
  
  adminPage: async ({ page, context }, use) => {
    await page.goto("/");
    await page.request.post("/api/auth/dev-login", {
      data: { role: "admin" },
    });
    await page.goto("/");
    await page.waitForLoadState("networkidle");
    await use(page);
  },
});

export { expect } from "@playwright/test";
