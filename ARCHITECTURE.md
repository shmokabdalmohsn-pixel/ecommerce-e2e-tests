# Architecture

## Purpose

An automated regression suite for the main customer journey of a public demo e-commerce site, built from 10 manual test cases.

## Runtime

- Node.js 20, Playwright Test 1.49, Chromium (desktop)
- Target: `https://automationexercise.com` (set as `baseURL` in `playwright.config.js`)
- CI: GitHub Actions validates the suite on every push. The live run happens locally or by manual trigger, because the site's Cloudflare protection blocks GitHub-hosted runners.

## Structure

| Layer | Folder | Responsibility |
|---|---|---|
| Tests | `tests/` | Scenarios and assertions only, grouped by feature |
| Page objects | `pages/` | Selectors and user actions for each page |
| Fixtures | `fixtures/test.js` | Gives each test its page objects and blocks ad requests |
| Test data | `fixtures/users.js` | Unique users and test card numbers |

## Flow of a Test

```
test → fixture (block ads, create page objects) → page object actions → live site
     → assertions (expect) → cleanup (delete the test account)
```

## Design Decisions

- **`data-qa` selectors** are the most stable hooks the site offers.
- **Products are added from the details page:** the hover overlay on the list page intercepts clicks.
- **`test.fail()` for known bugs** keeps the pipeline meaningful (green = no new failures) without hiding the defect.
- **One retry in CI** absorbs network hiccups on a public site; real failures still fail twice.
