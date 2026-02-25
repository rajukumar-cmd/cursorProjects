# Walmart MX Sign-in UI Test

This repository uses Playwright for UI automation.

## Implemented flow

- Open: `https://advertising.staging.walmart.com/mx/sp/view/home`
- Click: `Sign in with Walmart.com.mx`

## Run locally

```bash
npm install
npx playwright install chromium
npm test
```

## Notes

- If your network cannot reach Walmart staging, the test is marked as skipped with
  a clear "Staging URL is blocked" reason.
