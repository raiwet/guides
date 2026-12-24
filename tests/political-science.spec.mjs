// The Political Science Guide's tests
import { test, expect } from './.site/tests/kit/common.mjs';
import { load, guideTests, tool, type, pick } from './.site/tests/kit/guide.mjs';

const DOCS = '../docs/political-science';
const made = await load(['votes', 'ideas', 'figures', 'practice', 'explorers', 'lessons'], 'Votes, Ideas, Figures, Practice, Explorers, Lessons', DOCS), { Votes, Ideas } = made;
const { share, uneven, parties, readBallots, winners, margin, leadMargin, groups, settle, wins, MAPS } = Votes, TOOLS = ['seats', 'ranked', 'coalition', 'poll', 'game'];
guideTests({ name: 'Political Science Guide', docs: DOCS, made, tools: TOOLS, examples: TOOLS });

test('sharing out seats, against worked examples', () => {
	expect(share([100000, 80000, 30000, 20000], 8, 'dhondt')).toEqual([4, 3, 1, 0]);  // the usual textbook one
	expect(share([53000, 24000, 23000], 7, 'sainte')).toEqual([3, 2, 2]); expect(share([53000, 24000, 23000], 7, 'dhondt')).toEqual([4, 2, 1]);
	expect(share([47000, 16000, 15800, 12000, 6100, 3100], 10, 'largest')).toEqual([5, 2, 1, 1, 1, 0]);
	expect(share([50, 46, 4], 10, 'dhondt', 0.05)).toEqual([5, 5, 0]); expect(share([1, 1], 5, 'dhondt', 0.6)).toEqual([0, 0]);
	for (const how of ['dhondt', 'sainte', 'largest']) for (let seats = 1; seats < 60; seats++) expect(share([41, 29, 17, 9, 4], seats, how).reduce((a, b) => a + b), `${how} ${seats}`).toBe(seats);
	expect(uneven([50, 50], [50, 50])).toBe(0); expect(uneven([60, 40], [100, 0])).toBeCloseTo(40, 9); expect(parties([1, 1, 1, 1])).toBeCloseTo(4, 9); expect(parties([5, 0])).toBe(1);
});

test('ranked ballots', () => {
	// Tennessee's capital: the usual example. Each way picks a different town
	const { ballots, names } = readBallots('42: Memphis > Nashville > Chattanooga > Knoxville\n26: Nashville > Chattanooga > Knoxville > Memphis\n15 Chattanooga, Knoxville, Nashville, Memphis\n17: Knoxville > Chattanooga > Nashville > Memphis'), made = winners(ballots, names);
	expect(made).toMatchObject({ most: ['Memphis'], ranked: ['Knoxville'], points: ['Nashville'], pairs: ['Nashville'], runoff: ['Nashville'] }); expect(made.borda).toEqual({ Memphis: 126, Nashville: 194, Chattanooga: 173, Knoxville: 107 });
	const circle = readBallots('1: A > B > C\n1: B > C > A\n1: C > A > B'); expect(winners(circle.ballots, circle.names)).toMatchObject({ pairs: [], ranked: ['A', 'B', 'C'] });
	const short = readBallots('6: A\n5: B > C\n4: C > B'); expect(winners(short.ballots, short.names)).toMatchObject({ most: ['A'], ranked: ['B'], pairs: ['B'] });
	for (const words of ['', 'A > B', '5:', '5: A > A', '1: A > B > C > D > E > F > G > H > I']) expect(readBallots(words).problem, words).toBeTruthy();
});

test('by hand: polls, power, games and districts', () => {
	expect(100 * margin(0.5, 1000)).toBeCloseTo(3.099, 3); expect(100 * leadMargin(0.5, 0.5, 1000)).toBeCloseTo(6.198, 3); expect(margin(0.5, 4000) * 2).toBeCloseTo(margin(0.5, 1000), 12);
	expect(groups([48, 47, 5]).power.map(value => value.toFixed(3))).toEqual(['0.333', '0.333', '0.333']); expect(groups([51, 49]).power).toEqual([1, 0]);
	expect(groups([4, 3, 2, 1]).power).toEqual([5 / 12, 3 / 12, 3 / 12, 1 / 12]);  // needs 6 of 10: the textbook answer
	expect(groups([169, 144, 22, 7, 1])).toMatchObject({ need: 172 }); expect(groups([169, 144, 22, 7, 1]).least.length).toBe(4);
	const { prisoner, stag, chicken, sides } = Ideas.GAMES;
	expect(settle(prisoner[1])).toEqual({ stable: [[1, 1]], one: 1, two: 1 }); expect(settle(stag[1]).stable).toEqual([[0, 0], [1, 1]]); expect(settle(chicken[1])).toEqual({ stable: [[0, 1], [1, 0]], one: null, two: null }); expect(settle(sides[1]).stable).toEqual([[0, 0], [1, 1]]); expect(settle([[[1, -1], [-1, 1]], [[-1, 1], [1, -1]]]).stable).toEqual([]);
	expect(['fair', 'sweep', 'upset'].map(wins)).toEqual([2, 0, 3]);
	for (const [name, rows] of Object.entries(MAPS)) {  // five districts of five, each in one piece
		const cells = rows.flatMap((row, y) => [...row].map((id, x) => ({ id, x, y })));
		for (const id of 'ABCDE') { const all = cells.filter(cell => cell.id === id), seen = [all[0]]; for (const at of seen) for (const next of all) if (!seen.includes(next) && Math.abs(at.x - next.x) + Math.abs(at.y - next.y) === 1) seen.push(next); expect(seen.length, `${name} ${id}`).toBe(5); }
	}
});

test('the tools give the right answers, and say what’s wrong', async ({ page }) => {
	await page.goto('./');
	const result = page.locator('#tool-answer .result').first(), answer = page.locator('#tool-answer');
	await tool(page, 'seats');
	await type(page, { 'seats-votes': 'A 100,000\nB: 80000\nC 30000\nD 20000', 'seats-many': 8 }); await expect(result).toHaveText('Nobody has a majority'); await expect(answer).toContainText('A43.5%433'); await type(page, { 'seats-floor': 20 }); await expect(answer).toContainText('elected nobody'); await type(page, { 'seats-votes': 'A' }); await expect(answer).toContainText('Line 1 needs');
	await tool(page, 'ranked');
	await type(page, { 'ranked-ballots': '42: Ana > Ben > Cy\n35: Cy > Ben > Ana\n23: Ben > Cy > Ana' }); await expect(result).toHaveText('It depends how you count'); await expect(answer).toContainText('Instant runoffCy'); await expect(answer).toContainText('one on oneBen'); await type(page, { 'ranked-ballots': '9: A > B\n1: B > A' }); await expect(result).toHaveText('A wins every way');
	await tool(page, 'coalition');
	await type(page, { 'coalition-seats': 'Red 48\nBlue 47\nGreen 5' }); await expect(result).toHaveText('3 ways to a majority'); await expect(answer).toContainText('Green5%33%'); await type(page, { 'coalition-seats': 'Red 60\nBlue 40' }); await expect(result).toHaveText('Red can govern alone'); await type(page, { 'coalition-seats': 'Red 4.5' }); await expect(answer).toContainText('whole numbers');
	await tool(page, 'poll');
	await type(page, { 'poll-people': 1000, 'poll-one': 38, 'poll-two': 35 }); await expect(result).toHaveText('It’s too close to say'); await type(page, { 'poll-two': 20 }); await expect(result).toHaveText('The lead is likely real'); await type(page, { 'poll-two': 80 }); await expect(answer).toContainText('can’t add');
	await tool(page, 'game');
	await expect(result).toHaveText('One place to end up'); await expect(answer).toContainText('That’s the trap'); await page.selectOption('#box-game-kind', 'own'); await expect(answer).toContainText('all four'); await type(page, { 'game-a': '1, -1', 'game-b': '-1, 1', 'game-c': '-1, 1', 'game-d': '1, -1' }); await expect(result).toHaveText('It never settles');
});
