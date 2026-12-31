import test from "@playwright/test";

test('dropDown', async({page})=>{
    await page.goto('https://demoqa.com/select-menu');
   // await page.waitForTimeout(3000);
    await page.locator('//select[@id="oldSelectMenu"]').selectOption('6');
   // await page.waitForTimeout(3000);

    await page.locator('//select[@id="oldSelectMenu"]').selectOption('2',);
    await page.waitForTimeout(3000);

    await page.locator('//select[@id="oldSelectMenu"]').selectOption({label: 'Voilet'});
    await page.waitForTimeout(3000);

    await page.locator('//select[@id="oldSelectMenu"]').selectOption({index : 8});
    await page.waitForTimeout(3000);
})


// test('general', async({page})=>{

//     await page.goto('https://demoqa.com/select-menu');
//     await page.locator('//input[@id="react-select-5-input"]').click();
//     await page.getByText('Group 1, option 1').click();
//     await page.waitForTimeout(3000);
// })