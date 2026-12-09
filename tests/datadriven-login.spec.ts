import {test,expect} from '@playwright/test'
import { LoginPage } from '../pages/LoginPage'


const loginData =[
{ username: 'standard_user', password: 'secret_sauce', shouldPass: true },
    { username: 'locked_out_user', password: 'secret_sauce', shouldPass: false },
    { username: 'standard_user', password: 'wrong_pass', shouldPass: false }
]


for(const user of loginData){
    test(`login test - ${user.username} - ${user.password}`,async({page})=>{
        const loginPage = new LoginPage(page)
        await loginPage.openPage()
        await loginPage.name(user.username)
        await loginPage.password(user.password)
        await loginPage.LoginButton() 


        if(user.shouldPass){
             await expect(page).toHaveURL(/inventory/)
        }
        else{
            await expect(page.getByText('Epic sadface')).toBeVisible()
        }
      

    })
}