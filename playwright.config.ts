import { readFileSync } from 'node:fs';
import { defineConfig, devices } from '@playwright/test';

const PORT = 5173;

// The app is started for the tests once package.json has a `dev` script
// (the Vite dev server). Until then there is nothing to serve.
const { scripts = {} } = JSON.parse(readFileSync('package.json', 'utf8'));

export default defineConfig({
	testDir: 'src',
	testMatch: '**/*.e2e.ts',
	fullyParallel: true,
	forbidOnly: !!process.env.CI,
	retries: process.env.CI ? 1 : 0,
	// CI also writes a JSON report, which `peppeli ci-failures` turns into the
	// list of failed tests that is sent back to the developer.
	reporter: process.env.CI
		? [['list'], ['json', { outputFile: 'test-results/results.json' }]]
		: 'list',
	use: {
		baseURL: `http://localhost:${PORT}`,
		trace: 'on-first-retry',
	},
	projects: [{ name: 'chromium', use: { ...devices['Desktop Chrome'] } }],
	// Spread, not `webServer: undefined`: exactOptionalPropertyTypes rejects that.
	...(scripts.dev
		? {
				webServer: {
					command: `pnpm run dev --port ${PORT} --strictPort`,
					url: `http://localhost:${PORT}`,
					reuseExistingServer: !process.env.CI,
				},
			}
		: {}),
});
