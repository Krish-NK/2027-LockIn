const { test, expect } = require("@playwright/test");

test.beforeEach(async ({ page }) => {
  await page.goto("/");
  await page.evaluate(() => localStorage.clear());
  await page.reload();
});

test("loads the dashboard and navigates between sections", async ({ page }) => {
  await expect(page.locator("#view-overview")).toBeVisible();
  await page.getByRole("button", { name: /Tasks/ }).click();
  await expect(page.locator("#view-tasks")).toBeVisible();
  await page.getByRole("button", { name: /Habits/ }).click();
  await expect(page.locator("#view-habits")).toBeVisible();
  await page.getByRole("button", { name: /Goals/ }).click();
  await expect(page.locator("#view-goals")).toBeVisible();
});

test("creates, completes, filters and deletes a task", async ({ page }) => {
  await page.getByRole("button", { name: /Tasks/ }).click();
  await page.getByRole("button", { name: /New task/ }).click();
  await page.locator("#dialog input[name=title]").fill("Test task");
  await page.getByRole("button", { name: "Save" }).click();
  const row = page.locator(".task-row").filter({ hasText: "Test task" });
  await expect(row).toBeVisible();
  await row.locator(".check").click();
  await page.getByRole("button", { name: "Completed" }).click();
  await expect(page.locator(".task-row").filter({ hasText: "Test task" })).toBeVisible();
  await page.locator(".task-row").filter({ hasText: "Test task" }).locator(".delete").click();
  await expect(page.locator(".task-row")).toHaveCount(0);
});

test("creates and checks off a habit", async ({ page }) => {
  await page.getByRole("button", { name: /Habits/ }).click();
  await page.getByRole("button", { name: /New habit/ }).click();
  await page.locator("#dialog input[name=name]").fill("Read");
  await page.getByRole("button", { name: "Save" }).click();
  const row = page.locator(".habit-row").filter({ hasText: "Read" });
  await expect(row).toBeVisible();
  await row.locator(".check").click();
  await expect(row.locator(".check")).toHaveClass(/checked/);
});

test("creates a goal and updates its progress", async ({ page }) => {
  await page.getByRole("button", { name: /Goals/ }).click();
  await page.getByRole("button", { name: /New goal/ }).click();
  await page.locator("#dialog input[name=title]").fill("Learn testing");
  await page.getByRole("button", { name: "Save" }).click();
  const card = page.locator(".goal-card").filter({ hasText: "Learn testing" });
  await expect(card).toBeVisible();
  await card.getByRole("button", { name: /10%/ }).last().click();
  await expect(card.locator(".progress-label")).toContainText("10%");
});

test("saves journal entries and keeps them after refresh", async ({ page }) => {
  await page.getByRole("button", { name: /Journal/ }).click();
  await page.locator("#journalWin").fill("Finished the browser tests");
  await page.getByRole("button", { name: "Save entry" }).click();
  await expect(page.locator("#journalStatus")).toContainText("Saved");
  await page.reload();
  await page.getByRole("button", { name: /Journal/ }).click();
  await expect(page.locator("#journalWin")).toHaveValue("Finished the browser tests");
});

test("switches theme and exports a backup", async ({ page, isMobile }) => {
  if (isMobile) test.skip();
  await page.locator("#themeBtn").click();
  await expect(page.locator("body")).toHaveClass(/light/);
  const downloadPromise = page.waitForEvent("download");
  await page.locator("#exportBtn").click();
  const download = await downloadPromise;
  expect(download.suggestedFilename()).toMatch(/2027-lock-in-backup-.*\.json/);
});

test("rejects a malformed backup without breaking the app", async ({ page }) => {
  await page.evaluate(() => {
    const file = new File(['{"tasks":[],"habits":[],"goals":[],"journal":null}'], "bad.json", { type: "application/json" });
    const input = document.querySelector("#importFile");
    const transfer = new DataTransfer();
    transfer.items.add(file);
    input.files = transfer.files;
    input.dispatchEvent(new Event("change", { bubbles: true }));
  });
  await expect(page.locator("#toast")).toContainText("not valid");
  await expect(page.locator("#view-overview")).toBeVisible();
});

test("shows the mobile navigation on a narrow viewport", async ({ page, isMobile }) => {
  if (!isMobile) test.skip();
  await expect(page.locator("#navigation")).toBeVisible();
  await expect(page.locator(".sidebar")).toBeVisible();
});
