import {test} from "@playwright/test";

test('frames', async({page})=>{

    await page.goto('https://www.tutorialspoint.com/selenium/practice/frames.php');
    const frame1 = page.frameLocator('//h2[text()="Iframe 2"]/preceding-sibling::iframe');
     const frame2 = page.frameLocator('//h2[text()="Iframe 2"]/following-sibling::iframe');
    await frame1.locator('//a[@href="https://www.tutorialspoint.com"]').click();
   
    await frame2.locator('//a[@href="https://www.tutorialspoint.com"]').click();

})











////iframe[contains(@src,'new-tab-sample.php')]