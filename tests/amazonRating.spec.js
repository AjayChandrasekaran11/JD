import {test} from "@playwright/test";

test('Rating', async({page})=>{

    await page.goto('https://www.amazon.in/');
    await page.locator('[id="twotabsearchtextbox"]').fill('iPhone 18 Pro');
    await page.locator('[id="nav-search-submit-button"]').click();
    await page.waitForLoadState();
    const ProductRating = page.locator('//h2[contains(@aria-label,"iPhone 18 Pro") and not(contains(@aria-label,"iPhone 18 Pro Max"))]/ancestor::div[@data-cy="title-recipe"]/following-sibling::div[@data-cy="reviews-block"]//span[@class="a-size-small a-color-base"]');
    const ratingText = await ProductRating.allInnerTexts();
    console.log("ratingText",ratingText);

    const rating = ratingText.map(number=>Number(number));
    console.log("rating",rating);

    const maxRating = Math.max(...rating);
    console.log('The Max Rating for the Products :' + maxRating);

    // await page.locator(`//h2[contains(@aria-label,"iPhone 18 Pro") and not(contains(@aria-label,"iPhone 18 Pro Max"))]/ancestor::div[@data-cy="title-recipe"]/following-sibling::div[@data-cy="reviews-block"]//span[@class="a-size-small a-color-base" and contains(.,'${maxRating}')]/ancestor::div[@class="a-section a-spacing-small a-spacing-top-small"]//input[@class="a-button-input"]`).first().click();
    // console.log('Added to Cart');


   })


   ////h2[contains(@aria-label,"iPhone 18 Pro") and not(contains(@aria-label,"iPhone 18 Pro Max"))]/ancestor::div[@data-cy="title-recipe"]/following-sibling::div[@data-cy="reviews-block"]//span[@class="a-size-small a-color-base" and contains(.,'4.8')]/ancestor::div[@class="a-section a-spacing-small a-spacing-top-small"]
