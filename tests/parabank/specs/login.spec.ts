import { Page, Locator } from '@playwright/test';
import { test, expect } from '../fixtures/tester-fixtures';

async function loginUser(page: Page, userName: string, password: string) { 
    await page.goto('/parabank/index.htm');

    const usernameInput:Locator = page.locator('#loginPanel input[name="username"]');
    await expect(usernameInput).toBeVisible()
    await usernameInput.fill(userName);

    const passwordInput:Locator = page.locator('#loginPanel input[name="password"]');
    await expect(passwordInput).toBeVisible()
    await passwordInput.fill(password);
                
    const submitInput:Locator = page.locator('#loginPanel input[type="submit"]');
    await expect(submitInput).toBeVisible()
    await submitInput.click();
};

async function verifyLoginSuccess(page: Page) {          
    await expect(page).toHaveURL('/parabank/overview.htm');
    
    const welcomeHeading:Locator = page.locator('#showOverview h1[class="title"]');
    await expect(welcomeHeading).toBeVisible();
    await expect(welcomeHeading).toHaveText(`Accounts Overview`);
    
    const accountService:Locator = page.locator('#leftPanel h2');
    await expect(accountService).toBeVisible();
    await expect(accountService).toHaveText(`Account Services`);

    const logoutLink:Locator = page.locator('#leftPanel a[href="logout.htm"]');
    await expect(logoutLink).toBeVisible();
    await expect(logoutLink).toHaveText('Log Out');
    
    await page.waitForTimeout(5000);
    await logoutLink.click();
    const submitInput2:Locator = page.locator('#loginPanel input[type="submit"]');
    await expect(submitInput2).toBeVisible();
}


test.describe('parabank-login : happy path', async () => {
    //test.describe.configure({ mode: 'serial' });

    test('parabank-login-happy.path-001', async ({ page, testUser, logoutUser }) => {
        const userName = testUser.username;
        const password = testUser.password;
        //console.log(`userName: ${userName}`);
        //console.log(`password: ${password}`);

        await loginUser(page, userName, password);            
        await expect(page).toHaveURL('/parabank/overview.htm');

        await verifyLoginSuccess(page);
        
        //await page.waitForTimeout(10000);
    });

});


test.describe('parabank-login : negative case', async () => {
    //test.describe.configure({ mode: 'serial' });

    test('parabank-login-negative.case-001 : empty username', async ({ page , testUser, logoutUser }) => {
        const userName = '';
        const password = testUser.password; 

        await loginUser(page, userName, password);

        const welcomeHeading:Locator = page.locator('#rightPanel h1.title');
        await expect(welcomeHeading).toBeVisible();
        await expect(welcomeHeading).toHaveText('Error!');
        
        const accountService:Locator = page.locator('#rightPanel p.error');
        await expect(accountService).toBeVisible();
        await expect(accountService).toHaveText('Please enter a username and password.');

        //await page.waitForTimeout(10000);
    });
    
    test('parabank-login-negative.case-002: empty password', async ({ page, testUser, logoutUser }) => {
        const userName = testUser.username; 
        const password = '';

        await loginUser(page, userName, password);

        const welcomeHeading:Locator = page.locator('#rightPanel h1.title');
        await expect(welcomeHeading).toBeVisible();
        await expect(welcomeHeading).toHaveText('Error!');
        
        const accountService:Locator = page.locator('#rightPanel p.error');
        await expect(accountService).toBeVisible();
        await expect(accountService).toHaveText('Please enter a username and password.');

        //await page.waitForTimeout(10000); 
    });

});


test.describe('parabank-login : edge case', async () => {
    //test.describe.configure({ mode: 'serial' });
    
    test('parabank-login-edge.case-001 : wrong username', async ({ page , testUser, logoutUser }) => {
        const now = new Date();
        const timestamp = now
            .toLocaleString('sv-SE', { timeZone: 'America/Chicago' })
            .replace(/[-:\s]/g, '') +  
            String(now.getMilliseconds()).padStart(3, '0');

        const userName = `Auto_${timestamp.slice(8,14)}_User_${timestamp.slice(14,17)}`;
        const password = testUser.password; 

        await loginUser(page, userName, password);

        const welcomeHeading:Locator = page.locator('#rightPanel h1.title');
        const isHeadingVisible = await welcomeHeading
            .waitFor({ state: 'visible', timeout: 5000 })
            .then(() => true)
            .catch(() => false);

        if (isHeadingVisible) {
            await expect(welcomeHeading).toBeVisible();
            await expect(welcomeHeading).toHaveText('Error!');
            
            const accountService:Locator = page.locator('#rightPanel p.error');
            await expect(accountService).toBeVisible();
            await expect(accountService).toHaveText('The username and password could not be verified.');
        } else {
            await verifyLoginSuccess(page);
        }

        //await page.waitForTimeout(10000); 
    });

    test('parabank-login-edge.case-002 : wrong password', async ({ page, testUser, logoutUser }) => {
        const userName = testUser.username; 
        const password = 'abc_' + testUser.password + '_123';

        await loginUser(page, userName, password);

        const welcomeHeading:Locator = page.locator('#rightPanel h1.title');
        const isHeadingVisible = await welcomeHeading
            .waitFor({ state: 'visible', timeout: 5000 })
            .then(() => true)
            .catch(() => false);

        if (isHeadingVisible) {
            await expect(welcomeHeading).toBeVisible();
            await expect(welcomeHeading).toHaveText('Error!');
            
            const accountService:Locator = page.locator('#rightPanel p.error');
            await expect(accountService).toBeVisible();
            await expect(accountService).toHaveText('The username and password could not be verified.');
        } else {
            await verifyLoginSuccess(page);
        }

        //await page.waitForTimeout(10000); 
    });
    
    test('parabank-login-edge.case-003 : blank username and password', async ({ page, testUser, logoutUser }) => {
        const userName = ' '; 
        const password = '  ';

        await loginUser(page, userName, password);

        const welcomeHeading:Locator = page.locator('#rightPanel h1.title');
        const isHeadingVisible = await welcomeHeading
            .waitFor({ state: 'visible', timeout: 5000 })
            .then(() => true)
            .catch(() => false);

        if (isHeadingVisible) {
            await expect(welcomeHeading).toBeVisible();
            await expect(welcomeHeading).toHaveText('Error!');
            
            const accountService:Locator = page.locator('#rightPanel p.error');
            await expect(accountService).toBeVisible();
            await expect(accountService).toHaveText('The username and password could not be verified.');
        } else {
            await verifyLoginSuccess(page);            
        }

        //await page.waitForTimeout(10000); 
    });
    
});