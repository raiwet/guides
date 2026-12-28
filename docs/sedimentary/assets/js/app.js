(function () {
	const { say, whole } = Draw;

	// The lessons, the problems and the tabs are the shared part of every guide: learn.js. ToolParts is in learn-parts.js
	const learn = Learn({ key: 'sedimentary-guide' }), { el, start, number, box, pasteBox, pills, result, problem, showTool } = learn;
	const { typed, figure, pair, trio, note, table, select, example, unread, UNREAD } = ToolParts(learn);
	const small = name => name[0].toLowerCase() + name.slice(1);
	const curve = (rule, from, to, count = 80) => Array.from({ length: count + 1 }, (_, i) => { const x = from + (to - from) * i / count; return [x, rule(x)]; });
	const readList = text => String(text ?? '').split(/[\s,;]+/).filter(Boolean).map(Number);
	const lasting = seconds => seconds < 90 ? `${say(seconds, 2)} seconds` : seconds < 5400 ? `${say(seconds / 60, 2)} minutes` : seconds < 172800 ? `${say(seconds / 3600, 2)} hours` : seconds < 86400 * 700 ? `${say(seconds / 86400, 2)} days` : `${say(seconds / 86400 / 365.25, 2)} years`;
	const SIEVED = '1, 2\n0.5, 18\n0.25, 50\n0.125, 24\n0.0625, 5\npan, 1';

	// The structure picked: the kind first, then one of that kind. What was picked before there were kinds still opens
	function structure() { const before = Structures.find(typed('sign')), group = typed('sign-group') || before?.group || 'flow', all = Structures.LIST.filter(one => one.group === group), one = all.includes(before) ? before : all[0]; return { group, all, one, id: one.id }; }

	const TOOLS = {
		where: { name: 'Depositional environment', about: 'Pick what you see, and it lines up the places that fit.', fields: () => Object.entries(Sediments.ASK).map(([id, [name, options]]) => select(`where-${id}`, name, options)).concat(example('where', { 'where-grain': 'sand', 'where-sign': 'graded', 'where-life': 'none', 'where-colour': 'grey' })),
			answer() {
				const picked = Object.fromEntries(Object.keys(Sediments.ASK).map(id => [id, typed(`where-${id}`)]));
				if (!Object.values(picked).some(Boolean)) return problem('Pick at least one. Two or three that agree are much better.');
				const all = Sediments.finder(picked), [{ place, off }] = all;
				return [result(place.name, place.clue, off.length ? `One thing doesn’t fit well: ${off.map(small).join(', ')}.` : place.why), figure({ bars: { label: 'How well each fits', unit: '%', most: 100, rows: all.slice(0, 5).map(({ place: { name }, share }, i) => ({ name, value: Math.round(share), look: i ? 'fill-soft' : 'fill-main' })) } }), figure({ beds: { beds: place.beds, label: place.name } }), note('This is what one would usually look like. Judge a stack of beds, not one, and check how they change going up.')];
			} },

		signs: { name: 'Sedimentary structures', about: 'How each forms, which way was up, how it looks in core, and what it’s mistaken for.', fields: () => { const { group, id, all } = structure(); learn.data.typed['sign-group'] = group; learn.data.typed.sign = id; return [select('sign-group', 'Kind', Object.entries(Structures.GROUPS), group, () => showTool('signs')), select('sign', 'Structure', all.map(({ id, name }) => [id, name]), id)]; },
			answer() {
				const { one } = structure(), [trust, why] = Structures.TRUST[one.trust], [other, mine, theirs] = one.like, head = words => el('h3', { textContent: words });
				return [result(one.name, `${one.look}.`, one.means), head('How it forms'), figure({ formation: { kind: one.id } }), ...(Marks.hasPlan(one.id) ? [head('On the surface of the bed'), figure({ surface: { kind: one.id } })] : []),
					head('Which way was up'), figure({ upright: { kind: one.id } }), table(null, [['The clue', one.up || 'None'], ['How far to trust it', `${trust}. ${why}`], ['Watch for', one.limit]]),
					head('In core'), figure({ incore: { kind: one.id } }), note(one.core), head('Mistaken for'), figure({ mixup: { kind: one.id } }), note(`${one.name}: ${small(mine)}. ${Structures.find(other).name}: ${small(theirs)}.`)];
			} },

		identify: { name: 'Identify a structure', about: 'Say what you see, and it lists what it could be, and how to tell.', fields: () => Object.entries(Structures.ASK).map(([id, [name, options]]) => select(`identify-${id}`, name, options)).concat(example('identify', { 'identify-rock': 'mixed', 'identify-at': 'base', 'identify-form': 'bulge' })),
			answer() {
				const picked = Object.fromEntries(Object.keys(Structures.ASK).map(id => [id, typed(`identify-${id}`)]));
				if (!Object.values(picked).some(Boolean)) return problem('Pick at least one. All three are much better.');
				const all = Structures.identify(picked), best = all[0].share, close = all.filter(({ share }) => share > 99.9 || share >= best - 16).slice(0, 5);
				return [result(close.length > 1 ? `${close.length} to choose between` : close[0].one.name, best < 99 && close[0].off.length ? 'Nothing fits all of it. These come closest.' : 'Best fits first.'), ...close.map(({ one, off }) => el('div', { className: 'found-item' }, el('h3', { textContent: one.name }), figure({ piece: { kind: one.id } }), el('p', { textContent: `${one.look}. ${one.means}` }), el('p', { className: 'muted', textContent: `Often mistaken for ${small(Structures.find(one.like[0]).name)}. This one: ${small(one.like[1])}.${off.length ? ` Doesn’t fit: ${off.map(small).join(', ')}.` : ''}` }))), note('A first list, not an answer. Check it on a second face, and see whether what’s around it makes sense with it.')];
			} },

		younging: { name: 'Younging log', about: 'Way-up readings down a hole or along a line, to where the beds turn over.', fields: () => [pasteBox('younging-list', 'Depth, clue, then up or down (the way it gets younger), one to a line', '112, graded, up\n148, pillow, down', 7), example('younging', { 'younging-list': '42, graded, up\n58, load casts, up\n71, cross-beds, up\n96, shells, down\n110, scour, up\n152, graded, down\n167, flames, down\n190, graded, down\n236, pillow lava, up\n251, bubbles, up' })],
			answer() {
				const rows = String(typed('younging-list')).split('\n').map(line => line.trim()).filter(Boolean).map(line => { const parts = line.split(/[,;\t]+/).map(part => part.trim()).filter(Boolean), depth = Number(String(parts[0]).replace(/\s*m$/i, '')), said = parts.at(-1).toLowerCase(), way = /^(up|u)\b/.test(said) ? 'up' : /^(down|d|dn)\b/.test(said) ? 'down' : '', clue = parts.length > 2 ? parts.slice(1, -1).join(' ') : ''; return { line, depth, way, clue, known: Structures.named(clue.replace(/\?/g, '')), isUnsure: line.includes('?') }; });
				if (!rows.length) return problem('Type each reading: how deep, what it was, and whether it gets younger up or down the hole.');
				const bad = rows.findIndex(({ depth, way }) => !Number.isFinite(depth) || !way);
				if (bad >= 0) return problem(`Line ${bad + 1} can’t be read: “${rows[bad].line.slice(0, 40)}”. It should look like 112, graded, up.`);
				if (rows.length > 60) return problem('60 readings at most, please. Do the hole in parts.');
				const readings = rows.map(({ depth, way, clue, known, isUnsure }) => ({ depth, way, name: known?.name ?? (clue || 'No clue given'), weight: Math.max(0, (known ? known.trust : 1) - (isUnsure ? 1 : 0)) })), { runs, flips, doubts } = Structures.younging(readings), at = value => say(value, 5), span = ({ from, to }) => from === to ? `${at(from)} m` : `${at(from)} to ${at(to)} m`;
				if (!runs.length) return problem('None of these can show which way was up. Look for graded beds, scours, loads or cross-beds.');
				return [result(flips.length ? `It turns over ${flips.length === 1 ? 'once' : flips.length === 2 ? 'twice' : `${flips.length} times`}` : `Younger ${runs[0].way} the hole, all the way`, flips.length ? `Expect a fold hinge or a fault between ${flips.map(({ from, to }) => `${at(from)} and ${at(to)} m`).join(', and between ')}.` : 'No sign of a fold or fault that turns the beds over.'), figure({ younglog: { readings, runs } }),
					table(['Stretch', 'Gets younger', 'How sure'], runs.map(run => [span(run), run.way === 'up' ? 'Up the hole' : 'Down the hole', `${run.weight >= 6 ? 'Strong' : run.weight >= 3 ? 'Good' : 'Weak'}: ${run.readings.length} ${run.readings.length === 1 ? 'reading' : 'readings'}`])),
					...(doubts.length ? [note(`Set aside: ${doubts.map(({ depth, name, weight }) => `${small(name)} at ${at(depth)} m${weight ? ', which disagrees with better ones on both sides' : ', which can’t show way-up'}`).join('; ')}. Check ${doubts.length === 1 ? 'it' : 'them'} in the core.`)] : []),
					...(flips.length ? [note('If the beds beyond a flip repeat in reverse order, it’s a fold. If they don’t match, a fault is more likely.')] : []), note('Put a ? on a line to say you weren’t sure of it. A piece put back upside down in its box looks like a flip, so check that first.')];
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

		settling: { name: 'Grain settling', about: 'How fast a grain falls through water or air.', fields: () => [select('settling-what', 'Grain', [['2650', 'Quartz'], ['4650', 'Zircon'], ['5200', 'Magnetite'], ['17000', 'Gold'], ['1300', 'Coal'], ['3520', 'Diamond']]), pair(box('settling-size', 'Size, mm', '0.2'), box('settling-deep', 'How far it falls, m', '50')), select('settling-through', 'Through', [['water', 'Water'], ['air', 'Air']]), example('settling', { 'settling-what': '2650', 'settling-size': '0.2', 'settling-deep': '50', 'settling-through': 'water' })],
			answer() {
				const ids = ['settling-size', 'settling-deep'], [size, deep] = ids.map(number), heavy = Number(typed('settling-what', '2650')), air = typed('settling-through', 'water') === 'air';
				if (unread(ids)) return problem(UNREAD);
				if (size === null || deep === null) return problem('Type how big the grain is, and how far it falls.');
				if (!(size > 0 && size <= 100 && deep > 0 && deep <= 12000)) return problem('Use a size up to 100 mm, and a fall up to 12,000 m.');
				const speed = Sums.settle(size, { heavy, air }), same = heavy === 2650 || air ? null : Sums.equal(size, heavy), push = 1000 * (speed / 0.4) ** 2;
				const pace = speed >= 1 ? `${say(speed, 2)} m a second` : speed >= 0.001 ? `${say(speed * 100, 2)} cm a second` : speed * 86400 >= 1 ? `${say(speed * 86400, 2)} m a day` : `${say(speed * 8640000, 2)} cm a day`;
				return [result(lasting(deep / speed), `To fall ${say(deep)} m, at ${pace}.`), table(null, [['Its size is', Grains.named(size * 0.999).name], ...(same ? [['Falls as fast as quartz of', `${say(same, 2)} mm`]] : []), ...(air ? [] : [['Stays up if the push on the bottom is over', `${say(push, 2)} Pa`]])]), ...(same ? [note('That’s why a placer has small heavy grains among larger light ones.')] : []), ...(size < 0.01 && !air ? [note('Real mud clumps, above all in salt water, so it falls tens to hundreds of times faster than this.')] : []), note(`For natural grains in still ${air ? 'air' : 'water at 20 °C'}. Flakes, like mica${heavy > 9000 ? ' and flat gold' : ''}, fall much slower.`)];
			} },

		moving: { name: 'Sediment transport', about: 'Whether a flow can move a grain, and how it would travel.', fields: () => [box('moving-size', 'Grain, mm', '0.3'), pair(box('moving-speed', 'Water, m/s', '0.8'), box('moving-deep', 'How deep, m', '2')), example('moving', { 'moving-size': '0.3', 'moving-speed': '0.8', 'moving-deep': '2' })],
			answer() {
				const ids = ['moving-size', 'moving-speed', 'moving-deep'], [size, speed, deep] = ids.map(number);
				if (unread(ids)) return problem(UNREAD);
				if ([size, speed, deep].includes(null)) return problem('Type all three.');
				if (!(size >= 0.02 && size <= 500)) return problem('This is for grains from 0.02 to 500 mm.');
				if (!(speed >= 0 && speed <= 10 && deep > 0 && deep <= 200)) return problem('Use a speed up to 10 m/s, and a depth up to 200 m.');
				if (deep < size / 1000 * 5) return problem('The water has to be at least five times deeper than the grain is wide.');
				const need = Sums.moving(size).stress, push = Sums.stressFor(speed, deep, size), least = Sums.speedFor(need, deep, size), rouse = push > 0 ? Sums.rouse(size, push) : Infinity, biggest = (() => { let [low, high] = [0.3, Math.min(500, deep * 200)]; if (Sums.stressFor(speed, deep, low) < Sums.moving(low).stress) return null; for (let i = 0; i < 60; i++) { const at = Math.sqrt(low * high); if (Sums.stressFor(speed, deep, at) >= Sums.moving(at).stress) low = at; else high = at; } return low; })();
				const how = push < need ? 'It stays put' : rouse > 2.5 ? 'It rolls and hops along the bottom' : rouse > 1.2 ? 'About half of it is carried up in the water' : rouse > 0.8 ? 'Most of it is carried up in the water' : 'It washes along with the water';
				return [result(how, push < need ? `It needs about ${say(least, 2)} m/s.` : `It started moving at about ${say(least, 2)} m/s.`), table(null, [['Push on the bottom', `${say(push, 2)} Pa`], ['Push it needs', `${say(need, 2)} Pa`], ...(push >= need ? [['Rouse number', say(rouse, 2)]] : []), ...(biggest ? [['Biggest grain this would move', `${say(biggest, 2)} mm, ${small(Grains.named(biggest).name)}`]] : [])]), ...(size < 0.0625 ? [note('This is for loose silt. Mud that has settled sticks together, and can need several times more.')] : []), note('For a flat bed of one size, in steady water. Dunes, plants and mixed sizes all change it, often by half or more.')];
			} },

		dunes: { name: 'Dune height and depth', about: 'From how thick cross-bed sets are to the dunes and water that made them.', fields: () => [pasteBox('dunes-sets', 'Set thicknesses in cm, one to a line, or with commas', '25, 32, 18, 40, 28', 3), example('dunes', { 'dunes-sets': '25, 32, 18, 40, 28, 35' })],
			answer() {
				const list = readList(typed('dunes-sets'));
				if (!list.length) return problem('Type at least one set thickness, in cm. Ten or more is much better.');
				if (list.some(value => !(value > 0 && value <= 2000))) return problem('Each one should be a number from 0 to 2,000 cm.');
				const mean = list.reduce((a, b) => a + b, 0) / list.length / 100, { tall, short, taller, shallow, deep } = Sums.dunes(mean), metres = value => value < 1 ? `${say(value * 100, 2)} cm` : `${say(value, 2)} m`;
				if (mean < 0.04) return [result('These are ripples', `The sets average ${metres(mean)}. Ripples don’t grow with depth, so they can’t say how deep it was.`)];
				return [result(`Dunes about ${metres(tall)} high`, `In water about ${metres(shallow)} to ${metres(deep)} deep.`), table(null, [['Sets measured', String(list.length)], ['Average set', metres(mean)], ['Dune height, likely range', `${metres(short)} to ${metres(taller)}`]]), figure({ bars: { label: 'What’s left, and what there was', unit: ' m', rows: [{ name: 'Set', value: Number(mean.toPrecision(2)), look: 'fill-second' }, { name: 'Dune', value: Number(tall.toPrecision(2)) }, { name: 'Water, at most', value: Number(deep.toPrecision(2)), look: 'fill-soft' }] } }), ...(list.length < 10 ? [note('Fewer than ten sets can mislead. Measure more if you can.')] : []), ...(tall > 5 ? [note('Dunes this tall in water are rare. Check whether wind made them.')] : []), note('For dunes under water, not wind. Measure whole sets, at their thickest, and skip ones that are cut by something larger.')];
			} },

		currents: { name: 'Paleocurrents', about: 'The average direction, and how much the readings agree.', fields: () => [pasteBox('currents-list', 'Directions in degrees from north, one to a line, or with commas', '265, 280, 290, 255', 4), example('currents', { 'currents-list': '265, 280, 290, 255, 300, 275, 270, 310, 245, 285, 268, 292' })],
			answer() {
				const list = readList(typed('currents-list'));
				if (!list.length) return problem('Type the way each one points, from 0 to 360.');
				if (list.some(value => !(value >= 0 && value <= 360))) return problem('Each one should be a number from 0 to 360.');
				if (list.length < 3) return problem('Three or more, please. Twenty is a good number.');
				const { mean, long, chance, many } = Sums.directions(list), { long: both, mean: twice } = Sums.directions(list.map(at => at * 2 % 360)), isTwo = both > 0.5 && long < 0.5, line = twice / 2, isRandom = chance > 0.05;
				const NAMES = ['north', 'northeast', 'east', 'southeast', 'south', 'southwest', 'west', 'northwest'], named = at => NAMES[Math.round(at / 45) % 8];
				return [isTwo ? result('Two opposite directions', `About ${whole(line)}° and ${whole((line + 180) % 360)}°.`, 'That suggests tides. Don’t average them together.') : isRandom ? result('No clear direction', `The average is ${whole(mean)}°, but readings this scattered could be chance.`) : result(`Toward the ${named(mean)}, ${whole(mean % 360)}°`, `${long > 0.85 ? 'They agree closely.' : long > 0.6 ? 'They agree fairly well.' : 'They’re spread widely.'}`), figure({ rose: { petals: Sums.petals(list, 20), mean: isTwo || isRandom ? undefined : mean } }), table(null, [['Readings', String(many)], ['Agreement, 0 to 1', say(long, 2)], ['Chance it’s random', chance < 0.001 ? 'under 0.1%' : `${say(chance * 100, 2)}%`]]), ...(many < 15 ? [note('Fifteen or more readings, from different beds, make a much safer average.')] : []), note('If the beds now dip more than about 15 to 20°, turn each reading back to flat first. Cross-beds and imbrication are arrows. Grooves are only lines, and could go either way.')];
			} },

		weathering: { name: 'Weathering index', about: 'How much weathering a mudstone or soil shows, from its chemistry.', fields: () => [pair(box('weathering-Al2O3', 'Al₂O₃, %', '18.9'), box('weathering-CaO', 'CaO, %', '1.3')), pair(box('weathering-Na2O', 'Na₂O, %', '1.2'), box('weathering-K2O', 'K₂O, %', '3.7')), box('weathering-P2O5', 'P₂O₅, %, if you have it', '0.16'), example('weathering', { 'weathering-Al2O3': '18.9', 'weathering-CaO': '1.3', 'weathering-Na2O': '1.2', 'weathering-K2O': '3.7', 'weathering-P2O5': '0.16' })],
			answer() {
				const names = ['Al2O3', 'CaO', 'Na2O', 'K2O', 'P2O5'], ids = names.map(name => `weathering-${name}`), values = ids.map(number);
				if (unread(ids)) return problem(UNREAD);
				if (values.slice(0, 4).includes(null)) return problem('Type the first four. They’re in any whole-rock analysis.');
				if (values.some(value => value !== null && !(value >= 0 && value <= 100)) || !(values[0] > 0)) return problem('Each one is a percentage, and Al₂O₃ has to be above zero.');
				const { index, noPotassium, wasLimed } = Sums.weathering(Object.fromEntries(names.map((name, i) => [name, values[i] ?? 0]))), says = index < 60 ? 'Little weathering: cold, dry, or worn down fast' : index < 75 ? 'Moderate weathering, like most shale' : index < 88 ? 'Strong weathering: warm and wet' : 'Extreme weathering: hot, wet and a long time';
				return [result(`CIA ${whole(index)}`, `${says}.`), figure({ bars: { label: 'Chemical index of alteration', most: 100, rows: [{ name: 'Fresh granite', value: 50, look: 'fill-soft' }, { name: 'Average shale', value: 70, look: 'fill-soft' }, { name: 'Yours', value: Math.round(index), look: 'fill-second' }, { name: 'Pure kaolinite', value: 100, look: 'fill-soft' }] } }), table(null, [['Leaving out potassium (CIW)', whole(noPotassium)]]), ...(noPotassium - index > 14 ? [note('It’s much higher without potassium. Some may have been added after burial, which makes the CIA too low.')] : []), ...(wasLimed ? [note('There’s more calcium than sodium, so some is probably in calcite. It’s capped to match the sodium, which is the usual fix.')] : []), ...(values[1] > 10 ? [note('With this much calcium, it’s partly limestone. The index means little here.')] : []), note('It’s for mudstone and soil. In sandstone, sorting changes it as much as weather does. Compare it with what the mud came from: basalt starts near 35 to 45, not 50.')];
			} },

		sandcount: { name: 'Sandstone point count', about: 'From grains counted in a thin section to a name, and where its pores went.', fields: () => [trio(box('sandcount-quartz', 'Quartz', '180'), box('sandcount-feldspar', 'Feldspar', '30'), box('sandcount-rock', 'Rock fragments', '20')), trio(box('sandcount-matrix', 'Clay matrix', '10'), box('sandcount-cement', 'Cement', '25'), box('sandcount-pores', 'Pores', '35')), example('sandcount', { 'sandcount-quartz': '180', 'sandcount-feldspar': '30', 'sandcount-rock': '20', 'sandcount-matrix': '10', 'sandcount-cement': '25', 'sandcount-pores': '35' })],
			answer() {
				const names = ['quartz', 'feldspar', 'rock', 'matrix', 'cement', 'pores'], ids = names.map(name => `sandcount-${name}`), values = ids.map(number);
				if (unread(ids)) return problem(UNREAD);
				if (values.slice(0, 3).includes(null)) return problem('Type how many points were quartz, feldspar and rock fragments. Percentages work too.');
				if (values.some(value => value < 0) || !(values[0] + values[1] + values[2] > 0)) return problem('They can’t be below zero, and some have to be grains.');
				const got = Sums.counted(Object.fromEntries(names.map((name, i) => [name, values[i] ?? 0]))), name = Sediments.sand(got.quartz, got.feldspar, got.rock), WACKE = { 'Quartz arenite': 'Quartz wacke', Subarkose: 'Feldspathic wacke', Arkose: 'Feldspathic wacke', 'Lithic arkose': 'Feldspathic wacke', Sublitharenite: 'Lithic wacke', Litharenite: 'Lithic wacke', 'Feldspathic litharenite': 'Lithic wacke' }, hasRest = values.slice(3).some(value => value > 0), room = got.matrix + got.cement + got.pores, start = 40, gone = got.matrix < 5 && room < start ? (start - room) / (100 - room) * 100 : null, filled = gone === null ? null : got.cement * (100 - gone) / 100;
				return [result(got.isWacke ? WACKE[name] : name, `Quartz ${say(got.quartz, 2)}%, feldspar ${say(got.feldspar, 2)}%, rock fragments ${say(got.rock, 2)}%.`, got.isWacke ? 'Over 15% of it is clay matrix.' : Sediments.SANDS[name]), figure({ triangle: { quartz: got.quartz, feldspar: got.feldspar, rock: got.rock } }), ...(hasRest ? [table(null, [['Matrix, cement, pores', `${say(got.matrix, 2)}, ${say(got.cement, 2)} and ${say(got.pores, 2)}% of the rock`], ['Between the grains', `${say(room, 2)}%`], ...(gone === null ? [] : [['Pores lost to compaction', `about ${say(gone, 2)}% of the fresh sand`], ['Pores lost to cement', `about ${say(filled, 2)}%`]])])] : []), ...(gone === null ? [] : [note(`${gone > filled ? 'Compaction' : 'Cement'} did most of the damage. That takes fresh sand as 40% pores.`)]), ...(got.all < 200 && Number.isInteger(got.all) && got.all !== 100 ? [note('Under 200 points, each share can be off by 5% or more. 300 is usual.')] : []), note('Count chert as rock fragments, as Folk did. The names are his, from 1980.')];
			} },

		ages: { name: 'Detrital zircon ages', about: 'The spread of ages, and the oldest that the sand could be.', fields: () => [pasteBox('ages-list', 'Age and its error (1 sigma), in millions of years, one to a line', '1832, 12\n1825, 15\n2560, 20', 7), example('ages', { 'ages-list': '1812, 14\n1821, 12\n1826, 15\n1838, 11\n1845, 13\n1852, 16\n1871, 12\n1904, 15\n2510, 18\n2545, 20\n2561, 17\n2580, 19\n2702, 22' })],
			answer() {
				const lines = String(typed('ages-list')).split('\n').map(line => line.trim()).filter(Boolean), rows = lines.map(line => line.split(/[\s,;±]+/).filter(Boolean).map(Number)), bad = rows.findIndex(([age, error]) => !(age > 0 && age < 4600 && error > 0));
				if (!lines.length) return problem('Type each grain’s age and error, like 1832, 12.');
				if (bad >= 0) return problem(`Line ${bad + 1} can’t be read: “${lines[bad].slice(0, 40)}”. It should look like 1832, 12.`);
				if (rows.length < 3) return problem('Three grains or more, please. Labs usually date 100 or so.');
				const oldest = Math.max(...rows.map(([age]) => age)), newest = Math.min(...rows.map(([age]) => age)), room = Math.max(50, (oldest - newest) * 0.12), from = Math.max(0, newest - room), to = Math.min(4600, oldest + room), points = Sums.density(rows, from, to, 200), top = Math.max(...points.map(([, y]) => y)), peaks = points.filter(([, y], i) => i && i < points.length - 1 && y > points[i - 1][1] && y >= points[i + 1][1] && y > top * 0.08).map(([x]) => x), young = Sums.youngest(rows), [single, error] = young.single;
				return [young.age ? result(`No older than about ${say(young.age, 4)} million years`, `From the youngest ${young.many} that agree, give or take ${say(2 * young.error, 2)}.`) : result('No safe limit', 'No three of the youngest grains agree.', `The youngest one is ${say(single, 4)}.`), figure({ graph: { label: 'Zircon ages', x: { from, to, name: 'million years' }, y: { from: 0, to: top * 1.12, name: 'how many', ticks: [] }, areas: [{ points: [[from, 0], ...points, [to, 0]] }], lines: [{ points }] } }), table(null, [['Grains', String(rows.length)], ['Groups near', peaks.map(at => whole(at)).join(', ')], ['Youngest single grain', `${say(single, 4)} ± ${say(2 * error, 2)}`]]), ...(young.scatter > 2.5 ? [note('The youngest group is more scattered than its errors allow, so it may be a mix of ages.')] : []), ...(rows.length < 60 ? [note('With few grains, a group that’s 5% of the sand can be missed altogether. About 60 to 120 is usual.')] : []), note('The sand can be much younger than its youngest zircon. Errors are taken as 1 sigma and shown as 2. Leave out grains that are discordant.')];
			} },

		perm: { name: 'Permeability estimate', about: 'A first guess at how well a sand lets fluid through.', fields: () => [pair(box('perm-size', 'Average grain, mm', '0.25'), box('perm-room', 'Porosity, %', '20')), select('perm-spread', 'Sorting', [['0.3', 'Very well sorted'], ['0.45', 'Well sorted'], ['0.8', 'Moderately sorted'], ['1.5', 'Poorly sorted'], ['2.5', 'Very poorly sorted']], '0.45'), example('perm', { 'perm-size': '0.25', 'perm-room': '20', 'perm-spread': '0.45' })],
			answer() {
				const ids = ['perm-size', 'perm-room'], [size, room] = ids.map(number), spread = Number(typed('perm-spread', '0.45'));
				if (unread(ids)) return problem(UNREAD);
				if (size === null || room === null) return problem('Type the average grain size and the porosity.');
				if (!(size >= 0.03 && size <= 10 && room >= 1 && room <= 50)) return problem('Use grains from 0.03 to 10 mm, and porosity from 1 to 50%.');
				const shape = at => at ** 3 / (1 - at) ** 2, got = Sums.krumbein(size, spread) * shape(room / 100) / shape(0.4), write = value => value >= 1000 ? `${say(value / 1000, 2)} darcies` : `${say(value, 2)} millidarcies`, says = got < 1 ? 'Tight' : got < 10 ? 'Poor' : got < 100 ? 'Fair' : got < 1000 ? 'Good' : 'Excellent';
				return [result(`About ${write(got)}`, `${says}, if it’s clean.`), figure({ graph: { label: 'Permeability against porosity', x: { from: 5, to: 40, name: 'porosity, %' }, y: { from: -2, to: 6, name: 'millidarcies', ticks: [-2, 0, 2, 4, 6].map(tick => [tick, tick === 0 ? '1' : Draw.power(tick)]) }, lines: [{ points: curve(x => Math.max(-2, Math.log10(Sums.krumbein(size, spread) * shape(x / 100) / shape(0.4))), 5, 40) }], dots: room >= 5 && room <= 40 && got > 0.01 ? [{ x: room, y: Math.log10(got) }] : [] } }), table(null, [['Water could flow at', `${say(got * 9.869e-16 * 1000 * 9.81 / 1.14e-3, 2)} m/s`], ['Half the porosity would give', write(got * shape(room / 200) / shape(room / 100))], ['Grains half as big would give', write(got / 4)]]), note('This is for clean sand with no clay in its pores. A few percent of hairy illite can cut it a hundred times. Treat it as good to about ten times either way, and use core or a well test for anything that matters.')];
			} },

		maturity: { name: 'Coal rank and maturity', about: 'From depth or reflectance to coal rank, and whether oil or gas formed.', fields: () => { const kind = typed('maturity-kind', 'deep'); return [pills('maturity-kind', 'What you know', [['deep', 'Depth'], ['shine', 'Reflectance']], () => showTool('maturity')), ...(kind === 'shine' ? [box('maturity-shine', 'Vitrinite reflectance, %', '0.7')] : [box('maturity-km', 'Deepest it was buried, km', '3')]), pair(box('maturity-rise', 'Warming, °C per km', '30'), box('maturity-top', 'At the surface, °C', '10')), example('maturity', kind === 'shine' ? { 'maturity-kind': 'shine', 'maturity-shine': '0.7', 'maturity-rise': '30', 'maturity-top': '10' } : { 'maturity-kind': 'deep', 'maturity-km': '3', 'maturity-rise': '30', 'maturity-top': '10' })]; },
			answer() {
				const isShine = typed('maturity-kind', 'deep') === 'shine', ids = [isShine ? 'maturity-shine' : 'maturity-km', 'maturity-rise', 'maturity-top'], [known, rise, top] = ids.map(number);
				if (unread(ids)) return problem(UNREAD);
				if ([known, rise, top].includes(null)) return problem('Type all three. If you don’t know the warming, 30 °C per km and 10 °C are common.');
				if (!(rise >= 5 && rise <= 150 && top >= -30 && top <= 40)) return problem('Use 5 to 150 °C per km, and −30 to 40 °C at the surface.');
				if (isShine ? !(known >= 0.2 && known <= 6) : !(known >= 0 && known <= 15)) return problem(isShine ? 'Reflectance runs from 0.2 to 6%.' : 'Use a depth from 0 to 15 km.');
				const heat = isShine ? Sums.heatFrom(known) : top + rise * known, value = isShine ? known : Sums.shine(heat), km = (heat - top) / rise;
				if (heat > 300) return problem('That’s over 300 °C, which is metamorphism. Coal would be anthracite or graphite.');
				return [result(isShine ? `About ${whole(heat)} °C at its hottest` : `Reflectance about ${say(value, 2)}%`, `${Sums.stage(value)}.`, isShine ? km > 0 ? `That’s ${say(km, 2)} km down, at this rate of warming.` : '' : `At about ${whole(heat)} °C.`), table(null, [['Coal here would be', Sums.rank(value)], ['Clay', heat < 70 ? 'Smectite, still able to swell' : heat < 130 ? 'Smectite turning to illite' : 'Illite'], ['Best of the oil window', `${say(Math.max(0, (Sums.heatFrom(0.6) - top) / rise), 2)} to ${say(Math.max(0, (Sums.heatFrom(1) - top) / rise), 2)} km`]]), figure({ graph: { label: 'Reflectance against depth', tall: 240, x: { from: 0, to: 4, name: 'vitrinite reflectance, %' }, y: { from: -Math.max(4, Math.ceil(km) + 1), to: 0, name: 'km down', ticks: [0, 1, 2, 3, 4].map(i => Math.round(i * Math.max(4, Math.ceil(km) + 1) / 4 * 10) / 10).map(at => [-at, String(at)]) }, marks: [{ x: 0.6, name: 'oil' }, { x: 1.3, name: 'gas' }], lines: [{ points: curve(at => at, 0, Math.max(4, Math.ceil(km) + 1)).map(([at]) => [Sums.shine(top + rise * at), -at]).filter(([x]) => x <= 4) }], dots: value <= 4 && km >= 0 ? [{ x: value, y: -km }] : [] } }), note('It goes by the hottest the rock has been, for a burial that took millions of years. That may be deeper than it is now: in the Rockies’ foothills, kilometres have worn off. Rocks with no wood in them, or from before land plants, have no vitrinite.')];
			} },

		backstrip: { name: 'Tectonic subsidence', about: 'How much a basin floor sank by itself, without the weight of its sediment.', fields: () => [select('backstrip-kind', 'Mostly', Grains.BURIED.map(({ id, name }) => [id, name]), 'shaly'), pair(box('backstrip-km', 'Sediment, km thick', '3'), box('backstrip-water', 'Water now on top, m', '0')), box('backstrip-years', 'How long it took, million years', '100'), example('backstrip', { 'backstrip-kind': 'shaly', 'backstrip-km': '3', 'backstrip-water': '0', 'backstrip-years': '100' })],
			answer() {
				const ids = ['backstrip-km', 'backstrip-water', 'backstrip-years'], [km, water, years] = ids.map(number), kind = typed('backstrip-kind', 'shaly');
				if (unread(ids)) return problem(UNREAD);
				if (km === null) return problem('Type how thick the sediment is.');
				if (!(km > 0 && km <= 20 && (water ?? 0) >= 0 && (water ?? 0) <= 11000 && (years === null || years > 0))) return problem('Use up to 20 km of sediment and 11,000 m of water, and a time above zero.');
				const deep = (water ?? 0) / 1000, { sank, by, room, heavy } = Sums.backstrip({ kind, fresh: km, water: deep }), pace = years ? 1e6 * by / years / 1e6 * 1000 : null, metres = value => `${whole(Math.round(value * 100) * 10)} m`;
				return [result(`${metres(sank)} by itself`, `Of ${metres(by)} in all. The weight of the sediment did the rest.`), figure({ bars: { label: 'What pushed it down', unit: ' km', rows: [{ name: 'Tectonics', value: Number(sank.toFixed(2)) }, { name: 'Weight of sediment', value: Number((by - sank).toFixed(2)), look: 'fill-soft' }] } }), table(null, [['Average pores in the pile', `${say(room * 100, 2)}%`], ['Its average density', `${whole(Math.round(heavy / 10) * 10)} kg/m³`], ...(pace === null ? [] : [['Average rate, all of it', `${say(pace, 2)} m in a million years`]])]), ...(pace === null ? [] : [note(pace < 15 ? 'That’s slow: typical of the middle of a continent, like the Williston Basin.' : pace < 100 ? 'That’s middling: usual for a passive margin or an early foreland.' : 'That’s fast: usual beside growing mountains or in a rift or pull-apart.')]), note('It takes the crust as floating freely, with no strength to share the load, and doesn’t allow for changes in sea level. It’s one layer; real studies do every layer in turn.')];
			} },

		cases: Places.tool({ el, box, result, problem, typed, select }),

		terms: { name: 'Glossary', about: 'Terms used for sedimentary rocks, with a note on each.', fields: () => [box('terms-find', 'Look for', 'varve, ooid, stylolite…', 'search'), select('terms-group', 'Or pick a subject', [...Facts.GROUPS.map(name => [name, name]), ['all', 'All of them']])],
			answer() {
				const find = String(typed('terms-find')).trim().toLowerCase(), group = typed('terms-group') || Facts.GROUPS[0], has = one => one.name.toLowerCase().includes(find), all = Facts.TERMS.filter(one => find ? `${one.name} ${one.means} ${one.note}`.toLowerCase().includes(find) : group === 'all' || one.group === group).sort((a, b) => (find ? has(b) - has(a) : 0) || a.name.localeCompare(b.name));
				if (!all.length) return problem('No term here matches that. Try part of it, or pick a subject.');
				return [el('div', { className: 'candidates' }, ...all.map(({ name, means, note: more }) => el('div', { className: 'found-item' }, el('h3', { textContent: name }), el('p', { textContent: `${means}.` }), el('p', { className: 'muted', textContent: more }))))];
			} },
	};

	start(TOOLS);
})();
