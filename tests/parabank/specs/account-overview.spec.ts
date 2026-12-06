import { Page, Locator } from '@playwright/test';
import { test, expect } from '../fixtures/tester-fixtures';

async function accountsOverview(page: Page, acctIdIndex: number): Promise<string> { 
    await page.goto('/parabank/overview.htm');

    const acctOverviewLink: Locator = page.locator('#leftPanel').getByRole('link', { name: 'Accounts Overview' });
    await expect(acctOverviewLink).toBeVisible();
    await expect(acctOverviewLink).toHaveText('Accounts Overview');
    await acctOverviewLink.click()

    const acctOverviewHeading: Locator = page.locator('#showOverview').getByRole('heading');
    await expect(acctOverviewHeading).toBeVisible()
    await expect(acctOverviewHeading).toHaveText('Accounts Overview');

    const accountTable: Locator = page.locator('#accountTable');
    await expect(accountTable).toBeVisible();
    
    const tableRows: Locator = accountTable.locator('tbody > tr');
    await expect(tableRows.first()).toBeVisible(); 
    const rowCount = await tableRows.count(); 
    expect(rowCount).toBeGreaterThan(0);

    const activityLinks: Locator = accountTable.locator('a[href*="activity.htm?id="]');
    await expect(activityLinks.first()).toBeVisible(); 
    const linkCount = await activityLinks.count();
    expect(linkCount).toBeGreaterThan(0);

    if (acctIdIndex >= linkCount) { acctIdIndex = linkCount - 1; }
    const actLink: Locator = activityLinks.nth(acctIdIndex);     
    const acctId = (await actLink.innerText()).trim();  
    const acctHref = await actLink.getAttribute('href'); 
    await actLink.click();

    await expect(page).toHaveURL(`/parabank/${acctHref}`);
    
    return acctId;
};

async function accountDetails(page: Page, acctId: string, transactionIndex: number) {
    await page.goto(`/parabank/activity.htm?id=${acctId}`);

    // Account Detail Table
    const acctDetailTable: Locator = page.locator('#accountDetails');
    await expect(acctDetailTable).toBeVisible();

    const acctDetailHeading: Locator = acctDetailTable.getByRole('heading', {name: 'Account Details'});
    await expect(acctDetailHeading).toBeVisible();
    await expect(acctDetailHeading).toHaveText('Account Details');

    const acctTableRows: Locator = acctDetailTable.locator('tbody > tr');
    await expect(acctTableRows.first()).toBeVisible(); 
    const acctTableRowCount = await acctTableRows.count();
    expect(acctTableRowCount).toBeGreaterThan(0);

    const firstRow: Locator = acctTableRows.first();
    await expect(firstRow).toBeVisible();
    const secondCell = firstRow.locator('td').nth(1); 
    await expect(secondCell).toBeVisible();
    await expect(secondCell).toHaveText(acctId);
    const cellText = (await secondCell.innerText()).trim();
    expect(cellText).toBe(acctId);

    // Transaction Table Handling  
    const noTransElem: Locator = page.locator('#noTransactions');
    const transactionTable: Locator = page.locator('#transactionTable');

    await Promise.race([
        noTransElem.waitFor({ state: 'visible', timeout: 5000 }).catch(() => {}),
        transactionTable.waitFor({ state: 'visible', timeout: 5000 }).catch(() => {})
    ]);

    if (await noTransElem.isVisible()) {
        await expect(noTransElem).toHaveText('No transactions found.');
    } else {
        await expect(transactionTable).toBeVisible();
        
        const transTableRows: Locator = transactionTable.locator('tbody > tr');
        await expect(transTableRows.first()).toBeVisible();
        const transTableRowCount = await transTableRows.count();
        expect(transTableRowCount).toBeGreaterThan(0);

        if (transactionIndex >= transTableRowCount) transactionIndex = transTableRowCount - 1;  
        const transLinks: Locator = transactionTable.locator('a[href*="transaction.htm?id="]'); 
        const transLink = transLinks.nth(transactionIndex);
        await expect(transLink).toBeVisible();   
        const transHref = await transLink.getAttribute('href');
          
        await transLink.click();
        
        await expect(page).toHaveURL(`/parabank/${transHref}`); 
    }
};


test.describe('parabank-acct.overview : happy path', async () => {
    //test.describe.configure({ mode: 'serial' });

    test('parabank-acct.overview-happy.path-001 : first acct', async ({ page, loginUser }) => {  
        const index = 0;

        const acctId: string = await accountsOverview(page, index);

        await accountDetails(page, acctId, index);

        //await page.waitForTimeout(10000);
    });

    test('parabank-acct.overview-happy.path-002 : second acct', async ({ page, loginUser }) => {         
        const index = 1; 

        const acctId: string = await accountsOverview(page, index);

        await accountDetails(page, acctId, index);

        //await page.waitForTimeout(10000);       
    });

    test('parabank-acct.overview-happy.path-003 : third acct', async ({ page, loginUser }) => {
        const index = 2; 

        const acctId: string = await accountsOverview(page, index);

        await accountDetails(page, acctId, index);

        //await page.waitForTimeout(10000); 
    });
    
    test('parabank-acct.overview-happy.path-004 : last acct', async ({ page, loginUser }) => { 
        const index = 99999; 

        const acctId: string = await accountsOverview(page, index);

        await accountDetails(page, acctId, index);

        //await page.waitForTimeout(10000); 
    });

});