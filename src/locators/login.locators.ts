import { Page } from "@playwright/test";

class LoginPageLocators {
  public locators;

  constructor(private page: Page) {
    this.locators = {
      emailField: this.page.getByTestId("email"),
      passwordField: this.page.getByTestId("password"),
      loginButton: this.page.getByTestId("login-submit")
    };
  }
}

export default LoginPageLocators;
