import { Page } from "@playwright/test";

class HomePageLocators {
  public locators;

  constructor(private page: Page) {
    this.locators = {
      // This should be a function because we want to call it each time we change the page, i.e. when searching for products
      products: () => this.page.locator('div > a[data-test*="product-"]').all(),
      product: async (index: number) => {
        const containerLocator = `div > a[data-test*="product-"]:nth-child(${index})`;
        return {
          container: this.page.locator(containerLocator),
          image: this.page.locator(
            `${containerLocator} > .card-img-wrapper img`,
          ),
          name: this.page.locator(
            `${containerLocator} > .card-body [data-test="product-name"]`,
          ),
          environmentalRating: this.page.locator(
            `${containerLocator} > .card-body [data-test="co2-rating-badge"]`,
          ),
          price: this.page.locator(
            `${containerLocator} > .card-footer [data-test="product-price"]`,
          ),
        };
      },
      pagination: {
        container: this.page.locator("ul.pagination"),
        previousArrow: this.page.locator(
          "ul.pagination > li.page-item:first-child",
        ),
        nextArrow: this.page.locator("ul.pagination > li.page-item:last-child"),
        pageButtons: this.page.locator("ul.pagination > li.page-item"),
        pageButton: (index: number) =>
          this.page.locator(`ul.pagination > li.page-item:nth-child(${index})`),
      },
      search: {
        inputField: this.page.getByTestId("search-query"),
        resetButton: this.page.getByTestId("search-reset"),
        submitButton: this.page.getByTestId("search-submit"),
        searchText: this.page.getByTestId("search-caption"),
        noResultsText: this.page.getByTestId("no-results"),
      },
    };
  }
}

export default HomePageLocators;
