// The tests: npx playwright test, in this folder (the README says how to set them up)
//   npx playwright test --project=geology    just one guide
import fs from 'node:fs';
import { defineConfig } from '@playwright/test';

const SLUG = 'guides', ADDRESS = `http://localhost:8174/${SLUG}/`;
const GUIDES = fs.readdirSync('../docs').filter(name => fs.existsSync(`../docs/${name}/manifest.webmanifest`));  // every folder that's a guide
const SITE = '.site';  // a copy of raiwet.github.io: the shared files and the test kit
export default defineConfig({
	testDir: '.',
	testIgnore: /\/\.(site|spending)\//,  // other repos' copies
	timeout: 60000,
	workers: process.env.CI ? 3 : 2,
	retries: process.env.CI ? 1 : 0,
	reporter: process.env.CI ? [['github'], ['html', { open: 'never' }]] : 'list',
	use: {
		viewport: { width: 1280, height: 900 },
		acceptDownloads: true,
		launchOptions: process.env.CHROME_PATH ? { executablePath: process.env.CHROME_PATH } : {},
	},
	// Each guide is tested at its own address, by the file with its name. front.spec.mjs is the list of them, and progress.spec.mjs is syncing, which they share
	projects: [{ name: 'front', testMatch: 'front.spec.mjs', use: { baseURL: ADDRESS } }, { name: 'progress', testMatch: 'progress.spec.mjs', use: { baseURL: ADDRESS } }, ...GUIDES.map(name => ({ name, testMatch: `${name}.spec.mjs`, use: { baseURL: `${ADDRESS}${name}/` } })),
		// On GitHub, this one's phone checks also run in WebKit, the engine behind every iPhone browser: it runs code in a frame
		...(process.env.CI ? [{ name: 'iphone', testMatch: 'web-development.spec.mjs', grep: /on a phone/, use: { baseURL: `${ADDRESS}web-development/`, browserName: 'webkit', hasTouch: true, launchOptions: {} } }] : [])],
	webServer: [
		{ command: `node ${SITE}/tests/kit/serve.mjs`, url: ADDRESS, reuseExistingServer: !process.env.CI, env: { SITE: `${SITE}/docs`, TOOL: '../docs', SLUG, PORT: '8174' } },
		{ command: `node ${SITE}/tests/kit/fakesheet.cjs ${SITE}/docs/projects/assets/js/2026-12-25-2/sheet-script.gs`, url: 'http://localhost:8171/dump', reuseExistingServer: !process.env.CI },  // a stand-in for Google Sheets
	],
});
