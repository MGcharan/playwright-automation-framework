import {test,expect} from '@playwright/test'

test('entire page screenshot',async({page})=>{
  await page.goto('https://www.saucedemo.com/')
  await expect(page).toHaveScreenshot('login.png')
})

test('Element only screenshot',async({page})=>{
    await page.goto('https://www.saucedemo.com/')
    const loginPage= page.locator('[data-test="login-credentials-container"]')
    await expect(loginPage).toHaveScreenshot('login1.png')
})

test('ratio screenshot',async({page})=>{
    await page.goto('https://automationexercise.com/')
    await expect(page).toHaveScreenshot('automation.png',{
        maxDiffPixelRatio:0.02,
        mask:[page.locator('.girl.img-responsive')]
    })
})