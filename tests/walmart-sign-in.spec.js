const { test, expect } = require("@playwright/test");

test("open MX home and click Walmart sign-in button", async ({ page }) => {
  await page.goto("https://advertising.staging.walmart.com/mx/sp/view/home", {
    waitUntil: "domcontentloaded",
  });

  // This staging endpoint may return a WAF rejection page (HTTP 444) from
  // restricted networks; skip with a clear reason in that environment.
  const blockedByWaf = await page
    .getByText(/The requested URL was rejected/i)
    .isVisible()
    .catch(() => false);
  test.skip(blockedByWaf, "Staging URL is blocked from this test environment.");

  const signInLabel = /Sign in with Walmart\.com\.mx|Iniciar sesi.n con Walmart\.com\.mx/i;
  const signInButton = page
    .getByRole("button", { name: signInLabel })
    .or(page.getByRole("link", { name: signInLabel }))
    .or(
      page
        .locator("button, a")
        .filter({ hasText: signInLabel })
    )
    .first();

  await expect(signInButton).toBeVisible();
  await signInButton.click();
});
