# BUG-001: Checkout accepts an invalid 12-digit card number

| Field | Value |
|---|---|
| **Severity** | High (payment validation) |
| **Priority** | High |
| **Component** | Checkout → Payment |
| **Environment** | https://automationexercise.com · Chrome (desktop) |
| **Found by** | Manual test cycle in TestRail; reproduced by automated test `TC10` |
| **Status** | Open |

## Summary

The payment page places the order when the card number has only 12 digits. A real card number has 13 to 19 digits and must pass a checksum (Luhn) check, so the form should reject it.

## Steps to Reproduce

1. Register or log in.
2. Add any product (for example "Blue Top") to the cart.
3. Open the cart and click **Proceed To Checkout**, then **Place Order**.
4. Enter:
   - Name on card: `QA Tester`
   - Card number: `123456789012` (12 digits)
   - CVC: `123`, Expiration: `12 / 2030`
5. Click **Pay and Confirm Order**.

## Expected Result

A validation error is shown (for example "Please enter a valid card number"), and the order is **not** placed.

## Actual Result

The order is placed and the confirmation page "Order Placed!" is shown.

## Suggested Fix

- Validate the length (13 to 19 digits) and the Luhn checksum on the server.
- Add client-side validation for faster feedback (in addition to the server check, not instead of it).
