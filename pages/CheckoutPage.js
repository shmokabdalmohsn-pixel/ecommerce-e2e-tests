// @ts-check

class CheckoutPage {
  /** @param {import('@playwright/test').Page} page */
  constructor(page) {
    this.page = page;
    this.addressDetails = page.locator('#address_delivery');
    this.placeOrder = page.locator('a[href="/payment"]');
    this.orderPlaced = page.locator('[data-qa="order-placed"]');
  }

  /** @param {{name:string, number:string, cvc:string, month:string, year:string}} card */
  async pay(card) {
    const p = this.page;
    await p.locator('[data-qa="name-on-card"]').fill(card.name);
    await p.locator('[data-qa="card-number"]').fill(card.number);
    await p.locator('[data-qa="cvc"]').fill(card.cvc);
    await p.locator('[data-qa="expiry-month"]').fill(card.month);
    await p.locator('[data-qa="expiry-year"]').fill(card.year);
    await p.locator('[data-qa="pay-button"]').click();
  }
}

module.exports = { CheckoutPage };
