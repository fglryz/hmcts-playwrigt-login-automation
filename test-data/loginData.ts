export const loginData = {
 
  positive: {
    validUser: {
      username: 'standard_user',
      password: 'secret_sauce',
      expectedUrl: '/inventory.html',
      expectedTitle: 'Products',
    },
  },

  negative: {
    lockedOutUser: {
      username: 'locked_out_user',
      password: 'secret_sauce',
      expectedError: 'Epic sadface: Sorry, this user has been locked out.',
    },

    invalidUsername: {
      username: 'invalid_user',
      password: 'secret_sauce',
      expectedError: 'Epic sadface: Username and password do not match any user in this service',
    },

    invalidPassword: {
      username: 'standard_user',
      password: 'wrong_password',
      expectedError: 'Epic sadface: Username and password do not match any user in this service',
    },

    emptyUsername: {
      username: '',
      password: 'secret_sauce',
      expectedError: 'Epic sadface: Username is required',
    },

    emptyPassword: {
      username: 'standard_user',
      password: '',
      expectedError: 'Epic sadface: Password is required',
    },

    emptyUsernameAndPassword: {
      username: '',
      password: '',
      expectedError: 'Epic sadface: Username is required',
    },
  },

  edgeCases: {
    usernameWithSpaces: {
      username: ' standard_user ',
      password: 'secret_sauce',
      expectedError: 'Epic sadface: Username and password do not match any user in this service',
    },

    passwordWithSpaces: {
      username: 'standard_user',
      password: ' secret_sauce ',
      expectedError: 'Epic sadface: Username and password do not match any user in this service',
    },

    uppercaseUsername: {
      username: 'STANDARD_USER',
      password: 'secret_sauce',
      expectedError: 'Epic sadface: Username and password do not match any user in this service',
    },

    uppercasePassword: {
      username: 'standard_user',
      password: 'SECRET_SAUCE',
      expectedError: 'Epic sadface: Username and password do not match any user in this service',
    },

    specialCharactersUsername: {
      username: '@@@###',
      password: 'secret_sauce',
      expectedError: 'Epic sadface: Username and password do not match any user in this service',
    },
  },
};
