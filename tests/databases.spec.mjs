// The Databases Guide's tests
import { readFileSync } from 'node:fs';
import { test, expect } from './.site/tests/kit/common.mjs';
import { load, guideTests, tool, type, pick } from './.site/tests/kit/guide.mjs';

const DOCS = '../docs/databases';
const made = await load(['samples', 'query', 'tables', 'words', 'figures', 'practice', 'explorers', 'lessons'], 'Samples, Query, Tables, Words, Figures, Practice, Explorers, Lessons', DOCS), { Samples, Query, Tables, Words } = made;
const TOOLS = ['sql', 'recipes', 'check', 'drill', 'match', 'compare', 'shape', 'create', 'dates', 'backup', 'pick', 'terms'];
guideTests({ name: 'Databases Guide', docs: DOCS, made, tools: TOOLS, examples: TOOLS.filter(name => !['recipes', 'terms'].includes(name)) });

test('SQL gives the same answers as SQLite', () => {
	const { answers } = JSON.parse(readFileSync(new URL('./files/queries.json', import.meta.url), 'utf8')), wrong = [], alike = (a, b) => typeof a === 'number' && typeof b === 'number' ? Math.abs(a - b) <= 1e-9 * Math.max(1, Math.abs(a)) : a === b, sorted = rows => rows.map(row => JSON.stringify(row)).sort().map(row => JSON.parse(row));
	expect(answers.length).toBeGreaterThan(55);
	for (const { data, query, rows } of answers) { let got = Query.run(query, Samples[data].tables).rows, want = rows; if (!query.includes('ORDER BY')) { got = sorted(got); want = sorted(want); } if (got.length !== want.length || !got.every((row, i) => row.length === want[i].length && row.every((value, j) => alike(value, want[i][j])))) wrong.push(query); }
	expect(wrong).toEqual([]);
});

test('SQL says what’s wrong in plain words, and never changes the samples', () => {
	const before = JSON.stringify(Samples), ask = sql => { try { Query.run(sql, Samples.drill.tables); return 'fine'; } catch (e) { return e.message; } };
	for (const [sql, says] of [['SELECT * FROM hole', 'Did you mean holes?'], ['SELECT hol FROM holes', 'Did you mean hole?'], ['SELECT * FROM holes WHERE hole = ML', 'single quotes'], ['SELECT * FROM holes WHERE hole = "ML-01"', 'single quotes'], ['SELECT hole, FROM holes', 'comma too many'], ['SELECT hole, gold FROM assays GROUP BY hole', 'isn’t in GROUP BY'], ['SELECT hole FROM assays WHERE MAX(gold) > 1', 'HAVING'], ['SELECT hole FROM assays WHERE gold = NULL', 'IS NULL'], ['SELECT hole FROM assays WHERE gold <> NULL', 'IS NOT NULL'], ['SELECT * FROM holes JOIN assays', 'ON'], ['SELECT hole FROM holes JOIN assays ON assays.hole = holes.hole', 'more than one table'], ['DROP TABLE holes', 'It starts with SELECT'], ['SELECT * FROM holes WHERE hole = \'x', 'never closed'], ['SELECT * FROM holes ORDER BY depth WHERE depth > 1', 'WHERE goes before'], ['SELECT MEDIAN(gold) FROM assays', 'It doesn’t know MEDIAN'], ['', 'Type a question']]) expect(ask(sql), sql).toContain(says);
	expect(ask('SELECT * FROM holes WHERE hole = ‘ML-01’')).toBe('fine');  // a phone's curly quotes
	expect(Query.run('UPDATE holes SET depth = depth + 1 WHERE year = 2026', Samples.drill.tables)).toMatchObject({ changed: 3, all: false }); expect(Query.run('DELETE FROM assays', Samples.drill.tables)).toMatchObject({ changed: 21, all: true, rows: [] }); expect(Query.run('INSERT INTO holes (hole) VALUES (\'X\'), (\'Y\')', Samples.drill.tables).rows.length).toBe(8);
	expect(JSON.stringify(Samples)).toBe(before);
});

test('every ready-made question runs, and fits a phone', () => { for (const { id, sql, data, how } of Words.RECIPES) { expect(() => Query.run(sql, Samples[data].tables), id).not.toThrow(); expect(Math.max(...sql.split('\n').map(line => line.length)), id).toBeLessThan(47); expect(how, id).toMatch(/[.?]$/); } });

test('reading and checking a table', () => {
	expect(Tables.parse('a,b\n1,"x, ""y"""\n\n2,z')).toMatchObject({ heads: ['a', 'b'], rows: [['1', 'x, "y"'], ['2', 'z']], lines: [2, 4] }); expect(Tables.parse('a\tb\n1\t2,5').rows).toEqual([['1', '2,5']]); expect(Tables.parse('a,b\n1,2,3').uneven).toEqual([2]);
	for (const [value, kind] of [['007', 'code'], ['0.5', 'number'], ['1,450', 'number'], ['-3', 'number'], ['<0.005', 'less'], ['2026-01-02', 'date'], ['1/2/2026', 'other date'], ['5-Mar', 'word date'], ['1.2E+05', 'power'], ['3.2 g/t', 'unit'], ['yes', 'yes'], ['QV', 'text'], [' ', 'blank']]) expect(Tables.kind(value), value).toBe(kind);
	const words = text => { const { columns, notes } = Tables.check(Tables.parse(text)); return [...notes, ...columns.flatMap(({ notes }) => notes.map(({ text }) => text))].join(' '); };
	expect(words('gold\tx\n1\t1\n-999\t1\n2\t1')).toContain('-999 looks like a stand-in'); expect(words('gold\tx\n1\t1\n99\t1')).not.toContain('stand-in'); expect(words('rock\tx\nQV\t1\nqv\t2\nQ.V.\t3')).toContain('“QV”, “qv”, “Q.V.”'); expect(words('sample\tx\n1\t1\n1\t2')).toContain('more than once'); expect(words('a\tb\n1\t2\n1\t2')).toContain('an exact copy'); expect(words('d\tx\n03/04/2026\t1\n2026-01-01\t2')).toContain('two ways');
	const tidy = Tables.check(Tables.parse('sample,hole,gold\n1,A,2.5\n2,A,3\n3,B,')); expect(tidy.wrong).toBe(0); expect(tidy.keys).toEqual(['sample']); expect(tidy.columns[2]).toMatchObject({ blanks: 1, low: 2.5, high: 3 });
});

test('checking a drill database', () => {
	const holes = Tables.parse('hole,east,north,depth\nA-01,500,600,100\nA-02,510,600,50'), ask = more => Tables.drill({ holes, ...more }), says = (kind, text) => ask({ [kind]: Tables.parse(text) }).found.map(({ text }) => text).join(' ');
	const good = ask({ surveys: Tables.parse('hole,depth,azimuth,dip\nA-01,0,90,-50\nA-02,0,90,-50'), intervals: Tables.parse('hole,from,to\nA-01,0,40\nA-01,40,100\nA-02,0,50') }); expect(good.found).toEqual([]); expect(good).toMatchObject({ holes: 2, surveys: 2, intervals: 3 });
	const surveys = rows => says('surveys', `hole,depth,azimuth,dip\n${rows}`), intervals = rows => says('intervals', `hole,from,to\n${rows}`); expect(surveys('A-01,0,90,-50\nA-02,0,90,-50\nA-01,60,90,50')).toContain('plus, when most are minus'); expect(surveys('A-01,0,400,-50')).toContain('0 to 360'); expect(surveys('A-01,120,90,-50')).toContain('past the end'); expect(surveys('A-01,0,90,-50\nA-01,10,130,-50')).toContain('turns 25°'); expect(surveys('A-01,5,90,-50')).toContain('needs one at 0');
	expect(intervals('A-01,0,40\nA-01,39,60')).toContain('by 1 m'); expect(intervals('A-01,0,40\nA-01,42,60')).toContain('2 m is missing'); expect(intervals('A-01,40,30')).toContain('from 40 to 30'); expect(intervals('A-1,0,40')).toContain('Is it A-01?'); expect(intervals('A-01,0,40')).toContain('A-02 has no intervals'); expect(Tables.drill({ holes: Tables.parse('name,x\nA,1') }).cannot).toContain('hole and depth');
});

test('matching, comparing and turning', () => {
	const a = Tables.parse('id,x\n1,a\n2,b\n2,c\n03,d'), b = Tables.parse('id,y\n1,a\n2,b\n2,b\n2,b\n3,e'); expect(Tables.match(a, b, 'id')).toMatchObject({ both: ['1', '2'], onlyA: ['03'], onlyB: ['3'], near: [['03', '3']], joined: 1 + 2 * 3, left: 1 + 6 + 1, grows: true });
	const one = Tables.compare(Tables.parse('id,g,h\n1,3.4,x\n2,5,y\n3,1,z'), Tables.parse('id,g,k\n1,3.40,x\n2,6,y\n4,1,z'), 'id'); expect(one).toMatchObject({ added: ['4'], gone: ['3'], changed: [{ id: '2', head: 'g', was: '5', is: '6' }], newColumns: ['k'], lostColumns: ['h'], same: 1 });
	const long = Tables.longer(Tables.parse('s,Au,Cu\n1,2,3\n2,,5'), ['s'], { what: 'e', value: 'v' }); expect(long.rows).toEqual([['1', 'Au', '2'], ['1', 'Cu', '3'], ['2', 'Cu', '5']]); expect(Tables.wider(Tables.parse(Tables.write(long)), 'e', 'v')).toMatchObject({ heads: ['s', 'Au', 'Cu'], rows: [['1', '2', '3'], ['2', '', '5']], clash: [] }); expect(Tables.write({ heads: ['a'], rows: [['x, "y"']] })).toBe('a\n"x, ""y"""');
});

test('CREATE TABLE and dates', () => {
	const { sql, key } = Tables.create(Tables.parse('Hole,From (m),To (m),Au g/t,Order\nA,0,3,1.5,x\nA,3,6,,y'), 'My Assays'); expect(key).toEqual(['hole', 'from_m']); for (const piece of ['CREATE TABLE my_assays (', 'au_g_t  REAL,', 'from_m  REAL NOT NULL', 'order_', 'PRIMARY KEY (hole, from_m)', 'CHECK (to_m > from_m)']) expect(sql).toContain(piece);
	expect(Tables.create(Tables.parse('sample,g\n001,1\n002,2'), 't').sql).toContain('sample  TEXT NOT NULL'); expect(Tables.insert(Tables.parse('a,b\nO’Brien\'s,-999\nx,1'), 't')).toContain("('O’Brien''s', NULL)");
	const read = (text, order) => Tables.dates([text], order).rows[0].date; for (const [text, date] of [['2026-1-5', '2026-01-05'], ['13/02/2026', '2026-02-13'], ['2/13/2026', '2026-02-13'], ['5-Mar-24', '2024-03-05'], ['March 7, 2025', '2025-03-07'], ['45000', '2023-03-15'], ['46086', '2026-03-05'], ['20260503', '2026-05-03'], ['30/02/2026', null], ['12-Mar', null], ['x', null]]) expect(read(text), text).toBe(date);
	expect(Tables.dates(['03/04/2026']).rows[0].options).toEqual(['2026-04-03', '2026-03-04']); expect(read('03/04/2026', 'mdy')).toBe('2026-03-04'); expect(Tables.dates(['03/04/2026', '25/04/2026']).rows[0].date).toBe('2026-04-03'); expect(Tables.dates(['25/04/2026', '04/25/2026']).clash).toBe(true);
});

test('advice, and every word has a meaning and a note, once', () => {
	const safe = { copies: 3, kinds: true, away: true, apart: true, tested: true, days: 1, kept: 90 }; expect(Tables.backup(safe)).toMatchObject({ safe: true, follows: true }); expect(Tables.backup({ ...safe, copies: 1 }).events[0][1]).toBe('It’s all gone'); expect(Tables.backup({ ...safe, apart: false }).safe).toBe(false);
	const choose = more => Tables.pick({ people: 'one', rows: 'small', where: 'here', linked: 'no', value: 'low', ...more }).best; expect(choose({})).toBe('sheet'); expect(choose({ linked: 'yes' })).toBe('file'); expect(choose({ people: 'many', where: 'online', linked: 'yes' })).toBe('server'); expect(choose({ rows: 'big' })).not.toBe('sheet');
	const { TERMS } = Words; expect(TERMS.length).toBeGreaterThan(40); expect(new Set(TERMS.map(({ id }) => id)).size).toBe(TERMS.length); for (const { name, means, note } of TERMS) { expect(means.endsWith('.'), name).toBe(false); expect(note, name).toMatch(/[.?)”]$/); }
});

test('the tools answer', async ({ page }) => {
	const answer = page.locator('#tool-answer'), fill = () => page.getByRole('button', { name: 'Fill in an example' }).click(); await page.goto('./');
	await tool(page, 'sql'); await fill(); await expect(answer).toContainText('5 rows'); await expect(answer).toContainText('12.6'); await type(page, { 'sql-ask': 'SELECT * FROM hole' }); await expect(answer).toContainText('Did you mean holes?'); await type(page, { 'sql-ask': 'DELETE FROM holes' }); await expect(answer).toContainText('it did every row');
	await page.selectOption('#box-sql-data', 'own'); await type(page, { 'sql-a': 'Sample,Au g/t\n01,2\n02,4', 'sql-ask': 'SELECT AVG(au_g_t) FROM a' }); await expect(answer).toContainText('3'); await expect(answer).toContainText('a (sample, au_g_t)');
	await tool(page, 'recipes'); await page.selectOption('#box-recipes-group', 'Join'); await page.selectOption('#box-recipes-one', 'orphan'); await expect(answer).toContainText('ML-06'); await page.getByRole('button', { name: 'Change it, and try it' }).click(); await expect(page.locator('#box-sql-ask')).toHaveValue(/LEFT JOIN surveys/); await expect(answer).toContainText('1 row');
	await tool(page, 'check'); await fill(); await expect(answer).toContainText('stand-in'); await expect(answer).toContainText('0104 (lines 5, 6)'); await tool(page, 'drill'); await fill(); await expect(answer).toContainText('Is it ML-03?'); await expect(answer).toContainText('overlaps');
	await tool(page, 'match'); await fill(); await expect(answer).toContainText('3 in both'); await expect(answer).toContainText('0103 and 103'); await tool(page, 'compare'); await fill(); await expect(answer).toContainText('1 cell changed'); await expect(answer).toContainText('21.6');
	await tool(page, 'shape'); await fill(); await expect(answer).toContainText('8 rows'); await pick(page, 'shape-way', 'wide'); await expect(answer).toContainText('It needs a column called element'); await tool(page, 'create'); await fill(); await expect(answer.locator('textarea').first()).toHaveValue(/PRIMARY KEY \(sample\)/);
	await tool(page, 'dates'); await fill(); await expect(answer).toContainText('2025-12-09'); await expect(answer).toContainText('no such day'); await tool(page, 'backup'); await fill(); await expect(answer).toContainText('It follows 3-2-1'); await tool(page, 'pick'); await fill(); await expect(answer).toContainText('A drill hole system'); await tool(page, 'terms'); await type(page, { 'terms-find': 'orphan' }); await expect(answer).toContainText('isn’t there');
});
