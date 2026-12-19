# Security

## Test Data

- All users are fake (`qa.tester.<timestamp>@example.com`), and every account a test creates is deleted at the end of the test.
- Card numbers are public test numbers. The demo store does not process real payments. Never put real card or personal data in this repo.

## Secrets

- The suite needs no credentials or secrets. `.env` files are git-ignored in case local settings are added later.

## Network

- Tests only talk to `automationexercise.com`. Ad and tracking hosts are blocked with `page.route()`.

## CI/CD

- The workflow has read-only `contents` permission, uses only official actions (`actions/*`), and stores reports for 14 days.

## Reporting

Found an issue with this project? Email **shmokabdalmohsn@gmail.com**.
