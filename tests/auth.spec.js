// @ts-check
const { test, expect } = require('../fixtures/test');
const { newUser } = require('../fixtures/users');

test.describe('Registration and login', () => {
  test('TC01 - register a new user, then delete the account', async ({ page, auth, home }) => {
    const user = newUser();
    await auth.register(user);

    await expect(home.loggedInAs).toContainText(user.name);

    await home.deleteAccount();
    await expect(page.locator('[data-qa="account-deleted"]')).toHaveText(/account deleted/i);
  });

  test('TC02 - log in with valid credentials', async ({ page, auth, home }) => {
    const user = newUser();
    await auth.register(user);
    await home.logout();
    await expect(page).toHaveURL(/\/login/);

    await auth.login(user.email, user.password);
    await expect(home.loggedInAs).toContainText(user.name);

    await home.deleteAccount();
  });

  test('TC03 - log in with a wrong password shows an error', async ({ auth }) => {
    await auth.open();
    await auth.login('not.registered.user@example.com', 'WrongPassword1');
    await expect(auth.errorMessage('Your email or password is incorrect!')).toBeVisible();
  });

  test('TC04 - sign up with an email that already exists shows an error', async ({ auth, home }) => {
    const user = newUser();
    await auth.register(user);
    await home.logout();

    await auth.startSignup('Another Name', user.email);
    await expect(auth.errorMessage('Email Address already exist!')).toBeVisible();

    // Clean up the account we created.
    await auth.login(user.email, user.password);
    await home.deleteAccount();
  });
});
