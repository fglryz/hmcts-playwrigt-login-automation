import { test } from "@playwright/test";
import { LoginPage } from "../pages/LoginPage";
import { loginData } from "../test-data/loginData";

test.describe("SauceDemo Login Functionality", () => {
  let loginPage: LoginPage;

  test.beforeEach(async ({ page }) => {
    loginPage = new LoginPage(page);
    await loginPage.navigateToLoginPage();
  });

  test.describe("Positive Login Tests", () => {
    test("should login successfully with valid credentials", async () => {
      await loginPage.login(
        loginData.positive.validUser.username,
        loginData.positive.validUser.password,
      );

      await loginPage.verifySuccessfulLogin();
    });
  });

  test.describe("Negative Login Tests", () => {
    test("should show error for locked out user", async () => {
      await loginPage.login(
        loginData.negative.lockedOutUser.username,
        loginData.negative.lockedOutUser.password,
      );

      await loginPage.verifyErrorMessage(
        loginData.negative.lockedOutUser.expectedError,
      );
    });

    test("should show error for invalid username", async () => {
      await loginPage.login(
        loginData.negative.invalidUsername.username,
        loginData.negative.invalidUsername.password,
      );

      await loginPage.verifyErrorMessage(
        loginData.negative.invalidUsername.expectedError,
      );
    });

    test("should show error for invalid password", async () => {
      await loginPage.login(
        loginData.negative.invalidPassword.username,
        loginData.negative.invalidPassword.password,
      );

      await loginPage.verifyErrorMessage(
        loginData.negative.invalidPassword.expectedError,
      );
    });

    test("should show error when username is empty", async () => {
      await loginPage.login(
        loginData.negative.emptyUsername.username,
        loginData.negative.emptyUsername.password,
      );

      await loginPage.verifyErrorMessage(
        loginData.negative.emptyUsername.expectedError,
      );
    });

    test("should show error when password is empty", async () => {
      await loginPage.login(
        loginData.negative.emptyPassword.username,
        loginData.negative.emptyPassword.password,
      );

      await loginPage.verifyErrorMessage(
        loginData.negative.emptyPassword.expectedError,
      );
    });

    test("should show error when username and password are empty", async () => {
      await loginPage.login(
        loginData.negative.emptyUsernameAndPassword.username,
        loginData.negative.emptyUsernameAndPassword.password,
      );

      await loginPage.verifyErrorMessage(
        loginData.negative.emptyUsernameAndPassword.expectedError,
      );
    });
  });

  test.describe("Edge Case Login Tests", () => {
    test("should show error for username with spaces", async () => {
      await loginPage.login(
        loginData.edgeCases.usernameWithSpaces.username,
        loginData.edgeCases.usernameWithSpaces.password,
      );

      await loginPage.verifyErrorMessage(
        loginData.edgeCases.usernameWithSpaces.expectedError,
      );
    });

    test("should show error for password with spaces", async () => {
      await loginPage.login(
        loginData.edgeCases.passwordWithSpaces.username,
        loginData.edgeCases.passwordWithSpaces.password,
      );

      await loginPage.verifyErrorMessage(
        loginData.edgeCases.passwordWithSpaces.expectedError,
      );
    });

    test("should show error for uppercase username", async () => {
      await loginPage.login(
        loginData.edgeCases.uppercaseUsername.username,
        loginData.edgeCases.uppercaseUsername.password,
      );

      await loginPage.verifyErrorMessage(
        loginData.edgeCases.uppercaseUsername.expectedError,
      );
    });

    test("should show error for uppercase password", async () => {
      await loginPage.login(
        loginData.edgeCases.uppercasePassword.username,
        loginData.edgeCases.uppercasePassword.password,
      );

      await loginPage.verifyErrorMessage(
        loginData.edgeCases.uppercasePassword.expectedError,
      );
    });

    test("should show error for special characters in username", async () => {
      await loginPage.login(
        loginData.edgeCases.specialCharactersUsername.username,
        loginData.edgeCases.specialCharactersUsername.password,
      );

      await loginPage.verifyErrorMessage(
        loginData.edgeCases.specialCharactersUsername.expectedError,
      );
    });
  });
});
