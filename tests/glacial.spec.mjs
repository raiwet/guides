// The Glacial Guide's tests
import fs from 'node:fs/promises';
import vm from 'node:vm';
import { test, expect, toolTests } from './.site/tests/kit/common.mjs';

toolTests({ name: 'Glacial Guide', docs: '../docs/glacial' });

const script = name => fs.readFile(`../docs/glacial/assets/js/${name}.js`, 'utf8');
const { Clues, Drawings, Cases, Saskatchewan } = vm.runInNewContext(`${await script('sorted')}; ${await script('clues')}; ${await script('drawings')}; ${await script('cases')}; ${await script('saskatchewan')}; ({ Clues, Drawings, Cases, Saskatchewan })`);
const mix = picks => ({ sorting: 'mix', ...picks }), sorted = picks => ({ sorting: 'sorted', ...picks });
const leader = picks => { const { origins, verdict } = Clues.weigh(picks); return [verdict, origins[0].id]; };

test('every choice is filled in, and has its own drawing', () => {
	const used = new Set();
	const ids = new Set();
	for (const [kind, { origins, features }] of Object.entries(Clues.KINDS)) for (const feature of features) expect(ids.has(feature.id), `${kind}: ${feature.id} is used once`).toBe(false) || ids.add(feature.id);
	for (const { origins, features } of Object.values(Clues.KINDS)) for (const feature of features) for (const choice of feature.choices) {
		const name = `${feature.id}: ${choice.id}`;
		expect(choice.tells && choice.words && choice.name, name).toBeTruthy();
		expect(Drawings.has(choice.drawing), `${name} has a drawing`).toBe(true);
		expect(used.has(choice.drawing), `${name} shares a drawing`).toBe(false);
		used.add(choice.drawing);
		expect(Drawings.draw(choice.drawing), name).not.toMatch(/NaN|undefined/);
		expect(Boolean(choice.points), `${name}: only clues about origin have points`).toBe(!feature.describes);
		for (const [origin, points] of Object.entries(choice.points || {})) { expect([...origins.map(({ id }) => id), ...(origins === Clues.KINDS.sorted.origins ? ['ice'] : [])], name).toContain(origin); expect(Math.abs(points), name).toBeLessThanOrEqual(3); }
	}
});

test('the drawings of how many stones cover what they say', () => {
	for (const [drawing, wanted] of [['amount3', 3], ['amount10', 10], ['amount20', 20], ['amount35', 35]]) {
		let area = 0;
		for (const [, d] of Drawings.draw(drawing).matchAll(/<path d="M([^"]+)Z" class="stone/g)) {
			const corners = d.split('L').map(pair => pair.split(' ').map(Number));
			area += Math.abs(corners.reduce((sum, [a, b], i) => { const [c, e] = corners[(i + 1) % corners.length]; return sum + a * e - c * b; }, 0)) / 2;
		}
		expect(Math.abs(area / 160 - wanted), drawing).toBeLessThan(1.5);
	}
});

// Textbook examples of each
const TILL = { sorting: 'mix', support: 'matrix', structure: 'massive', details: ['shear', 'pavement'], shape: 'faceted', scratches: 'many', alignment: 'strong', contact: 'sheared', firmness: 'dense' };
const FLOW = { sorting: 'mix', support: 'matrix', structure: 'graded', details: ['lobes'], shape: 'angular', scratches: 'none', contact: 'channel', setting: 'slope' };
const DROPSTONE = { sorting: 'mix', support: 'matrix', structure: 'laminated', details: ['bent'], alignment: 'random', contact: 'gradual', firmness: 'soft', fossils: 'whole', setting: 'lake' };
test('textbook examples come out right', () => {
	expect(leader(TILL)).toEqual(['points', 'till']);
	expect(leader(FLOW)).toEqual(['points', 'flow']);
	expect(leader(DROPSTONE)).toEqual(['points', 'dropstone']);
});

test('it holds back when it should', () => {
	expect(Clues.weigh({}).verdict).toBe('early');
	expect(Clues.weigh(mix({})).verdict).toBe('early');
	expect(Clues.weigh(mix({ contact: 'sheared', details: ['pavement'] })).verdict, 'two features, however good').toBe('early');
	// What most diamictons look like at first glance settles nothing
	expect(Clues.weigh(mix({ support: 'matrix', structure: 'massive', alignment: 'weak', firmness: 'firm' })).verdict).toBe('open');
	// The clues that fool people aren't enough by themselves
	expect(Clues.weigh(mix({ support: 'matrix', alignment: 'strong', firmness: 'dense' })).verdict).not.toBe('points');
	// Describing it doesn't sway it
	expect(Clues.weigh(mix({ amount: 'many', texture: 'clay', fizz: 'strong' })).seen).toBe(0);
});

test('mixed stories get a note', () => {
	expect(Clues.weigh({ ...FLOW, shape: 'faceted', scratches: 'many' }).notes.join(' ')).toContain('flow till');
	expect(Clues.weigh({ ...DROPSTONE, firmness: 'dense' }).notes.join(' ')).toContain('riding over it later');
});

test('suggests something useful to check next', () => {
	const { next } = Clues.weigh(mix({ support: 'matrix', structure: 'massive', shape: 'faceted' }));
	expect(['details', 'contact', 'fossils']).toContain(next.id);
	for (const [kind, { features }] of Object.entries(Clues.KINDS)) expect(Clues.weigh({ sorting: kind, ...Object.fromEntries(features.map(feature => [feature.id, feature.many ? [feature.choices[0].id] : feature.choices[0].id])) }).next).toBe(null);
});

test('writes the facies code', () => {
	for (const [picks, code] of [
		[{ support: 'matrix', structure: 'massive' }, 'Dmm'], [{ support: 'matrix', structure: 'stratified' }, 'Dms'], [{ support: 'matrix', structure: 'graded' }, 'Dmg'], [{ support: 'matrix', structure: 'laminated' }, 'Dml'], [{ support: 'clast', structure: 'massive' }, 'Dcm'],
		[{ support: 'matrix', structure: 'massive', details: ['shear'] }, 'Dmm(s)'], [{ support: 'matrix', structure: 'stratified', details: ['lobes'] }, 'Dms(r)'], [{ support: 'matrix', structure: 'laminated', details: ['bent'] }, 'Dml'],
	]) expect(Clues.codeFor(mix(picks)).code).toBe(code);
	expect(Clues.codeFor({})).toBe(null);
	expect(Clues.codeFor({ support: 'matrix' }).complete).toBe(false);
});

test('writes it up in full sentences', () => {
	expect(Clues.describe({ ...TILL, amount: 'some', texture: 'clay', fizz: 'strong', setting: 'plain' }, { colour: 'Olive grey', rocks: 'granite, dolostone.' })).toBe('Diamicton (Dmm(s)(p)): olive grey, clayey matrix, matrix-supported, massive, very dense, strong reaction to HCl. About 10% clasts, faceted with blunted edges, many striated, strongly aligned; rock types: granite, dolostone. Fissile, with shear surfaces; a striated boulder pavement. Lower contact sheared, with the bed below mixed in. Part of a widespread sheet.');
	expect(Clues.describe(mix({ shape: 'angular' }))).toBe('Clasts angular.');
	expect(Clues.describe(mix({}), { rocks: 'granite' })).toBe('Clasts include granite.');
	expect(Clues.describe({})).toBe('');
	expect(Clues.interpret(TILL)).toContain('points to till laid down under a glacier');
	expect(Clues.interpret(mix({ support: 'matrix' }))).toBe('');
});

// ── Sorted deposits ──────────────────────────
const ESKER = sorted({ grain: 'gravel', bedding: 'trough', finds: ['shingled', 'collapsed'], sideways: 'patchy', base: 'cut', landform: 'esker' });
const REGINA = sorted({ grain: 'fines', bedding: 'thin', finds: ['pairs', 'dropped'], sideways: 'steady', pebbles: 'none', base: 'drape', landform: 'claypan' });
const DELTA = sorted({ grain: 'sand', bedding: 'foresets', finds: ['climbing'], upward: 'coarser', sideways: 'sloping', base: 'gradual', landform: 'fronted' });
const MODERN = sorted({ grain: 'gravel', bedding: 'slanted', finds: ['roots'], sideways: 'patchy', base: 'cut', source: 'local', landform: 'valley' });
test('textbook sorted deposits come out right, with and without ice', () => {
	expect([...leader(ESKER), Clues.weigh(ESKER).ice.verdict]).toEqual(['points', 'river', 'points']);
	expect([...leader(REGINA), Clues.weigh(REGINA).ice.verdict]).toEqual(['points', 'lake', 'points']);
	expect(leader(DELTA)).toEqual(['points', 'shore']);
	expect([...leader(MODERN), Clues.weigh(MODERN).ice.verdict]).toEqual(['points', 'river', 'against']);
	expect(Clues.interpret(ESKER)).toContain('make it glaciofluvial');
	expect(Clues.interpret(REGINA)).toContain('make it glaciolacustrine');
	expect(Clues.interpret(MODERN)).toContain('safest to call it fluvial');
	// Once river is settled, what's left to check is the ice
	expect(Clues.weigh(sorted({ grain: 'gravel', bedding: 'trough', sideways: 'patchy', base: 'cut' })).next.choices.some(choice => choice.points.ice === 3)).toBe(true);
});

test('sorted deposits hold back too', () => {
	expect(Clues.weigh(sorted({ grain: 'sand', bedding: 'ripples', upward: 'same' })).verdict).toBe('open');
	expect(Clues.weigh(sorted({ grain: 'sand', source: 'far', bedding: 'flat' })).ice.verdict, 'granite alone is not a glacier').toBe('open');
	expect(Clues.weigh(sorted({ grain: 'gravel', bedding: 'thin', sideways: 'steady', base: 'cut', finds: [] })).notes.join(' ')).toContain('Rivers run into lakes');
});

test('imbricated stones are drawn sloping down towards upstream', () => {
	// The arrow points right, so the current came from the left, and the stones' left ends are the low ones
	const svg = Drawings.draw('shingled'), [, d] = svg.match(/<path d="M([^"]+)Z" class="stone/);
	const corners = d.split('L').map(pair => pair.split(' ').map(Number)).sort((a, b) => a[0] - b[0]);
	expect(corners[0][1]).toBeGreaterThan(corners[corners.length - 1][1]);
	expect(svg).toContain('M112 8h34M146 8');
});

test('writes codes and descriptions for sorted deposits', () => {
	for (const [picks, code] of [
		[{ grain: 'gravel', bedding: 'none' }, 'Gm'], [{ grain: 'gravel', bedding: 'none', finds: ['shingled'] }, 'Gmi'], [{ grain: 'gravel', bedding: 'trough' }, 'Gt'], [{ grain: 'gravel', bedding: 'slanted' }, 'Gp'], [{ grain: 'gravel', bedding: 'flat' }, 'Gh'], [{ grain: 'gravel', bedding: 'foresets' }, 'Gfo'],
		[{ grain: 'sand', bedding: 'ripples' }, 'Sr'], [{ grain: 'sand', bedding: 'trough' }, 'St'], [{ grain: 'sand', bedding: 'flat' }, 'Sh'], [{ grain: 'fines', bedding: 'thin' }, 'Fl'], [{ grain: 'fines', bedding: 'none', finds: ['dropped'] }, 'Fm(d)'], [{ grain: 'fines', bedding: 'thin', finds: ['pairs', 'dropped'] }, 'Flv(d)'],
	]) expect(Clues.codeFor(sorted(picks)).code).toBe(code);
	expect(Clues.codeFor(sorted({ grain: 'fines', bedding: 'trough' })).clash).toBe(true);
	expect(Clues.describe(REGINA, { colour: 'Dark grey' })).toBe('Silt and clay (Flv(d)): dark grey, finely laminated. Contains repeating silt and clay couplets; dropstones. No clasts. Beds: laterally continuous. Lower contact draped over the surface below. Part of a flat lake plain.');
});

const look = (page, name) => page.locator('.look', { hasText: name }).click();
test('every practice case comes out the way it says', () => {
	const ICE = { points: 'yes', leans: 'yes', open: 'unsure', against: 'no' }, seen = new Set();
	for (const { id, picks, show, answer, title, story, why } of Cases) {
		for (const text of [title, story, why]) expect(text.length, id).toBeGreaterThan(5);
		const { origins: [first], verdict, ice } = Clues.weigh(picks), features = Clues.featuresFor(picks);
		if (answer.origin === 'unsure') expect(verdict, id).toBe('open');
		else expect([verdict, first.id], id).toEqual(['points', answer.origin]);
		expect(answer.ice, id).toBe(answer.origin === 'unsure' || !ice ? undefined : ICE[ice.verdict]);
		// Everything in it is a real choice, and every drawing is of something picked
		for (const [name, value] of Object.entries(picks)) { const feature = features.find(feature => feature.id === name); expect(Clues.pickedIn(feature, picks).length, `${id} ${name}`).toBe([].concat(value).length); }
		for (const name of show) expect(name in picks, `${id} ${name}`).toBe(true);
		seen.add(answer.origin);
	}
	expect([...seen].sort()).toEqual(['dropstone', 'flow', 'lake', 'river', 'shore', 'till', 'unsure']);
	expect(new Set(Cases.map(({ id }) => id)).size).toBe(Cases.length);
});

test('the layers under Saskatchewan are in order', () => {
	expect(Saskatchewan.LAYERS.map(({ name }) => name.split(' ')[0])).toEqual(['Surface', 'Battleford', 'Floral', 'Riddell', 'Floral', 'Warman', 'Dundurn', 'Mennon', 'Empress', 'Bedrock']);
	for (const { carbonate } of Saskatchewan.LAYERS.filter(layer => layer.carbonate)) { expect(carbonate[0] - carbonate[1]).toBeGreaterThan(0); expect(carbonate[0] + carbonate[1]).toBeLessThan(60); }
});

test('practising: a call, an answer, and trying again', async ({ page }) => {
	await page.goto('./');
	await page.click('label:has([value="practice"])');
	await expect(page.locator('#case-title')).toHaveText('The road cut');
	await expect(page.locator('#case-check')).toBeDisabled();
	await page.click('label:has([name="case-origin"][value="river"])');
	await expect(page.locator('#case-check')).toBeDisabled();  // a river needs the ice question too
	await page.click('label:has([name="case-ice"][value="yes"])');
	await page.click('label:has([name="case-origin"][value="flow"])');
	await expect(page.locator('#case-ice')).toBeHidden();
	await page.click('#case-check');
	await expect(page.locator('#case-verdict')).toHaveText('Not quite');
	await expect(page.locator('#case-truth')).toHaveText('The clues point to till laid down under a glacier.');
	await expect(page.locator('#case-clues h2')).toHaveText(['Till', 'Debris flow']);
	await page.click('#case-again');
	await expect(page.locator('#case-answer')).toBeHidden();
	await page.click('label:has([name="case-origin"][value="till"])');
	await page.click('#case-check');
	await expect(page.locator('#case-verdict')).toHaveText('Yes, that\u2019s it');
	await page.click('#case-next');
	await page.click('label:has([name="case-origin"][value="river"])');
	await page.click('label:has([name="case-ice"][value="no"])');
	await page.click('#case-check');
	await expect(page.locator('#case-verdict')).toHaveText('Half right');
	// Still there after a refresh, and what's picked under Look is its own
	await page.reload();
	await expect(page.locator('#case-title')).toHaveText('The gravel pit');
	await expect(page.locator('#case-verdict')).toHaveText('Half right');
	await expect(page.locator('#case-jump option').first()).toHaveText('1. The road cut \u2713');
	await page.click('label:has([value="look"])');
	await look(page, 'A mix');
	await page.click('#start-over');
	await page.click('label:has([value="practice"])');
	await expect(page.locator('#case-verdict')).toHaveText('Half right');
	await expect(page.locator('#start-over')).toBeHidden();
});

test('Saskatchewan opens, and closes', async ({ page }) => {
	await page.setViewportSize({ width: 360, height: 740 });
	await page.goto('./');
	await page.click('#open-saskatchewan');
	await expect(page.locator('#column li')).toHaveCount(10);
	await expect(page.locator('#column')).toContainText('Carbonate 38 \u00b1 14');
	expect(await page.locator('#saskatchewan .dialog-body').evaluate(e => e.scrollWidth - e.clientWidth)).toBeLessThanOrEqual(0);
	await page.click('#saskatchewan [data-close]');
	await expect(page.locator('#saskatchewan')).toBeHidden();
});

test('looking, weighing and describing', async ({ page, context }) => {
	await context.grantPermissions(['clipboard-read', 'clipboard-write']);
	await page.goto('./');
	await expect(page.locator('#feature-next')).toBeDisabled();
	await look(page, 'A mix');
	await page.click('#feature-next');
	await expect(page.locator('#feature-next')).toHaveText('Skip');
	await look(page, 'float in finer');
	await expect(page.locator('#feature-meaning')).toContainText('Matrix-supported');
	await page.click('#feature-next');
	await page.selectOption('#feature-jump', { label: '5. Close-up details' });
	await look(page, 'flat-topped');
	await look(page, 'Thin sheets');
	await expect(page.locator('.meaning')).toHaveCount(2);
	await page.selectOption('#feature-jump', { label: '4. Layering' });
	await look(page, 'the same all through');
	await page.selectOption('#feature-jump', { label: '9. The bottom edge' });
	await look(page, 'Smeared');
	await page.click('label:has([value="weigh"])');
	await expect(page.locator('#verdict')).toHaveText('Points to till laid down under a glacier');
	await expect(page.locator('.origin h2').first()).toHaveText('Till');
	await page.click('#check-next-go');
	await expect(page.locator('#view-look')).toBeVisible();
	await page.click('label:has([value="describe"])');
	await expect(page.locator('#code')).toHaveText('Dmm(s)(p)');
	await page.fill('#colour', 'Olive grey');
	await page.click('#copy');
	expect(await page.evaluate(() => navigator.clipboard.readText())).toContain('olive grey, matrix-supported, massive');
	await page.reload();
	await expect(page.locator('#code')).toHaveText('Dmm(s)(p)');
	await expect(page.locator('#colour')).toHaveValue('Olive grey');
});

test('sorted: the questions change, and ice gets its own answer', async ({ page }) => {
	await page.goto('./');
	await look(page, 'Sorted');
	await page.click('#feature-next');
	await look(page, 'Gravel');
	await expect(page.locator('#feature-meaning')).toContainText('Fair sign of a river');
	await page.selectOption('#feature-jump', { label: '3. How it\u2019s layered' });
	await look(page, 'Curved scoops');
	await page.selectOption('#feature-jump', { label: '10. The shape of the land' });
	await look(page, 'winding ridge');
	await page.click('#feature-next');
	await expect(page.locator('#verdict')).toContainText('a river');
	await expect(page.locator('#ice h2')).toHaveText('Was there ice nearby?');
	await page.click('label:has([value="describe"])');
	await expect(page.locator('#code')).toHaveText('Gt');
	// Changing your mind keeps what you'd picked
	await page.click('label:has([value="look"])');
	await page.selectOption('#feature-jump', '0');
	await look(page, 'A mix');
	await expect(page.locator('#feature-jump option')).toHaveCount(14);
	await look(page, 'Sorted');
	await page.click('label:has([value="describe"])');
	await expect(page.locator('#code')).toHaveText('Gt');
});

test('a picked answer can be unpicked, and starting over can be undone', async ({ page }) => {
	await page.goto('./');
	await look(page, 'A mix');
	await page.click('#feature-next');
	await look(page, 'float in finer');
	await look(page, 'float in finer');
	await expect(page.locator('#feature-meaning')).toBeEmpty();
	await look(page, 'mostly touch');
	await page.click('#start-over');
	await expect(page.locator('#feature-meaning')).toBeEmpty();
	await page.click('#undo');
	await expect(page.locator('#feature-meaning')).toContainText('Clast-supported');
});

test('on a phone, nothing is wider than the screen', async ({ page }) => {
	await page.setViewportSize({ width: 360, height: 740 });
	await page.goto('./');
	for (const [name, kind] of [['A mix', 'mix'], ['Sorted', 'sorted']]) {
		await page.selectOption('#feature-jump', '0');
		await look(page, name);
		for (let i = 0; i <= Clues.KINDS[kind].features.length; i++) {
			await page.selectOption('#feature-jump', String(i));
			expect(await page.evaluate(() => document.documentElement.scrollWidth), `${kind} ${i}`).toBeLessThanOrEqual(360);
		}
	}
	const tops = await page.locator('#tabs label').evaluateAll(tabs => new Set(tabs.map(tab => Math.round(tab.getBoundingClientRect().top))).size);
	expect(tops, 'the tabs are on one line').toBe(1);
	await page.click('label:has([value="practice"])');
	for (let i = 0; i < Cases.length; i++) {
		await page.selectOption('#case-jump', String(i));
		expect(await page.evaluate(() => document.documentElement.scrollWidth), `case ${i}`).toBeLessThanOrEqual(360);
	}
	for (const view of ['weigh', 'describe']) {
		await page.click(`label:has([value="${view}"])`);
		expect(await page.evaluate(() => document.documentElement.scrollWidth), view).toBeLessThanOrEqual(360);
	}
});
