import { Page, Locator } from '@playwright/test';
import { test, expect } from '../fixtures/tester-fixtures';


async function logoutUser(page: Page) {
    await page.goto('/parabank/overview.htm');

    const logoutLink: Locator = page.getByRole('link', { name: 'Log Out' });
    
    if (await logoutLink.isVisible()) {
        await logoutLink.click();
        await expect(page).toHaveURL('/parabank/index.htm?ConnType=JDBC');
    } 
};


test.describe('parabank-logout-happy.path', async () => {
    //test.describe.configure({ mode: 'serial' });

    test('parabank-logout-happy.path-001 : all fields changed', async ({ page, loginUser }) => {
        await logoutUser(page);

        //await page.waitForTimeout(10000); 
    });
    
});