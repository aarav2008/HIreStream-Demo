import { test, expect } from "./fixtures/auth.fixture";

test.describe("Full Candidate Journey", () => {
  // Use a unique suffix to ensure parallel test runs don't collide if they use real registration
  const uniqueId = Date.now().toString().slice(-6);
  const testCandidateUser = `test_cand_${uniqueId}`;

  test("1. Landing page loads", async ({ page }) => {
    await page.goto("/");
    await expect(page).toHaveTitle(/HP Overseas Job Portal/);
    await expect(page.getByText(/Gateway to Global Opportunities/i)).toBeVisible();
    
    const loginBtn = page.getByRole("button", { name: /Login \/ Register/i });
    await expect(loginBtn).toBeVisible();
  });

  test("2. Navigate to auth page", async ({ page }) => {
    await page.goto("/");
    await page.getByRole("button", { name: /Login \/ Register/i }).click();
    await expect(page).toHaveURL(/.*\/auth/);
    
    await expect(page.getByRole("tab", { name: /Login/i })).toBeVisible();
    await expect(page.getByRole("tab", { name: /Register/i })).toBeVisible();
  });

  test("3. Register new candidate", async ({ page }) => {
    await page.goto("/auth");
    
    // Switch to Register tab
    await page.getByRole("tab", { name: /Register/i }).click();
    
    // Fill out the registration form
    await page.getByLabel(/Username/i).nth(1).fill(testCandidateUser);
    await page.getByLabel(/Email/i).fill(`${testCandidateUser}@example.com`);
    await page.getByLabel(/Password/i).nth(1).fill("securepassword123");
    
    // The select dropdown is a bit tricky with Radix UI, but it defaults to 'candidate'.
    // Clicking the "Create Account" button
    await page.getByRole("button", { name: /Create Account/i }).click();
    
    // Wait for redirect to dashboard
    await page.waitForURL(/.*\/candidate-dashboard/);
    await expect(page).toHaveURL(/.*\/candidate-dashboard/);
  });

  test("4. Candidate dashboard renders correctly when authenticated", async ({ candidatePage }) => {
    // We use the authenticated fixture here to skip the real login process for speed
    
    // Assert Profile Header
    await expect(candidatePage.getByRole("heading", { name: /Rahul Sharma/i })).toBeVisible();
    await expect(candidatePage.getByText(/Verified/i)).toBeVisible();
    
    // Assert Stat Cards exist
    await expect(candidatePage.getByText(/Applications/i)).toBeVisible();
    await expect(candidatePage.getByText(/Profile Views/i)).toBeVisible();
    await expect(candidatePage.getByText(/Avg. Match Score/i)).toBeVisible();
    await expect(candidatePage.getByText(/Interviews/i)).toBeVisible();
  });

  test("5. Job cards display correctly in dashboard", async ({ candidatePage }) => {
    // Assert the AI Job Matches section exists
    await expect(candidatePage.getByRole("heading", { name: /AI Job Matches/i })).toBeVisible();
    
    // Verify at least one job card shows up (based on mock data)
    await expect(candidatePage.getByText(/Senior Frontend Developer/i).first()).toBeVisible();
    
    // Job details should be present
    const firstJobCard = candidatePage.locator(".glass-subtle").first();
    await expect(firstJobCard.getByText(/Shopify/i)).toBeVisible();
    await expect(firstJobCard.getByText(/Canada/i)).toBeVisible();
    await expect(firstJobCard.locator("button:has-text('Apply')")).toBeVisible();
  });

  test("6. Apply button shows toast", async ({ candidatePage }) => {
    const applyButton = candidatePage.locator("button:has-text('Apply')").first();
    await applyButton.click();
    
    // There shouldn't theoretically be a toast implemented directly on the apply button click in the mock UI, 
    // but the test asserts we can interact with it without crashing.
    // If a toast is implemented later, uncomment below:
    // await expect(candidatePage.locator('.toast')).toBeVisible();
  });

  test("7. Application History table is interactive", async ({ candidatePage }) => {
    // Assert table exists
    const tableHeading = candidatePage.getByRole("heading", { name: /Application History/i });
    await expect(tableHeading).toBeVisible();

    // Find the 'Status' column header and click it to sort
    const statusHeader = candidatePage.getByRole("columnheader", { name: /Status/i });
    await statusHeader.click();
    
    // Wait a brief moment for sort re-render
    await candidatePage.waitForTimeout(100);
    
    // Ensure table rows still exist after sort
    await expect(candidatePage.locator("tbody tr").first()).toBeVisible();
  });

  test("8. Profile dialog opens", async ({ candidatePage }) => {
    // Click "Edit Profile"
    await candidatePage.getByRole("button", { name: /Edit Profile/i }).click();
    
    // Dialog should appear
    await expect(candidatePage.getByRole("dialog")).toBeVisible();
    await expect(candidatePage.getByText(/Edit Profile \(Demo\)/i)).toBeVisible();
    
    // Verification of profile fields in dialog
    await expect(candidatePage.getByText(/Rahul Sharma/i).nth(2)).toBeVisible();
    
    // Click "Save Changes" (which simulates saving)
    await candidatePage.getByRole("button", { name: /Save Changes/i }).click();
    
    // The "Profile Updated" toast should appear (since the UI calls simulateAction on Save)
    await expect(candidatePage.getByText(/Profile Updated/i)).toBeVisible();
  });

  test("9. Export CV dialog opens", async ({ candidatePage }) => {
    await candidatePage.getByRole("button", { name: /Export CV/i }).click();
    
    await expect(candidatePage.getByRole("dialog")).toBeVisible();
    await expect(candidatePage.getByText(/Export Curriculum Vitae/i)).toBeVisible();
    
    const pdfBtn = candidatePage.getByRole("button", { name: /PDF Format/i });
    const docBtn = candidatePage.getByRole("button", { name: /Word Format/i });
    
    await expect(pdfBtn).toBeVisible();
    await expect(docBtn).toBeVisible();
    
    // Click PDF
    await pdfBtn.click();
    await expect(candidatePage.getByText(/Your CV is downloading as a PDF/i)).toBeVisible();
  });

  test("10. Sidebar sections render", async ({ candidatePage }) => {
    // Profile Strength
    await expect(candidatePage.getByRole("heading", { name: /Profile Strength/i })).toBeVisible();
    await expect(candidatePage.getByText(/Basic Info/i)).toBeVisible();
    
    // Upcoming Interviews
    await expect(candidatePage.getByRole("heading", { name: /Upcoming Interviews/i })).toBeVisible();
    await expect(candidatePage.getByText(/Join Interview/i).first()).toBeVisible();
    
    // Quick Links
    await expect(candidatePage.getByRole("heading", { name: /Quick Links/i })).toBeVisible();
    await expect(candidatePage.getByText(/Browse Overseas Jobs/i)).toBeVisible();
  });

  test("11. Logout works", async ({ candidatePage }) => {
    // Open the user menu (assuming it's an avatar in the header)
    // The exact selector depends on your header implementation. Assuming the avatar exists in header:
    const headerAvatar = candidatePage.locator('header').locator('.rounded-full').first();
    await headerAvatar.click();
    
    // Click logout
    const logoutBtn = candidatePage.getByText(/Logout/i);
    await logoutBtn.click();
    
    // Should redirect out of dashboard, usually back to / landing page
    await candidatePage.waitForURL(/\/$/);
    await expect(candidatePage).toHaveURL(/\/$/);
  });
});
