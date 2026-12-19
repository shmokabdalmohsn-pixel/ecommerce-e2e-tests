# CLAUDE.md

Guidance for AI coding assistants in this repository. See [ARCHITECTURE.md](ARCHITECTURE.md) and [docs/TEST-PLAN.md](docs/TEST-PLAN.md).

## Rules

- Keep selectors in `pages/`; tests should only call page-object methods and `expect`.
- Prefer `data-qa` attributes; avoid XPath and long CSS chains.
- Every test must be independent: generate data with `newUser()` and delete any account it creates.
- Never use fixed sleeps (`waitForTimeout`); rely on Playwright's auto-waiting and web-first assertions.
- A known product bug is recorded with `test.fail()` plus a bug report in `docs/`; never delete the test.
- Keep docs/TEST-PLAN.md in sync when you add or change a test case.
- Do not add code that tries to get past the site's bot protection (Cloudflare); run live tests locally instead.
- Use Conventional Commits (`test:`, `fix:`, `docs:`, `ci:`, `chore:`).

## Commands

```bash
npm test
npx playwright test tests/cart.spec.js --headed
npm run report
```
