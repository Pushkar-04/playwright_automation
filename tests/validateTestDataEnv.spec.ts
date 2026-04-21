import {test} from '../fixtures/uiFixture.js';
import { EnvironmentConfigManager } from '../utils/EnvironmentConfigManager.js';

test.use({storageState:''});
test.describe('validate env config and test data',()=>{

    test('validate test data',async({loginData})=>{
        console.log(loginData.validUser.username);
        console.log(loginData.validUser.password);
    })

    test('validate env config', async({})=>{
        const baseuri = EnvironmentConfigManager.getInstance().getProperty('baseURL');
        console.log(baseuri);
    })
})

/*
import { test, expect } from '@playwright/test';

test('Identify all broken links on the homepage', async ({ page, request }) => {
  await page.goto('https://example.com');

  // 1. Get all link elements
  const anchors = page.locator('a');
  const allLinks = await anchors.all();
  
  const brokenLinks: string[] = [];
  const linkUrls = new Set<string>(); // Use a Set to avoid checking duplicates

  // 2. Extract and clean URLs
  for (const link of allLinks) {
    const href = await link.getAttribute('href');
    if (href && href.startsWith('http')) {
      linkUrls.add(href);
    }
  }

  console.log(`Checking ${linkUrls.size} unique links...`);

  // 3. Verify each link via API
  for (const url of linkUrls) {
    try {
      const response = await request.get(url);
      
      if (response.status() >= 400) {
        console.log(`❌ Broken link found: ${url} (Status: ${response.status()})`);
        brokenLinks.push(url);
      }
    } catch (error) {
      console.log(`❌ Request failed for: ${url} (Error: ${error.message})`);
      brokenLinks.push(url);
    }
  }

  // 4. Final Assertion
  expect(brokenLinks, `Found ${brokenLinks.length} broken links!`).toEqual([]);
});
*/