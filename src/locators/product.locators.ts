import { Page } from "@playwright/test";

class ProductPageLocators {
  public locators;

  constructor(private page: Page) {
    this.locators = {
      titleText: this.page.getByTestId("product-name"),
      priceText: this.page.locator('span:has([data-test="unit-price"])'),
      environmentalRatings: this.page.getByTestId("co2-rating-badge"),
      descriptionText: this.page.getByTestId("product-description"),
      amount: {
        decreaseButton: this.page.getByTestId("decrease-quantity"),
        quantityText: this.page.getByTestId("quantity"),
        increaseButton: this.page.getByTestId("increase-quantity"),
      },
      addToCartButton: this.page.getByTestId("add-to-cart"),
      addToFavouritesButton: this.page.getByTestId("add-to-favorites"),
    };
  }
}

export default ProductPageLocators;
