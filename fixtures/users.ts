export const users = {
  standard: {
    username: 'standard_user',
    password: 'secret_sauce',
  },
  lockedOut: {
    username: 'locked_out_user',
    password: 'secret_sauce',
  },
  invalid: {
    username: 'standard_user',
    password: 'not_the_password',
  },
};

export const loginErrors = {
  lockedOut: 'Epic sadface: Sorry, this user has been locked out.',
  missingUsername: 'Epic sadface: Username is required',
  missingPassword: 'Epic sadface: Password is required',
  invalidCredentials: 'Epic sadface: Username and password do not match any user in this service',
  protectedRoute: "Epic sadface: You can only access '/inventory.html' when you are logged in.",
};
