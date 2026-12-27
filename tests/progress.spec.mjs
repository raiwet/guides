// Progress in every guide, synced through one Sheet (docs/assets/js/progress.js), with a stand-in for Google Sheets
import fs from 'node:fs';
import { test, expect, sheet, connect, stored } from './.site/tests/kit/common.mjs';

const GUIDES = fs.readdirSync('../docs').filter(name => fs.existsSync(`../docs/${name}/manifest.webmanifest`) && name !== 'glacial');  // Glacial has no lessons
const ADDRESS = 'https://script.google.com/macros/s/test/exec', DONE = '.lesson-done';
test.describe.configure({ mode: 'serial' });  // they share the one Sheet
test.beforeEach(() => sheet.reset());

// Progress made earlier, before a Sheet was ever connected
const had = (page, key, progress) => page.evaluate(([key, text]) => localStorage.setItem(key, text), [key, JSON.stringify({ v: 1, lesson: '', kind: '', typed: {}, done: {}, tried: {}, ...progress })]);
const ids = page => page.evaluate(() => [Lessons.LIST.map(({ id }) => id), Practice.KINDS.map(({ id }) => id)]);
const rows = async tab => { const cells = (await sheet.dump())[tab] ?? [], [headers = [], ...all] = Array.isArray(cells) ? cells : cells.cells; return all.filter(row => row?.[0]).map(row => Object.fromEntries(headers.map((name, i) => [name, row[i]]))); };
const synced = page => expect(page.locator('#sync-status')).toHaveText('Synced.', { timeout: 15000 });
async function finishLesson(page, at) {
	await page.locator('.lesson-row').nth(at).click();
	const right = await page.evaluate(at => Lessons.LIST[at].check.choices.find(([, right]) => right)[0], at);
	await page.locator('#lesson .answer-choice').getByText(right, { exact: true }).click(); await page.click('text=All lessons');
}
const answerOne = async (page, kind) => { await page.click('label:has([name="view"][value="practice"])'); await page.selectOption('#practice-kind', kind); await page.locator('#problem .answer-choice').first().click(); };
const score = (page, kind) => page.locator(`#practice-kind option[value="${kind}"]`).textContent().then(text => Number(text.match(/of (\d+)\)$/)?.[1] ?? 0));

test('connected in one guide, it’s connected in every guide, and what was done before comes along', async ({ page, device }) => {
	await page.goto('./igneous/'); const [igneous] = await ids(page); await had(page, 'igneous-guide', { done: { [igneous[0]]: true, [igneous[1]]: true } });
	await page.goto('./geology/'); const [geology, kinds] = await ids(page); await had(page, 'geology-guide', { done: { [geology[3]]: true }, tried: { [kinds[0]]: { right: 2, tried: 5 } } });
	await page.reload(); await connect(page, await sheet.key());
	await expect.poll(async () => (await rows('Guide lessons')).length).toBe(3); expect((await rows('Guide practice')).map(({ Guide, Right, Tried }) => [Guide, Number(Right), Number(Tried)])).toEqual([['Geology', 2, 5]]);

	// Another guide on this device: already connected, and its rows get their proper titles
	await page.goto('./igneous/'); await synced(page); await expect(page.locator('#sheet-state-text')).toHaveCount(1);
	const title = await page.evaluate(() => Lessons.LIST[0].title);
	await expect.poll(async () => (await rows('Guide lessons')).find(({ ID }) => ID === `igneous-guide/lesson/${igneous[0]}`)?.Lesson).toBe(title);

	// Another device, connected in a third guide
	const other = await device(); await other.goto('./physics/'); await connect(other, await sheet.key());
	await other.goto('./igneous/'); await expect(other.locator(DONE)).toHaveCount(2);
	await other.goto('./geology/'); await expect(other.locator(DONE)).toHaveCount(1); expect(await score(other, kinds[0])).toBe(5);
});

test('lessons and scores go both ways, and scores add up', async ({ page, device }) => {
	const other = await device(), key = await sheet.key();
	for (const one of [page, other]) { await one.goto('./geology/'); await connect(one, key); }
	const [, [kind]] = await ids(page);
	await finishLesson(page, 0); await answerOne(page, kind); await expect.poll(async () => (await rows('Guide practice')).length, { timeout: 10000 }).toBe(1); await synced(page);
	await finishLesson(other, 1); await answerOne(other, kind); await expect.poll(async () => (await rows('Guide practice')).length, { timeout: 10000 }).toBe(2);
	expect(await score(other, kind)).toBe(2); await other.click('label:has([name="view"][value="learn"])'); await expect(other.locator(DONE)).toHaveCount(2);
	await page.reload(); await expect.poll(() => score(page, kind)).toBe(2); await page.click('label:has([name="view"][value="learn"])'); await expect(page.locator(DONE)).toHaveCount(2);
	// Syncing over and over doesn't count anything twice
	for (let i = 0; i < 3; i++) { await page.reload(); await synced(page); } expect(await score(page, kind)).toBe(2); expect((await stored(page, 'geology-guide')).tried[kind].tried).toBe(1); expect(await rows('Guide practice')).toHaveLength(2);
});

// setOffline alone doesn't stop requests that the test answers itself
const noAnswer = route => route.abort(), goOffline = async page => { await page.context().route('https://script.google.com/**', noAnswer); await page.context().setOffline(true); }, goOnline = async page => { await page.context().unroute('https://script.google.com/**', noAnswer); await page.context().setOffline(false); };

test('the same lesson done on two devices offline is quietly one, and nothing is lost', async ({ page, device }) => {
	const other = await device(), key = await sheet.key(), all = [page, other];
	for (const one of all) { await one.goto('./geology/'); await connect(one, key); await goOffline(one); }
	await finishLesson(other, 0); await finishLesson(page, 0); await finishLesson(page, 2); await finishLesson(other, 4);
	for (const one of all) await expect(one.locator('#sync-status')).toHaveText('Offline. 2 changes will sync when you\'re back online.', { timeout: 10000 });
	for (const one of [page, other]) { await goOnline(one); await expect.poll(() => one.locator('#sync-status').textContent(), { timeout: 15000 }).toBe('Synced.'); await expect(one.locator('#toast.show')).toHaveCount(0); }
	await expect(other.locator(DONE)).toHaveCount(3); await page.reload(); await expect(page.locator(DONE)).toHaveCount(3);
	expect(await rows('Older changes')).toHaveLength(0);
});

test('a lesson stays done when its row, or the whole Sheet, goes missing', async ({ page }) => {
	await page.goto('./geology/'); await connect(page, await sheet.key()); await finishLesson(page, 0); await finishLesson(page, 1); await expect.poll(async () => (await rows('Guide lessons')).length, { timeout: 10000 }).toBe(2);
	await sheet.reset(); const key = await sheet.key(); await page.evaluate(([url, key]) => localStorage.setItem('guides-sheet', JSON.stringify({ url, key })), [ADDRESS, key]);
	await page.reload(); await expect.poll(async () => (await rows('Guide lessons')).length, { timeout: 10000 }).toBe(2); await expect(page.locator(DONE)).toHaveCount(2);
});

test('a device whose storage was cleared gets everything back', async ({ page }) => {
	await page.goto('./geology/'); const key = await sheet.key(); await connect(page, key); const [, [kind]] = await ids(page);
	await finishLesson(page, 0); await answerOne(page, kind); await expect.poll(async () => (await rows('Guide practice')).length, { timeout: 10000 }).toBe(1); await synced(page);
	await page.evaluate(async () => { localStorage.clear(); for (const { name } of await indexedDB.databases()) indexedDB.deleteDatabase(name); });
	await page.goto('./logic/'); await connect(page, key); await page.goto('./geology/'); await expect(page.locator(DONE)).toHaveCount(1); expect(await score(page, kind)).toBe(1);
});

test('two guides open at once don’t undo each other', async ({ page }) => {
	await page.goto('./geology/'); await connect(page, await sheet.key()); const second = await page.context().newPage(); await second.goto('./igneous/'); await synced(second);
	await finishLesson(page, 0); await finishLesson(second, 0); await finishLesson(page, 1); await finishLesson(second, 1);
	await expect.poll(async () => (await rows('Guide lessons')).map(({ ID }) => ID.split('/')[0]).sort(), { timeout: 15000 }).toEqual(['geology-guide', 'geology-guide', 'igneous-guide', 'igneous-guide']); await expect.poll(async () => Object.keys((await stored(second, 'guides-progress')).lessons).length).toBe(4);
});

test('if two guides save at the same moment, neither’s progress is dropped', async ({ page }) => {
	await page.goto('./geology/'); await connect(page, await sheet.key()); const second = await page.context().newPage(); await second.goto('./igneous/'); await synced(second);
	// The second guide saves from what it read before the first one's lesson was noted
	const before = await second.evaluate(() => localStorage.getItem('guides-progress')); await finishLesson(page, 0); await second.evaluate(text => localStorage.setItem('guides-progress', text), before);
	await expect.poll(async () => (await rows('Guide lessons')).length, { timeout: 15000 }).toBe(1); await expect.poll(async () => Object.keys((await stored(page, 'guides-progress')).lessons).length).toBe(1);
});

test('the connection link opens in a guide, asks first, and connects them all', async ({ page }) => {
	const key = await sheet.key(); await page.goto(`./#connect=test.${key}`); await expect(page).toHaveURL(/\/guides\/geology\/$/);
	await expect(page.locator('#ask-title')).toHaveText('Connect this device?'); await page.click('#ask-yes'); await expect(page.locator('#connect-status')).toHaveText('Connected. Your progress in every guide is syncing.', { timeout: 15000 });
	await page.goto('./chess/'); await synced(page);
});

test('what’s typed is never sent', async ({ page }) => {
	const sent = []; page.on('request', request => { if (request.method() === 'POST') sent.push(request.postData()); });
	await page.goto('./geology/'); await had(page, 'geology-guide', { typed: { 'my-box': 'a private thing' }, done: { time: true } }); await page.reload(); await connect(page, await sheet.key()); await finishLesson(page, 0); await page.waitForTimeout(2500); await synced(page);
	expect(sent.length).toBeGreaterThan(1); expect(sent.join()).not.toContain('private thing');
});

test('with no Sheet, it says nothing until there’s something to keep, and takes no for an answer', async ({ page }) => {
	const asked = []; page.on('request', request => { if (/google/.test(request.url())) asked.push(request.url()); });
	await page.goto('./geology/'); await expect(page.locator('#sync-bar')).toBeHidden(); await expect(page.locator('#nudge')).toBeHidden();
	for (const at of [0, 1, 2]) await finishLesson(page, at);
	await expect(page.locator('#nudge')).toBeVisible(); await page.click('#nudge-close'); await page.reload(); await page.goto('./igneous/'); await finishLesson(page, 0); await page.goto('./geology/'); await expect(page.locator(DONE)).toHaveCount(3); await expect(page.locator('#nudge')).toBeHidden(); expect(asked).toEqual([]);
});

test('every guide with lessons has it, and says so under Privacy', async ({ page }) => {
	test.setTimeout(240000);
	for (const name of GUIDES) {
		await page.goto(`./${name}/`); await page.click('#open-settings'); await expect(page.locator('#sheet-state-text'), name).toHaveText('Not connected'); await page.click('#settings [data-open-guide]');
		await expect(page.locator('#guide-setup'), name).toBeInViewport(); expect(await page.locator('#guide').textContent(), name).toContain('If you connect your own Google Sheet or a file in Settings');
	}
});

test('on a phone, Settings and the steps fit the screen', async ({ page }) => {
	await page.setViewportSize({ width: 360, height: 740 }); await page.goto('./geology/'); const fits = id => page.locator(`#${id} .dialog-body`).evaluate(body => body.scrollWidth <= body.clientWidth);
	await page.click('#open-settings'); expect(await fits('settings')).toBe(true); await page.click('#settings [data-open-guide]'); expect(await fits('guide')).toBe(true); expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(360);
});

const untick = (page, at) => page.locator('.lessons li').nth(at).locator('.lesson-tick').click();
test('tapping a lesson’s tick marks it not done, on every device, and it can be undone', async ({ page, device }) => {
	const other = await device(), key = await sheet.key(); for (const one of [page, other]) { await one.goto('./geology/'); await connect(one, key); }
	await finishLesson(page, 0); await finishLesson(page, 1); await expect.poll(async () => (await rows('Guide lessons')).length, { timeout: 10000 }).toBe(2); await other.reload(); await expect(other.locator(DONE)).toHaveCount(2);
	const { width, height } = await page.locator('.lesson-tick span').first().boundingBox(); expect([width, height]).toEqual([28, 28]);  // a circle
	await untick(page, 0); await expect(page.locator(DONE)).toHaveCount(1); await expect(page.locator('#toast-text')).toContainText('is marked not done.');
	await page.click('#toast-undo'); await expect(page.locator(DONE)).toHaveCount(2); await untick(page, 0);
	await expect.poll(async () => (await rows('Guide lessons')).map(({ Done }) => Done).sort(), { timeout: 10000 }).toEqual(['No', 'Yes']);
	await other.reload(); await expect(other.locator(DONE)).toHaveCount(1); await synced(other); await page.reload(); await synced(page); await expect(page.locator(DONE)).toHaveCount(1);
	// Another guide's page passes it on without changing it back
	await other.goto('./igneous/'); await synced(other); await other.goto('./geology/'); await synced(other); await expect(other.locator(DONE)).toHaveCount(1);
	// Done again on the other device
	await finishLesson(other, 0); await expect.poll(async () => (await rows('Guide lessons')).filter(({ Done }) => Done === 'Yes').length, { timeout: 10000 }).toBe(2); await page.reload(); await expect(page.locator(DONE)).toHaveCount(2);
});

test('marked not done while another guide is the one that syncs, it stays not done', async ({ page, device }) => {
	const other = await device(), key = await sheet.key(); for (const one of [page, other]) { await one.goto('./geology/'); await connect(one, key); }
	await finishLesson(page, 0); await expect.poll(async () => (await rows('Guide lessons')).length, { timeout: 10000 }).toBe(1); await other.reload(); await expect(other.locator(DONE)).toHaveCount(1);
	await untick(page, 0); await expect.poll(async () => (await rows('Guide lessons'))[0].Done, { timeout: 10000 }).toBe('No');
	await other.goto('./igneous/'); await synced(other); await other.reload(); await synced(other); expect((await rows('Guide lessons'))[0].Done).toBe('No'); await other.goto('./geology/'); await expect(other.locator(DONE)).toHaveCount(0);
});

test('marked not done before a Sheet’s connected, the newest change wins', async ({ page, device }) => {
	const other = await device(), key = await sheet.key(); await other.goto('./geology/'); await connect(other, key); await finishLesson(other, 0); await expect.poll(async () => (await rows('Guide lessons')).length, { timeout: 10000 }).toBe(1);
	await page.goto('./geology/'); await finishLesson(page, 0); await untick(page, 0); await page.reload(); await expect(page.locator(DONE)).toHaveCount(0);
	await connect(page, key); await expect(page.locator(DONE)).toHaveCount(0); await expect.poll(async () => (await rows('Guide lessons'))[0].Done).toBe('No'); await other.reload(); await expect(other.locator(DONE)).toHaveCount(0);
});

test('rows from before lessons could be marked not done still count as done', async ({ page }) => {
	const key = await sheet.key(); await page.request.post('http://localhost:8171/', { data: JSON.stringify({ key, ops: [{ action: 'save', table: 'Guide lessons', headers: ['ID', 'Guide', 'Lesson', 'Changed'], formats: ['@', '@', '@', '@'], rows: [['geology-guide/lesson/heat', 'Geology', 'Heat', '2026-12-27T16:00:00.000Z']] }], pull: [] }) });
	await page.goto('./geology/'); await connect(page, key); await expect(page.locator(DONE)).toHaveCount(1); await untick(page, 1); await expect.poll(async () => (await rows('Guide lessons'))[0].Done, { timeout: 10000 }).toBe('No'); await expect(page.locator(DONE)).toHaveCount(0);
});
