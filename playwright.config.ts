import { defineConfig, devices } from '@playwright/test';

// Tests run against the production build, served the way a static host
// serves it (tools/serve.mjs), with the form endpoint writing to an outbox.
const port = Number(process.env.TEST_PORT || 4455);

export default defineConfig({
  testDir: 'tests',
  timeout: 60_000,
  fullyParallel: true,
  workers: process.env.CI ? 2 : 4,
  reporter: [['list'], ['json', { outputFile: 'reports/e2e.json' }]],
  use: {
    baseURL: `http://localhost:${port}`,
    trace: 'retain-on-failure',
  },
  webServer: {
    command: `node tools/serve.mjs --port ${port}`,
    url: `http://localhost:${port}/`,
    reuseExistingServer: false,
    env: { BRIEF_OUTBOX: '.outbox/test' },
  },
  projects: [{ name: 'chromium', use: { ...devices['Desktop Chrome'], viewport: { width: 1440, height: 900 } } }],
});
