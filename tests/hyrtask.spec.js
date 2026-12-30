import {test} from "@playwright/test";

// test('Nested Frames', async({page})=>{

//     await page.goto('https://www.hyrtutorials.com/p/frames-practice.html');

//     const frame2 = page.frameLocator('[id="frm2"]');
//     await frame2.locator('[id="firstName"]').fill('Ajay');
//     await frame2.locator('[id="lastName"]').fill('C');
//     await frame2.locator('[id="malerb"]').click();
//     await frame2.locator('[id="englishchbx"]').click();
//     await frame2.locator('[id="email"]').fill('ajay@gmail.com');
//     await frame2.locator('[id="password"]').fill('Ajay@123');
    

// })

test('Nested Frames 2', async({page})=>{

    await page.goto('https://www.hyrtutorials.com/p/frames-practice.html');

    const frame3 = page.frameLocator('#frm3');
    const frame3_2 = frame3.frameLocator('#frm2');
    await frame3_2.locator('#firstName').fill('Ajay');
    await frame3_2.locator('[id="lastName"]').fill('C');
    await frame3_2.locator('[id="malerb"]').click();
    await frame3_2.locator('[id="englishchbx"]').click();
    await frame3_2.locator('[id="email"]').fill('ajay@gmail.com');
    await frame3_2.locator('[id="password"]').fill('Ajay@123');

})