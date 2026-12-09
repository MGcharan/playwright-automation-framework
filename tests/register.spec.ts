import {test,expect} from '@playwright/test'
import { randomAddress, randomDOb, randomEmail,randomName, randomPassword, randomphone } from '../utils/helper'




test('Register verification',async({page})=>{
    const name =randomName()
    const email = randomEmail()

   

    await page.goto('https://automationexercise.com/login')
    await page.getByPlaceholder('Name').fill(name)
    await page.locator('[data-qa="signup-email"]').fill(email)
    await page.getByRole('button',{name:'signup'}).click()
    await expect(page.getByText('Enter Account Information')).toBeVisible()

    // account info
     const password = randomPassword()
    const dob=randomDOb()
    const address = randomAddress()
    const phone= randomphone()

     console.log(email)
    console.log(password)
    
    await page.getByLabel('Mr.').click()
    await page.locator('[data-qa = "password"]').fill(password)
    await page.locator('[data-qa = "days"]').selectOption(dob.day)
    await page.locator('[data-qa = "months"]').selectOption(dob.month)
    await page.locator('[data-qa = "years"]').selectOption(dob.year)

    await page.getByLabel("Sign up for our newsletter!").check()
    await page.getByLabel("Receive special offers from our partners!").check()

    await page.locator('[data-qa = "first_name"]').fill('ram')
    await page.locator('[data-qa = "last_name"]').fill('moorthy')
    await page.locator('[data-qa = "company"]').fill('xyz')
    await page.locator('[data-qa = "address"]').fill(address)
    await page.locator('[data-qa = "country"]').selectOption("India")
    await page.locator('[data-qa = "state"]').fill('TamilNadu')
    await page.locator('[data-qa = "city"]').fill('Trichy')
    await page.locator('[data-qa = "zipcode"]').fill('620001')
    await page.locator('[data-qa = "mobile_number"]').fill(phone)
    await page.getByRole("button",{name:"create Account"}).click()
    await expect(page.getByText("Account Created!")).toBeVisible()

    // login
    await page.getByRole('link', { name: 'Continue' }).click()

// Now logout first (already logged in after registration!)
await page.getByRole('link', { name: 'Logout' }).click()

    await page.goto("https://automationexercise.com/login")
    await page.locator('[data-qa="login-email"]').fill(email)
    await page.locator('[data-qa="login-password"]').fill(password)
    await page.getByRole('button',{name:"Login"}).click()
    await expect(page.getByText('Logged in as')).toBeVisible()


})


// test('account info',async({page})=>{
   

// })






