// @ts-check

class HomePage {
  /** @param {import('@playwright/test').Page} page */
  constructor(page) {
    this.page = page;
    this.loggedInAs = page.locator('a:has-text("Logged in as")');
    this.logoutLink = page.locator('a[href="/logout"]');
    this.deleteAccountLink = page.locator('a[href="/delete_account"]');
  }

  async open() {
    await this.page.goto('/');
  }

  async logout() {
    await this.logoutLink.click();
  }

  /** Cleans up test users so the demo site is not filled with leftover accounts. */
  async deleteAccount() {
    await this.deleteAccountLink.click();
    await this.page.locator('[data-qa="account-deleted"]').waitFor();
  }
}

module.exports = { HomePage };
