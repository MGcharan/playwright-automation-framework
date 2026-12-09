import {test,expect} from  '@playwright/test'
import { LoginPage } from '../pages/LoginPage'
import { ProductPages } from '../pages/ProductPages'


test.beforeEach(async({page})=>{
   const loginPage=new LoginPage(page)
  await loginPage.openPage()
  await loginPage.name('standard_user')
  await loginPage.password('secret_sauce')
  await loginPage.LoginButton()
  await expect(page).toHaveURL(/inventory/)

})

// test('product list',async({page})=>{
    
// })

test('product count and product add',async({page})=>{
    const ProductPage =new ProductPages(page)
    await expect(ProductPage.getHeading()).toBeVisible() 
   await expect(ProductPage.getProduct()).toHaveCount(6)
    await ProductPage.ProductAdd()
    await expect(page.locator(".shopping_cart_badge")).toHaveText('4')
    

})