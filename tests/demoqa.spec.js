import test from '@playwright/test'

test('demoqa', async({page}) =>{

    await page.goto('https://demoqa.com/automation-practice-form');
    await page.getByPlaceholder("First Name").fill('Ajay');
    await page.getByPlaceholder("Last Name").fill('Chandrasekaran');
    await page.getByPlaceholder("name@example.com").fill('ajay@gmail.com');
    await page.locator('//input[@id="gender-radio-1"]').click();
  //await page.getByRole("button",{name:'gender-radio-1'}).click();
    await page.getByPlaceholder("Mobile Number").fill('9444234441');
  //await page.getByRole("button",{name:'submit'}).click();

}) 