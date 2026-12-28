// The Mineral Prospectivity Mapping Guide's tests. The models are checked against scikit-learn's and SciPy's answers (make-prospectivity.py)
import fs from 'node:fs';
import { test, expect } from './.site/tests/kit/common.mjs';
import { load, guideTests, tool, type } from './.site/tests/kit/guide.mjs';

const DOCS = '../docs/prospectivity';
const made = await load(['cases', 'models', 'algorithms', 'learning'].map(name => `../../../assets/js/${name}`).concat(['places', 'belt', 'belief', 'facts', 'figures', 'practice', 'explorers', 'lessons']), 'Places, Models, Algorithms, Belt, Belief, Facts, Figures, Practice, Explorers, Lessons', DOCS), { Models, Belt, Belief, Facts, Places, Lessons, Explorers } = made;
const TOOLS = ['choose', 'train', 'scores', 'matrix', 'cutoff', 'tied', 'fuzzy', 'chance', 'pairs', 'belief', 'rating', 'critic', 'sources', 'cases', 'terms'];
guideTests({ name: 'Mineral Prospectivity Mapping Guide', docs: DOCS, made, tools: TOOLS, examples: TOOLS.filter(name => name !== 'cases') });

const TRUE = JSON.parse(fs.readFileSync('files/prospectivity.json', 'utf8')), { rows, labels } = TRUE, { KINDS } = Models;
const near = (list, other, by) => list.forEach((value, i) => expect(Math.abs(value - other[i]), String(i)).toBeLessThan(by));

test('logistic regression and the scores match scikit-learn’s', () => {
	const model = KINDS.logistic(rows, labels), scores = rows.map(model), one = Models.confusion(scores, labels);
	near([model.base, ...model.weights], [TRUE.logistic.base, ...TRUE.logistic.weights], 1e-5); near(scores, TRUE.logistic.scores, 1e-6);
	near([Models.auc(scores, labels), Models.averagePrecision(scores, labels), Models.brier(scores, labels), one.recall, one.precision, one.f1, one.kappa], [TRUE.auc, TRUE.ap, TRUE.brier, TRUE.recall, TRUE.precision, TRUE.f1, TRUE.kappa], 1e-6);
	near([Models.auc(TRUE.tied.scores, labels), Models.averagePrecision(TRUE.tied.scores, labels)], [TRUE.tied.auc, TRUE.tied.ap], 1e-9);  // with ties
});

test('trees, vectors, groups and components match scikit-learn’s', () => {
	const grown = rows.map(KINDS.tree(rows, labels, { deep: 3, least: 3 }));  // two splits can be equally good, so a couple of rows may differ
	expect(grown.filter((value, i) => Math.abs(value - TRUE.tree[i]) > 1e-9).length).toBeLessThan(3); expect(Models.brier(grown, labels)).toBeCloseTo(Models.brier(TRUE.tree, labels), 9);
	const vectors = KINDS.vectors(rows, labels, { cost: 1, reach: 0.2, turns: 300 }); near(rows.map(vectors.margin), TRUE.vectors, 0.02);
	const parts = Models.components(TRUE.wine); near(parts.map(({ share }) => share), TRUE.components.share, 1e-9); near(parts[0].loads.map(Math.abs), TRUE.components.loads, 1e-9);
	expect(Models.groups(TRUE.wine).loose).toBeCloseTo(TRUE.groups, 4);
	expect(Models.independent(TRUE.chi.counts).square).toBeCloseTo(TRUE.chi.square, 9);
});

test('forests, boosting and networks learn a pattern that straight lines can’t', () => {
	const random = Models.dice(1), all = Array.from({ length: 200 }, () => [random() * 2 - 1, random() * 2 - 1]), goals = all.map(([a, b]) => Number(a * b > 0)), fresh = Array.from({ length: 200 }, () => [random() * 2 - 1, random() * 2 - 1]), truth = fresh.map(([a, b]) => Number(a * b > 0));
	const score = (kind, settings) => Models.auc(fresh.map(KINDS[kind](all, goals, settings)), truth);
	for (const [kind, settings] of [['forest'], ['boosted', { deep: 3 }], ['vectors', { cost: 5, reach: 1 }], ['network', { nodes: 8, turns: 900 }], ['neighbours']]) expect(score(kind, settings), kind).toBeGreaterThan(0.93);
	expect(score('logistic')).toBeLessThan(0.65);
});

test('the small sums are right', () => {
	const { fuzzy, member, weights, verdict, real } = Models;
	expect(member(3, 8, 1)).toBeCloseTo(5 / 7); expect(member(0, 8, 1)).toBe(1); expect(member(9, 8, 1)).toBe(0);
	expect(fuzzy.and([0.75, 0.5])).toBe(0.5); expect(fuzzy.product([0.75, 0.5])).toBeCloseTo(0.375); expect(fuzzy.sum([0.75, 0.5])).toBeCloseTo(0.875); expect(fuzzy.gamma([0.75, 0.5], 0.7)).toBeCloseTo(0.679, 3);  // An, Moon and Rencz's example, as in Bonham-Carter (1994)
	const one = weights({ cells: 1000, found: 10, on: 100, hit: 5 }); expect(one.plus).toBeCloseTo(Math.log(0.5 / (95 / 990))); expect(one.minus).toBeCloseTo(Math.log(0.5 / (895 / 990)));
	expect(verdict({ hit: 12, miss: 3, alarm: 28, clear: 957 })).toMatchObject({ recall: 0.8, precision: 0.3 });
	expect(real(0.9, 0.5, 0.001)).toBeCloseTo(9 / (999 + 9)); expect(real(0.3, 0.3, 0.3)).toBeCloseTo(0.3);
	expect(Models.auc([0.9, 0.8, 0.3, 0.1], [1, 0, 1, 0])).toBe(0.75); expect(Models.caught([4, 3, 2, 1], [1, 0, 1, 0], 0.25)).toBe(0.5);
});

test('Shapley values add up to the score', () => {
	const { model, rows } = Belt.run({}), row = rows[0], { base, parts } = Models.shares(model, row, rows.slice(26, 46));
	expect(base + parts.reduce((a, b) => a + b, 0)).toBeCloseTo(model(row), 9);
	const line = ([a, b, c]) => 2 * a - b, fair = Models.shares(line, [1, 1, 1], [[0, 0, 0]]); near(fair.parts, [2, -1, 0], 1e-9);
});

// The lessons say these in words, so if the belt changes and one fails, fix the words
test('the belt shows what the lessons say it does', () => {
	const { CELLS, FOUND, HIDDEN, FEATURES, run, tested, fresh } = Belt, left = settings => { const { scores, labels } = fresh(run(settings).scores); return Models.auc(scores, labels); };
	expect([CELLS.length, FOUND.length, HIDDEN.length]).toEqual([1200, 26, 18]);
	expect(Math.abs(tested({ how: 'strips' }).auc - tested({ kind: 'logistic', how: 'strips' }).auc), 'a forest and logistic regression are about the same').toBeLessThan(0.05);
	const place = { layers: ['east', 'north'] }; expect(tested(place).auc).toBeGreaterThan(0.8); expect(tested({ ...place, how: 'strips' }).auc).toBeLessThan(tested(place).auc - 0.05); expect(left(place), 'worse than a coin toss').toBeLessThan(0.45);
	expect(left({})).toBeGreaterThan(0.8); expect(left({ layers: [...FEATURES, 'road'] })).toBeLessThan(left({}));
	const deep = { kind: 'tree', settings: { deep: 10, least: 1 }, how: 'strips' }; expect(tested(deep).auc).toBeLessThan(tested({ ...deep, settings: { deep: 1, least: 1 } }).auc - 0.08);
	for (const from of ['clear', 'road']) expect(tested({ from }).auc, 'easier “no”s look better').toBeGreaterThan(tested({}).auc + 0.02);
	const shale = made.Explorers.shapley.show({ what: 'fooled' }).words; expect(shale).toMatch(/biggest push is from <b>Arsenic/);
});

test('what’s looked up is complete', () => {
	expect(new Set(Facts.TERMS.map(({ name }) => name)).size).toBe(Facts.TERMS.length);
	for (const { name, needs, good, bad, use } of Facts.METHODS) for (const part of [needs, good, bad, use]) expect(part, name).toBeTruthy();
	expect(Facts.RATINGS.map(({ id }) => id)).toEqual(['1', '2', '3', '4', '5', '6', 'U', 'U-2', 'U-3']);
	for (const [set, id] of [[{ known: 3, layers: 5 }, 'fuzzy'], [{ known: 15, layers: 5 }, 'weights'], [{ known: 60, layers: 8 }, 'forest'], [{ known: 60, layers: 8, explain: true }, 'logistic'], [{ known: 900, layers: 8, images: true }, 'images'], [{ known: 30, layers: 8, images: true }, 'forest']]) expect(Facts.suggest(set).pick, JSON.stringify(set)).toBe(id);
	expect(Places.all.length).toBeGreaterThan(15);
	const text = JSON.stringify(Lessons.LIST); for (const [, name] of text.matchAll(/\/guides\/([\w-]+)\//g)) expect(fs.existsSync(`../docs/${name}/index.html`), name).toBe(true);
});

test('the trainer learns from a pasted table, and says what’s wrong with a bad one', async ({ page }) => {
	const answer = page.locator('#tool-answer'), table = rows => ['Name,Hole,Good,Noise,Ore', ...rows].join('\n'), random = Models.dice(8), list = Array.from({ length: 60 }, (_, i) => { const ore = Number(i % 3 === 0); return `S${i},H${i % 6},${(ore * 3 + random() * 2).toFixed(2)},${random().toFixed(2)},${ore}`; });
	await page.goto('./'); await tool(page, 'train');
	await type(page, { 'train-rows': table([...list, 'Rich,H9,4.5,0.5,', 'Poor,H9,0.4,0.5,']) });
	for (const kind of ['forest', 'logistic', 'boosted', 'vectors', 'network', 'tree', 'neighbours', 'bayes', 'discriminant', 'scattered', 'adaboost']) { await page.selectOption('#box-train-kind', kind); await expect(answer.locator('.result'), kind).toContainText('held-out areas'); expect(Number((await answer.locator('.result').textContent()).match(/AUC ([\d.]+)/)[1]), kind).toBeGreaterThan(0.9); await expect(answer.locator('table').last().locator('tbody tr').first(), kind).toContainText('Rich'); }
	await page.selectOption('#box-train-kind', 'all'); await expect(answer.locator('.result')).toContainText('within luck of the best'); await expect(answer.locator('table').first().locator('tbody tr')).toHaveCount(11); await expect(answer.locator('table').last().locator('tbody tr').first()).toContainText('Rich');
	for (const [text, words] of [['', 'Paste a table'], ['1,2,3\n4,5,6', 'headings'], ['Rock,Gold,Ore\nshale,2,1', 'isn’t a number'], ['A,B,Ore\n1,2,1\n2,3,0', 'at least 5'], ['A,B,Ore\n1,2,maybe', 'should be 1, 0 or blank'], ['A,B,Ore\n1\n1,2,1', 'Row 2']]) { await type(page, { 'train-rows': text }); await expect(answer, text).toContainText(words); }
});

test('the other tools answer', async ({ page }) => {
	const answer = page.locator('#tool-answer'); await page.goto('./');
	await tool(page, 'chance'); await type(page, { 'chance-score': '90', 'chance-taught': '50', 'chance-area': '10,000', 'chance-size': '1', 'chance-known': '10', 'chance-times': '1' }); await expect(answer).toContainText('1 in 110');
	await tool(page, 'matrix'); await type(page, { 'matrix-hit': '12', 'matrix-miss': '3', 'matrix-alarm': '28', 'matrix-clear': '957' }); await expect(answer).toContainText('Recall 80%, precision 30%');
	await tool(page, 'scores'); await type(page, { 'scores-rows': '0.9 1\n0.8 1\n0.7 0\n0.6 1\n0.2 0\n0.1 0' }); await expect(answer).toContainText('AUC 0.889'); await type(page, { 'scores-rows': 'high 1' }); await expect(answer).toContainText('Line 1');
	await tool(page, 'cutoff'); await type(page, { 'cutoff-deposits': '0.2 0.4 0.5 0.9 1.1 1.8 2.5 7', 'cutoff-ground': '1, 100\n2, 200\n5, 500\n10, 1000' }); await expect(answer.locator('.result')).toContainText('Within 2');
	await page.click('#tool-fields .example'); await expect(answer.locator('.result')).toContainText('Within 0.5');  // 6 km has a higher contrast, but only because no deposit’s left outside it
	await tool(page, 'pairs'); await type(page, { 'pairs-names': 'A, B, C' }); await type(page, { 'pairs-0-1': '2', 'pairs-0-2': '4', 'pairs-1-2': '2' }); await expect(answer.locator('.result')).toContainText('A: 57.1%'); await expect(answer).toContainText('Consistency ratio 0.00'); await type(page, { 'pairs-0-2': '1/5' }); await expect(answer).toContainText('don’t agree'); await type(page, { 'pairs-0-2': '40' }); await expect(answer).toContainText('from 1/9 to 9');
	await tool(page, 'belief'); await type(page, { 'belief-rows': 'Near, 100, 8\nFar, 900, 2' }); await expect(answer.locator('.result')).toContainText('Most belief: Near'); await type(page, { 'belief-rows': 'Near, 100\nFar, 900, 2' }); await expect(answer).toContainText('Line 1');
	await tool(page, 'critic'); await page.selectOption('#box-critic-test', 'bad'); await expect(answer).toContainText('Don’t spend money');
	await tool(page, 'terms'); await type(page, { 'terms-find': 'shap' }); await expect(answer).toContainText('Shapley');
});

test('weights from pairs and belief from counts are right', () => {
	// Consistent answers give their own proportions back, and Saaty's own rule gives the ratio for the rest
	near(Belief.pairs([[1, 2, 6], [1 / 2, 1, 3], [1 / 6, 1 / 3, 1]]).weights, [0.6, 0.3, 0.1], 1e-9); expect(Belief.pairs([[1, 2, 6], [1 / 2, 1, 3], [1 / 6, 1 / 3, 1]]).ratio).toBeCloseTo(0); expect(Belief.pairs([[1, 5, 1 / 5], [1 / 5, 1, 5], [5, 1 / 5, 1]]).ratio).toBeGreaterThan(1);
	const { weights, ratio } = Belief.pairs([[1, 3, 5], [1 / 3, 1, 3], [1 / 5, 1 / 3, 1]]); near(weights, [0.637, 0.258, 0.105], 1e-3); expect(ratio).toBeCloseTo(0.033, 2);  // a textbook example
	// By hand: near has 8 of 10 deposits on 100 of 1,000 squares
	const [close, far] = Belief.bands([[100, 8], [900, 2]]), pro = [0.08 / (2 / 900), (2 / 900) / 0.08], con = [0.2 / ((990 - 92) / 990), 0.8 / ((990 - 898) / 990)]; expect(close.belief).toBeCloseTo(pro[0] / (pro[0] + pro[1])); expect(far.disbelief).toBeCloseTo(con[1] / (con[0] + con[1]));
	for (const band of Belief.bands([[50, 3], [300, 4], [500, 1], [200, 0]])) { expect(band.belief + band.disbelief + band.unsure).toBeCloseTo(1); expect(band.plausible).toBeCloseTo(band.belief + band.unsure); }
});

test('the algorithms do on the belt what the lessons say', () => {
	const words = (name, values) => Explorers[name].show(values).words;
	const spread = Number(words('versus', { kind: 'forest' }).match(/within ([\d.]+) of each other/)[1]); expect(spread).toBeLessThan(0.12);
	const [, ground, found, more] = words('unnamed', { count: 5 }).match(/<b>(\d+)% of the ground<\/b>, and has (\d+) of the 26 known deposits. It also has (\d+) of the 18/); expect(Number(ground)).toBeLessThan(20); expect(Number(found)).toBeGreaterThan(14); expect(Number(more)).toBeGreaterThan(8);
	const like = Number(words('alone', { what: 'like' }).match(/AUC is <b>([\d.]+)/)[1]), odd = Number(words('alone', { what: 'odd' }).match(/AUC is <b>([\d.]+)/)[1]); expect(like).toBeGreaterThan(0.78); expect(odd).toBeGreaterThan(0.55); expect(odd).toBeLessThan(like);
	const best = kind => [0, 1, 2, 3, 4].map(at => Number(words('dials', { kind, at }).match(/and <b>([\d.]+)<\/b> on strips/)[1])); expect(Math.max(...best('forest').slice(1)) - Math.min(...best('forest').slice(1)), 'a forest hardly cares').toBeLessThan(0.06); expect(Math.max(...best('vectors')) - Math.min(...best('vectors')), 'a support vector machine does').toBeGreaterThan(0.08);
	expect(Lessons.LIST.length).toBeGreaterThan(45);
});
