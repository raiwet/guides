// The Web Development Guide's tests. The answers to match are the W3C's own examples, WCAG's, and sums by hand
import { test, expect } from './.site/tests/kit/common.mjs';
import { load, guideTests, tool, type, pick } from './.site/tests/kit/guide.mjs';

const DOCS = '../docs/web-development';
const made = await load(['web', 'facts', 'figures', 'practice', 'explorers', 'lessons'], 'Web, Facts, Figures, Practice, Explorers, Lessons', DOCS), { Web, Facts } = made;
const TOOLS = ['play', 'translate', 'errors', 'regex', 'html', 'head', 'tags', 'winner', 'box', 'layout', 'contrast', 'colours', 'fluid', 'json', 'url', 'load', 'csp', 'cron', 'git', 'codes', 'ready', 'terms'];
guideTests({ name: 'Web Development Guide', docs: DOCS, made, tools: TOOLS, examples: TOOLS.filter(name => !['translate', 'tags', 'ready', 'terms'].includes(name)) });
const same = value => JSON.parse(JSON.stringify(value));

test('selectors score as in the W3C’s examples', () => {
	for (const [selector, score] of [['*', [0, 0, 0]], ['LI', [0, 0, 1]], ['UL LI', [0, 0, 2]], ['UL OL+LI', [0, 0, 3]], ['H1 + *[REL=up]', [0, 1, 1]], ['UL OL LI.red', [0, 1, 3]], ['LI.red.level', [0, 2, 1]], ['#x34y', [1, 0, 0]], ['#s12:not(FOO)', [1, 0, 1]], ['.foo :is(.bar, #baz)', [1, 1, 0]], [':is(em, #foo)', [1, 0, 0]], ['.qux:where(em, #foo#bar#baz)', [0, 1, 0]], [':nth-child(even of li, .item)', [0, 2, 0]], [':not(em, strong#foo)', [1, 0, 1]], ['a:hover::before', [0, 1, 2]]]) expect(same(Web.weigh(selector)), selector).toEqual(score);
	expect(() => Web.weigh('p $')).toThrow(/can’t read/);
});

test('colours, contrast and sizes', () => {
	expect(Web.contrast([0, 0, 0], [255, 255, 255])).toBeCloseTo(21, 6); expect(Web.contrast(Web.colour('#767676'), Web.colour('white'))).toBeCloseTo(4.54, 2); expect(Web.contrast(Web.colour('#777'), [255, 255, 255])).toBeCloseTo(4.48, 2);
	expect(same(Web.toHsl(Web.colour('rebeccapurple')))).toEqual([270, 50, 40]); expect(Web.hex(Web.fromHsl(270, 50, 40))).toBe('#663399'); expect(same(Web.colour('hsl(120, 100%, 25%)'))).toEqual([0, 128, 0]); expect(same(Web.colour('rgb(1 2 3 / 50%)'))).toEqual([1, 2, 3]); expect(Web.colour('blurple')).toBeNull();
	for (const [words, back] of [['#e67', '#fff'], ['#888', '#17181c'], ['#ff0', '#fff'], ['#123', '#000']]) expect(Web.contrast(Web.readable(Web.colour(words), Web.colour(back)), Web.colour(back)), words).toBeGreaterThanOrEqual(4.5);
	expect(same(Web.box({ width: 200, padding: 20, border: 5, margin: 10 }))).toEqual({ content: 200, seen: 250, room: 270 }); expect(Web.box({ width: 200, padding: 20, border: 5, sizing: 'border-box' }).content).toBe(150);
	const grows = Web.fluid({ low: 16, high: 24, narrow: 320, wide: 1280 }); expect(grows.css).toBe('clamp(1rem, 0.8333rem + 0.8333vw, 1.5rem)'); expect(grows.at(800)).toBeCloseTo(20, 9); expect(grows.at(100)).toBe(16); expect(grows.at(5000)).toBe(24);
});

test('patterns are explained, and bad ones are named', () => {
	expect(same(Web.explain('^\\d{4}-x?$').pieces.map(({ means }) => means))).toEqual(['the start', 'a digit: exactly 4', '“-”', '“x”, one or none', 'the end']); expect(Web.explain('(a)(?<b>c)(?:d)').groups).toBe(2); expect(Web.explain('(a+)+').risky).toBe(true); expect(Web.explain('(?:,\\d{3})*').risky).toBe(false);
	for (const [pattern, says] of [['(a', /\( with no \)/], ['a)', /\) with no \(/], ['[a', /\[ with no \]/], ['*a', /something before/], ['a**', /Two repeats/], ['a{3,1}', /backward/]]) { expect(() => Web.explain(pattern), pattern).toThrow(says); expect(() => new RegExp(pattern), pattern).toThrow(); }
	for (const pattern of ['\\bML-\\d+\\b', '[^\\s)]+?', '(?<=\\$)\\d+', 'a{2,}|b{,3}', '\\u0041', '[\\]a-z-]', '(\\w)\\1', '\\p{L}+']) { new RegExp(pattern); expect(Web.explain(pattern).pieces.map(({ text }) => text).join(''), pattern).toBe(pattern); }
});

test('HTML and JSON are checked', () => {
	const says = html => { const { wrong, better } = Web.checkHtml(html); return [...wrong, ...better].map(({ line, text }) => `${line} ${text}`).join('\n'); };
	expect(says('<ul>\n<li><a href="/x/"><b>x</b></a></li>\n<li>y\n</ul>\n<label for="n">N</label><input id="n"><br>\n<label>M <select><option>1<option>2</select></label><img src="a" alt="" width="1" height="2"><button aria-label="Close"><svg><path d=""/></svg></button><!-- <b> -->')).toBe('');
	for (const [html, wanted] of [['<p>a <b>c</p>', /1 <b> isn’t closed/], ['<div>', /never closed/], ['</p>', /isn’t open/], ['<img src="a">', /no alt/], ['<input>', /no label/], ['<a href="/"></a>', /no words/], ['<p id="a"></p>\n<p id="a"></p>', /2 id="a" was already used on line 1/], ['<h1>a</h1><h3>b</h3>', /h1 to h3/], ['<p><ul></ul></p>', /can’t go inside <p>/], ['<div/>', /doesn’t close itself/], ['<li>a</li>', /inside <ul>/], ['<button><a href="/">x</a></button>', /can’t go inside a link/], ['<b onclick="x()">a</b>', /addEventListener/], ['<a href="/x>y</a>', /quote/], ['<html><body><p>x</p></body></html>', /DOCTYPE[\s\S]*lang[\s\S]*title[\s\S]*viewport/]]) expect(says(html), html).toMatch(wanted);
	for (const good of ['{"a":[1,-2.5e3,{"b":null}],"c":"\\u00e9\\n"}', '[]', '"x"', ' true ', '{"__proto__":1}']) expect(JSON.stringify(Web.checkJson(good).value)).toBe(JSON.stringify(JSON.parse(good)));
	for (const [bad, line, column, why] of [['{"a": 1,}', 1, 8, /comma before/], ['[1, 2', 1, 6, /too soon/], ['{a: 1}', 1, 2, /double quotes/], ['{“a”: 1}', 1, 2, /curly/], ['[01]', 1, 2, /start with a 0/], ['[True]', 1, 2, /small letters/], ['{"a": 1\n "b": 2}', 2, 2, /comma here/], ['["x\ny"]', 1, 2, /isn’t closed/], ['{"a":1}x', 1, 8, /extra/], ['{"a":1,"a":2}', 1, 8, /twice/], ['{} // hi', 1, 4, /comments/]]) { expect(() => JSON.parse(bad === '{"a":1,"a":2}' ? 'x' : bad)).toThrow(); expect(Web.checkJson(bad).wrong, bad).toMatchObject({ line, column, why: expect.stringMatching(why) }); }
});

test('addresses, timetables and policies', () => {
	expect(same(Web.address('https://raiwet.ca/playlists/?p=2026&q=a%20b#top'))).toEqual({ scheme: 'https', user: '', host: 'raiwet.ca', port: '', path: '/playlists/', asks: [['p', '2026'], ['q', 'a b']], hash: 'top' }); expect(Web.address('hello')).toBeNull();
	for (const page of ['/projects/', '/guides/weather/index.html', '/a/b/c']) for (const link of ['x.js', '../resume/', '/c/', './', '../', '../../a.png', '#top', 'https://a.example/']) { const real = new URL(link, `https://raiwet.ca${page}`); expect(Web.follow(page, link), `${page} ${link}`).toBe(link.startsWith('https') ? link : real.pathname + real.hash); }
	const next = (text, from, many = 3) => Web.cron(text).next(from, many).map(time => new Date(time).toISOString().slice(0, 16)), noon = Date.UTC(2026, 11, 25, 20);
	expect(next('17 6 * * 1-5', noon)).toEqual(['2026-12-28T06:17', '2026-12-29T06:17', '2026-12-30T06:17']); expect(next('0 0 29 2 *', noon, 2)).toEqual(['2028-02-29T00:00', '2032-02-29T00:00']); expect(next('*/20 23 * * *', noon)).toEqual(['2026-12-25T23:00', '2026-12-25T23:20', '2026-12-25T23:40']); expect(next('0 12 1 * MON', noon)).toEqual(['2026-12-28T12:00', '2027-01-01T12:00', '2027-01-04T12:00']);
	expect(Web.cron('17 6 * * 1-5').words).toBe('at 06:17, from Monday to Friday'); expect(() => Web.cron('61 * * * *')).toThrow(/0 to 59/); expect(() => Web.cron('* * *')).toThrow(/five parts/);
	expect(Web.policy("default-src 'none'; script-src 'self'; base-uri 'none'; form-action 'none'").warn.length).toBe(0); expect(Web.policy("script-src 'self' 'unsafe-inline'").warn.length).toBeGreaterThan(2); expect(Web.policy('hello there')).toBeNull();
});

test('a loop that never ends is stopped, and nothing else is changed', () => {
	const stop = (code, args = []) => { let turns = 0; return new Function('turn', ...args, Web.guard(code))(() => { if (++turns > 1000) throw new Error('stopped'); }); };
	for (const forever of ['while (true) {}', 'for (;;) {}', 'let i = 0; while (i < 5) i;', 'do { } while (1)', 'for (let i = 0; i < 5;) {}']) expect(() => stop(forever), forever).toThrow('stopped');
	expect(stop('let t = 0; for (let i = 0, a = [1, 2]; i < a.length; i++) t += a[i]; let n = 3; while (n > 0) n--; do { t++; } while (t < 10); for (const x of [1, 2]) t += x; return t + n;')).toBe(13);
	for (const plain of ['const s = "while (1)"; // for (;;)', 'const r = /while (x)/g;', '`for (;;) ${1}`', 'thing.while(2)']) expect(Web.guard(plain)).toBe(plain); expect(Web.guard('while (a)\n{\n}').split('\n').length).toBe(3);
});

test('the lists hold together, and the code in them runs', () => {
	const { SAME, ERRORS, CODES, TAGS, GIT, READY, TERMS, KEEPS } = Facts; for (const all of [SAME, ERRORS, CODES, TAGS, GIT, READY, TERMS, KEEPS]) expect(new Set(all.map(({ id }) => id)).size).toBe(all.length);
	expect(TERMS.length).toBeGreaterThan(75); for (const { name, means, note } of TERMS) { expect(means, name).not.toMatch(/\.$/); expect(note, name).toMatch(/[.?)”]$/); }
	for (const one of ERRORS) expect(ERRORS.find(({ test }) => test.test(one.said)).id, one.said).toBe(one.id);
	for (const { name, code } of SAME.filter(({ code }) => !code.startsWith('<'))) new Function(`return async () => { ${code}\n }`);  // it can be read
	const run = name => new Function('all', 'a', 'b', `return ${SAME.find(one => one.name.startsWith(name)).code}`); expect(run('SUM')([1, 2, 3])).toBe(6); expect(run('AVERAGE')([1, 2, 3])).toBe(2); expect(run('COUNTIF')([4, 6, 7])).toBe(2); expect(run('SORT')([10, 9, 1])).toEqual([1, 9, 10]); expect(run('UNIQUE')([1, 1, 2])).toEqual([1, 2]); expect(run('MAX')([3, 8, 1])).toBe(8);
});

test('on a phone, code runs in a frame of its own', async ({ page }) => {
	await page.goto('./'); await tool(page, 'play'); const frame = page.frameLocator('.play-page'), answer = page.locator('#tool-answer'), write = async (file, words) => { await pick(page, 'play-file', file); await page.fill(`#box-play-${file}`, words); };
	await page.getByRole('button', { name: 'Fill in an example' }).click(); await expect(answer).toContainText('It ran'); await frame.locator('#like').click(); await frame.locator('#like').click(); await expect(frame.locator('#like')).toHaveText('Liked: 2');
	await write('js', 'say([1, "a", { b: 2 }]);\nconst x = await wait(10);\nsay(typeof x);\nlocalStorage.setItem("a", 1); say(localStorage.getItem("a"));'); await expect(answer).toContainText('[1, "a", { b: 2 }]'); await expect(answer).toContainText('It ran');
	await write('js', 'say(1);\n\nnope();'); await expect(answer).toContainText(/(nope is not defined|Can't find variable: nope) \(JavaScript, line 3\)/); await expect(answer).toContainText('There’s nothing by that name here');
	await write('js', 'while (true) {}'); await expect(answer).toContainText('a million times', { timeout: 15000 });
	await write('js', 'try { say(parent.document.title); } catch (e) { say("shut out"); }'); await expect(answer).toContainText('shut out');
	await write('html', '<p>Hi</p><b id="mine">there</b>'); await expect(frame.locator('#mine')).toHaveText('there'); await page.getByText('Take it away').click(); await page.getByRole('button', { name: 'Show it' }).click(); await expect(page.locator('.takeaway textarea')).toHaveValue(/^<!DOCTYPE html>[\s\S]*id="mine"[\s\S]*<\/html>$/);
	for (const start of ['data', 'numbers', 'feet', 'packing', 'days', 'grid', 'scheme']) { await page.selectOption('#box-play-start', start); await expect(answer.locator('.result'), start).toHaveText('It ran'); await expect(answer.locator('.play-error'), start).toHaveCount(0); } await expect(page.getByRole('button', { name: 'Put back what I had' })).toBeVisible();
});

test('it can’t reach the internet from the frame', async ({ browser }) => {
	const page = await browser.newPage(), sent = []; page.on('requestfinished', request => { if (!/localhost|127\.0\.0\.1|^data:|^blob:|^about:/.test(request.url())) sent.push(request.url()); }); await page.goto(test.info().project.use.baseURL); await tool(page, 'play'); await pick(page, 'play-file', 'js');
	await page.fill('#box-play-js', 'fetch("https://example.com/").catch(() => say("refused"));\nconst p = new Image(); p.src = "https://example.com/a.png";'); await expect(page.locator('#tool-answer')).toContainText('refused'); await expect(page.locator('#tool-answer')).toContainText('can’t reach the internet'); expect(sent).toEqual([]); await page.close();
});

test('on a phone, the tools answer', async ({ page }) => {
	const answer = page.locator('#tool-answer'), fill = () => page.getByRole('button', { name: 'Fill in an example' }).click(), says = words => expect(answer).toContainText(words); await page.goto('./');
	await tool(page, 'translate'); await says('for (const song of songs)'); await type(page, { 'translate-find': 'sumif' }); await says('isn’t here'); await type(page, { 'translate-find': 'countif' }); await says('all.filter'); await tool(page, 'errors'); await fill(); await says('A name it doesn’t know'); await says('app.js, on line 42');
	await tool(page, 'regex'); await fill(); await says('Found 2 times'); await expect(answer.locator('textarea')).toHaveValue(/from 42 to 45, and .* from 45\.5 to 48/); await type(page, { 'regex-pattern': '(a+' }); await says('( with no )'); await type(page, { 'regex-pattern': '(a+)+$', 'regex-text': `${'a'.repeat(40)}!` }); await says(/taking forever|gave up/); await type(page, { 'regex-pattern': '/A/i' }); await says('Found 40 times'); await expect(answer.locator('mark')).toHaveCount(40); await type(page, { 'regex-text': '<b>a</b>' }); await expect(answer.locator('b')).toHaveCount(0);
	await tool(page, 'html'); await fill(); await says('to fix'); await says('has no alt'); await tool(page, 'head'); await fill(); await expect(answer.locator('textarea')).toHaveValue(/og:image/); await type(page, { 'head-title': 'A "b" <c>' }); await expect(answer.locator('textarea')).toHaveValue(/<title>A &quot;b&quot; &lt;c&gt;<\/title>/); await tool(page, 'tags'); await type(page, { 'tags-find': 'pop-up' }); await says('<dialog>');
	await tool(page, 'winner'); await fill(); await says('#first wins'); await tool(page, 'box'); await fill(); await says('344 px wide'); await pick(page, 'box-sizing', 'border-box'); await says('300 px wide'); await tool(page, 'layout'); await fill(); await expect(answer.locator('textarea')).toHaveValue(/grid-column: 1 \/ -1/); await pick(page, 'layout-way', 'flex'); await expect(answer.locator('textarea')).toHaveValue(/display: flex/);
	await tool(page, 'contrast'); await fill(); await says('Only for big text'); await says('The nearest that passes'); await tool(page, 'colours'); await fill(); await says('hsl(15 58% 40%)'); await tool(page, 'fluid'); await fill(); await expect(answer.locator('textarea')).toHaveValue(/clamp\(1\.75rem/); await tool(page, 'json'); await fill(); await says('It’s good'); await type(page, { 'json-text': '{\n"a": 1,\n}' }); await says('Line 2, letter 7');
	await tool(page, 'url'); await fill(); await says('utm_source is only for tracking'); await says('https://raiwet.ca/resume/'); await type(page, { 'url-one': 'https://raiwet.ca.login.example/x' }); await expect(answer.locator('.result')).toHaveText('login.example'); await type(page, { 'url-one': 'https://www.saskatoon.co.uk/' }); await expect(answer.locator('.result')).toHaveText('saskatoon.co.uk'); await tool(page, 'load'); await fill(); await says('About 2.1 s'); await tool(page, 'csp'); await fill(); await says('https://script.google.com'); await says('no base-uri');
	await tool(page, 'cron'); await fill(); await says('At 12:17, from Monday to Friday'); await says('06:17'); await pick(page, 'cron-zone', 'sask'); await says('12:17'); await tool(page, 'git'); await fill(); await expect(answer.locator('textarea')).toHaveValue(/git revert/); await tool(page, 'codes'); await fill(); await says('503: Service Unavailable'); await tool(page, 'ready'); await says('0 of 13'); await page.locator('.ready-row').first().click(); await says('1 of 13'); await tool(page, 'terms'); await type(page, { 'terms-find': 'cors' }); await says('which other sites can read');
});
