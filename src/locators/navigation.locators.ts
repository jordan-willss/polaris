import { Page } from "@playwright/test";

class NavigationLocators {
  public locators;
  // Using "has" in case a regular top-level button is added later, particularly
  // because the "nav-" prefix is generic to the whole navigation bar
  private categoryListLocator = 'ul:has([data-test="nav-categories"])';

  constructor(private page: Page) {
    const cll = this.categoryListLocator;
    this.locators = {
      pageTitle: this.page.getByTestId("page-title"),
      navigation: {
        homeButton: this.page.getByTestId("nav-home"),
        categoriesButton: this.page.getByTestId("nav-categories"),
        categoriesDropdown: {
          handToolsButton: this.page.locator(
            `${cll} [data-test="nav-hand-tools"]`,
          ),
          powerToolsButton: this.page.locator(
            `${cll} [data-test="nav-power-tools"]`,
          ),
          otherButton: this.page.locator(`${cll} [data-test="nav-other"]`),
          specialToolsButton: this.page.locator(
            `${cll} [data-test="nav-special-tools"]`,
          ),
          rentalsButton: this.page.locator(`${cll} [data-test="nav-rentals"]`),
        },
        contactButton: this.page.getByTestId("nav-contact"),
        signInButton: this.page.getByTestId("nav-sign-in"),
        cartButton: this.page.getByTestId("nav-cart"),
        languageSelectButton: this.page.getByTestId("language-select"),
        languageSelectDropdown: {
          german: this.page.getByTestId("lang-de"),
          english: this.page.getByTestId("lang-en"),
          spanish: this.page.getByTestId("lang-es"),
          french: this.page.getByTestId("lang-fr"),
          dutch: this.page.getByTestId("lang-nl"),
          turkish: this.page.getByTestId("lang-tr"),
        },
      },
    };
  }
}

export default NavigationLocators;
