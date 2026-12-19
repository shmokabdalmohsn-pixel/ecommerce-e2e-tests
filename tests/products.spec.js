// @ts-check
const { test, expect } = require('../fixtures/test');

test.describe('Product catalogue', () => {
  test('TC05 - search returns only matching products', async ({ products }) => {
    await products.open();
    await products.search('top');

    await expect(products.sectionTitle).toHaveText(/searched products/i);
    const names = await products.productNames.allTextContents();
    expect(names.length).toBeGreaterThan(0);
    for (const name of names) {
      expect(name.toLowerCase()).toContain('top');
    }
  });

  test('TC06 - product details page shows name, price and availability', async ({ page, products }) => {
    await products.openProductDetails(1);
    const info = page.locator('.product-information');

    await expect(info.locator('h2')).toHaveText('Blue Top');
    await expect(info).toContainText(/Rs\. \d+/);
    await expect(info).toContainText('Availability');
    await expect(info).toContainText('Brand');
  });
});
