import { Page, Locator } from '@playwright/test';
import { test, expect } from '../fixtures/tester-fixtures';


async function transferFunds(page: Page, transferAmount: string, fromAcctIndex: number, toAcctIndex: number) { 
    // 1. 
    await page.goto('/parabank/overview.htm');
    
    // 2. Goto the transfer form
    const leftPanel: Locator = page.locator('#leftPanel');
    await expect(leftPanel).toBeVisible();
    const transferFundLink: Locator = leftPanel.getByRole('link', {name: 'Transfer Funds'});
    await expect(transferFundLink).toBeVisible()
    await transferFundLink.click();
    await expect(page).toHaveURL('/parabank/transfer.htm');

    // 3. Fill the transfer form
    const transferForm: Locator = page.locator('#rightPanel');
    await expect(transferForm).toBeVisible();

    const amount: Locator = transferForm.locator('#amount');
    await expect(amount).toBeVisible()
    await amount.fill(transferAmount);

    const fromAccts: Locator = transferForm.locator('#fromAccountId');
    await expect(fromAccts).toBeVisible(); 
    const fromOptions: Locator = fromAccts.locator('option');   
    await expect(fromOptions.first()).toBeAttached();
    const fromCount = await fromOptions.count();
    let fromAcctValue: string | null = null;
    if (fromCount > fromAcctIndex) {           
        fromAcctValue = await fromOptions.nth(fromAcctIndex).getAttribute('value');   
    } else { 
        fromAcctValue = await fromOptions.last().getAttribute('value');
    } 
    expect(fromAcctValue).not.toBeNull(); 
    await fromAccts.selectOption(fromAcctValue); 

    const toAccts: Locator = transferForm.locator('#toAccountId');
    await expect(toAccts).toBeVisible(); 
    const toOptions: Locator = toAccts.locator('option');   
    await expect(toOptions.first()).toBeAttached();
    const toCount = await toOptions.count();
    let toAcctValue: string | null = null;
    if (toCount > toAcctIndex) {           
        toAcctValue = await toOptions.nth(toAcctIndex).getAttribute('value');   
    } else { 
        toAcctValue = await toOptions.last().getAttribute('value');
    } 
    expect(toAcctValue).not.toBeNull(); 
    await toAccts.selectOption(toAcctValue); 

    // 4. Transfer button
    const transferButton:Locator = transferForm.getByRole('button', { name: 'Transfer' });
    await expect(transferButton).toBeVisible();
    await transferButton.click()

    // 5. Verify the transfer result
    const transferResult: Locator = page.locator('#showResult');
    await expect(transferResult).toBeVisible();
    const transferHeading: Locator = transferResult.getByRole('heading');
    await expect(transferHeading).toBeVisible();
    await expect(transferHeading).toHaveText('Transfer Complete!');

    const amountResult: Locator = transferResult.locator('#amountResult');
    await expect(amountResult).toBeVisible();
    const actualAmount = (await amountResult.innerText()).trim();
    expect(actualAmount).toBe(`$${transferAmount}`); 

    const fromAccountIdResult: Locator = transferResult.locator('#fromAccountIdResult');
    await expect(fromAccountIdResult).toBeVisible();
    const actualFromAcct = (await fromAccountIdResult.innerText()).trim();
    expect(actualFromAcct).toBe(fromAcctValue);   

    const toAccountIdResult: Locator = transferResult.locator('#toAccountIdResult');
    await expect(toAccountIdResult).toBeVisible();
    const actualToAcct = (await toAccountIdResult.innerText()).trim();
    expect(actualToAcct).toBe(toAcctValue);
    
    // 
    await expect(page).toHaveURL('/parabank/transfer.htm')
};


test.describe('parabank-transfer.funds : happy path', async () => {
    //test.describe.configure({ mode: 'serial' });

    test('parabank-transfer.funds-happy.path-001 : $0.01', async ({ page, loginUser }) => {
        const transferAmount = '0.01';
        const fromAcctIndex = 0;
        const toAcctIndex = 999;

        await transferFunds(page, transferAmount, fromAcctIndex, toAcctIndex);
    });

    test('parabank-transfer.funds-happy.path-002 : $9.99', async ({ page, loginUser }) => {
        const transferAmount = '9.99';
        const fromAcctIndex = 999;
        const toAcctIndex = 0;

        await transferFunds(page, transferAmount, fromAcctIndex, toAcctIndex);
    });

});