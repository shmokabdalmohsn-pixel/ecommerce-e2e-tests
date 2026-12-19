// @ts-check
const { test, expect } = require('../fixtures/test');

test.describe('Shopping cart', () => {
  test('TC07 - add two products to the cart', async ({ products, cart }) => {
    await products.addToCart(1);
    await products.continueShopping.click();
    await products.addToCart(2);
    await products.viewCartInModal.click();

    await expect(cart.rows).toHaveCount(2);
    await expect(cart.row(1)).toContainText('Blue Top');
    await expect(cart.row(1).locator('.cart_quantity')).toHaveText('1');
  });

  test('TC08 - remove a product from the cart', async ({ products, cart }) => {
    await products.addToCart(1);
    await products.viewCartInModal.click();
    await expect(cart.row(1)).toBeVisible();

    await cart.remove(1);

    await expect(cart.row(1)).toHaveCount(0);
    await expect(cart.emptyCartMessage).toBeVisible();
  });
});
