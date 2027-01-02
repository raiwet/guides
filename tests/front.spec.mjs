// The Guides page's tests: the list matches the folders, and nothing links to a guide that isn't there
import fs from 'node:fs';
import { test, expect } from './.site/tests/kit/common.mjs';

const FOLDERS = fs.readdirSync('../docs').filter(name => fs.existsSync(`../docs/${name}/manifest.webmanifest`)).sort();  // utm-geodesy is only a page that points to the two guides it became

test('every guide is on the list, with its picture, and opens', async ({ page, request }) => {
	await page.goto('./');
	const links = await page.locator('.guide-name a').evaluateAll(all => all.map(({ href, textContent }) => ({ href, name: textContent })));
	expect(links.map(({ href }) => href.split('/').at(-2)).sort()).toEqual(FOLDERS);
	for (const { href, name } of links) expect(await (await request.get(href)).text(), href).toContain(`<title>${name} Guide</title>`);
	expect(await page.locator('.project img').evaluateAll(all => all.every(({ complete, naturalWidth }) => complete && naturalWidth > 0))).toBe(true);
	await page.getByRole('link', { name: 'Geology', exact: true }).click(); await expect(page.locator('h1')).toHaveText('Geology Guide');
});

test('each guide has its own address, tests and notes', () => {
	for (const name of FOLDERS) {
		const page = fs.readFileSync(`../docs/${name}/index.html`, 'utf8'), { id, scope, start_url } = JSON.parse(fs.readFileSync(`../docs/${name}/manifest.webmanifest`, 'utf8'));
		expect({ id, scope, start_url }, name).toEqual({ id: `/guides/${name}/`, scope: `/guides/${name}/`, start_url: `/guides/${name}/` }); expect(page, name).toContain(`content="https://raiwet.ca/guides/${name}/"`);
		expect(fs.existsSync(`${name}.spec.mjs`), `tests/${name}.spec.mjs`).toBe(true); expect(fs.existsSync(`../about/${name}.md`), `about/${name}.md`).toBe(true);
	}
});

test('a guide says the same about itself as the list does', async ({ page }) => {
	// Lessons start with this text (learn.js reads it from the guide's description), so change both together
	await page.goto('./');
	for (const [folder, text] of await page.locator('#guides .project').evaluateAll(all => all.map(one => [one.querySelector('a').href.split('/').at(-2), one.querySelector('p').textContent]))) {
		const said = [...fs.readFileSync(`../docs/${folder}/index.html`, 'utf8').matchAll(/(?:name="description"|property="og:description") content="([^"]*)"/g)].map(([, words]) => words);
		expect(said, folder).toEqual([text, text]);
	}
	await page.goto('./igneous/'); await expect(page.locator('#lesson-list > p').first()).toHaveText(await page.evaluate(() => document.querySelector('meta[name="description"]').content));
});

test('links between guides go somewhere', () => {
	for (const name of FOLDERS) for (const file of ['index.html', ...fs.readdirSync(`../docs/${name}/assets/js`).map(script => `assets/js/${script}`)]) {
		const text = fs.readFileSync(`../docs/${name}/${file}`, 'utf8');
		for (const [, to] of text.matchAll(/["'`]\/guides\/([a-z-]+)\//g)) expect(FOLDERS, `${name}/${file}`).toContain(to);
		expect(text, `${name}/${file} has an old address`).not.toMatch(/["'`]\/[a-z-]+-guide\//);
	}
});

test('on a phone, the list fits the screen', async ({ page }) => {
	await page.setViewportSize({ width: 360, height: 740 }); await page.goto('./');
	expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(360);
});
