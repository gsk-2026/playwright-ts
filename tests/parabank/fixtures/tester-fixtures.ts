import { test as baseTest, expect, Locator } from '@playwright/test';
import { getStaticUser, getDynamicUser, getUniqueUser, UserProfile } from '../data/tester-data';
import fs from 'fs';
import path from 'path';

type AuthUser = {
  username: string;
  password: string;
};

export const test = baseTest.extend<{ testUser: AuthUser; registerUser: void;  loginUser: void; logoutUser: void; }>({
  page: async ({ page }, use, testInfo) => {
    await use(page);

    if (testInfo.status !== testInfo.expectedStatus) {
      const safeTitle = testInfo.title
        .trim()
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/^-|-$/g, '');

      const projectName = testInfo.project.name;
      const screenshotPath = path.join('test-results/screenshots', `${safeTitle}-${projectName}.png`);

      await page.screenshot({path: screenshotPath,  fullPage: true});

      // Attach to Playwright HTML Report
      await testInfo.attach(safeTitle, {path: screenshotPath,  contentType: 'image/png'});
    }
  },

  registerUser: async ({ page }, use) => { 
    const fileName = path.basename(__filename);
    //console.log(`[${fileName}] :: [registerUser] >>>>>>`); 

    // 1. 
    await page.goto('/parabank/register.htm'); 

    // 2. Fill user registration form
    //const user: UserProfile = getStaticUser();
    //const user: UserProfile = getDynamicUser();
    const user: UserProfile = getUniqueUser();

    //await page.fill('input[name="customer.firstName"]', user.firstName
    const firstNameInput = page.locator('input[name="customer.firstName"]');
    await expect(firstNameInput).toBeVisible();
    await firstNameInput.fill(user.firstName);

    //await page.fill('input[name="customer.lastName"]', user.lastName);
    const lastNameInput:Locator = page.locator('input[name="customer.lastName"]')
    await expect(lastNameInput).toBeVisible();
    await lastNameInput.fill(user.lastName);

    //await page.fill('input[name="customer.address.street"]', user.address.street);
    const streetInput:Locator = page.locator('input[name="customer.address.street"]')
    await expect(streetInput).toBeVisible();
    await streetInput.fill(user.address.street);

    //await page.fill('input[name="customer.address.city"]', user.address.city);
    const cityInput:Locator = page.locator('input[name="customer.address.city"]')
    await expect(cityInput).toBeVisible();
    await cityInput.fill(user.address.city);

    //await page.fill('input[name="customer.address.state"]', user.address.state);
    const stateInput:Locator = page.locator('input[name="customer.address.state"]')
    await expect(stateInput).toBeVisible();
    await stateInput.fill(user.address.state);

    //await page.fill('input[name="customer.address.zipCode"]', user.address.zipCode);  
    const zipCodeInput:Locator = page.locator('input[name="customer.address.zipCode"]')
    await expect(zipCodeInput).toBeVisible();
    await zipCodeInput.fill(user.address.zipCode);

    //await page.fill('input[name="customer.phoneNumber"]', user.phoneNumber);
    const phoneInput:Locator = page.locator('input[name="customer.phoneNumber"]')
    await expect(phoneInput).toBeVisible();
    await phoneInput.fill(user.phoneNumber);

    //await page.fill('input[name="customer.ssn"]', user.ssn);
    const ssnInput:Locator = page.locator('input[name="customer.ssn"]')
    await expect(ssnInput).toBeVisible();
    await ssnInput.fill(user.ssn);

    //await page.fill('input[name="customer.username"]', user.username);
    const userNameInput:Locator = page.locator('input[name="customer.username"]')
    await expect(userNameInput).toBeVisible();
    await userNameInput.fill(user.username);

    //await page.fill('input[name="customer.password"]', user.password);
    const pswdInput:Locator = page.locator('input[name="customer.password"]')
    await expect(pswdInput).toBeVisible();
    await pswdInput.fill(user.password);

    //await page.fill('input[name="repeatedPassword"]', user.password);
    const pswd2Input:Locator = page.locator('input[name="repeatedPassword"]')
    await expect(pswd2Input).toBeVisible();
    await pswd2Input.fill(user.password);

    // 4. Register the user
    //await page.click('input[type="submit"][value="Register" i]'); 
    const registerButton:Locator = page.locator('input[type="submit"][value="Register" i]')
    await expect(registerButton).toBeVisible();
    await registerButton.click(); 
    
    // 5. Save the user to file
    fs.writeFileSync(
      path.join(__dirname, '.auth-user.json'), 
      JSON.stringify({ username: user.username, password: user.password })
    );
    
    await page.waitForTimeout(1000);
    
    await use();

    //console.log(`[${fileName}] :: [registerUser] <<<<<<`); 
  },

  
  testUser: async ({}, use) => {
    const fileName = path.basename(__filename);
    //console.log(`[${fileName}] :: [testUser] >>>>>>`);  

    const authFile = path.join(__dirname, '../utils/.auth-user.json');
    
    if (!fs.existsSync(authFile)) {
      throw new Error('Could not find ../utils/.auth-user.json. Did globalSetup run successfully?');
    }

    const fileContent = fs.readFileSync(authFile, 'utf-8');
    const user: AuthUser = JSON.parse(fileContent);

    await use(user);

    //console.log(`[${fileName}] :: [testUser] <<<<<<`);
  },
    

  loginUser: async ({ page }, use) => {   
    const fileName = path.basename(__filename);
    //console.log(`[${fileName}] :: [loginUser] >>>>>>`);  

    const authFile = path.join(__dirname, '../utils/.auth-user.json');
    
    if (!fs.existsSync(authFile)) {
      throw new Error('Could not find ../utils/.auth-user.json. Did globalSetup run successfully?');
    }

    const fileContent = fs.readFileSync(authFile, 'utf-8');
    const user: AuthUser = JSON.parse(fileContent);

    await page.goto('/parabank/index.htm', { waitUntil: 'networkidle' });

    //await page.fill('#loginPanel input[name="username"]', user.username);
    const usernameInput:Locator = page.locator('#loginPanel input[name="username"]');
    await expect(usernameInput).toBeVisible()
    await usernameInput.fill(user.username);

    //await page.fill('#loginPanel input[name="password"]', user.password);
    const passwordInput:Locator = page.locator('#loginPanel input[name="password"]');
    await expect(passwordInput).toBeVisible()
    await passwordInput.fill(user.password);

    //await page.click('#loginPanel input[type="submit"]');                
    const submitInput:Locator = page.locator('#loginPanel input[type="submit"]');
    await expect(submitInput).toBeVisible()
    await submitInput.click();
    
    await expect(page).toHaveURL('/parabank/overview.htm');

    await use();
      
    //console.log(`[${fileName}] :: [loginUser] <<<<<<`); 
  },


  logoutUser: async ({ page }, use) => {   
    const fileName = path.basename(__filename);
    //console.log(`[${fileName}] :: [logoutUser] >>>>>>`);   

    await page.goto('/parabank/overview.htm', { waitUntil: 'networkidle' });

    const logoutLink: Locator = page.getByRole('link', { name: 'Log Out' });
    
    if (await logoutLink.isVisible()) {
        await logoutLink.click();
        await expect(page).toHaveURL('/parabank/index.htm?ConnType=JDBC');
    } 

    await use(); 
     
    //console.log(`[${fileName}] :: [logoutUser] <<<<<<`);   
  }

});

export { expect } from '@playwright/test';