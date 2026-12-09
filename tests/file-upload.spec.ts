import {test,expect} from '@playwright/test'

test('file upload',async({page})=>{
   await page.goto('https://the-internet.herokuapp.com/upload')
   await page.locator('#file-upload').setInputFiles('test-data/sample.txt')
   await page.getByRole('button',{name:"Upload"}).click()
   await expect(page.locator('#uploaded-files')).toHaveText('sample.txt')
})


test('file download',async({page})=>{
    await page.goto('https://the-internet.herokuapp.com/download')
    const pageDownload= page.waitForEvent('download')
    await page.getByText('sample.pdf').click()
    const download= await pageDownload

    await expect(download.suggestedFilename()).toBe('sample.pdf')
    await download.saveAs('test-data/'+download.suggestedFilename())

})