import {test} from '@playwright/test'

test('PageMethod', async({page}) => {

    await page.goto('https://www.amazon.in/');
    await page.waitForTimeout(2000);
    await page.screenshot({path: 'Screenshot/amazon.png'});
    await page.goto('https://www.myntra.com/');
    await page.waitForTimeout(2000);
    await page.goBack();
 

})

// Next Code

test('Myntra', async({page}) => {

await page.goto('https://www.myntra.com/');
await page.waitForTimeout(2000);
await page.screenshot({path: 'Screenshot/Myntra.png'});
const URL = await page.url();
const title = await page.title();

console.log(URL);
console.log(title);

})