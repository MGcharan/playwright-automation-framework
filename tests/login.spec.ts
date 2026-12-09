import {expect, test} from '../fixtures/loginFixture'
// import { LoginPage } from '../pages/LoginPage'



test.describe('Login test',()=>{
test('valid Login',async({loginPage})=>{
  await loginPage.name('standard_user')
  await loginPage.password('secret_sauce')
  await loginPage.LoginButton()
  await expect(loginPage.page).toHaveURL(/inventory/)

})


test('invalid Login',async({loginPage})=>{
    // const loginPage=new LoginPage(page)
  await loginPage.openPage()
  await loginPage.name('standard_user')
  await loginPage.password('secretsauce')
  await loginPage.LoginButton()
  await expect(loginPage.page.getByText('Username and password do not match')).toBeVisible()
})


})








// test('Invalid Login',async({page})=>{
//     await page.getByPlaceholder('Username').fill("standard_user")
//     await page.getByPlaceholder("Password").fill("secretsauce")
//     await page.getByRole("button",{name:"Login"}).click()
//     await expect(page.getByText('Username and password do not match any user in this service')).toBeVisible()
// })

