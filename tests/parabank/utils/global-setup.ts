import { chromium, expect, FullConfig, Locator } from '@playwright/test';
import { getStaticUser, getDynamicUser, getUniqueUser, UserProfile } from '../data/tester-data';
import fs from 'fs';
import path from 'path';

async function globalSetup(config: FullConfig) {
  console.log('###--- Global Setup : User Registration ---###'); 

  // 1. New the browser
  const browser = await chromium.launch({ headless: true });
  const context = await browser.newContext();
  const page = await context.newPage();
  //const baseURL = config.projects[0].use.baseURL || 'https://parabank.parasoft.com';
  const baseURL = String(config.projects[0].use.baseURL ?? 'https://parabank.parasoft.com');
  const registerURL = new URL('/parabank/register.htm', baseURL).toString();

  // 2. Start user registration
  //await page.goto(`${baseURL}/parabank/register.htm`);
  const response = await page.goto(registerURL);

  // 3. Fill user registration form
  //const user: UserProfile = getStaticUser();
  //const user: UserProfile = getDynamicUser();
  //const user: UserProfile = getUniqueUser();  
  const userProfile = process.env.USER_PROFILE ?? 'static'; 
  let user: UserProfile = getStaticUser();
  if (userProfile == 'static') {
    user = getStaticUser();
  }
  else if (userProfile == 'dynamic') {
      user = getDynamicUser();
  } 
  else if (userProfile == 'unique') {
    user = getUniqueUser();
  }

  //await page.fill('input[name="customer.firstName"]', user.firstName
  const firstNameInput = page.locator('input[name="customer.firstName"]');
  await expect(firstNameInput).toBeVisible();
  await firstNameInput.fill(user.firstName);

  //await page.fill('input[name="customer.lastName"]', user.lastName);
  const lastNameInput:Locator = page.locator('input[name="customer.lastName"]')
  await expect(lastNameInput).toBeVisible();
  await lastNameInput.fill(user.lastName);

  //await page.fill('input[name="customer.address.street"]', user.address.street);
  const streetInput:Locator = page.locator('input[name="customer.address.street"]')
  await expect(streetInput).toBeVisible();
  await streetInput.fill(user.address.street);

  //await page.fill('input[name="customer.address.city"]', user.address.city);
  const cityInput:Locator = page.locator('input[name="customer.address.city"]')
  await expect(cityInput).toBeVisible();
  await cityInput.fill(user.address.city);

  //await page.fill('input[name="customer.address.state"]', user.address.state);
  const stateInput:Locator = page.locator('input[name="customer.address.state"]')
  await expect(stateInput).toBeVisible();
  await stateInput.fill(user.address.state);

  //await page.fill('input[name="customer.address.zipCode"]', user.address.zipCode);  
  const zipCodeInput:Locator = page.locator('input[name="customer.address.zipCode"]')
  await expect(zipCodeInput).toBeVisible();
  await zipCodeInput.fill(user.address.zipCode);

  //await page.fill('input[name="customer.phoneNumber"]', user.phoneNumber);
  const phoneInput:Locator = page.locator('input[name="customer.phoneNumber"]')
  await expect(phoneInput).toBeVisible();
  await phoneInput.fill(user.phoneNumber);

  //await page.fill('input[name="customer.ssn"]', user.ssn);
  const ssnInput:Locator = page.locator('input[name="customer.ssn"]')
  await expect(ssnInput).toBeVisible();
  await ssnInput.fill(user.ssn);

  //await page.fill('input[name="customer.username"]', user.username);
  const userNameInput:Locator = page.locator('input[name="customer.username"]')
  await expect(userNameInput).toBeVisible();
  await userNameInput.fill(user.username);

  //await page.fill('input[name="customer.password"]', user.password);
  const pswdInput:Locator = page.locator('input[name="customer.password"]')
  await expect(pswdInput).toBeVisible();
  await pswdInput.fill(user.password);

  //await page.fill('input[name="repeatedPassword"]', user.password);
  const pswd2Input:Locator = page.locator('input[name="repeatedPassword"]')
  await expect(pswd2Input).toBeVisible();
  await pswd2Input.fill(user.password);

  // 4. Register the user
  //await page.click('input[type="submit"][value="Register" i]'); 
  const registerButton:Locator = page.locator('input[type="submit"][value="Register" i]')
  await expect(registerButton).toBeVisible();
  await registerButton.click(); 
  await page.waitForTimeout(5000);

  // 5. Screenshot for user registration 
  await page.screenshot({ path: `test-results/screenshots/parabank-global-setup.png`, fullPage: true }); 

  // 6. Verify user be login post registration success
  const errorSpan: Locator = page.locator('#customer\\.username\\.errors');
  if (await errorSpan.count() > 0) {
    await expect(errorSpan).toHaveText('This username already exists.');
  } else {
    await expect(page).toHaveURL(`${baseURL}/parabank/register.htm`);   
    const successMessage = page.locator('#rightPanel p');
    await expect(successMessage).toHaveText('Your account was created successfully. You are now logged in.');
  }

  // 7. Save the user to file
  fs.writeFileSync(
    path.join(__dirname, '.auth-user.json'), 
    JSON.stringify({ username: user.username, password: user.password })
  );

  // 7. Close browser
  await browser.close();   
}

export default globalSetup;