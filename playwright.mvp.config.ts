import { defineConfig } from '@playwright/test';
import base from './playwright.config';

/** Suíte do MVP publicável: nunca roda os testes da suíte completa. */
export default defineConfig({
  ...base,
  testDir: 'tests/e2e-mvp',
  use: { ...base.use, baseURL: 'http://127.0.0.1:4174' },
  webServer: {
    command:
      'npm run build:mvp && npx vite preview --outDir dist-mvp --host 127.0.0.1 --port 4174 --strictPort',
    url: 'http://127.0.0.1:4174',
    reuseExistingServer: false,
  },
});
