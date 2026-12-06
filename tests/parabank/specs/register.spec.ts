import { Page, Locator } from "@playwright/test";
import { test, expect } from '../fixtures/tester-fixtures';
import fs from 'fs';
import path from 'path';

async function registerUser(page: Page, firstName: string, lastName: string, userName: string, password: string) { 
    const street = '123 LaSalle St';
    const city = 'Chicago';
    const state = 'IL';
    const zipCode = '60601';
    const phone = '312-369-1234';
    const ssn = '123-456-7890';

    await page.goto('/parabank/register.htm');
    
    //await page.fill('input[name="customer.firstName"]', firstName);/
    const firstNameInput:Locator = page.locator('input[name="customer.firstName"]')
    await expect(firstNameInput).toBeVisible();
    await firstNameInput.fill(firstName);
    
    //await page.fill('input[name="customer.lastName"]', lastName);
    const lastNameInput:Locator = page.locator('input[name="customer.lastName"]')
    await expect(lastNameInput).toBeVisible();
    await lastNameInput.fill(lastName);
    
    //await page.fill('input[name="customer.address.street"]', street);
    const streetInput:Locator = page.locator('input[name="customer.address.street"]')
    await expect(streetInput).toBeVisible();
    await streetInput.fill(street);
    
    //await page.fill('input[name="customer.address.city"]', city);
    const cityInput:Locator = page.locator('input[name="customer.address.city"]')
    await expect(cityInput).toBeVisible();
    await cityInput.fill(city);
    
    //await page.fill('input[name="customer.address.state"]', state);
    const stateInput:Locator = page.locator('input[name="customer.address.state"]')
    await expect(stateInput).toBeVisible();
    await stateInput.fill(state);
    
    //await page.fill('input[name="customer.address.zipCode"]', zipCode);    
    const zipCodeInput:Locator = page.locator('input[name="customer.address.zipCode"]')
    await expect(zipCodeInput).toBeVisible();
    await zipCodeInput.fill(zipCode);
    
    //await page.fill('input[name="customer.phoneNumber"]', phone);
    const phoneInput:Locator = page.locator('input[name="customer.phoneNumber"]')
    await expect(phoneInput).toBeVisible();
    await phoneInput.fill(phone);
    
    //await page.fill('input[name="customer.ssn"]', ssn);
    const ssnInput:Locator = page.locator('input[name="customer.ssn"]')
    await expect(ssnInput).toBeVisible();
    await ssnInput.fill(ssn);
    
    //await page.fill('input[name="customer.username"]', userName);
    const userNameInput:Locator = page.locator('input[name="customer.username"]')
    await expect(userNameInput).toBeVisible();
    await userNameInput.fill(userName);
    
    //await page.fill('input[name="customer.password"]', password);
    const pswdInput:Locator = page.locator('input[name="customer.password"]')
    await expect(pswdInput).toBeVisible();
    await pswdInput.fill(password);
    
    //await page.fill('input[name="repeatedPassword"]', password);
    const pswd2Input:Locator = page.locator('input[name="repeatedPassword"]')
    await expect(pswd2Input).toBeVisible();
    await pswd2Input.fill(password);
    
    //await page.click('input[type="submit"][value="Register" i]');
    const registerButton:Locator = page.locator('input[type="submit"][value="Register" i]')
    await expect(registerButton).toBeVisible();
    await registerButton.click();

    await expect(page).toHaveURL('parabank/register.htm');
};


test.describe('parabank-register : happy path', () => { 
    const now = new Date();
    const timestamp = now
        .toLocaleString('sv-SE', { timeZone: 'America/Chicago' })
        .replace(/[-:\s]/g, '') + // \s removes the space
        String(now.getMilliseconds()).padStart(3, '0');
    //console.log(`timestamp: ${timestamp}`)  // Outputs: "20261113231045123" (17 digits)
    const firstName = 'Auto';
    const lastName = 'User';
    const userName = `${firstName}_${lastName}_${timestamp.slice(8,17)}`;
    const password = 'SecurePass123!'; 

    test('parabank-register-happy.path-001', async ({ page }) => {
        await registerUser(page, firstName, lastName, userName, password);
        
        const welcomeHeading:Locator = page.locator('#rightPanel h1.title');
        await expect(welcomeHeading).toBeVisible();
        await expect(welcomeHeading).toHaveText(`Welcome ${userName}`);

        const successMessage:Locator = page.locator('#rightPanel p');
        await expect(successMessage).toBeVisible();
        await expect(successMessage).toHaveText('Your account was created successfully. You are now logged in.');

        const accountService:Locator = page.locator('#leftPanel h2');
        await expect(accountService).toBeVisible();
        await expect(accountService).toHaveText(`Account Services`);

        const logoutLink:Locator = page.locator('#leftPanel a[href="logout.htm"]');
        await expect(logoutLink).toBeVisible();
        await expect(logoutLink).toHaveText('Log Out');
        await expect(logoutLink).toHaveAttribute('href', 'logout.htm');
        
        await page.waitForTimeout(5000);
        await logoutLink.click();
        const submitInput2:Locator = page.locator('#loginPanel input[type="submit"]');
        await expect(submitInput2).toBeVisible()

        //await page.waitForTimeout(100000);
    });

});


test.describe('parabank-register : negative case', () => { 
    //test.describe.configure({ mode: 'serial' });

    test('parabank-register-negative.case-001 : first name blank', async ({ page }) => {
        await registerUser(page, '', 'qatester', '_qatester', 'SecurePass123!');

        const firstNameError:Locator = page.locator('#customer\\.firstName\\.errors');  
        await expect(firstNameError).toBeVisible();
        await expect(firstNameError).toHaveText('First name is required.');

        //await page.waitForTimeout(10000);
    });


    test('parabank-register-negative.case-002 : duplicated register', async ({ page }) => {
        const now = new Date();
        const timestamp = now
            .toLocaleString('sv-SE', { timeZone: 'America/Chicago' })
            .replace(/[-:\s]/g, '') + // \s removes the space
            String(now.getMilliseconds()).padStart(3, '0');
        //console.log(`timestamp: ${timestamp}`)  // Outputs: "20261113231045123" (17 digits)
        const firstName = 'qa';
        const lastName = `${timestamp.slice(8,17)}`; 
        const userName = `${firstName}_${lastName}`; 
        const password = 'SecurePass123!';

        // first register
        await registerUser(page, firstName, lastName, userName, password);
                    
        const welcomeHeading:Locator = page.locator('#rightPanel h1.title');
        await expect(welcomeHeading).toBeVisible();
        await expect(welcomeHeading).toHaveText(`Welcome ${userName}`);

        const successMessage = page.locator('#rightPanel p');
        await expect(successMessage).toBeVisible();
        await expect(successMessage).toHaveText('Your account was created successfully. You are now logged in.');

        const logoutLink = page.locator('#leftPanel a[href="logout.htm"]');
        await expect(logoutLink).toBeVisible();
        await expect(logoutLink).toHaveText('Log Out');
        await expect(logoutLink).toHaveAttribute('href', 'logout.htm');

        // double register
        await registerUser(page, firstName, lastName, userName, password);

        const firstNameError:Locator = page.locator('#customer\\.username\\.errors');  
        await expect(firstNameError).toBeVisible();
        await expect(firstNameError).toHaveText('This username already exists.');
        
        //await page.waitForTimeout(10000);
    });
        
    test('parabank-register-negative.case-003 : userName is blank', async ({ page }) => {
        await page.waitForTimeout(5000);

        const timestamp = new Date()
            .toISOString()
            .replace(/[-:.TZ]/g, '')
            .slice(0, 14);
        const firstName = `${timestamp}`; 
        const lastName = 'qa';
        const userName = ''; 
        const password = 'SecurePass123!';

        await registerUser(page, firstName, lastName, userName, password);

        const passwordError = page.locator('#customer\\.username\\.errors');
        await expect(passwordError).toBeVisible();
        await expect(passwordError).toHaveText('Username is required.');

        //await page.waitForTimeout(10000);
    });

    test('parabank-register-negative.case-004 : password is blank', async ({ page }) => {
        await page.waitForTimeout(5000);

        const timestamp = new Date()
            .toISOString()
            .replace(/[-:.TZ]/g, '')
            .slice(0, 14);
        const firstName = `${timestamp}`; 
        const lastName = 'qa';
        const userName = `${firstName}_${lastName}`; 
        const password = '';

        await registerUser(page, firstName, lastName, userName, password);
        
        const passwordError = page.locator('#customer\\.password\\.errors');
        await expect(passwordError).toBeVisible();
        await expect(passwordError).toHaveText('Password is required.');
                    
        const repeatedError = page.locator('#repeatedPassword\\.errors');
        await expect(repeatedError).toBeVisible();
        await expect(repeatedError).toHaveText('Password confirmation is required.');

        //await page.waitForTimeout(10000);
    });
    
});


test.describe('parabank-register : edge case', () => { 
    //test.describe.configure({ mode: 'serial' });

    test('parabank-register-edge.case-001 : extreme long username', async ({ page }) => {
        await page.waitForTimeout(5000);

        const timestamp = new Date()
            .toISOString()
            .replace(/[-:.TZ]/g, '')
            .slice(0, 14);
        const firstName = `${timestamp}`; 
        const lastName = 'qa';
        const userName = `${timestamp}_qatester@dreamtech.com`; 
        const password = 'SecurePass123!';

        await registerUser(page, firstName, lastName, userName, password);
        
        const passwordError = page.locator('#customer\\.username\\.errors');
        await expect(passwordError).toBeVisible();
        await expect(passwordError).toHaveText('This username already exists.');

        //await page.waitForTimeout(10000);
    });

});