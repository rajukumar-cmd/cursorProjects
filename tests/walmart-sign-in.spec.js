const { test, expect } = require("@playwright/test");

test("open MX home and click Walmart sign-in button", async ({ page }) => {
  await page.goto("https://advertising.staging.walmart.com/mx/sp/view/home", {
    waitUntil: "domcontentloaded",
  });

  const signInButton = page
    .getByRole("button", { name: /Sign in with Walmart\.com\.mx/i })
    .or(page.getByRole("link", { name: /Sign in with Walmart\.com\.mx/i }))
    .or(
      page
        .locator("button, a")
        .filter({ hasText: /Sign in with Walmart\.com\.mx/i })
    )
    .first();

  await expect(signInButton).toBeVisible();
  await signInButton.click();
});
