import { defineConfig, devices, type PlaywrightTestConfig } from '@playwright/test';

process.loadEnvFile();

const baseURL = 'http://localhost:3000';

const config: PlaywrightTestConfig = defineConfig({
    testDir: 'tests/e2e',
    fullyParallel: true,
    maxFailures: 1,
    reporter: [['list'], ['html', { open: 'never' }]],
    use: {
        baseURL,
        trace: 'retain-on-failure',
    },
    projects: [
        { name: 'setup', testMatch: 'auth.setup.ts' },
        { name: 'chromium', use: devices['Desktop Chrome'], dependencies: ['setup'] },
    ],
    webServer: {
        command: 'npm run dev',
        url: baseURL,
        reuseExistingServer: true,
    },
});

export default config;
