import {test} from "@playwright/test";

test('Window Handling', async({context,page})=>{

    await page.goto('https://www.amazon.in/');
    await page.locator('[id="twotabsearchtextbox"]').fill('samsung s26');
    await page.locator('[id="nav-search-submit-button"]').click();
    
    const [newTab] = await Promise.all([
        context.waitForEvent('page'),
        page.getByText('Galaxy S26 FE 5G Smartphone with Galaxy AI (Blueberry, 8GB RAM, 256GB Storage)').click()
    ])

    await newTab.waitForLoadState();
    await page.bringToFront();

})