// The Reporting Guide's tests
import { test, expect } from './.site/tests/kit/common.mjs';
import { load, guideTests, tool, type, pick } from './.site/tests/kit/guide.mjs';

const DOCS = '../docs/reporting';
const made = await load(['papers', 'filing', 'figures', 'practice', 'explorers', 'lessons'], 'Papers, Filing, Figures, Practice, Explorers, Lessons', DOCS), { Papers, Filing } = made;
const TOOLS = ['check', 'interval', 'when', 'clock', 'year', 'qp', 'certificate', 'old', 'items', 'work', 'split', 'contents', 'papers', 'terms'];
guideTests({ name: 'Reporting Guide', docs: DOCS, made, tools: TOOLS, examples: TOOLS.filter(name => !['items', 'contents', 'papers', 'terms'].includes(name)) });

const due = (text, days) => Filing.iso(Filing.plus(Filing.date(text), days));

test('dates, counted by hand', () => {
	expect(due('2027-03-01', 45)).toBe('2027-04-15'); expect(due('2027-03-31', 90)).toBe('2027-06-29'); expect(due('2028-02-20', 10)).toBe('2028-03-01');  // 2028 is a leap year
	expect(Filing.weekday(Filing.date('2026-12-25'))).toBe('Friday'); expect(Filing.isWeekend(Filing.date('2026-12-26'))).toBe(true);
	for (const wrong of ['2027-02-30', '2027-13-01', 'March 1', '', '27-03-01']) expect(Filing.date(wrong), wrong).toBe(null); expect(Filing.iso(Filing.date('2027/3/1'))).toBe('2027-03-01');
	// December 31: 120 days to April 30, and quarters 60 days after March 31, June 30 and September 30
	const venture = Filing.year(Filing.date('2026-12-31'), 'venture'); expect(venture.map(({ due }) => Filing.iso(due))).toEqual(['2027-04-30', '2027-05-30', '2027-08-29', '2027-11-29']);
	expect(Filing.year(Filing.date('2026-12-31'), 'senior').map(({ due }) => Filing.iso(due))).toEqual(['2027-03-31', '2027-03-31', '2027-05-15', '2027-08-14', '2027-11-14']); expect(Filing.year(Filing.date('2026-12-31'), 'half').map(({ name }) => name)).toEqual(['Yearly statements and MD&A', 'Second quarter']);
	expect(Filing.year(Filing.date('2027-02-28'), 'venture').map(({ ends }) => Filing.iso(ends))).toEqual(['2027-02-28', '2027-05-31', '2027-08-31', '2027-11-30']);
});

test('when a technical report is needed', () => {
	expect(Filing.report({ what: 'first' })).toMatchObject({ need: true, due: 45, alone: 'yes' }); expect(Filing.report({ what: 'change' })).toMatchObject({ need: true, due: 45, alone: 'no' }); expect(Filing.report({ what: 'change', doubled: true }).alone).toBe('yes'); expect(Filing.report({ what: 'bought' }).due).toBe(180); expect(Filing.report({ what: 'prospectus' })).toMatchObject({ due: 'with', alone: 'yes' });
	for (const what of ['drill', 'old', 'talk']) expect(Filing.report({ what }).need, what).toBe(false); expect(Filing.report({ what: 'first', material: false }).need).toBe(false); expect(Filing.report({ what: 'yearly', covered: true }).need).toBe(false);
});

test('intervals, by hand', () => {
	const rows = [[0, 1, 0.1], [1, 2, 1], [2, 3, 0.2], [3, 4, 3], [4, 4.5, 10], [4.5, 6, 0.1], [6, 7, 0.1], [7, 8, 2]].map(([from, to, grade]) => ({ from, to, grade }));
	// Over 0.5 with 1 m of waste: 1 to 4.5 m is (1 + 0.2 + 3 + 5) / 3.5 = 2.6286, then 7 to 8 m, as there's 2.5 m of waste between
	const made = Filing.intervals(rows, { cut: 0.5, waste: 1, rich: 5 }); expect(made.map(({ from, to }) => [from, to])).toEqual([[1, 4.5], [7, 8]]); expect(made[0].grade).toBeCloseTo(9.2 / 3.5, 9); expect(made[0].share).toBeCloseTo(5 / 9.2, 9); expect(made[0].without).toBeCloseTo(4.2 / 3, 9); expect(made[0].waste).toBeCloseTo(1, 9); expect(made[0].inside).toMatchObject({ from: 4, to: 4.5, grade: 10 });
	expect(Filing.intervals(rows, { cut: 0.5 }).length).toBe(3); expect(Filing.intervals(rows, { cut: 0.5, waste: 3 }).length).toBe(1);
	// Waste that would drag the average under the cut-off isn't joined, and neither is a gap
	expect(Filing.intervals([[0, 1, 1], [1, 4, 0], [4, 5, 1]].map(([from, to, grade]) => ({ from, to, grade })), { cut: 0.9, waste: 5 }).length).toBe(2); expect(Filing.intervals([[0, 1, 2], [1.5, 2, 2]].map(([from, to, grade]) => ({ from, to, grade })), { cut: 1, waste: 5 }).length).toBe(2);
});

test('assessment work in Saskatchewan', () => {
	expect([1, 2, 10, 11].map(nth => Filing.need(1000, nth))).toEqual([0, 15000, 15000, 25000]); expect(Filing.need(10, 5)).toBe(240); expect(Filing.need(10, 12)).toBe(400);
	// 100,000 of work, 60,000 of travel (40,000 counts), and 30,000 of office (15% of 140,000 is 21,000)
	expect(Filing.credit({ field: 100000, travel: 60000, office: 30000 })).toMatchObject({ total: 161000, travel: 40000, office: 21000, lost: 29000 }); expect(Filing.credit({ airborne: 80000 }).total).toBe(120000);
	// 1,000 ha in year 9, with 60,000: 15,000 and 15,000, then 25,000, and 5,000 left
	expect(Filing.lasts(60000, 1000, 9)).toEqual({ years: 3, left: 5000 }); expect(Filing.lasts(1e9, 1000, 1).years).toBe(21);
	const one = Filing.split(300000, [{ name: 'A', hectares: 2000, nth: 5, units: 900 }, { name: 'B', hectares: 3000, nth: 5, units: 100 }]); expect(one.each).toBe(300); expect(one.claims.map(({ over }) => over)).toEqual([240000, -15000]); expect(one.short.length).toBe(1); expect(one.over).toBe(225000); expect(one.fits).toBe(true);
});

test('reading a draft', () => {
	const ids = text => Filing.read(text).found.map(({ id }) => id), missing = text => Filing.read(text).missing.map(({ id }) => id);
	expect(ids('We hit ore in every hole.')).toContain('ore'); for (const fine of ['The iron ore market', 'We explore more core', 'ore-forming fluids', 'Example Exploration restored the store']) expect(ids(fine), fine).not.toContain('ore');
	expect(ids('Grades of up to 45 g/t')).toContain('upto'); expect(ids('Up to five drills')).not.toContain('upto'); expect(ids('a total of 10 Mt indicated and inferred')).toContain('sum'); expect(ids('The gross metal value is $400')).toContain('value'); expect(ids('a world-class deposit')).toContain('hype'); expect(ids('4% CuEq over 3 m')).toContain('equivalent');
	expect(ids('over 2 million ounces of gold')).toContain('tonnes'); expect(ids('Inferred resources of 2 million ounces')).not.toContain('tonnes'); expect(ids('The historical estimate of 1986')).toContain('old');
	const good = 'Hole 14 cut 12 m of 2.3 g/t gold. True width is unknown. The collar is at 512000E, with an azimuth of 090. Core was analysed at Example Labs in Saskatoon by fire assay, with blanks and standards. Jane Smith, P.Geo., a qualified person, reviewed and approved this release, and verified the data. This has forward-looking statements. Contact: 306-555-0142.';
	expect(ids(good)).toEqual([]); expect(missing(good)).toEqual([]); expect(missing('We cut 12 m of 2.3 g/t gold.')).toEqual(['who', 'approve', 'verify', 'width', 'where', 'lab', 'method', 'checks', 'forward', 'contact']); expect(missing('We hired a new president.')).not.toContain('lab');
});

test('the items are all there, and every word has a meaning and a note, once', () => {
	const { TERMS, ITEMS } = Papers; expect(ITEMS.map(({ n }) => n)).toEqual(Array.from({ length: 27 }, (_, i) => i + 1)); expect(ITEMS.filter(({ group }) => group === 'advanced').map(({ n }) => n)).toEqual([15, 16, 17, 18, 19, 20, 21, 22]);
	expect(TERMS.length).toBeGreaterThan(35); expect(new Set(TERMS.map(({ id }) => id)).size).toBe(TERMS.length); for (const { name, means, note } of TERMS) { expect(means.length, name).toBeGreaterThan(12); expect(means.endsWith('.'), name).toBe(false); expect(note, name).toMatch(/[.?)”]$/); }
});

test('the tools answer', async ({ page }) => {
	const answer = page.locator('#tool-answer'), fill = () => page.getByRole('button', { name: 'Fill in an example' }).click(); await page.goto('./');
	await tool(page, 'check'); await fill(); await expect(answer).toContainText('to fix'); await expect(answer).toContainText('“Ore”'); await expect(answer).toContainText('A qualified person, by name');
	await tool(page, 'interval'); await fill(); await expect(answer).toContainText('10 m of 2.42 g/t gold'); await expect(answer).toContainText('including 1 m of 14.2'); await expect(answer).toContainText('82% of core length'); await type(page, { 'interval-angle': '' }); await expect(answer).toContainText('True width is unknown'); await type(page, { 'interval-rows': '1 2 0.5\n1.5 3 2' }); await expect(answer).toContainText('overlaps');
	await tool(page, 'when'); await fill(); await expect(answer).toContainText('2027-04-15'); await expect(answer).toContainText('all who sign'); await pick(page, 'when-material', 'no'); await expect(answer).toContainText('No report needed');
	await tool(page, 'clock'); await fill(); await expect(answer).toContainText('2027-06-29'); await type(page, { 'clock-date': '2027-02-31' }); await expect(answer).toContainText('year, month and day');
	await tool(page, 'year'); await fill(); await expect(answer).toContainText('2027-04-30'); await page.selectOption('#box-year-kind', 'half'); await expect(answer).not.toContainText('First quarter');
	await tool(page, 'qp'); await fill(); await expect(answer).toContainText('Likely a qualified person'); await pick(page, 'qp-tie', 'yes'); await expect(answer).toContainText('Someone else has to sign'); await type(page, { 'qp-years': '3' }); await expect(answer).toContainText('Not a qualified person');
	await tool(page, 'certificate'); await fill(); await expect(answer).toContainText('no prior involvement'); await type(page, { 'certificate-visit': '' }); await expect(answer).toContainText('1 blank left');
	await tool(page, 'old'); await fill(); await expect(answer).toContainText('not treating the historical estimate as current');
	await tool(page, 'items'); await type(page, { 'items-find': 'royalties' }); await expect(answer).toContainText('4. Property'); await type(page, { 'items-find': 'zebra' }); await expect(answer).toContainText('None of them');
	await tool(page, 'work'); await fill(); await expect(answer).toContainText('$183,000 counts'); await expect(answer).toContainText('$22,500'); await tool(page, 'split'); await fill(); await expect(answer).toContainText('1 claim is short'); await expect(answer).toContainText('Grouped, they have enough');
	await tool(page, 'contents'); await expect(answer).toContainText('Where the core is stored'); await tool(page, 'papers'); await expect(answer).toContainText('use water'); await tool(page, 'terms'); await type(page, { 'terms-find': 'sedar' }); await expect(answer).toContainText('free to search');
});
