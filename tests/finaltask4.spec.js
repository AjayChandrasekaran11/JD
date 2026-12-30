import test from '@playwright/test'

async function allPrice(page) {
    
    const productPrices = page.locator('//li[@class="product-base"]//div[@class="product-price"]//span[@class="product-discountedPrice"] | //div[@class="product-price"]//span[not(@class) and not(*) and text()]');
    console.log('The total count :',await productPrices.count());
    const pricesText = await productPrices.allInnerTexts();
    console.log(pricesText);

    const prices = pricesText.map(price=>Number((price.replace('Rs. ',''))));
    console.log(prices);

    const minPrice = Math.min(...prices);
    console.log('The min Price: ', minPrice);
    
    // Calling 2nd funtion in funtion 1

    const name = await productName(page,minPrice);
    console.log("The Min Value's Product Name:",name);
    

}

async function productName(page,minValue){

    let ProdName = page.locator(`//li[@class='product-base']//span[@class='product-discountedPrice' and normalize-space()='Rs. ${minValue}' or not(@class) and normalize-space()='Rs. ${minValue}']/ancestor::div[@class='product-productMetaInfo']/child::h4[@class='product-product']`);
    let name = await ProdName.allInnerTexts();
    return name;
}


test('final', async({page})=>{
    await page.goto('https://www.myntra.com/boy-tshirts');
    await allPrice(page);
})