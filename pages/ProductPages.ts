import {Page} from '@playwright/test'

export class ProductPages{

    private page:Page

    constructor(page:Page){
        this.page=page
    }

     getHeading(){
        return this.page.getByText("Products")
    }

     getProduct(){
        return this.page.locator(".inventory_item")
    }


 async ProductAdd(){
   for(let i=0;i<4;i++){
            await this.page.getByRole("button",{name:"Add to cart"}).first().click()
            
    }
 }
}