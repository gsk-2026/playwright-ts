# Para Bank UI Test Suite

This is an independent, self-contained UI testing microservice framework built to validate the URL features developed by **[Para Bank](https://parabank.parasoft.com)**.

---

##  Suite Microservic Structure
```text
playwright-ts/
├── node_modules/  
├── playwright-report/   
├── test-results/              
│   └── screenshots/
│   └──        
├── src/                 
├── tests/      
│   ├── parabank/     
│   │   ├── data/
│   │   ├── fixtures/ 
│   │   ├── specs/  
│   │   └── utils/
│   └── abc/      
├── tsconfig.json         
├── package.json       
├── package-lock.json       
├── playright.config.ts      
├── playright.parabank.config.ts           
├── README.parabank.md    
└── ...
```

---

##  Getting Started & Source Code Download

### 1. Clone the Repository
```bash
git clone https://github.com/gsk-2026/playwright-ts playwright-ts-local
```

### 2. Navigate to the Project Root
```bash
cd playwright-ts-local   
```

### 3. Initialize 
```bash
# Windows
npm install
npx playwright install
```

---

## Running Tests

### 1. Samples to run the tests with various user profiles 
```bash
USER_PROFILE=static npx playwright test tests/parabank/specs --config=playwright.parabank.config.ts --workers=1
USER_PROFILE=dynamic npx playwright test tests/parabank/specs --config=playwright.parabank.config.ts --workers=1
USER_PROFILE=unique npx playwright test tests/parabank/specs --config=playwright.parabank.config.ts --workers=1
```

### 2. Samples to run specific test
```bash
USER_PROFILE=static npx playwright test tests/parabank/specs/login.spec.ts  --config=playwright.parabank.config.ts --workers=1
USER_PROFILE=dynamic npx playwright test tests/parabank/specs/open-account.spec.ts --config=playwright.parabank.config.ts --workers=1 
USER_PROFILE=unique npx playwright test tests/parabank/specs/request-loan.spec.ts --config=playwright.parabank.config.ts --workers=1

```

### 3. Samples to run the tests with various browsers
```bash 
USER_PROFILE=static npx playwright test tests/parabank/specs --config=playwright.parabank.config.ts --project=parabank-chromium --workers=1
USER_PROFILE=dynamic npx playwright test tests/parabank/specs --config=playwright.parabank.config.ts --project=parabank-firefox --workers=1
USER_PROFILE=unique npx playwright test tests/parabank/specs --config=playwright.parabank.config.ts --project=parabank-safari --workers=1
``` 

---
