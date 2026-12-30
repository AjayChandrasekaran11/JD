import test from '@playwright/test'

test('Task4', async({page})=>{
    await page.goto('https://www.myntra.com/boy-tshirts');
    const bothprod = page.locator('//li[@class="product-base"]//div[@class="product-price"]//span[@class="product-discountedPrice"] | //div[@class="product-price"]//span[not(@class) and text()]');
    console.log('The total count :',await bothprod.count());
    const price = await bothprod.allInnerTexts();
    console.log(price);

  
    const finprice = price.map(price=>Number((price.replace('Rs. ',''))));
    console.log(finprice);

    const minPrice = Math.min(...finprice);
    console.log('The min Price: ', minPrice);

    let ProdName = page.locator(`//li[@class='product-base']//span[@class='product-discountedPrice' and normalize-space()='Rs. ${minPrice}' or not(@class) and normalize-space()='Rs. ${minPrice}']/ancestor::div[@class='product-productMetaInfo']/child::h4[@class='product-product']`);
    let name = await ProdName.allInnerTexts();
    console.log("The Min Value's Product Name:",name);

})