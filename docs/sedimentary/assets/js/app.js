(function () {
	const { say, whole } = Draw;

	// The lessons, the problems and the tabs are the shared part of every guide: learn.js. ToolParts is in learn-parts.js
	const learn = Learn({ key: 'sedimentary-guide' }), { el, start, number, box, pasteBox, pills, result, problem, showTool } = learn;
	const { typed, figure, pair, note, table, select, example, unread, UNREAD } = ToolParts(learn);
	const small = name => name[0].toLowerCase() + name.slice(1);
	const curve = (rule, from, to, count = 80) => Array.from({ length: count + 1 }, (_, i) => { const x = from + (to - from) * i / count; return [x, rule(x)]; });
	const SIEVED = '1, 2\n0.5, 18\n0.25, 50\n0.125, 24\n0.0625, 5\npan, 1';

	const TOOLS = {
		where: { name: 'Depositional environment', about: 'Pick what you see, and it lines up the places that fit.', fields: () => Object.entries(Sediments.ASK).map(([id, [name, options]]) => select(`where-${id}`, name, options)).concat(example('where', { 'where-grain': 'sand', 'where-sign': 'graded', 'where-life': 'none', 'where-colour': 'grey' })),
			answer() {
				const picked = Object.fromEntries(Object.keys(Sediments.ASK).map(id => [id, typed(`where-${id}`)]));
				if (!Object.values(picked).some(Boolean)) return problem('Pick at least one. Two or three that agree are much better.');
				const all = Sediments.finder(picked), [{ place, off }] = all;
				return [result(place.name, place.clue, off.length ? `One thing doesn’t fit well: ${off.map(small).join(', ')}.` : place.why), figure({ bars: { label: 'How well each fits', unit: '%', most: 100, rows: all.slice(0, 5).map(({ place: { name }, share }, i) => ({ name, value: Math.round(share), look: i ? 'fill-soft' : 'fill-main' })) } }), figure({ beds: { beds: place.beds, label: place.name } }), note('This is what one would usually look like. Judge a stack of beds, not one, and check how they change going up.')];
			} },

		signs: { name: 'Sedimentary structures', about: 'What a mark means, and which way was up.', fields: () => [select('sign', 'Mark', Sediments.SIGNS.map(({ id, name }) => [id, name]), 'cross')],
			answer() {
				const one = Sediments.SIGNS.find(({ id }) => id === typed('sign', 'cross'));
				return [result(one.name, `${one.look}.`, one.means), figure({ sign: { kind: one.id } }), table(null, [['Which way was up', one.up === 'No.' ? 'It can’t tell you' : one.up], ['Where', one.where]])];
			} },

		burrows: { name: 'Trace fossils', about: 'What made it, and where that usually happens.', fields: () => [select('burrow', 'Burrow', Sediments.BURROWS.map(({ id, name }) => [id, name]), 'skolithos')],
			answer() {
				const one = Sediments.BURROWS.find(({ id }) => id === typed('burrow', 'skolithos')), zone = Sediments.ZONES[one.zone];
				return [result(one.name, `${one.look}.`, `${one.made}.`), figure({ burrow: { kind: one.id } }), table(null, [['Usual place', zone.where], ['Its group', `${zone.name}: ${small(zone.what)}`]]), el('h3', { textContent: 'The groups' }), table(null, Object.values(Sediments.ZONES).map(({ name, what, where }) => [name, `${what}. ${where}`])), note('Go by the whole mix. Many burrows turn up outside their usual place, and storms move sand and animals into deeper water.')];
			} },

		sieve: { name: 'Grain size analysis', about: 'How coarse and how even a sand is, from what each sieve caught.', fields: () => [pasteBox('sieve', 'Sieve size in mm, then weight caught, one to a line', SIEVED), example('sieve', { sieve: SIEVED })],
			answer() {
				const lines = typed('sieve').split('\n').map(line => line.trim()).filter(Boolean);
				if (!lines.length) return problem('Type each sieve’s size and what it caught. Put “pan” for what went through them all.');
				const rows = lines.map(line => { const [size, weight] = line.split(/[\s,;\t]+/); return [/^pan$/i.test(size) ? 0 : Number(size), Number(weight)]; }), bad = rows.findIndex(([size, weight]) => !Number.isFinite(size) || !Number.isFinite(weight) || size < 0 || weight < 0);
				if (bad >= 0) return problem(`Line ${bad + 1} can’t be read: “${lines[bad]}”. It should look like 0.25, 50.`);
				if (rows.filter(([size]) => size > 0).length < 3) return problem('Three sieves or more, please.');
				if (new Set(rows.map(([size]) => size)).size !== rows.length) return problem('Two lines have the same sieve.');
				const got = Grains.sieved(rows);
				if (!(got.total > 0)) return problem('Nothing was caught.');
				if (!Number.isFinite(got.lean) || !(got.spread > 0)) return problem('It’s nearly all on one sieve, so this can’t say how even it is. Use sieves closer together.');
				const mean = Grains.size(got.mean), points = got.points;
				return [result(`${Grains.named(mean).name}, ${small(got.sorted)}`, `The average is ${say(mean, 2)} mm, or phi ${say(got.mean, 3)}.`, `Its sizes: ${got.leans}.`), figure({ graph: { label: 'How much is coarser than each size', x: { from: Math.floor(points[0][0]) - 1, to: Math.ceil(points.at(-1)[0]), name: 'phi: coarse to fine' }, y: { from: 0, to: 100, name: '% coarser' }, lines: [{ points }], dots: [{ x: got.at[50], y: 50, name: 'half', side: 'right' }] } }), table(null, [['Middle grain', `${say(Grains.size(got.at[50]), 2)} mm`], ['Spread (sorting)', `${say(got.spread, 2)} phi`], ['Lean (skewness)', say(got.lean, 2)], ['Finer than the last sieve', `${say(got.pan, 2)}%`]]), ...(got.pan > 5 ? [note('More than 5% went through every sieve, so the fine end is partly a guess.')] : []), ...(points[0][1] > 16 ? [note('A lot was caught on the biggest sieve, so the coarse end is partly a guess.')] : [])];
			} },

		flow: { name: 'Ripples and dunes', about: 'What water would do to a sandy bed.', fields: () => [pair(box('flow-grain', 'Sand, mm', '0.3'), box('flow-speed', 'Water, m/s', '0.7')), example('flow', { 'flow-grain': '0.3', 'flow-speed': '0.7' })],
			answer() {
				const [grain, speed] = ['flow-grain', 'flow-speed'].map(number), NAMES = { still: 'Nothing moves', lower: 'A flat bed, with grains rolling', ripples: 'Ripples', dunes: 'Dunes', flat: 'A flat bed, at high speed', antidunes: 'Waves that build upstream' }, LEAVES = { still: 'Mud can settle.', lower: 'Faint flat layers of coarse sand.', ripples: 'Small cross-layers, under 3 cm high.', dunes: 'Cross-beds.', flat: 'Thin flat layers, with faint streaks along the flow.', antidunes: 'Low-angle layers. They’re rarely kept.' };
				if (unread(['flow-grain', 'flow-speed'])) return problem(UNREAD);
				if (grain === null || speed === null) return problem('Type the grain size and how fast the water is.');
				if (!(grain >= 0.06 && grain <= 2)) return problem('This is for sand: 0.06 to 2 mm.');
				if (!(speed >= 0 && speed <= 5)) return problem('Use a speed from 0 to 5 m/s.');
				const kind = Grains.bed(grain, speed), rows = [], PICTURE = { ripples: 'current', dunes: 'cross', flat: 'flat', lower: 'flat' }[kind];
				for (let at = 0; at <= 2.5; at += 0.01) { const now = Grains.bed(grain, at); if (rows.at(-1)?.[0] !== now) rows.push([now, at]); }
				return [result(NAMES[kind], LEAVES[kind]), ...(PICTURE ? [figure({ sign: { kind: PICTURE, names: false } })] : []), table(['For this sand', 'From about'], rows.map(([one, from]) => [NAMES[one], `${say(from, 2)} m/s`])), note('For water about a third of a metre deep. In deeper water, each change needs more speed. The edges are soft, and real beds take time to catch up with the water.')];
			} },

		burial: { name: 'Burial', about: 'How much pores shrink with depth, and how thick a bed used to be.', fields: () => [select('burial-kind', 'Rock', Grains.BURIED.map(({ id, name }) => [id, name]), 'mud'), pair(box('burial-top', 'Top of it, m down', '1500'), box('burial-bottom', 'Bottom of it, m down', '1600')), example('burial', { 'burial-kind': 'mud', 'burial-top': '1500', 'burial-bottom': '1600' })],
			answer() {
				const [top, bottom] = ['burial-top', 'burial-bottom'].map(number), one = Grains.BURIED.find(({ id }) => id === typed('burial-kind', 'mud'));
				if (unread(['burial-top', 'burial-bottom'])) return problem(UNREAD);
				if (top === null || bottom === null) return problem('Type how deep its top and bottom are, in metres.');
				if (!(top >= 0 && bottom > top && bottom <= 10000)) return problem('The bottom has to be deeper than the top, and no more than 10,000 m.');
				const now = Grains.pores(one, (top + bottom) / 2000), was = Grains.fresh(one, top / 1000, bottom / 1000) * 1000, solid = Grains.solid(one, top / 1000, bottom / 1000) * 1000;
				return [result(`${say(was)} m thick when fresh`, `It’s ${say(bottom - top)} m now, with about ${say(now * 100, 2)}% pores.`), figure({ graph: { label: 'Pores against depth', x: { from: 0, to: Math.max(3, Math.ceil(bottom / 1000) + 0.5), name: 'km down' }, y: { from: 0, to: 80, name: 'pores, %' }, lines: [{ points: curve(x => 100 * Grains.pores(one, x), 0, Math.max(3, Math.ceil(bottom / 1000) + 0.5)) }], dots: [{ x: (top + bottom) / 2000, y: now * 100 }] } }), table(null, [['Solid grains only', `${say(solid)} m`], ['Water squeezed out', `${say(was - (bottom - top))} m of bed`], ['Pores at the surface', `${whole(one.first * 100)}%`]]), note('These are averages, for rock that’s as deep now as it ever was. If some has worn off the top since, it was buried deeper, so use the greatest depth.')];
			} },

		drying: { name: 'Evaporites', about: 'How much sea water it takes to make a salt bed.', fields: () => [select('drying-kind', 'Bed', Grains.DRYING.map(({ id, name }) => [id, name]), 'salt'), pair(box('drying-metres', 'How thick, m', '200'), box('drying-deep', 'The sea was, m deep', '100')), example('drying', { 'drying-kind': 'salt', 'drying-metres': '200', 'drying-deep': '100' })],
			answer() {
				const [metres, deep] = ['drying-metres', 'drying-deep'].map(number), one = Grains.DRYING.find(({ id }) => id === typed('drying-kind', 'salt'));
				if (unread(['drying-metres', 'drying-deep'])) return problem(UNREAD);
				if (metres === null || deep === null) return problem('Type how thick the bed is, and how deep the sea was.');
				if (!(metres > 0 && deep > 0)) return problem('They both have to be above zero.');
				const refills = Grains.refills(metres, one.id, deep), water = metres / one.metres;
				return [result(`${say(refills)} times over`, `That’s how many seas ${say(deep)} m deep it takes.`, `In all, a column of sea water ${say(water)} km high dried up here.`), table(['From 1,000 m of sea water', 'Thickness'], Grains.DRYING.map(({ name, from, metres: thick }) => [`${name}, once ${from}% is left`, `${say(thick)} m`])), note('It doesn’t mean the sea dried right up each time. More likely it stayed very salty, with new sea water always leaking in.')];
			} },
	};

	start(TOOLS);
})();
