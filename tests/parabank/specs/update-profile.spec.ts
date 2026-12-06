import { Page, Locator } from '@playwright/test';
import { test, expect } from '../fixtures/tester-fixtures';


test.describe('parabank-update.profile-happy.path', async () => {
    //test.describe.configure({ mode: 'serial' });

    test('parabank-update.profile-happy.path-001 : all fields changed', async ({ page, loginUser }) => {
        const firstName = 'Eric';
        const lastName = 'Goldman';
        const street = '369 Newton Ct';
        const city = 'Aurora';
        const state = 'WI';
        const zipCode = '78963';
        const phone = '(321)-963-8989';

        // 1. 
        await page.goto('/parabank/overview.htm');

        // 2. 
        const updateProfileLink: Locator = page.locator('xpath=//div[@id="leftPanel"]//a[@href="updateprofile.htm"]');
        await expect(updateProfileLink).toBeVisible();

        const linkText = (await updateProfileLink.innerText()).trim();
        expect(linkText).toBe('Update Contact Info'); 
        await updateProfileLink.click();
        await expect(page).toHaveURL('/parabank/updateprofile.htm');
        await page.waitForTimeout(10000);

        // 3. Fill the Update profile Form
        const updateProfileHeading: Locator = page.locator('xpath=//div[@id="updateProfileForm"]//h1[@class="title"]');
        await expect(updateProfileHeading).toBeVisible();
        await expect(updateProfileHeading).toHaveText('Update Profile')

        const firstNameInput: Locator = page.locator('xpath=//div[@id="updateProfileForm"]//input[@id="customer.firstName"]');
        await expect(firstNameInput).toBeEditable();
        await firstNameInput.fill(firstName);

        const lastNameInput: Locator = page.locator('xpath=//div[@id="updateProfileForm"]//input[@id="customer.lastName"]');
        await expect(lastNameInput).toBeEditable();
        await lastNameInput.fill(lastName);

        const streetInput: Locator = page.locator('xpath=//div[@id="updateProfileForm"]//input[@id="customer.address.street"]');
        await expect(streetInput).toBeEditable();
        await streetInput.fill(street);

        const cityInput: Locator = page.locator('xpath=//div[@id="updateProfileForm"]//input[@id="customer.address.city"]');
        await expect(cityInput).toBeEditable();
        await cityInput.fill(city);

        const stateInput: Locator = page.locator('xpath=//div[@id="updateProfileForm"]//input[@id="customer.address.state"]');
        await expect(stateInput).toBeEditable();
        await stateInput.fill(state);

        const zipCodeInput: Locator = page.locator('xpath=//div[@id="updateProfileForm"]//input[@id="customer.address.zipCode"]');
        await expect(zipCodeInput).toBeEditable();
        await zipCodeInput.fill(zipCode);

        const phoneInput: Locator = page.locator('xpath=//div[@id="updateProfileForm"]//input[@id="customer.phoneNumber"]');
        await expect(phoneInput).toBeEditable();
        await phoneInput.fill(phone);

        const updateButton: Locator = page.locator('xpath=//div[@id="updateProfileForm"]//input[@type="button" and @value="Update Profile"]');
        await expect(updateButton).toBeVisible();
        await updateButton.click();

        //await page.waitForTimeout(10000);
    });
    
});



test.describe('parabank-update.profile-edge.case', async () => {
    //test.describe.configure({ mode: 'serial' });

    test('parabank-update.profile-edge.case-001 : all fields empty', async ({ page, loginUser }) => {
        const firstName = '';
        const lastName = '';
        const street = '';
        const city = '';
        const state = '';
        const zipCode = '';
        const phone = '';

        // 1. 
        await page.goto('/parabank/overview.htm');

        // 2. 
        const updateProfileLink: Locator = page.locator('xpath=//div[@id="leftPanel"]//a[@href="updateprofile.htm"]');
        await expect(updateProfileLink).toBeVisible();

        const linkText = (await updateProfileLink.innerText()).trim();
        expect(linkText).toBe('Update Contact Info'); 
        await updateProfileLink.click();
        await expect(page).toHaveURL('/parabank/updateprofile.htm');
        await page.waitForTimeout(10000);

        // 3. Fill the Update profile Form
        const updateProfileHeading: Locator = page.locator('xpath=//div[@id="updateProfileForm"]//h1[@class="title"]');
        await expect(updateProfileHeading).toBeVisible();
        await expect(updateProfileHeading).toHaveText('Update Profile')

        const firstNameInput: Locator = page.locator('xpath=//div[@id="updateProfileForm"]//input[@id="customer.firstName"]');
        await expect(firstNameInput).toBeEditable();
        await firstNameInput.fill(firstName);

        const lastNameInput: Locator = page.locator('xpath=//div[@id="updateProfileForm"]//input[@id="customer.lastName"]');
        await expect(lastNameInput).toBeEditable();
        await lastNameInput.fill(lastName);

        const streetInput: Locator = page.locator('xpath=//div[@id="updateProfileForm"]//input[@id="customer.address.street"]');
        await expect(streetInput).toBeEditable();
        await streetInput.fill(street);

        const cityInput: Locator = page.locator('xpath=//div[@id="updateProfileForm"]//input[@id="customer.address.city"]');
        await expect(cityInput).toBeEditable();
        await cityInput.fill(city);

        const stateInput: Locator = page.locator('xpath=//div[@id="updateProfileForm"]//input[@id="customer.address.state"]');
        await expect(stateInput).toBeEditable();
        await stateInput.fill(state);

        const zipCodeInput: Locator = page.locator('xpath=//div[@id="updateProfileForm"]//input[@id="customer.address.zipCode"]');
        await expect(zipCodeInput).toBeEditable();
        await zipCodeInput.fill(zipCode);

        const phoneInput: Locator = page.locator('xpath=//div[@id="updateProfileForm"]//input[@id="customer.phoneNumber"]');
        await expect(phoneInput).toBeEditable();
        await phoneInput.fill(phone);

        const updateButton: Locator = page.locator('xpath=//div[@id="updateProfileForm"]//input[@type="button" and @value="Update Profile"]');
        await expect(updateButton).toBeVisible();
        await updateButton.click();

        //await page.waitForTimeout(10000);
    });
    
});
