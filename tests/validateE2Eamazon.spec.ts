import { Locator } from '@playwright/test';
import  {expect, test} from '../fixtures/uiFixture.js'
test.describe('Validate All home page navigation by quick links', ()=>{
    
   

    test('Verify admin link', async({page,context})=>{
        await page.goto('https://www.amazon.in/');
        await page.getByRole('searchbox', { name: 'Search Amazon.in' }).fill('Laptop');
        await page.locator("input[type='submit']").click();
        await page.waitForLoadState();
        await page.getByText('Up to ₹48,000', { exact: true }).click();
        const laptop:Locator = page.getByRole('heading', { 
         name: 'Primebook 2 Pro 2026', 
            exact: false, 
            level: 2 
            })
        const [pages] = await Promise.all([
            context.waitForEvent('page'),
            laptop.click()
        ]);
        await pages.bringToFront();
        await page.getByText('Quantity:', { exact: true }).click();
        await page.getByRole('option', { name: '2' }).click();
        await page.getByRole('button', { name: 'Add to cart' }).click();
        // await page.getByRole()

    })
});