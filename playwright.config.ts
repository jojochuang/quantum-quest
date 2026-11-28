import { defineConfig, devices } from '@playwright/test'

const liveUrl = process.env.QUEST_TEST_URL
export default defineConfig({
  testMatch: 'journey.spec.ts',
  retries: 0,
  use: { baseURL: liveUrl || 'http://127.0.0.1:4190' },
  webServer: liveUrl ? undefined : {
    command: 'npx vite preview --host 127.0.0.1 --port 4190 --strictPort',
    url: 'http://127.0.0.1:4190'
  },
  projects: [
    { name: 'Desktop Chromium', use: { ...devices['Desktop Chrome'], viewport: {width: 1440, height: 900} } },
    { name: 'Mobile Chromium', use: { ...devices['iPhone 13'], browserName: 'chromium', defaultBrowserType: 'chromium' } },
    { name: 'Mobile WebKit', use: { ...devices['iPhone 13'] } }
  ]
})
