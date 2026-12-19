// @ts-check
const { test, expect } = require('../fixtures/test');
const { newUser, cards } = require('../fixtures/users');

test.describe('Checkout and payment', () => {
  /** Registers a user, adds one product and opens the payment page. */
  async function reachPayment({ page, auth, products, cart, checkout }) {
    const user = newUser();
    await auth.register(user);
    await products.addToCart(1);
    await products.viewCartInModal.click();
    await cart.proceedToCheckout.click();
    await expect(checkout.addressDetails).toContainText(user.city);
    await checkout.placeOrder.click();
    await expect(page).toHaveURL(/\/payment/);
    return user;
  }

  test('TC09 - place an order with a valid card', async ({ page, auth, products, cart, checkout, home }) => {
    await reachPayment({ page, auth, products, cart, checkout });

    await checkout.pay(cards.valid);

    await expect(checkout.orderPlaced).toBeVisible();
    await home.deleteAccount();
  });

  /**
   * Known defect BUG-001 (see docs/BUG-001-invalid-card-accepted.md):
   * the store accepts a 12-digit card number and places the order.
   * test.fail() documents the expected behaviour while the bug exists;
   * once the site is fixed this test will pass and Playwright will flag it to be updated.
   */
  test('TC10 - an invalid 12-digit card number is rejected', async ({ page, auth, products, cart, checkout, home }) => {
    test.fail(true, 'BUG-001: invalid card number is accepted at checkout');
    test.info().annotations.push({ type: 'issue', description: 'BUG-001' });

    await reachPayment({ page, auth, products, cart, checkout });

    try {
      await checkout.pay(cards.invalid12Digits);

      // Expected: the order is NOT placed and the user stays on the payment step.
      await expect(checkout.orderPlaced).not.toBeVisible({ timeout: 5_000 });
      await expect(page).toHaveURL(/\/payment/);
    } finally {
      await home.deleteAccount();
    }
  });
});
