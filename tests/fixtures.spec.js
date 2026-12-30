import test from "@playwright/test";

// test('fixtures', async({browser}) =>{

//     //Creating new browser content

//    const context1 =  await browser.newContext({

//     recordVideo :{
//         dir : 'screenrecord/'
//     }

//    });

//    const page1 = await context1.newPage();
//    await page1.goto('https://www.flipkart.com/');

//    const page2 = await context1.newPage();
//    await page2.goto('https://www.amazon.in/');

//    const page3 = await context1.newPage();
//    await page3.goto('https://www.myntra.com/boy-tshirts');
//    await page1.bringToFront();

// })


test('fixtures1', async({browser})=>{

    const contex2 = await browser.newContext(); 

    const slide1 = await contex2.newPage();
    await slide1.goto('https://www.myntra.com/');



})