import{test,expect}from'@playwright/test'
import { LoginPage } from './Locators/Pages/Loginpage'
import { BASE_URL,USERNAME,PASSWORD } from './Locators/Pages/Utils/envconfig'
test('Home page',async({page})=>{

    const loginpage=new LoginPage(page)

    await page.goto(BASE_URL)
    await loginpage.Login(USERNAME,PASSWORD)
  
   

})
