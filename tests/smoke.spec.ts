import {test,expect} from '@playwright/test'

test('smoke playwright testing',async({page})=>{
    await page.goto('https://example.com')
    await expect(page).toHaveTitle(/Example Domain/)
})

test('smoke test - browser launch',async({page})=>{
    await page.goto('about:blank')
    await expect(page).toHaveURL('about:blank')

})