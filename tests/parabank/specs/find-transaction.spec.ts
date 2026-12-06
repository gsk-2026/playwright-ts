import { Page, Locator } from "@playwright/test";
import { test, expect } from '../fixtures/tester-fixtures'; 
import { waitForDebugger } from "node:inspector";


test.describe('parabank-find.transaction : happy path', async () => {
    //test.describe.configure({ mode: 'serial' });

    test('parabank-find.transaction-happy.path-001 : find by transactionId', async ({ page, loginUser }) => {
        // 0. Parameters
        const acctIdIndex = 0;
        const transactionId = '98765'; 

        // 1. Login success
        await page.goto('/parabank/overview.htm');

        // 2. Goot the form
        const leftPanel: Locator = page.locator('#leftPanel');
        await expect(leftPanel).toBeVisible();
        
        const findTransLink: Locator = leftPanel.getByRole('link', {name: 'Find transactions'});
        await expect(findTransLink).toBeVisible();
        await findTransLink.click();
        await page.waitForTimeout(10000);

        const transForm: Locator = page.locator('#transactionForm');
        await expect(transForm).toBeVisible();

        // 3. Fill the form 
        const selectAccts: Locator = transForm.locator('#accountId');
        await expect(selectAccts).toBeVisible(); 
        const options = selectAccts.locator('option');  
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
        await selectAccts.selectOption(optionValue); 

        const transIdInput: Locator = transForm.locator('#transactionId');
        await expect(transIdInput).toBeVisible();
        await transIdInput.fill(transactionId);

        // 4. Find
        const findIdButton: Locator = transForm.locator('#findById');
        await expect(findIdButton).toBeVisible();
        await findIdButton.click();
        await page.waitForTimeout(10000);

        // 5. verify result
        const errorContainer = page.locator('#errorContainer');
        const resultContainer = page.locator('#resultContainer');
        if (await errorContainer.isVisible()) {
            await expect(errorContainer).toBeVisible();
            const errorMsg: Locator = errorContainer.locator('p.error');
            await expect(errorMsg).toBeVisible();
            await expect(errorMsg).toHaveText('An internal error has occurred and has been logged.'); 
        }
        else if (await resultContainer.isVisible()) {
            await expect(resultContainer).toBeVisible();
            await expect(resultContainer).toContainText('Transaction Results');

            const transTable = page.locator('#transactionTable');            
            await expect(transTable).toBeVisible();

            const tbody = page.locator('#transactionTable tbody');
            await expect(tbody).not.toBeVisible();
        } 
        

        //await page.waitForTimeout(10000);
    })

    test('parabank-find.transaction-happy.path-002 : find by date', async ({ page, loginUser }) => {
        // 
        const acctIdIndex = 1; 
        const transDate = new Date().toLocaleDateString('en-US', { month: '2-digit', day: '2-digit', year: 'numeric' }).replace(/\//g, '-');
    
        // 1. Login success
        await page.goto('/parabank/overview.htm');

        // 2. Goot the form
        const leftPanel: Locator = page.locator('#leftPanel');
        await expect(leftPanel).toBeVisible();
        
        const findTransLink: Locator = leftPanel.getByRole('link', {name: 'Find transactions'});
        await expect(findTransLink).toBeVisible();
        await findTransLink.click();

        const transForm: Locator = page.locator('#transactionForm');
        await expect(transForm).toBeVisible();

        // 3. Fill the form 
        const selectAccts: Locator = transForm.locator('#accountId');
        await expect(selectAccts).toBeVisible(); 
        const options = selectAccts.locator('option');  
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
        await selectAccts.selectOption(optionValue); 

        const transDateInput: Locator = transForm.locator('#transactionDate');
        await expect(transDateInput).toBeVisible();
        await transDateInput.fill(transDate);

        // 4. Find
        const findDateButton: Locator = transForm.locator('#findByDate');
        await expect(findDateButton).toBeVisible();
        await findDateButton.click();
        await page.waitForTimeout(10000);

        // 5. verify result
        const resultContainer = page.locator('#resultContainer');
        await expect(resultContainer).toBeVisible();
        await expect(resultContainer).toContainText('Transaction Results');

        //await page.waitForTimeout(10000);       
    })

    test('parabank-find.transaction-happy.path-003 : find by date range', async ({ page, loginUser }) => {
        // 
        const acctIdIndex = 2;  
        const fromDate = new Date(Date.now() - 86400000).toLocaleDateString('en-US', { month: '2-digit', day: '2-digit', year: 'numeric' }).replace(/\//g, '-');
        const toDate = new Date(Date.now() + 86400000).toLocaleDateString('en-US', { month: '2-digit', day: '2-digit', year: 'numeric' }).replace(/\//g, '-');
        const amount = '1.23';

        // 1. Login success
        await page.goto('/parabank/overview.htm');

        // 2. Goot the form
        const leftPanel: Locator = page.locator('#leftPanel');
        await expect(leftPanel).toBeVisible();
        
        const findTransLink: Locator = leftPanel.getByRole('link', {name: 'Find transactions'});
        await expect(findTransLink).toBeVisible();
        await findTransLink.click();

        const transForm: Locator = page.locator('#transactionForm');
        await expect(transForm).toBeVisible();

        // 3. Fill the form 
        const selectAccts: Locator = transForm.locator('#accountId');
        await expect(selectAccts).toBeVisible(); 
        const options = selectAccts.locator('option');  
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
        await selectAccts.selectOption(optionValue); 

        const fromDateInput: Locator = transForm.locator('#fromDate');
        await expect(fromDateInput).toBeVisible();
        await fromDateInput.fill(fromDate);

        const toDateInput: Locator = transForm.locator('#toDate');
        await expect(toDateInput).toBeVisible();
        await toDateInput.fill(fromDate);
    
        // 4. Find
        const findDaterangeButton: Locator = transForm.locator('#findByDateRange');
        await expect(findDaterangeButton).toBeVisible();
        await findDaterangeButton.click();
        await page.waitForTimeout(10000);         
        
        // 5. verify result
        const resultContainer = page.locator('#resultContainer');
        await expect(resultContainer).toBeVisible();
        await expect(resultContainer).toContainText('Transaction Results');

        //await page.waitForTimeout(10000);
    })

    test('parabank-find.transaction-happy.path-004 : find by amount', async ({ page, loginUser }) => {
        // 
        const acctIdIndex = 999;   
        const amount = '1.23';

        // 1. Login success
        await page.goto('/parabank/overview.htm');

        // 2. Goot the form
        const leftPanel: Locator = page.locator('#leftPanel');
        await expect(leftPanel).toBeVisible();
        
        const findTransLink: Locator = leftPanel.getByRole('link', {name: 'Find transactions'});
        await expect(findTransLink).toBeVisible();
        await findTransLink.click();

        const transForm: Locator = page.locator('#transactionForm');
        await expect(transForm).toBeVisible();

        // 3. Fill the form 
        const selectAccts: Locator = transForm.locator('#accountId');
        await expect(selectAccts).toBeVisible(); 
        const options = selectAccts.locator('option');  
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
        await selectAccts.selectOption(optionValue); 

        const amountInput: Locator = transForm.locator('#amount');
        await expect(amountInput).toBeVisible();
        await amountInput.fill(amount);

        // 4. Find
        const findAmountButton: Locator = transForm.locator('#findByAmount');
        await expect(findAmountButton).toBeVisible();
        await findAmountButton.click();
        await page.waitForTimeout(10000);

        // 5. verify result
        const resultContainer = page.locator('#resultContainer');
        await expect(resultContainer).toBeVisible();
        await expect(resultContainer).toContainText('Transaction Results');

        //await page.waitForTimeout(10000);
    })

})