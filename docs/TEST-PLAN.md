# Test Plan

## Scope

Functional end-to-end testing of the main customer journey on the demo store [automationexercise.com](https://automationexercise.com): account management, catalogue, cart and checkout.

Out of scope: performance, security and visual/layout testing, and browsers other than Chromium.

## Approach

- The 10 cases were first written and run **manually in TestRail** (9/10 passed). The failure was logged in Jira as BUG-001.
- They were then **automated with Playwright** using the Page Object Model, so the same checks run on every push.
- Every test creates its own unique user and deletes it at the end, so tests are independent and can run in parallel.
- Third-party ad requests are blocked inside the tests, because ads can cover buttons and cause random failures.

## Test Cases

| ID | Area | Scenario | Expected result | Manual result |
|---|---|---|---|---|
| TC01 | Account | Register a new user, then delete the account | "Logged in as <name>", then "Account Deleted!" | ✅ Pass |
| TC02 | Account | Log in with valid credentials | "Logged in as <name>" | ✅ Pass |
| TC03 | Account | Log in with a wrong password | Error "Your email or password is incorrect!" | ✅ Pass |
| TC04 | Account | Sign up with an existing email | Error "Email Address already exist!" | ✅ Pass |
| TC05 | Catalogue | Search for "top" | "Searched Products", every result contains "top" | ✅ Pass |
| TC06 | Catalogue | Open product details | Name, price, availability and brand are shown | ✅ Pass |
| TC07 | Cart | Add two products | Cart shows 2 rows with the correct quantity | ✅ Pass |
| TC08 | Cart | Remove a product | Row disappears, "Cart is empty!" is shown | ✅ Pass |
| TC09 | Checkout | Pay with a valid card | "Order Placed!" | ✅ Pass |
| TC10 | Checkout | Pay with a 12-digit card number | Order is rejected | ❌ Fail: [BUG-001](BUG-001-invalid-card-accepted.md) |

**Manual result: 9 of 10 passed (90%).** TC10 is marked `test.fail()` in the code, so the suite stays green while the known bug exists, and alerts us when the site fixes it.

## Where the Automated Suite Runs

The demo store is protected by Cloudflare, which challenges traffic from cloud servers such as GitHub-hosted runners. Because of this:

- **Locally** (`npm test`): runs the full suite against the live site.
- **CI on every push:** checks that all 10 tests compile and load (`playwright test --list`).
- **CI on demand:** *Actions → CI → Run workflow → live* tries the full run and uploads the report.

## Entry and Exit Criteria

- **Entry:** the site is reachable; test data is generated automatically.
- **Exit:** all cases have been run; every failure has a bug report with steps to reproduce.
