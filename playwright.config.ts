import { defineConfig, devices } from '@playwright/test';

const baseURL = 'http://localhost:4300';

export default defineConfig({
  testDir: './e2e',
  fullyParallel: true,
  forbidOnly: !!process.env['CI'],
  reporter: 'list',
  use: { baseURL },
  projects: [{ name: 'chromium', use: { ...devices['Desktop Chrome'] } }],
  // Tests run against the production build: run `npm run build` first.
  webServer: { command: 'npm run preview', url: baseURL, reuseExistingServer: !process.env['CI'] },
});
