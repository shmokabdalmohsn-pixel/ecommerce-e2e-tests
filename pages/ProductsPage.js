// @ts-check

class ProductsPage {
  /** @param {import('@playwright/test').Page} page */
  constructor(page) {
    this.page = page;
    this.searchInput = page.locator('#search_product');
    this.searchButton = page.locator('#submit_search');
    this.sectionTitle = page.locator('h2.title');
    this.productCards = page.locator('.features_items .product-image-wrapper');
    this.productNames = page.locator('.features_items .productinfo p');
    this.cartModal = page.locator('#cartModal');
    this.viewCartInModal = page.locator('#cartModal a[href="/view_cart"]');
    this.continueShopping = page.locator('#cartModal button.close-modal');
  }

  async open() {
    await this.page.goto('/products');
  }

  /** @param {string} term */
  async search(term) {
    await this.searchInput.fill(term);
    await this.searchButton.click();
  }

  /**
   * Adds a product to the cart from its details page.
   * (On the list page a hover overlay covers the button, which makes clicks flaky.)
   */
  async addToCart(productId) {
    await this.openProductDetails(productId);
    await this.page.locator('.product-information button.cart').click();
    await this.cartModal.waitFor({ state: 'visible' });
  }

  async openProductDetails(productId) {
    await this.page.goto(`/product_details/${productId}`);
  }
}

module.exports = { ProductsPage };
