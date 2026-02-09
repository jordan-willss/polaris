import { expect, Page } from "@playwright/test";
import HomePageLocators from "../locators/home.locators";
import EnvironmentalRating from "../environmentalRating";
import NavigationComponent from "./navigation.component";
import Categories from "../categories";

class HomePage {
  private locators;

  constructor(private page: Page) {
    this.locators = new HomePageLocators(page).locators;
  }

  async verifyProductPage() {
    const { product, products } = this.locators;
    const productAmount = 9;

    expect(await products()).toHaveLength(productAmount);

    for (var i = 1; i <= productAmount; i++) {
      const { container, image, name, environmentalRating, price } =
        await product(i);

      // Container
      await Promise.all([
        container.hover(),
        expect.soft(container).toBeVisible(),
        expect.soft(container).toBeInViewport(),
        expect
          .soft(container)
          .toHaveAttribute("href", /^\/product\/[0-9A-Z]*$/),
      ]);

      // Image
      await Promise.all([
        expect.soft(image).toBeVisible(),
        expect.soft(image).toHaveAttribute("alt", /^.+$/),
        expect
          .soft(image)
          .toHaveAttribute("src", /^assets\/img\/products\/.*\.avif$/),
      ]);

      // Name
      await Promise.all([
        expect.soft(name).toBeVisible(),
        expect.soft(name).toHaveText(/^.+$/),
      ]);

      // Environmental Rating
      await Promise.all([expect.soft(environmentalRating).toBeVisible()]);

      // Price
      await Promise.all([
        expect.soft(price).toBeVisible(),
        expect.soft(price).toHaveText(/^\$[0-9]+\.[0-9][0-9]$/),
      ]);
    }
  }

  async verifyProductPageIsSelected(index: number) {
    const { nextArrow, previousArrow, pageButtons, pageButton } =
      this.locators.pagination;
    const paginationLength = (await pageButtons.all()).length;

    if (index < 1 || index > paginationLength - 2) {
      throw new Error(
        `Pagination index should be between 1 and ${paginationLength - 2}, instead got ${index}.`,
      );
    }

    // Do this so that we can avoid clicking prev and next arrows, only click numbered items
    var normalisedIndex = index + 1;

    // Minimum amount should be previous arrow, next arrow, and at least one numbered page
    expect(paginationLength).toBeGreaterThanOrEqual(3);

    // Checks the numbered page items (index 2 to whatever the final index is minus one)
    for (var i = 2; i <= paginationLength - 1; i++) {
      var targetPageButton = pageButton(i);

      expect(targetPageButton).toContainClass("page-item");

      normalisedIndex === i
        ? expect(targetPageButton).toContainClass("active")
        : expect(targetPageButton).not.toContainClass("active");
    }

    if (paginationLength === 3) {
      expect(nextArrow).toHaveClass("page-item disabled");
      expect(previousArrow).toHaveClass("page-item disabled");
    } else if (normalisedIndex === 2) {
      expect(previousArrow).toHaveClass("page-item disabled");
      expect(nextArrow).toContainClass("page-item");
      expect(nextArrow).not.toContainClass("disabled");
    } else if (normalisedIndex === paginationLength - 1) {
      expect(nextArrow).toHaveClass("page-item disabled");
      expect(previousArrow).toContainClass("page-item");
      expect(previousArrow).not.toContainClass("disabled");
    } else {
      expect(nextArrow).toContainClass("page-item");
      expect(nextArrow).not.toContainClass("disabled");
      expect(previousArrow).toContainClass("page-item");
      expect(previousArrow).not.toContainClass("disabled");
    }
  }

  async verifyProductPaginationLength(length: number) {
    const pagination = this.locators.pagination;
    const paginationLength = (await pagination.pageButtons.all()).length;

    expect(paginationLength - 2).toEqual(length);
  }

  async changeProductPage(index: number) {
    const pagination = this.locators.pagination;
    const paginationLength = (await pagination.pageButtons.all()).length;

    if (index < 1 || index > paginationLength - 2) {
      throw new Error(
        `Pagination index should be between 1 and ${paginationLength - 2}, instead got ${index}.`,
      );
    }

    await pagination.pageButton(index + 1).click();
  }

  async clickProduct(index: number) {
    const { product, products } = this.locators;
    const productAmount = 9;

    expect(await products()).toHaveLength(productAmount);

    if (index < 1 || index > productAmount) {
      throw new Error(
        `Product index should be between 1 and ${productAmount}, instead got ${index}.`,
      );
    }

    await (await product(index)).container.click();
  }

  async getProductDetailsFromTile(index: number): Promise<ProductDetails> {
    const product = this.locators.product;

    const { image, name, environmentalRating, price } = await product(index);

    const ratings = await environmentalRating.locator("> span").all();
    var rating = EnvironmentalRating.NotSet;
    for (var i = 0; i < ratings.length; i++) {
      var classes = ((await ratings[i].getAttribute("class")) ?? "").split(" ");
      if (classes.includes("active")) {
        rating = i;
      }
    }

    expect(rating).not.toEqual(EnvironmentalRating.NotSet);

    return new ProductDetails(
      (await image.getAttribute("src")) ?? "",
      ((await name.textContent()) ?? "").trim(),
      rating,
      (await price.textContent()) ?? "",
    );
  }

  async searchForProduct(query: string, expectedMatchedQuantity?: number) {
    const { inputField, resetButton, submitButton, searchText, noResultsText } =
      this.locators.search;

    await inputField.fill(query);

    const [productSearchResponse] = await Promise.all([
      this.page.waitForResponse("**/products/search?q=**"),
      submitButton.click(),
    ]);
    expect(productSearchResponse.status()).toEqual(200);

    expect(await searchText.innerText()).toEqual(`Searched for: ${query}`);

    var productData = (
      (await productSearchResponse.json()) as { data: { name: string }[] }
    ).data;
    for (var entry of productData) {
      expect(entry.name.toLowerCase()).toContain(query.toLowerCase());
    }

    if (productData.length > 0) {
      expect(noResultsText).not.toBeVisible();
    } else {
      expect(noResultsText).toBeVisible();
      expect(noResultsText).toHaveText("There are no products found.");
    }

    if (expectedMatchedQuantity) {
      const { products } = this.locators;
      expect(await products()).toHaveLength(expectedMatchedQuantity);
    }
  }

  async selectCategory(category: Categories) {
    const navigation = new NavigationComponent(this.page);

    await navigation.selectCategory(category);
  }
}

export class ProductDetails {
  imageSource: string;
  productName: string;
  environmentalRating: EnvironmentalRating;
  price: string;

  constructor(
    imageSource: string,
    productName: string,
    environmentalRating: EnvironmentalRating,
    productPrice: string,
  ) {
    this.imageSource = imageSource;
    this.productName = productName;
    this.environmentalRating = environmentalRating;
    this.price = productPrice;
  }
}

export default HomePage;
