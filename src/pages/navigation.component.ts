import { expect, Page } from "@playwright/test";
import NavigationLocators from "../locators/navigation.locators";
import Categories from "../categories";

/**
 * Using an enum for categories seems a bit OTT maybe, however, the idea
 * is to simplify things for the end user (well, the one writing tests) and
 * to help with long-term maintainability. It's hard to mess up *using* an enum!
 */

class NavigationComponent {
  private locators;
  private categoryMap;

  constructor(private page: Page) {
    this.locators = new NavigationLocators(page).locators;

    const categoriesDropdown = this.locators.navigation.categoriesDropdown;
    this.categoryMap = {
      handTools: categoriesDropdown.handToolsButton,
      powerTools: categoriesDropdown.powerToolsButton,
      other: categoriesDropdown.otherButton,
      specialTools: categoriesDropdown.specialToolsButton,
      rentals: categoriesDropdown.rentalsButton,
    };
  }

  private getCategoryButton(category: Categories) {
    return this.categoryMap[category];
  }

  async selectCategory(category: Categories) {
    const { pageTitle } = this.locators;
    const { categoriesButton } = this.locators.navigation;
    const targetCategoryButton = this.getCategoryButton(category);

    await categoriesButton.click();
    await targetCategoryButton.click();

    const categoryNames = {
      handTools: "Hand Tools",
      powerTools: "Power Tools",
      other: "Other",
      specialTools: "Special Tools",
      rentals: "Rentals",
    }

    expect(pageTitle).toHaveText(`Category: ${categoryNames[category]}`);
  }
}

export default NavigationComponent;


