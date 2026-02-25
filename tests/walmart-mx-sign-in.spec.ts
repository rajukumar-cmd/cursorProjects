import { expect, test } from "@playwright/test";

test("open Walmart MX SP view home and click sign-in CTA", async ({ page }) => {
  await page.goto("https://advertising.staging.walmart.com/mx/sp/view/home", {
    waitUntil: "domcontentloaded",
  });

  const signInWithWalmartMxCta = page
    .locator(
      "button:has-text('Sign in with Walmart.com.mx'), a:has-text('Sign in with Walmart.com.mx')",
    )
    .first();

  await expect(signInWithWalmartMxCta).toBeVisible();
  await signInWithWalmartMxCta.click();
});
