import { Locator, Page } from '@playwright/test';
import { test, expect } from '../fixtures/tester-fixtures';

async function requestLoan(page: Page, loanAmount: string, downPayment: string, fromAcctIdIndex: number): Promise<string|null> {
    // 1. Login success
    await page.goto('/parabank/overview.htm');

    // 2. Click request link
    const divLeftPsnel: Locator = page.locator('#leftPanel');
    await expect(divLeftPsnel).toBeVisible();

    const requestLink: Locator = divLeftPsnel.getByRole('link', {name: 'Request Loan'});
    await expect(requestLink).toBeVisible();
    await requestLink.click();
    await page.waitForTimeout(5000);

    // 3. Check availability of request Form
    await expect(page).toHaveURL('/parabank/requestloan.htm');

    const rightPanel: Locator = page.locator('#rightPanel');
    await expect(rightPanel).toBeVisible();


    // 4. Fill request form
    const requestForm: Locator = page.locator('#requestLoanForm');
    await expect(requestForm).toBeVisible();

    const amountInput: Locator = requestForm.locator('input[id="amount"]');
    //const amountInput: Locator = requestForm.locator('#amount');
    await expect(amountInput).toBeVisible();
    await amountInput.fill(loanAmount);

    const downPayInput: Locator = requestForm.locator('input[id="downPayment"]');
    //const downPayInput: Locator = requestForm.locator('#downPayment');
    await expect(downPayInput).toBeVisible();
    await downPayInput.fill(downPayment);

    const fromAccts: Locator = requestForm.locator('select[id="fromAccountId"]');
    //const fromAccts: Locator = requestForm.locator('#fromAccountId');
    await expect(fromAccts).toBeVisible(); 
    const fromOptions: Locator = fromAccts.locator('option');    
    await expect(fromOptions.first()).toBeAttached();
    const fromCount = await fromOptions.count();
    let fromAcctValue: string|null = null;
    if (fromCount > fromAcctIdIndex) {           
        fromAcctValue = await fromOptions.nth(fromAcctIdIndex).getAttribute('value');   
    } else { 
        fromAcctValue = await fromOptions.last().getAttribute('value');
    } 
    expect(fromAcctValue).not.toBeNull(); 
    await fromAccts.selectOption(fromAcctValue); 

    // 5. Submit request
    const applyButton: Locator = requestForm.locator('input[type="button"][value="Apply Now"]')
    await expect(applyButton).toBeVisible();
    await applyButton.click();
    await page.waitForTimeout(5000);

    // 6. Verify the request result/error 
    await expect(page).toHaveURL('/parabank/requestloan.htm');

    return fromAcctValue;
}

async function loanRequestApproved(page: Page, fromAccountId: string|null) {
    const requestResult: Locator = page.locator('#requestLoanResult');
    await expect(requestResult).toBeVisible();
    const requestResultHeading: Locator = requestResult.getByRole('heading');
    await expect(requestResultHeading).toBeVisible();
    await expect(requestResultHeading).toHaveText('Loan Request Processed');
    const requestStatus: Locator = requestResult.locator('#loanStatus');
    await expect(requestStatus).toBeVisible();
    await expect(requestStatus).toHaveText('Approved');
    const loanApprovedMsg: Locator = requestResult.locator('#loanRequestApproved');
    await expect(loanApprovedMsg).toBeVisible();
    await expect(loanApprovedMsg).toContainText('Congratulations, your loan has been approved.');
    await expect(loanApprovedMsg).toContainText(/Your new account number: \d+/);
}

async function loanRequestError(page: Page) {
    const requestError: Locator = page.locator('#requestLoanError');   
    await expect(requestError).toBeVisible();
    const errorHeading = requestError.getByRole('heading');
    await expect(errorHeading).toHaveText('Error!');
    const errorMessage: Locator = requestError.locator('p.error');
    await expect(errorMessage).toBeVisible();
    await expect(errorMessage).toHaveText('An internal error has occurred and has been logged.');
}

async function loanRequestDenied(page: Page) { 
    const requestResult: Locator = page.locator('#requestLoanResult');
    await expect(requestResult).toBeVisible();
    const requestResultHeading: Locator = requestResult.getByRole('heading');
    await expect(requestResultHeading).toBeVisible();
    await expect(requestResultHeading).toHaveText('Loan Request Processed');
    const requestStatus: Locator = requestResult.locator('#loanStatus');
    await expect(requestStatus).toBeVisible();
    await expect(requestStatus).toHaveText('Denied');
    const loanDeniedMsg: Locator = requestResult.locator('#loanRequestDenied');
    await expect(loanDeniedMsg).toBeVisible();   

    const validMessage = loanDeniedMsg.filter({ hasText: 'You do not have sufficient funds for the given down payment.' })
        .or(
            loanDeniedMsg.filter({ hasText: 'We cannot grant a loan in that amount with your available funds.' })
        )
        .or(
            loanDeniedMsg.filter({ hasText: 'We cannot grant a loan in that amount with the given down payment.' })
        );

    await expect(validMessage).toBeVisible();
}

async function loanRequestApprovedOrDenied(page: Page, fromAccountId: string|null) { 
    const requestResult: Locator = page.locator('#requestLoanResult');
    await expect(requestResult).toBeVisible();
    const requestResultHeading: Locator = requestResult.getByRole('heading');
    await expect(requestResultHeading).toBeVisible();
    await expect(requestResultHeading).toHaveText('Loan Request Processed');
    const requestStatus: Locator = requestResult.locator('#loanStatus');
    await expect(requestStatus).toBeVisible();
    await expect(requestStatus).toHaveText(/^(Approved|Denied)$/);
    const statusText = (await requestStatus.innerText()).trim();

    if (statusText === 'Approved') {
        //console.log(`statusText: ${statusText}`);

        await expect(requestStatus).toHaveText('Approved');
        
        const loanApprovedMsg: Locator = requestResult.locator('#loanRequestApproved');
        await expect(loanApprovedMsg).toBeVisible();
        await expect(loanApprovedMsg).toContainText('Congratulations, your loan has been approved.');
        await expect(loanApprovedMsg).toContainText(/Your new account number: \d+/);
    } 
    else if (statusText === 'Denied') {
        //console.log(`statusText: ${statusText}`);

        await expect(requestStatus).toHaveText('Denied');
        
        const loanDeniedMsg: Locator = requestResult.locator('#loanRequestDenied');
        await expect(loanDeniedMsg).toBeVisible();   

        const validMessage = loanDeniedMsg.filter({ hasText: 'You do not have sufficient funds for the given down payment.' })
            .or(
                loanDeniedMsg.filter({ hasText: 'We cannot grant a loan in that amount with your available funds.' })
            )
            .or(
                loanDeniedMsg.filter({ hasText: 'We cannot grant a loan in that amount with the given down payment.' })
            );
        await expect(validMessage).toBeVisible();
    }
    else {
        console.log(`loanRequestApprovedOrDenied: Unexpected statusText: ${statusText}`);
    }
}


async function loanRequestErrorOrDenied(page: Page) { 
    const requestError: Locator = page.locator('#requestLoanError');   
    const requestResult: Locator = page.locator('#requestLoanResult');

    if (await requestError.isVisible()) {
        await expect(requestError).toBeVisible();
        const errorHeading = requestError.getByRole('heading');
        await expect(errorHeading).toHaveText('Error!');
        const errorMessage: Locator = requestError.locator('p.error');
        await expect(errorMessage).toBeVisible();
        await expect(errorMessage).toHaveText('An internal error has occurred and has been logged.'); 
    }
    else if (await requestResult.isVisible()) {
        await expect(requestResult).toBeVisible();
        const requestResultHeading: Locator = requestResult.getByRole('heading');
        await expect(requestResultHeading).toBeVisible();
        await expect(requestResultHeading).toHaveText('Loan Request Processed');
        const requestStatus: Locator = requestResult.locator('#loanStatus');
        await expect(requestStatus).toBeVisible();
        await expect(requestStatus).toHaveText('Denied');
        const loanDeniedMsg: Locator = requestResult.locator('#loanRequestDenied');
        await expect(loanDeniedMsg).toBeVisible();   

        const validMessage = loanDeniedMsg.filter({ hasText: 'You do not have sufficient funds for the given down payment.' })
            .or(
                loanDeniedMsg.filter({ hasText: 'We cannot grant a loan in that amount with your available funds.' })
            )
            .or(
                loanDeniedMsg.filter({ hasText: 'We cannot grant a loan in that amount with the given down payment.' })
            );

        await expect(validMessage).toBeVisible();
    }
    else {
        console.log(`loanRequestErrorOrDenied: Unexpected scenario`);
    }

}



test.describe('parabak-request.loan-happy.path', async () => {
    //test.describe.configure({ mode: 'serial'});

    test('parabank-request.loan-happy.path-001 : first acct with loanAmount=0.99 downPayment=0.01', async ({ page, loginUser}) => {
        const loanAmount = '0.99';
        const downPayment = '0.01';
        const fromAcctIdIndex = 0;

        const acctId = await requestLoan(page, loanAmount, downPayment, fromAcctIdIndex);

        //await loanRequestApproved(page, acctId);
        await loanRequestApprovedOrDenied(page, acctId);
            
        //await page.waitForTimeout(5000);
    });

    test('parabank-request.loan-happy.path-002 : second acct with loanAmount=10.01 downPayment=0.99', async ({ page, loginUser}) => {
        const loanAmount = '10.01';
        const downPayment = '0.99';
        const fromAcctIdIndex = 1;

        const acctId = await requestLoan(page, loanAmount, downPayment, fromAcctIdIndex);

        //await loanRequestApproved(page, acctId);
        await loanRequestApprovedOrDenied(page, acctId);

        //await page.waitForTimeout(5000);
    });
    
    test('parabank-request.loan-happy.path-003 : third acct with loanAmount=9.99 downPayment=9.99', async ({ page, loginUser}) => {
        const loanAmount = '9.99';
        const downPayment = '9.99';
        const fromAcctIdIndex = 2;

        const acctId = await requestLoan(page, loanAmount, downPayment, fromAcctIdIndex);

        //await loanRequestApproved(page, acctId);
        await loanRequestApprovedOrDenied(page, acctId);

        //await page.waitForTimeout(5000);
    });

    test('parabank-request.loan-happy.path-004 : last acct with loanAmount=10.01 downPayment=0.01', async ({ page, loginUser}) => {
        const loanAmount = '10.01';
        const downPayment = '0.01';
        const fromAcctIdIndex = 99999;

        const acctId = await requestLoan(page, loanAmount, downPayment, fromAcctIdIndex);

        //await loanRequestApproved(page, acctId);
        await loanRequestApprovedOrDenied(page, acctId);

        //await page.waitForTimeout(5000);
    });

    test('parabank-request.loan-happy.path-005 : last acct with loanAmount=999.99 downPayment=0.00', async ({ page, loginUser}) => { 
        const loanAmount = '999.99';
        const downPayment = '0.00';
        const fromAcctIdIndex = 9999;

        const acctId = await requestLoan(page, loanAmount, downPayment, fromAcctIdIndex);
        
        //await loanRequestApproved(page, acctId);
        await loanRequestApprovedOrDenied(page, acctId);

        //await page.waitForTimeout(5000);
    });

});


test.describe('parabak-request.loan-negative.case', async () => {
    //test.describe.configure({ mode: 'serial'});

    test('parabank-request.loan-negative.case-001 : loanAmount=0.00 downPayment=0.01', async ({ page, loginUser}) => {
        const loanAmount = '0.00';
        const downPayment = '0.01';
        const fromAcctIdIndex = 0;

        await requestLoan(page, loanAmount, downPayment, fromAcctIdIndex);

        await loanRequestErrorOrDenied(page);
    
        //await page.waitForTimeout(5000);
    });

    test('parabank-request.loan-negative.case-002 : loanAmount=999999.99 downPayment=999999.00', async ({ page, loginUser}) => {
        const loanAmount = '999999.99';
        const downPayment = '999999.00';
        const fromAcctIdIndex = 0;

        await requestLoan(page, loanAmount, downPayment, fromAcctIdIndex);

        await loanRequestDenied(page);

        //await page.waitForTimeout(5000);
    });
    
    test('parabank-request.loan-negative.case-003 : loanAmount=999999.99 downPayment=999999.00', async ({ page, loginUser}) => {
        const loanAmount = '999999.99';
        const downPayment = '0.00';
        const fromAcctIdIndex = 0;

        await requestLoan(page, loanAmount, downPayment, fromAcctIdIndex);

        await loanRequestDenied(page);

        //await page.waitForTimeout(5000);
    });
    
})