import {test,expect} from '@playwright/test'
import { randomEmail, randomName, randomPassword } from '../utils/helper'


test.describe.configure({mode:'serial'})

test.describe('API Master test',()=>{
  const email = randomEmail()
  const password = randomPassword()
  const name = randomName()

  test('register new user',async({request})=>{
     const response = await request.post('api/createAccount',{
        form:{
            name:name,
            email:email,
            password:password,
            title:'Mr',
            birth_date:'15',
            birth_month:"6",
            birth_year:'2022',
            firstname:"Giri",
            lastname:"Test",
            company:'Testcrop',
            address1:'123 test',
            address2:'',
            country:'India',
            zipcode:'600001',
            state:'TamilNadu',
            city:'chennai',
            mobile_number:'987654567'
        }


     })
     const res = await response.json()
     console.log("res..",res)
     expect(res.responseCode).toBe(201)
     expect(res.message).toBe('User created!')

  })


  test(' Login with valid creaditals',async({request})=>{
    const response = await request.post('api/verifyLogin',{
        form:{
            email:email,
            password:password
        }
    })
    const body = await response.json()
    expect(body.responseCode).toBe(200)
    expect(body.message).toBe('User exists!')

  })


  test('login with wrong password credtials',async({request})=>{
    const respomse = await request.post('api/verifyLogin',{
        form:{
            email:email,
            password:'Test@fsfdsdfs'
        }

    })
    const body= await respomse.json()
    expect(body.responseCode).toBe(404)
    expect(body.message).toBe('User not found!')
  })


 test('login with wrong email credtials',async({request})=>{
    const respomse = await request.post('api/verifyLogin',{
        form:{
            password:password
        }

    })
    const body= await respomse.json()
     console.log('No email:', body)
    expect(body.responseCode).toBe(400)
    // expect(body.message).toBe('User not found !')
  })

    test('duplicate user register',async({request})=>{
     const response = await request.post('api/createAccount',{
        form:{
            name:name,
            email:email,
            password:password,
            title:'Mr',
            birth_date:'15',
            birth_month:"6",
            birth_year:'2022',
            firstname:"Giri",
            lastname:"Test",
            company:'Testcrop',
            address1:'123 test',
            address2:'',
            country:'India',
            zipcode:'600001',
            state:'TamilNadu',
            city:'chennai',
            mobile_number:'987654567'
        }


     })
     const res = await response.json()
     console.log("duplicate..",res)
     expect(res.responseCode).toBe(400)
     expect(res.message).toBe('Email already exists!')

  })


    test('api +Ui combined',async({request,page})=>{
          const newEmail = randomEmail()
            const newPassword = randomPassword()
            const newName = randomName()

     const res = await request.post('api/createAccount',{
        form:{
            name:newName,
            email:newEmail,
            password:newPassword,
            title:'Mr',
            birth_date:'10',
            birth_month:"4",
            birth_year:'2002',
            firstname:"charan",
            lastname:"Test",
            company:'Cafs',
            address1:'123 mytest',
            address2:'',
            country:'India',
            zipcode:'620001',
            state:'TamilNadu',
            city:'Trichy',
            mobile_number:'987654501'
        }


     })
     const regBody = await res.json()
    
     expect(regBody.responseCode).toBe(201)
      console.log("Api Register done",newEmail)


     await page.goto('login')
     await page.locator('[data-qa="login-email"]').fill(newEmail)
    await page.locator('[data-qa="login-password"]').fill(newPassword)
    await page.getByRole('button',{name:"Login"}).click()
    await expect(page.getByText('Logged in as')).toBeVisible()

     console.log('✅ UI Login verified!')

     await request.delete('api/deleteAccount',{
        form:{email:newEmail,password:newPassword}
     })
     console.log("cleanUp done !")

  })

  test('Delete test account',async({request})=>{
     const response = await request.delete('api/deleteAccount',{
        form:{
            email:email,
            password:password
        }
     })
     const body = await response.json()
     expect(body.responseCode).toBe(200)
     expect(body.message).toBe('Account deleted!')
  })



})


