const email = "jordanewills@gmail.com";
const password = "SpGHBfz93hp6mn!o";

import test, { expect, Page } from "@playwright/test";
import LoginPageLocators from "../locators/login.locators";

class LoginPage {
  private locators;

  constructor(private page: Page) {
    this.locators = new LoginPageLocators(page).locators;
  }

  async login() {
    const { emailField, passwordField, loginButton } = this.locators;
    await emailField.fill(email);
    await passwordField.fill(password);
    await loginButton.click();

    await this.page.waitForURL(/.*\/account$/);
    // I'd add this to a .locators, but I don't intend to test this page,
    // so instead we can pretend
    await expect(this.page.getByTestId("page-title")).toBeVisible();
  }

  // This probably won't work on the buggy website as I've hardcoded these
  // endpoints, you'll need to update them if you wanna try it on there too.
  async loginHeadless() {
    await test.step("Login (Headless)", async () => {
      const response = await this.page.request.post(
        "https://api.practicesoftwaretesting.com/users/login",
        {
          data: {
            email,
            password,
          },
        },
      );

      expect(response.ok()).toBeTruthy();
      const { access_token } = await response.json();

      await this.page
        .context()
        .route(
          /https:\/\/api\.practicesoftwaretesting\.com\/.*/,
          async (route) => {
            const headers = {
              ...route.request().headers(),
              Authorization: `Bearer ${access_token}`,
            };
            await route.continue({ headers });
          },
        );

      await this.page.addInitScript((token) => {
        localStorage.setItem("access_token", token);
        localStorage.setItem("auth_token", token);
        localStorage.setItem("language", "en");
      }, access_token);

      // No "goTo" is intentional, this is *purely* a backend-only function
    });
  }
}

export default LoginPage;
