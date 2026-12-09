import {Page} from '@playwright/test'

export class LoginPage{
    private page:Page

    constructor(page:Page){
        this.page=page
    }
    async openPage(){
        await this.page.goto("https://www.saucedemo.com/")
    }
    async name(username:string){
        await this.page.getByPlaceholder('Username').fill(username)
    }
    async password(password:string){
        await this.page.getByPlaceholder("Password").fill(password)
    }
    async LoginButton(){
        await this.page.getByRole("button",{name:"Login"}).click()
    }
}