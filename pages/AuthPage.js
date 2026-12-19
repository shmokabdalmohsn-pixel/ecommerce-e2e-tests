// @ts-check

class AuthPage {
  /** @param {import('@playwright/test').Page} page */
  constructor(page) {
    this.page = page;
    // Login form
    this.loginEmail = page.locator('[data-qa="login-email"]');
    this.loginPassword = page.locator('[data-qa="login-password"]');
    this.loginButton = page.locator('[data-qa="login-button"]');
    // Signup form (first step)
    this.signupName = page.locator('[data-qa="signup-name"]');
    this.signupEmail = page.locator('[data-qa="signup-email"]');
    this.signupButton = page.locator('[data-qa="signup-button"]');
    // Account details form (second step)
    this.accountCreated = page.locator('[data-qa="account-created"]');
    this.continueButton = page.locator('[data-qa="continue-button"]');
  }

  async open() {
    await this.page.goto('/login');
  }

  /** @param {string} email @param {string} password */
  async login(email, password) {
    await this.loginEmail.fill(email);
    await this.loginPassword.fill(password);
    await this.loginButton.click();
  }

  /** @param {string} name @param {string} email */
  async startSignup(name, email) {
    await this.signupName.fill(name);
    await this.signupEmail.fill(email);
    await this.signupButton.click();
  }

  /** Completes the full registration form and lands on "Account Created!". */
  async register(user) {
    await this.open();
    await this.startSignup(user.name, user.email);
    const p = this.page;
    await p.locator('#id_gender2').check();
    await p.locator('[data-qa="password"]').fill(user.password);
    await p.locator('[data-qa="days"]').selectOption('15');
    await p.locator('[data-qa="months"]').selectOption('6');
    await p.locator('[data-qa="years"]').selectOption('2003');
    await p.locator('[data-qa="first_name"]').fill(user.firstName);
    await p.locator('[data-qa="last_name"]').fill(user.lastName);
    await p.locator('[data-qa="address"]').fill(user.address);
    await p.locator('[data-qa="country"]').selectOption(user.country);
    await p.locator('[data-qa="state"]').fill(user.state);
    await p.locator('[data-qa="city"]').fill(user.city);
    await p.locator('[data-qa="zipcode"]').fill(user.zipcode);
    await p.locator('[data-qa="mobile_number"]').fill(user.mobile);
    await p.locator('[data-qa="create-account"]').click();
    await this.accountCreated.waitFor();
    await this.continueButton.click();
  }

  /** @param {string} text */
  errorMessage(text) {
    return this.page.locator('p', { hasText: text });
  }
}

module.exports = { AuthPage };
