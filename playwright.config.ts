import { defineConfig, devices } from '@playwright/test';

const URL = 'http://127.0.0.1:4173';

// Suíte da aplicação completa. Os testes do MVP ficam em tests/e2e-mvp/.
export default defineConfig({
  testDir: 'tests/e2e',
  fullyParallel: true,
  forbidOnly: true,
  reporter: 'list',
  use: { baseURL: URL },
  projects: [
    {
      name: 'mobile',
      use: { ...devices['Pixel 7'], viewport: { width: 390, height: 844 } },
    },
    {
      name: 'desktop',
      use: { ...devices['Desktop Chrome'], viewport: { width: 1280, height: 800 } },
    },
  ],
  webServer: {
    command: 'npm run build && npm run preview -- --host 127.0.0.1 --port 4173 --strictPort',
    url: URL,
    reuseExistingServer: false,
  },
});
