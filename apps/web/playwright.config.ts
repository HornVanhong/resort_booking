import { chromium, defineConfig } from '@playwright/test';
import { existsSync } from 'node:fs';

const baseURL = 'http://127.0.0.1:4217';
export default defineConfig({
  testDir: 'e2e',
  outputDir: 'dist/test-results',
  workers: 2,
  timeout: 45000,
  use: {
    baseURL,
    channel: process.env['PW_CHANNEL'] ?? (existsSync(chromium.executablePath()) ? undefined : 'chrome'),
    viewport: { width: 1280, height: 800 },
    actionTimeout: 6000,
  },
  webServer: {
    command: 'npx ng serve --host 127.0.0.1 --port 4217',
    url: baseURL,
    reuseExistingServer: !process.env['CI'],
  },
  projects: ['en', 'km'].map((name) => ({ name })),
});
