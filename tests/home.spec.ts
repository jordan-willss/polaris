import { test, expect, request } from "@playwright/test";
import HomePage from "../src/pages/home.page";
import ProductPage from "../src/pages/product.page";
import LoginPage from "../src/pages/login.page";
import Categories from "../src/categories";

test.describe("Products", async () => {
  const paginationAmount = 5;
  const productsPerPage = 9;

  test.beforeEach(async ({ page }) => {
    var homePage = new HomePage(page);

    await page.goto("/", { waitUntil: "networkidle" });
    await expect(page).toHaveTitle(
      "Practice Software Testing - Toolshop - v5.0",
    );

    await homePage.verifyProductPaginationLength(paginationAmount);
  });

  test("Verify the complete Product List", async ({ page }) => {
    var homePage = new HomePage(page);

    for (var pageNumber = 1; pageNumber <= paginationAmount; pageNumber++) {
      await homePage.verifyProductPageIsSelected(pageNumber);
      await homePage.verifyProductPage();
      if (pageNumber < paginationAmount) {
        await homePage.changeProductPage(pageNumber + 1);
      }
    }
  });

  // TODO: Add for out of stock
  // TODO: Add for eco badge (check page 3)
  test("Verify user can view Products", async ({ page }) => {
    var homePage = new HomePage(page);
    var productPage = new ProductPage(page);

    for (var i = 1; i <= 3; i++) {
      const productDetails = await homePage.getProductDetailsFromTile(i);
      await homePage.clickProduct(i);
      await productPage.verifyProductDetails(productDetails);
      await page.goto("/", { waitUntil: "networkidle" });
    }
  });

  test("Verify user can search for Products", async ({ page }) => {
    var homePage = new HomePage(page);

    await homePage.searchForProduct("Safety", 2);
  });

  test("Verify user can search for non-existing Products", async ({ page }) => {
    var homePage = new HomePage(page);

    await homePage.searchForProduct("Gibberish", 0);
  });
  
  // I didn't realise you meant the *other* categories... so these are them!
  test("Verify user can filter using Categories on the Navigation bar", async ({
    page,
  }) => {
    var homePage = new HomePage(page);

    await homePage.selectCategory(Categories.PowerTools);
  });
});

test.describe("Login", async () => {
  test("Verify user can log in", async ({ page }) => {
    var loginPage = new LoginPage(page);

    // We're not testing the nav bar, so this is correct
    await page.goto("/auth/login", { waitUntil: "networkidle" });

    await loginPage.login();
  });
  
  test("Verify", async ({ page }) => {
    var loginPage = new LoginPage(page);

    await loginPage.loginHeadless();

    // I would have continued, but I'm not creating a THIRD account 
    // (password reset either doesn't exist or doesn't work)
    await page.waitForTimeout(10000);
  });
});
