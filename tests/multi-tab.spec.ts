import {test,expect} from '@playwright/test'


// test('new tab handling',async({page,context})=>{
//     await page.goto('https://www.automationexercise.com')
//     const [newPage]=await Promise.all([
//         context.waitForEvent('page'),
//         page.locator('a[href*="twitter"]').click()
//     ])

//     await newPage.waitForLoadState()
//     await expect(newPage).toHaveURL(/twitter|x\.com/)
//     await newPage.close()
// })



test('new tab handling',async({page,context})=>{
    await page.goto('https://the-internet.herokuapp.com/windows')
    const PageContent= context.waitForEvent('page')
    await page.getByText('click Here').click()
    const newPage = await PageContent
    await expect(newPage.getByRole('heading',{name:'New Window'})).toBeVisible()

    await expect(page).toHaveURL(/windows/)
    await expect(page.getByText('click Here')).toBeVisible()
    await newPage.close()
    await expect(page.getByText('click Here')).toBeVisible()


})