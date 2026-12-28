// The Machine Learning Guide's tests. Its algorithms are checked against scikit-learn's and SciPy's answers (make-machine-learning.py). The shared models.js is checked in
// prospectivity.spec.mjs
import fs from 'node:fs';
import { test, expect } from './.site/tests/kit/common.mjs';
import { load, guideTests, tool, type, pick } from './.site/tests/kit/guide.mjs';

const DOCS = '../docs/machine-learning', SHARED = ['cases', 'models', 'algorithms', 'learning'].map(name => `../../../assets/js/${name}`);
const made = await load([...SHARED, 'places', 'samples', 'facts', 'figures', 'practice', 'explorers', 'lessons'], 'Models, Algorithms, Samples, Facts, Figures, Places, Practice, Explorers, Lessons', DOCS), { Models, Algorithms: A, Samples, Facts, Places, Lessons, Explorers } = made;
const TOOLS = ['compare', 'train', 'lookup', 'choose', 'split', 'weights', 'groups', 'components', 'report', 'errors', 'critic', 'cases', 'terms'];
guideTests({ name: 'Machine Learning Guide', docs: DOCS, made, tools: TOOLS, examples: TOOLS.filter(name => name !== 'cases') });

const TRUE = JSON.parse(fs.readFileSync('files/machine-learning.json', 'utf8')), { rows, labels, wines, kinds, people, goals, near: spots, even } = TRUE;
const near = (list, other, by) => { expect(list.length).toBe(other.length); list.forEach((value, i) => expect(Math.abs(value - other[i]), String(i)).toBeLessThan(by)); };

test('predicting numbers matches scikit-learn’s', () => {
	const plain = A.linear(people, goals); near([plain.base, ...plain.weights], [TRUE.linear.base, ...TRUE.linear.weights], 1e-6); near(A.linear(people, goals, { calm: 10 }).weights, TRUE.ridge, 1e-6);
	near(A.lasso(people, goals, { calm: 5, turns: 5000 }).weights, TRUE.lasso, 1e-5); expect(A.lasso(people, goals, { calm: 5 }).weights.filter(weight => weight === 0).length).toBe(TRUE.lasso.filter(weight => weight === 0).length);
	const kriged = A.gaussian(even.slice(0, 60), goals.slice(0, 60), { reach: 1.5, tall: 40, noise: 20 }), all = even.slice(60, 80).map(kriged); near(all.map(({ value }) => value), TRUE.gaussian.value, 1e-6); near(all.map(({ unsure }) => unsure), TRUE.gaussian.unsure, 1e-6);
	near(people.map(A.climb(people, goals, { count: 40, deep: 2 })), TRUE.climb, 0.5);
	const { mae, rmse, r2 } = A.errors(TRUE.errors.guesses, goals); near([mae, rmse, r2], [TRUE.errors.mae, TRUE.errors.rmse, TRUE.errors.r2], 1e-9);
});

test('naming kinds matches scikit-learn’s', () => {
	const bayes = A.bayes(wines, kinds), plane = A.discriminant(wines, kinds), several = A.multinomial(wines, kinds, { turns: 5000 }); wines.forEach((row, i) => { near(Object.values(bayes(row)), TRUE.bayes[i], 1e-5); near(Object.values(plane(row)), TRUE.discriminant[i], 1e-5); near(Object.values(several(row)), TRUE.multinomial[i], 1e-3); });
	const turns = A.adaboost(rows, labels, { count: 15 }); near(turns.says.slice(0, 5).map(({ say }) => say), TRUE.adaboost.says.slice(0, 5), 1e-6); expect(rows.filter((row, i) => (turns(row) >= 0.5) === Boolean(labels[i])).length / rows.length).toBeGreaterThan(TRUE.adaboost.right - 0.02);
	near(rows.map(Models.KINDS.vectors(rows, labels, { kernel: 'line', turns: 400 }).margin), TRUE.line, 0.1); near(rows.map(Models.KINDS.vectors(rows, labels, { kernel: 'curve', reach: 0.2, turns: 400 }).margin), TRUE.curve, 0.1);
	const { accuracy, f1, kappa } = A.sorted(TRUE.sorted.guess, kinds); near([accuracy, f1, kappa], [TRUE.sorted.accuracy, TRUE.sorted.f1, TRUE.sorted.kappa], 1e-9);
});

test('finding groups matches scikit-learn’s and SciPy’s', () => {
	const { own } = A.density(spots, { reach: 0.8, least: 5 }), pairs = new Set(own.map((group, i) => `${group} ${TRUE.density[i]}`)); expect(own.filter(group => group < 0).length).toBe(TRUE.density.filter(group => group < 0).length); expect(pairs.size).toBe(new Set(TRUE.density).size);
	for (const how of ['ward', 'single', 'complete', 'average']) near(A.hierarchy(spots.slice(0, 40), { how }).steps.map(([, , apart]) => apart), TRUE.joins[how], 1e-6);
	const clouds = A.mixture(spots, { count: 3, turns: 2000 }); expect(Math.abs(clouds.fit - TRUE.mixture.fit)).toBeLessThan(0.02); expect(Math.abs(clouds.bic - TRUE.mixture.bic)).toBeLessThan(8);
	const { cut } = A.hierarchy(spots.slice(0, 40)); expect(new Set(cut(4)).size).toBe(4); expect(new Set(cut(1)).size).toBe(1);
	const odd = A.isolation([...spots, [9, -9, 9, -9]]); expect(odd([9, -9, 9, -9])).toBeGreaterThan(Math.max(...spots.map(odd)));
	const { wide, tiles } = A.organize(spots), far = (a, b) => a.reduce((sum, value, i) => sum + (value - b[i]) ** 2, 0), beside = [], apart = []; tiles.forEach((tile, i) => tiles.forEach((other, j) => { if (j <= i) return; const gap = Math.abs(i % wide - j % wide) + Math.abs(Math.floor(i / wide) - Math.floor(j / wide)); (gap === 1 ? beside : apart).push(far(tile, other)); })); expect(Models.mean(beside)).toBeLessThan(Models.mean(apart) / 3);
});

test('by hand: impurity, weights, filters, softmax and steps downhill', () => {
	expect(A.gini([10, 0])).toBe(0); expect(A.gini([5, 5])).toBe(0.5); expect(A.gini([2, 8])).toBeCloseTo(0.32); expect(A.entropy([5, 5])).toBe(1); expect(A.entropy([10, 0])).toBe(0); expect(A.entropy([4, 4, 4])).toBeCloseTo(Math.log2(3));
	expect(A.split([10, 0], [0, 10])).toMatchObject({ gini: { gain: 0.5 }, entropy: { gain: 1 } }); expect(A.split([5, 5], [5, 5]).gini.gain).toBeCloseTo(0);
	expect(A.counts([12, 32, 4])).toBe(13 * 32 + 33 * 4); expect(A.slides({ size: 224, filter: 7, step: 2, edge: 3 })).toBe(112); expect(A.slides({ size: 28, filter: 5 })).toBe(24);
	near(A.softmax([0, Math.log(3)]), [0.25, 0.75], 1e-12); near(A.descend(x => 2 * x, 1, { rate: 0.25, turns: 2 }), [1, 0.5, 0.25], 1e-12);
	const line = A.curve([0, 1, 2, 3], [1, 3, 5, 7], 1); expect(line(1.5)).toBeCloseTo(4); const bend = A.curve([0, 1, 2, 3, 4], [0, 1, 4, 9, 16], 2); expect(bend(2.5)).toBeCloseTo(6.25);
});

// The lessons say these in words, so if the made-up data changes and one fails, fix the words
test('the samples show what the lessons say they do', () => {
	const score = (make, id) => { const { rows, labels } = Samples.pattern(id), model = make(rows, labels), { rows: fresh, labels: truth } = Samples.fresh(id); return fresh.filter((row, i) => (model(row) >= 0.5) === Boolean(truth[i])).length / fresh.length; }, { KINDS } = Models, yes = make => (rows, labels) => { const model = make(rows, labels); return row => model(row)[1]; };
	expect(score(KINDS.logistic, 'line')).toBeGreaterThan(0.9); for (const id of ['ring', 'corners']) { expect(score(KINDS.logistic, id), id).toBeLessThan(0.6); expect(score(yes(A.discriminant), id), id).toBeLessThan(0.6); for (const kind of ['forest', 'boosted', 'vectors', 'neighbours']) expect(score(KINDS[kind], id), `${kind} ${id}`).toBeGreaterThan(0.88); }
	expect(score(yes(A.bayes), 'ring')).toBeGreaterThan(0.88); expect(score(yes(A.bayes), 'corners')).toBeLessThan(0.6); expect(score(A.adaboost, 'corners')).toBeLessThan(0.65); expect(score(A.adaboost, 'moons')).toBeGreaterThan(0.93);
	const mixed = ['logistic', 'forest', 'vectors', 'network'].map(kind => score(KINDS[kind], 'muddle')); expect(Math.max(...mixed) - Math.min(...mixed), 'nothing clever helps').toBeLessThan(0.05);
	const words = (name, values) => Explorers[name].show(values).words, numbers = text => [...text.matchAll(/(\d+)%/g)].map(([, value]) => Number(value));
	for (const kind of ['neighbours', 'forest', 'tree', 'logistic']) { const [now, other] = numbers(words('near_copy', { how: 'random', kind })); expect(now, `${kind}: random metres look better`).toBeGreaterThan(other + 5); }
	expect(words('crowded', { crowd: 'curved', reach: 0.18 })).toContain('2 groups'); expect(words('crowded', { crowd: 'curved', reach: 0.18 })).toContain('One group’s one curve'); expect(words('clouds', { crowd: 'rounds', count: 3 })).toContain('this is the best number');
	expect(words('odd', { cut: 0.6 })).toContain('include the two off the trend'); expect(words('joined', { how: 'ward', count: 3 })).toMatch(/9\d%|100%/); expect(words('versus', { pattern: 'muddle' })).not.toContain('<b>1 of the 10');
	expect(words('missed', { kind: 'mean' })).toMatch(/R² is <b>(−0\.\d+|0\.0\d)/); expect(Number(words('missed', { kind: 'forest' }).match(/R² is <b>(0\.\d+)/)[1])).toBeGreaterThan(0.2); expect(words('downhill', { rate: 0.95, start: 2.5 })).toMatch(/too big|never settles/); expect(words('downhill', { rate: 0.15, start: 2 })).toContain('shallower valley'); expect(words('downhill', { rate: 0.15, start: -2 })).toContain('deepest valley');
});

test('what’s looked up is complete', () => {
	expect(new Set(Facts.TERMS.map(({ name }) => name)).size).toBe(Facts.TERMS.length); expect(Facts.TERMS.length).toBeGreaterThan(100); expect(new Set(Facts.ALGORITHMS.map(({ id }) => id)).size).toBe(Facts.ALGORITHMS.length);
	for (const { id, family, ...rest } of Facts.ALGORITHMS) { expect(Facts.FAMILIES[family], id).toBeTruthy(); for (const [name, part] of Object.entries(rest)) if (name !== 'scale') expect(part, `${id} ${name}`).toBeTruthy(); }
	for (const rows of [10, 300, 5000]) for (const answer of ['kind', 'number', 'none']) for (const data of ['table', 'pictures', 'text']) for (const explain of [true, false]) { const { pick, then, why } = Facts.suggest({ rows, answer, data, explain }); expect(Facts.algorithm(pick) && Facts.algorithm(then) && why && pick !== then, JSON.stringify({ rows, answer, data, explain })).toBeTruthy(); }
	expect(Places.all.length).toBeGreaterThan(8); const text = JSON.stringify(Lessons.LIST); for (const [, name] of text.matchAll(/\/guides\/([\w-]+)\//g)) expect(fs.existsSync(`../docs/${name}/index.html`), name).toBe(true);
	// The algorithms people asked for each have a lesson
	for (const id of ['forest', 'vectors', 'boosted', 'neighbours', 'tree', 'logistic', 'bayes', 'network', 'kmeans']) expect(Lessons.find(id), id).toBeTruthy();
});

test('the trainer learns kinds and numbers, and says what’s wrong with a bad table', async ({ page }) => {
	const answer = page.locator('#tool-answer'), random = Models.dice(8), list = Array.from({ length: 90 }, (_, i) => { const rock = i % 3; return [`H${i % 6}`, (rock * 4 + random() * 2).toFixed(2), random().toFixed(2), rock]; }), kindTable = ['Hole,Good,Noise,Rock', ...list.map(([hole, good, noise, rock]) => [hole, good, noise, ['shale', 'sand', 'salt'][rock]].join(',')), 'H9,8.9,0.5,', 'H9,0.8,0.5,'].join('\n');
	await page.goto('./'); await tool(page, 'train'); await type(page, { 'train-rows': kindTable });
	for (const kind of ['forest', 'logistic', 'discriminant', 'bayes', 'neighbours', 'vectors', 'boosted', 'scattered', 'adaboost', 'tree', 'network']) { await page.selectOption('#box-train-kind', kind); await expect(answer, kind).toContainText('left out by group'); expect(Number((await answer.locator('.result').first().textContent()).match(/([\d.]+)% right/)[1]), kind).toBeGreaterThan(90); await expect(answer.locator('table').last().locator('tbody tr').first(), kind).toContainText('salt'); }
	await pick(page, 'train-goal', 'number'); await type(page, { 'train-rows': ['Hole,Good,Noise,Density', ...list.map(([hole, good, noise]) => [hole, good, noise, (2 + good * 0.1).toFixed(3)].join(',')), 'H9,5,0.5,'].join('\n') });
	for (const kind of ['forest', 'linear', 'lasso', 'boosted', 'neighbours', 'tree']) { await page.selectOption('#box-train-kind', kind); expect(Number((await answer.textContent()).match(/R² (0\.\d+|1\.00)/)[1]), kind).toBeGreaterThan(0.9); expect(Math.abs(Number(await answer.locator('table').last().locator('tbody tr td, tbody tr th').last().textContent()) - 2.5), kind).toBeLessThan(0.12); }
	await pick(page, 'train-goal', 'kind');
	for (const [text, words] of [['', 'Paste a table'], ['1,2,3\n4,5,6', 'headings'], ['Rock,Gold,Ore\nshale,2,a', 'isn’t a number'], ['A,B,Rock\n1,2,x\n2,3,y', 'at least 10'], [['A,Rock', ...Array(12).fill('1,x')].join('\n'), 'only one kind'], [['A,Rock', ...Array(12).fill('1,x'), '2,y'].join('\n'), 'fewer than 3 rows of “y”']]) { await type(page, { 'train-rows': text }); await expect(answer, text).toContainText(words); }
});

test('the other tools answer', async ({ page }) => {
	const answer = page.locator('#tool-answer'); await page.goto('./');
	await tool(page, 'split'); await type(page, { 'split-a': 10, 'split-b': 0, 'split-d': 0, 'split-e': 10 }); await expect(answer).toContainText('Gini drops by 0.50'); await expect(answer).toContainText('1.00 bits');
	await tool(page, 'weights'); await type(page, { 'weights-sizes': '4, 8, 3' }); await expect(answer).toContainText('67 weights'); await type(page, { 'weights-sizes': '4', 'weights-wide': '', 'weights-filter': '' }); await expect(answer).toContainText('at least two');
	await tool(page, 'report'); await type(page, { 'report-rows': 'yes, 40, 40\nno, 10, 910' }); await expect(answer).toContainText('95% right'); await expect(answer.locator('table').first()).toContainText('80%'); await type(page, { 'report-rows': 'a, 1\nb, 2, 3' }); await expect(answer).toContainText('needs a name and 2 counts');
	await tool(page, 'errors'); await type(page, { 'errors-rows': '1, 2\n2, 2\n3, 3\n4, 3' }); await expect(answer).toContainText('Off by 0.5'); await expect(answer).toContainText('R² 0.60'); await type(page, { 'errors-rows': '1, 2\nx\n3, 4' }); await expect(answer).toContainText('Line 2');
	await tool(page, 'choose'); await type(page, { 'choose-rows': '300' }); await expect(answer.locator('.result')).toContainText('Random forest'); await page.selectOption('#box-choose-data', 'pictures'); await expect(answer.locator('.result')).toContainText('Convolutional');
	await tool(page, 'lookup'); await page.selectOption('#box-lookup-one', 'vectors'); await expect(answer).toContainText('widest gap'); await tool(page, 'groups'); for (const how of ['kmeans', 'hierarchy', 'mixture']) { await page.click('#tool-fields .example'); await page.selectOption('#box-groups-how', how); await expect(answer, how).toContainText(how === 'mixture' ? 'samples' : '5, 5 and 5'); }
	await tool(page, 'critic'); await page.selectOption('#box-critic-test', 'bad'); await expect(answer).toContainText('Don’t rely on it'); await tool(page, 'terms'); await type(page, { 'terms-find': 'shap' }); await expect(answer).toContainText('Shapley');
});
