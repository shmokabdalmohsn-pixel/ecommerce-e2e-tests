// @ts-check

class CartPage {
  /** @param {import('@playwright/test').Page} page */
  constructor(page) {
    this.page = page;
    this.rows = page.locator('#cart_info_table tbody tr[id^="product-"]');
    this.emptyCartMessage = page.locator('#empty_cart');
    this.proceedToCheckout = page.locator('a.check_out');
  }

  async open() {
    await this.page.goto('/view_cart');
  }

  /** @param {number|string} productId */
  row(productId) {
    return this.page.locator(`#product-${productId}`);
  }

  /** @param {number|string} productId */
  async remove(productId) {
    await this.page.locator(`a.cart_quantity_delete[data-product-id="${productId}"]`).click();
  }
}

module.exports = { CartPage };
