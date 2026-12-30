import test from '@playwright/test';

test ('Alert', async ({ page }) => {

    await page.goto('https://demoqa.com/alerts');

    page.on('dialog', async dialog =>{

        await page.waitForTimeout(3000);

        await dialog.accept();
        const msg = await dialog.message();
        console.log('Alert Msg: ', msg);

    })

    await page.locator('[id="alertButton"]').click();



});




test('confirm alert', async ({page})=>{

    await page.goto('https://demoqa.com/alerts');

    page.on('dialog', async confirm =>{

        await page.waitForTimeout(3000);
        await confirm.dismiss();
        const msg = await confirm.message();
        console.log('Confirm Msg: ', msg);


    })

    await page.locator('[id="confirmButton"]').click();
})

test('prompt alert', async ({page}) =>{

    await page.goto('https://demoqa.com/alerts');

    page.on('dialog', async prompt =>{

        await page.waitForTimeout(3000);
        await prompt.accept('Ajay');
        const msg = await prompt.message();
        console.log('Prompt Msg: ', msg);
       

    });
    await page.waitForTimeout(3000);
    await page.locator('[id="promtButton"]').click();

});


test('all alert', async({page})=>{
    await page.goto('https://demoqa.com/alerts');

    page.on('dialog', async allAlert =>{
        await page.waitForTimeout(3000);

        const msg = await allAlert.message();
        console.log('All Alert Msg: ', msg);
        
        if(allAlert.type() === 'alert'){
            await allAlert.accept();
        }else if(allAlert.type() === 'confirm'){
            await allAlert.dismiss();
        }else if(allAlert.type() === 'prompt'){
            await allAlert.accept('Ajay');
        }else{
            console.log('No alert found');
        }
    })

    await page.locator('[id="alertButton"]').click();
    await page.locator('[id="confirmButton"]').click();
    await page.locator('[id="promtButton"]').click();
})