import { defineConfig } from '@playwright/test';

const baseURL = 'http://127.0.0.1:4200';
export default defineConfig({
  testDir: './tests',
  use: {
    baseURL,
    trace: 'retain-on-failure',
    screenshot: 'only-on-failure',
    launchOptions: { executablePath: process.env.CHROMIUM_PATH }
  },
  webServer: { command: 'npm start', url: baseURL, reuseExistingServer: true }
});
