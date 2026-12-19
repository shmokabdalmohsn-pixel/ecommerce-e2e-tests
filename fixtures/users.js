// @ts-check

/** Creates unique test data so parallel runs never collide. */
function newUser() {
  const id = `${Date.now()}${Math.floor(Math.random() * 10_000)}`;
  return {
    name: `QA Tester ${id.slice(-5)}`,
    email: `qa.tester.${id}@example.com`,
    password: `TestPass!${id.slice(-4)}`,
    firstName: 'QA',
    lastName: 'Tester',
    address: '123 King Abdulaziz Road',
    country: 'India', // one of the countries offered by the demo site
    state: 'Qassim',
    city: 'Buraydah',
    zipcode: '51431',
    mobile: '0500000000',
  };
}

/** Card numbers used for payment tests (the demo store does not charge real cards). */
const cards = {
  valid: { name: 'QA Tester', number: '4111111111111111', cvc: '123', month: '12', year: '2030' },
  // 12 digits: too short to be a real card number, so it should be rejected.
  invalid12Digits: { name: 'QA Tester', number: '123456789012', cvc: '123', month: '12', year: '2030' },
};

module.exports = { newUser, cards };
