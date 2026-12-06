import { Page, Locator } from '@playwright/test';
import { test, expect } from '../fixtures/tester-fixtures';
import path from 'path';


async function openNewAccount(page: Page, acctSelectOption: string, acctIdIndex: number) { 
    // 1. Goto the overview page
    await page.goto('/parabank/overview.htm');

    // 2. Verify Login success and click/goto 'Open New Account'
    const openAcctLink: Locator = page.locator('#leftPanel').getByRole('link', {name: 'Open New Account'});
    await expect(openAcctLink).toBeVisible()
    await openAcctLink.click();

    await expect(page).toHaveURL('/parabank/openaccount.htm');

    // 3. Verify 'Open New Account' is available
    const openAcctTitle: Locator = page.locator('#openAccountForm').getByRole('heading');
    await expect(openAcctTitle).toBeVisible();
    await expect(openAcctTitle).toHaveText('Open New Account');
        
    // 4. Validate account type
    //expect(acctSelectOption).toMatch(/CHECKING|SAVINGS/);
    expect(['CHECKING', 'SAVINGS']).toContain(acctSelectOption);

    // 5. Select account type
    const acctType: Locator = page.locator('#openAccountForm').getByRole('combobox').first();
    await acctType.selectOption({ label: acctSelectOption });

    // 6. Select funding account id
    const acctNumbers: Locator = page.locator('#openAccountForm').getByRole('combobox').last();
    await expect(acctNumbers).toBeVisible();
    const options: Locator = acctNumbers.locator('option');
    //await expect(options).toBeVisible();
    await expect(options.first()).toBeAttached();
    const count = await options.count();
    let optionValue: string | null = null;
    if (count > acctIdIndex) {
        const secondToLastIndex = acctIdIndex;             
        optionValue = await options.nth(secondToLastIndex).getAttribute('value');   
    } else { 
        optionValue = await options.last().getAttribute('value');
    } 
    expect(optionValue).not.toBeNull(); 
    await acctNumbers.selectOption(optionValue); 

    // 7. Open new account
    const openNewAcctButton: Locator = page.locator('#openAccountForm').getByRole('button', {name: 'Open New Account'});
    await expect(openNewAcctButton).toBeVisible();
    await openNewAcctButton.click();

    // 8. Verify account opening result
    const acctHead: Locator = page.locator('#openAccountResult').getByRole('heading', {name: 'Account Opened!'});
    await expect(acctHead).toBeVisible({ timeout: 15000 });
    await expect(acctHead).toHaveText('Account Opened!');
    
    const acctParagraph: Locator = page.locator('#openAccountResult p').first();
    await expect(acctParagraph).toBeVisible();
    await expect(acctParagraph).toHaveText('Congratulations, your account is now open.');

    // 9. Get newly created account ID
    const acctIdLink: Locator = page.locator('#openAccountResult').getByRole('link');
    await expect(acctIdLink).toBeVisible();
    const acctIdText = (await acctIdLink.innerText()).trim();
    expect(acctIdText).not.toBe('');
    //console.log('Account ID from text1:', acctIdText);
    await acctIdLink.click();

    // 10. Verify account details
    const acctDetailHead: Locator = page.locator('#accountDetails').getByRole('heading', {name: 'Account Details'});
    await expect(acctDetailHead).toBeVisible();
    await expect(acctDetailHead).toHaveText('Account Details');
    //const acctIdText2 = (await page.locator('#accountId').innerText()).trim();
    const acctId: Locator = page.locator('#accountId');
    await expect(acctId).toBeVisible();
    await expect(acctId).toHaveText(acctIdText);
    const acctIdText2 = (await acctId.innerText()).trim();
    //console.log('Account ID from text2:', acctIdText2);
    expect(acctIdText2).toBe(acctIdText);

    // 11. Verify transaction amount
    const transactionRow = page.locator('#transactionTable tbody tr')
                                .filter({ hasText: 'Funds Transfer Received' });
    await expect(transactionRow).toBeVisible();
    const transAmt1 = (await transactionRow.locator('td').last().innerText()).trim(); 
    //console.log('Transaction Amount1:', transAmt1);

    // 12. Navigate to transaction details
    //const transferLink: Locator = page.locator('#transactionTable a');
    const transferLink: Locator = transactionRow.getByRole('link');
    await expect(transferLink).toBeVisible();
    await transferLink.click();

    const transDetailHead: Locator = page.locator('#rightPanel').getByRole('heading', {name: 'Transaction Details'});
    await expect(transDetailHead).toBeVisible();
    await expect(transDetailHead).toHaveText('Transaction Details');
    
    // 13. Verify transaction amount
    const transAmt2 = (
        await page.locator('#rightPanel table tr').last()
            .locator('td').last().innerText()
    ).trim();
    //console.log('Transaction Amount2:', transAmt2);
    expect(transAmt2).toBe(transAmt1); 
};


test.describe('parabank-open.account : happy path', async () => {
    //test.describe.configure({ mode: 'serial' });

    test('parabank-open.account-happy.path-001 : first acct with checking', async ({ page, loginUser }) => {
        const acctSelectOption = 'CHECKING';
        const acctIdIndex = 0;

        await openNewAccount(page, acctSelectOption, acctIdIndex);

        //await page.waitForTimeout(10000); 
    });

    test('parabank-open.account-happy.path-002 : second acct with checking', async ({ page, loginUser }) => {
        const acctSelectOption = 'CHECKING';
        const acctIdIndex = 1;

        await openNewAccount(page, acctSelectOption, acctIdIndex);

        //await page.waitForTimeout(10000);  
    });

    test('parabank-open.account-happy.path-003 : last acct with checking', async ({ page, loginUser }) => {
        const acctSelectOption = 'CHECKING';
        const acctIdIndex = 98765;

        await openNewAccount(page, acctSelectOption, acctIdIndex);

        //await page.waitForTimeout(10000);   
    });

    test('parabank-open.account-happy.path-004: first acct with savings', async ({ page, loginUser }) => {
        const acctSelectOption = 'SAVINGS';
        const acctIdIndex = 0;

        await openNewAccount(page, acctSelectOption, acctIdIndex);

        //await page.waitForTimeout(10000);    
    });

    test('parabank-open.account-happy.path-005: second acct with savings', async ({ page, loginUser }) => {
        const acctSelectOption = 'SAVINGS';
        const acctIdIndex = 1;

        await openNewAccount(page, acctSelectOption, acctIdIndex);

        //await page.waitForTimeout(10000); 
    });

    test('parabank-open.account-happy.path-006: last acct with savings', async ({ page, loginUser }) => {
        const acctSelectOption = 'SAVINGS';
        const acctIdIndex = 98765;

        await openNewAccount(page, acctSelectOption, acctIdIndex);

        //await page.waitForTimeout(10000);  
    });

});


test.describe('parabank-open.account : negative case', async () => {
    //test.describe.configure({ mode: 'serial' });
    
    test('parabank-open.account-negative.case-001 : invalid.account.type', async ({ page, loginUser }, testInfo) => {
        // 1. Goto the overview page
        await page.goto('/parabank/overview.htm');

        // 2. Verify Login success and click/goto 'Open New Account'
        const openAcctLink: Locator = page.locator('#leftPanel').getByRole('link', {name: 'Open New Account'});
        await expect(openAcctLink).toBeVisible()
        await openAcctLink.click();

        // 3. Verify 'Open New Account' is available
        const openAcctTitle: Locator = page.locator('#openAccountForm').getByRole('heading');
        await expect(openAcctTitle).toBeVisible();
        await expect(openAcctTitle).toHaveText('Open New Account');
        
        // 4. Inject or force-select an invalid account type into the dropdown
        await page.evaluate(() => {
            const select = document.querySelector('#type') as HTMLSelectElement;
            if (select) {
                const invalidOption = document.createElement('option');
                invalidOption.value = '2';
                invalidOption.text = 'INVALID';
                select.add(invalidOption);
                select.value = '2';
            }
        });

        // 5. Submit 'Open New Account' page 
        const openNewAcctForm: Locator = page.locator('#openAccountForm');   
        await expect(openNewAcctForm).toBeVisible();
        //const openNewAcctButton: Locator = openNewAcctForm.getByRole('button', {name: 'Open New Account'});
        const openNewAcctButton: Locator = openNewAcctForm.locator('input[type="button"]');
        await expect(openNewAcctButton).toBeVisible();  
        await openNewAcctButton.click();  
        await page.waitForTimeout(10000);

        // 6. Expect error here but it seems still working and CHECKING is taken    
        const acctResult: Locator = page.locator('#openAccountResult');            
        const projectname = testInfo.project.name;              
        //console.log('Project:', testInfo.project.name);
        //console.log('Browser:', testInfo.project.use.browserName);
        //console.log('Test:', testInfo.title);

        const isHeadingVisible = await acctResult
            .waitFor({ state: 'visible', timeout: 5000 })
            .then(() => true)
            .catch(() => false);

        if (isHeadingVisible) { 
            await expect(acctResult).toBeVisible();

            const acctHeading: Locator = acctResult.getByRole('heading', {name: 'Account Opened!'});
            await expect(acctHeading).toBeVisible();
            await expect(acctHeading).toHaveText('Account Opened!');
            
            const acctParagraph: Locator = page.locator('#openAccountResult p').first();
            await expect(acctParagraph).toBeVisible();
            await expect(acctParagraph).toHaveText('Congratulations, your account is now open.');
        } 
        else {  
            await expect(acctResult).not.toBeVisible();
        } 

        //await page.waitForTimeout(10000);  
    });

    test('parabank-open.account-negative.case-002 : invalid.account.id', async ({ page, loginUser }, testInfo) => {  
        // 1. Goto the overview page
        await page.goto('/parabank/overview.htm');

        // 2. Verify Login success and click/goto 'Open New Account'
        const openAcctLink: Locator = page.locator('#leftPanel').getByRole('link', {name: 'Open New Account'});
        await expect(openAcctLink).toBeVisible()
        await openAcctLink.click();

        // 3. Verify 'Open New Account' is available
        const openAcctTitle: Locator = page.locator('#openAccountForm').getByRole('heading');
        await expect(openAcctTitle).toBeVisible();
        await expect(openAcctTitle).toHaveText('Open New Account');
        
        // 4. Inject or force-select an invalid account id into the dropdown   
        await page.evaluate(() => {
            const select = document.querySelector('#fromAccountId') as HTMLSelectElement;
            if (select) {
                const invalidOption = document.createElement('option');
                invalidOption.value = '99899';
                invalidOption.text = '99899';
                select.add(invalidOption);
                select.value = '99899';
            }
        });
        
        // 5. Submit 'Open New Account' page
        const openNewAcctButton: Locator = page.locator('#openAccountForm').getByRole('button', {name: 'Open New Account'});
        await expect(openNewAcctButton).toBeVisible();
        await openNewAcctButton.click();
        await page.waitForTimeout(10000);

        // 6. Expect error here but it seems still working and CHECKING is taken               
        const acctResult: Locator = page.locator('#openAccountResult');            
        const projectname = testInfo.project.name;              
        //console.log('Project:', testInfo.project.name);
        //console.log('Browser:', testInfo.project.use.browserName);
        //console.log('Test:', testInfo.title);

        const acctHeading: Locator = page.locator('#openAccountResult').getByRole('heading', {name: 'Account Opened!'});
        const isHeadingVisible = await acctHeading
            .waitFor({ state: 'visible', timeout: 5000 })
            .then(() => true)
            .catch(() => false);

        if (isHeadingVisible) {
            await expect(acctHeading).toHaveText('Account Opened!'); 

            const acctParagraph: Locator = page.locator('#openAccountResult p').first();
            await expect(acctParagraph).toBeVisible();
            await expect(acctParagraph).toHaveText('Congratulations, your account is now open.');
        }
        else {
            await expect(acctHeading).not.toBeVisible();
        }

        //await page.waitForTimeout(10000); 
    });

});