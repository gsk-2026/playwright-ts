import { Page, Locator } from '@playwright/test';
import { test, expect } from '../fixtures/tester-fixtures';


async function payBill(page: Page, payeeName: string, 
    street: string, city: string, state: string, zipCode: string, 
    phone: string, toAcctId: string, amount: string, fromAcctIdIndex: number) {
    // 1. 
    await page.goto('/parabank/billpay.htm');

    // 2. Bill Payment Service form
    const billpayForm: Locator = page.locator('#billpayForm');
    await expect(billpayForm).toBeVisible();
    const billpayHeading: Locator = billpayForm.getByRole('heading', { name: 'Bill Payment Service'});
    await expect(billpayHeading).toBeVisible();
    await expect(billpayHeading).toHaveText('Bill Payment Service');

    // 3. Fill the form
    const payeeInput: Locator = billpayForm.locator('input[name="payee.name"]');
    await expect(payeeInput).toBeVisible()
    await payeeInput.fill(payeeName);
    
    const streetInput: Locator = billpayForm.locator('input[name="payee.address.street"]');
    await expect(streetInput).toBeVisible()
    await streetInput.fill(street);

    const cityInput: Locator = billpayForm.locator('input[name="payee.address.city"]');
    await expect(cityInput).toBeVisible()
    await cityInput.fill(city);

    const stateInput: Locator = billpayForm.locator('input[name="payee.address.state"]');
    await expect(stateInput).toBeVisible()
    await stateInput.fill(state);

    const zipCodeInput: Locator = billpayForm.locator('input[name="payee.address.zipCode"]');
    await expect(zipCodeInput).toBeVisible()
    await zipCodeInput.fill(zipCode);

    const phoneInput: Locator = billpayForm.locator('input[name="payee.phoneNumber"]');
    await expect(phoneInput).toBeVisible()
    await phoneInput.fill(phone);

    const toAcctInput: Locator = billpayForm.locator('input[name="payee.accountNumber"]');
    await expect(toAcctInput).toBeVisible()
    await toAcctInput.fill(toAcctId);

    const verifyInput: Locator = billpayForm.locator('input[name="verifyAccount"]');
    await expect(verifyInput).toBeVisible()
    await verifyInput.fill(toAcctId);

    const amountInput: Locator = billpayForm.locator('input[name="amount"]');
    await expect(amountInput).toBeVisible()
    await amountInput.fill(amount);

    const fromAccts: Locator = billpayForm.locator('select[name="fromAccountId"]');
    await expect(fromAccts).toBeVisible(); 
    const fromOptions: Locator = fromAccts.locator('option');   
    await expect(fromOptions.first()).toBeAttached();    
    const fromCount = await fromOptions.count();
    let fromAcctValue: string | null = null;
    if (fromCount > fromAcctIdIndex) {           
        fromAcctValue = await fromOptions.nth(fromAcctIdIndex).getAttribute('value');   
    } else { 
        fromAcctValue = await fromOptions.last().getAttribute('value');
    } 
    expect(fromAcctValue).not.toBeNull(); 
    await fromAccts.selectOption(fromAcctValue); 

    // 4. Send Payment
    const sendPayButton: Locator = billpayForm.getByRole('button', {name: 'Send Payment'});
    await expect(sendPayButton).toBeVisible(); 
    await sendPayButton.click();

    // 5. Verify bill pay result
    const billpayResult: Locator = page.locator('#billpayResult');
    const rightPanel: Locator = page.locator('#rightPanel');
    await expect(rightPanel).toBeVisible();
    //console.log('Payment response:', await rightPanel.innerText());
    //console.log('Current URL:', page.url());
    await expect(billpayResult).toBeVisible();

    const billpayResultHeading: Locator = billpayResult.getByRole('heading');
    await expect(billpayResultHeading).toBeVisible();
    await expect(billpayResultHeading).toHaveText('Bill Payment Complete');

    const payeeNameSpan: Locator = billpayResult.locator('#payeeName');
    await expect(payeeNameSpan).toBeVisible(); 
    const actualPayeeName = (await payeeNameSpan.innerText()).trim();
    expect(actualPayeeName).toBe(payeeName);

    const amountSpan: Locator = billpayResult.locator('#amount');
    await expect(amountSpan).toBeVisible(); 
    const actualAmount = (await amountSpan.innerText()).trim();
    expect(actualAmount).toBe(`$${amount}`);

    const fromAcctSpan: Locator = billpayResult.locator('#fromAccountId');
    await expect(fromAcctSpan).toBeVisible(); 
    const actualFromAcct = (await fromAcctSpan.innerText()).trim();
    expect(actualFromAcct).toBe(fromAcctValue);

};


test.describe('parabank-pay.bill-happy.path', async () => {
    //test.describe.configure({ mode: 'serial' });

    test('parabank-pay.bill-happy.path-001 : amount 0.01', async ({ page, loginUser }) => {
        const payeeName = 'John';
        const street = '123 LaSalle St';
        const city = 'Chicago';
        const state = 'IL';
        const zipCode = '60601';
        const phone = '3121234567';
        const toAcctId = '1357924680';
        const amount = '0.01';
        const fromAcctIdIndex = 0;

        await payBill(page, payeeName, street, city, state, zipCode, phone, toAcctId, amount, fromAcctIdIndex);

        //await page.waitForTimeout(10000);
    });

    test('parabank-pay.bill-happy.path-002 : amount 0.99', async ({ page, loginUser }) => {
        const payeeName = 'John';
        const street = '123 LaSalle St';
        const city = 'Chicago';
        const state = 'IL';
        const zipCode = '60601';
        const phone = '3121234567';
        const toAcctId = '1357924680';
        const amount = '0.99';
        const fromAcctIdIndex = 1;

        await payBill(page, payeeName, street, city, state, zipCode, phone, toAcctId, amount, fromAcctIdIndex);

        //await page.waitForTimeout(10000); 
    });
        
    test('parabank-pay.bill-happy.path-003 : amount 9.01', async ({ page, loginUser }) => {
        const payeeName = 'John';
        const street = '123 LaSalle St';
        const city = 'Chicago';
        const state = 'IL';
        const zipCode = '60601';
        const phone = '3121234567';
        const toAcctId = '1357924680';
        const amount = '9.01';
        const fromAcctIdIndex = 2;

        await payBill(page, payeeName, street, city, state, zipCode, phone, toAcctId, amount, fromAcctIdIndex);

        //await page.waitForTimeout(10000); 
});

    test('parabank-pay.bill-happy.path-004 : amount 99999.99', async ({ page, loginUser }) => {
        const payeeName = 'John';
        const street = '123 LaSalle St';
        const city = 'Chicago';
        const state = 'IL';
        const zipCode = '60601';
        const phone = '3121234567';
        const toAcctId = '1357924680';
        const amount = '99999.99';
        const fromAcctIdIndex = 99999;

        await payBill(page, payeeName, street, city, state, zipCode, phone, toAcctId, amount, fromAcctIdIndex);

        //await page.waitForTimeout(10000);
    });

});
