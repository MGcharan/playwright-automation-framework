import {test,expect} from '@playwright/test'

test.describe('Api Mocking test',()=>{
    test('block the image for page testing',async({page})=>{
      await  page.route('**/*.{png,jpg,jpeg}',async(route)=>{
        await route.abort()
      })
      await page.goto('https://www.automationexercise.com')
      await expect(page).toHaveTitle(/Automation Exercise/)
    })

    test('Mock api - fake product list',async({page})=>{
        await page.route('**/api/productsList',async(route)=>{
          await route.fulfill({
            status:200,
            contentType:'application/json',
            body:JSON.stringify({
              products:[
                {id:1,name:'Fake Price',price:'Rs. 500'},
                {id:1,name:'Test Product',price:'Rs. 999'}
              ]
            })
          })
        })

        const resposne = await page.goto('https://www.automationexercise.com/api/productsList')
        const body = await resposne?.json()
        console.log(body,"boo...")
        expect(body.products.length).toBe(2)
        expect(body.products[0].name).toBe('Fake Price')
    })

    test('500 server Error',async({page})=>{
      await page.route('**/api/productsList',async(route)=>{
        await route.fulfill({
          status:500,
          contentType:'application/json',
          body:JSON.stringify({
            error:'Internal server error'
          })
        })
      })
     const response = await page.goto('https://www.automationexercise.com/api/productsList')
     expect(response?.status()).toBe(500)
     const body= await response?.json()
     expect(body.error).toBe('Internal server error')
     
    })
 
    test('slow network simulation',async({page})=>{
      await page.route('**/*',async(route)=>{
        await new Promise(resolve=>setTimeout(resolve,4000))
        await route.continue()
      })
      await page.goto('https://www.automationexercise.com')
      await expect(page).toHaveURL(/automationexercise/)

    })
    

    
})