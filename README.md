# 🛒 E-Commerce End-to-End Tests

![Playwright Tests](https://github.com/shmokabdalmohsn-pixel/ecommerce-e2e-tests/actions/workflows/ci.yml/badge.svg)
![Playwright](https://img.shields.io/badge/Playwright-1.49-2EAD33?logo=playwright&logoColor=white)
![License](https://img.shields.io/badge/license-MIT-green)

Automated end-to-end tests for the demo store [automationexercise.com](https://automationexercise.com), written in **JavaScript with Playwright** using the **Page Object Model**.

I first designed these 10 test cases and ran them **manually in TestRail** for my Web Application Testing course (90% pass rate). I logged the one failure, a **checkout that accepts an invalid card number**, in Jira. This project turns those manual cases into automated tests that run on every push.

## ✅ What Is Tested

| ID | Scenario | Result |
|---|---|---|
| TC01 | Register a new user and delete the account | ✅ |
| TC02 | Log in with valid credentials | ✅ |
| TC03 | Log in with a wrong password shows an error | ✅ |
| TC04 | Sign up with an existing email shows an error | ✅ |
| TC05 | Search returns only matching products | ✅ |
| TC06 | Product details show name, price, availability, brand | ✅ |
| TC07 | Add two products to the cart | ✅ |
| TC08 | Remove a product from the cart | ✅ |
| TC09 | Place an order with a valid card | ✅ |
| TC10 | Reject an invalid 12-digit card number | ❌ Known bug: [BUG-001](docs/BUG-001-invalid-card-accepted.md) |

Full test plan: [docs/TEST-PLAN.md](docs/TEST-PLAN.md)

## 🐞 Bug Found

**BUG-001: Checkout accepts an invalid 12-digit card number and places the order.**
TC10 is marked with `test.fail()`: it documents the correct behaviour, keeps CI green while the bug exists, and will alert us when the site is fixed. See the [full bug report](docs/BUG-001-invalid-card-accepted.md) with steps to reproduce.

## 🚀 Quick Start

```bash
npm install
npx playwright install chromium
npm test                 # run all tests (headless)
npm run test:headed      # watch the browser
npm run report           # open the HTML report
```

## 🧱 Project Structure

```
pages/       Page objects (HomePage, AuthPage, ProductsPage, CartPage, CheckoutPage)
fixtures/    Custom test fixture (page objects + ad blocking) and test data
tests/       Test specs grouped by feature
docs/        Test plan and bug report
```

## 💡 Practices Used

- **Page Object Model:** selectors live in one place, so tests read like user steps.
- **Independent tests:** each test creates a unique user and deletes it afterwards.
- **Stable selectors:** `data-qa` attributes instead of fragile CSS paths.
- **Ad blocking** with `page.route()` to remove a common source of flaky failures.
- **CI:** GitHub Actions runs the suite on every push and keeps the HTML report, screenshots, videos and traces of failures as artifacts.

## 🛠️ Tech Stack

JavaScript (Node.js 20) · Playwright Test · GitHub Actions · TestRail & Jira (manual phase)

## 📄 License

[MIT](LICENSE) © 2026 Shumukh Alrashidi
