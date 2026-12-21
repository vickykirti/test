export const users = {
  standard: {
    username: process.env.STANDARD_USER ?? 'standard_user',
    password: process.env.TEST_PASSWORD ?? 'secret_sauce'
  },
  locked: {
    username: process.env.LOCKED_USER ?? 'locked_out_user',
    password: process.env.TEST_PASSWORD ?? 'secret_sauce'
  }
};

export const checkoutCustomer = {
  firstName: 'Avery',
  lastName: 'Morgan',
  postalCode: '411001'
};

export const products = {
  backpack: 'Sauce Labs Backpack',
  bikeLight: 'Sauce Labs Bike Light',
  boltTShirt: 'Sauce Labs Bolt T-Shirt'
};
