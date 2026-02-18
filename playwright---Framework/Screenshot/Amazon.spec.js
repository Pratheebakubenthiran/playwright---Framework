const{test,expect}=require('@playwright/test')
test("Particular Screenshot",async({page})=>{
    //browser
    // await page.goto("https://www.amazon.in/")
    // await page.locator("input#twotabsearchtextbox").fill("mens casual shirts")
    // await page.locator("//input[@type='submit']").click()
    // await page.locator("(//img[@class='s-image'])[6]").screenshot({path:'tests/Screenshots'+Date.now()+'particular.png'})
    // await page.waitForTimeout(2000)
    
    //Keyboard Actions
   await page.goto("https://www.facebook.com/")

await page.locator("#email").fill("pratheeba")

//Select all and copy
await page.keyboard.press("Control+A")
await page.keyboard.press("Control+C")

//Focus password field
await page.locator("#pass").click()

// Paste
await page.keyboard.press("Control+V")

await page.waitForTimeout(1000)


})