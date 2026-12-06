import { defineConfig, devices } from '@playwright/test';

export default defineConfig({  
    // 1. Maximum time the entire test suite can run (default: 0 / no limit)
    globalTimeout: 3_600_000, // 1 hour

    // 2. Overall timeout for each individual test (default: 30,000 ms)
    timeout: 180_000,

    // 3. Timeout for expect() assertions (default: 5,000 ms)
    expect: {
        timeout: 10_000,
    },

    
    globalSetup: require.resolve('./tests/parabank/utils/global-setup.ts'),
    globalTeardown: require.resolve('./tests/parabank/utils/global-teardown.ts'),

    testDir: './tests/parabank',

    use: { 
        trace: 'retain-on-failure',
        screenshot: 'off',   // <-- 'only-on-failure', 'on', 'off'
        baseURL: 'https://parabank.parasoft.com',
        launchOptions: { slowMo: 10 },
        
        // 4. Timeouts for browser actions and page navigation (default: 0 / bounded by test timeout)
        actionTimeout: 15_000,     // e.g., click(), fill(), check()
        navigationTimeout: 30_000, // e.g., page.goto(), page.reload()
    },

    projects: [
        {
            name: 'parabank-chromium',
            use: {
                ...devices['Desktop Chrome'],
            },
        },

        {
            name: 'parabank-firefox', 
            use: {
                ...devices['Desktop Firefox'],
            },
        },
        
        {
            name: 'parabank-safari', 
            use: {
                ...devices['Desktop Safari'],
            },
        }, 
    ],

});