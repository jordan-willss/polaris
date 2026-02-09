import { expect, Page } from "@playwright/test";
import ProductPageLocators from "../locators/product.locators";
import { ProductDetails } from "./home.page";

class ProductPage {
  private locators;

  constructor(private page: Page) {
    this.locators = new ProductPageLocators(page).locators;
  }

  async verifyProductDetails(productDetails: ProductDetails) {
    const { titleText, priceText, environmentalRatings, descriptionText, amount, addToCartButton, addToFavouritesButton } = this.locators;

    await expect(titleText).toBeVisible();
    expect((await titleText.innerText()).trim()).toEqual(productDetails.productName)

    await expect(priceText).toBeVisible();
    expect((await priceText.innerText()).trim()).toEqual(productDetails.price)

    const ratings = await environmentalRatings.locator("> span").all();
    for (var i = 0; i < ratings.length; i++) {
      var classes = ((await ratings[i].getAttribute("class")) ?? "").split(" ");

      productDetails.environmentalRating.valueOf() === i ?
        expect(classes).toContain("active") :
        expect(classes).not.toContain("active")
    }

    await expect(descriptionText).toBeVisible();
    await expect(descriptionText).toContainText(/^.+$/);

    await expect(amount.decreaseButton).toBeVisible();
    await expect(amount.decreaseButton).toBeEnabled();
    await expect(amount.quantityText).toBeVisible();
    await expect(amount.quantityText).toHaveValue("1");
    await expect(amount.increaseButton).toBeVisible();
    await expect(amount.increaseButton).toBeEnabled();

    await expect(addToCartButton).toBeVisible();
    await expect(addToCartButton).toBeEnabled();

    await expect(addToFavouritesButton).toBeVisible();
    await expect(addToFavouritesButton).toBeEnabled();
  }

  async addItemToCart() {
    const { addToCartButton } = this.locators;

    await addToCartButton.click();
  }
}

export default ProductPage;
