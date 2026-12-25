(function () {
	const { say, whole } = Draw;

	// The lessons, the problems and the tabs are the shared part of every guide: learn.js. ToolParts is in learn-parts.js
	const learn = Learn({ key: 'geomorphology-guide' }), { el, data, start, number, box, pills, result, problem, showTool } = learn;
	const { typed, figure, pair, trio, note, table, select, example, unread, UNREAD } = ToolParts(learn);
	const SEEN = { drumlin: { ice: { kind: 'drumlin' } }, sheepback: { ice: { kind: 'sheepback' } }, esker: { ice: { kind: 'esker' } }, moraine: { ice: { kind: 'moraine' } }, kettle: { ice: { kind: 'kettle' } }, hummocks: { ice: { kind: 'hummocks' } }, spillway: { ice: { kind: 'spillway' } }, lakeplain: { ice: { kind: 'lakeplain' } }, beach: { coast: { kind: 'raised' } }, meander: { channel: { kind: 'meandering' } }, oxbow: { channel: { kind: 'meandering' } }, delta: { channel: { kind: 'delta' } }, outwash: { channel: { kind: 'braided' } }, slump: { slide: { kind: 'slump' } }, talus: { slide: { kind: 'fall' } }, creep: { slide: { kind: 'creep' } }, barchan: { dune: { kind: 'barchan' } }, parabolic: { dune: { kind: 'parabolic' } }, spit: { coast: { kind: 'spit' } }, barrier: { coast: { kind: 'barrier' } }, seacliff: { coast: { kind: 'cliff' } }, mesa: { bench: { dip: 0 } }, cuesta: { bench: { dip: 12 } }, sinkhole: { karst: {} }, cave: { karst: {} } };
	const size = mm => mm >= 1000 ? `${say(mm / 1000)} m` : mm >= 10 ? `${say(mm / 10)} cm` : `${say(mm)} mm`;

	const TOOLS = {
		find: { name: 'Landforms', about: 'Look one up, or describe a shape and see what fits.', fields: () => { const kind = typed('find-kind'); return [select('find-kind', 'Made by', [['', 'Anything'], ...Object.entries(Landforms.KINDS)], '', () => { data.typed['find-one'] = ''; showTool('find'); }), select('find-one', 'Landform', [['', 'Show them all'], ...Landforms.LIST.filter(one => !kind || one.kind === kind).map(({ id, name }) => [id, name])])]; },
			answer() {
				const one = Landforms.find(typed('find-one')), kind = typed('find-kind');
				if (!one) return [table(['Shape', 'What it’s like'], Landforms.LIST.filter(other => !kind || other.kind === kind).map(({ name, spot }) => [name, spot]))];
				return [result(one.name, one.what), ...(SEEN[one.id] ? [figure(SEEN[one.id])] : []), table(null, [['What made it', one.made], ['How to spot it', one.spot], ...(one.use ? [['Why it matters', one.use]] : []), ...(one.near ? [['In Saskatchewan', one.near]] : [])])];
			} },

		slope: { name: 'Slope', about: 'Degrees, percent and ratio. Type one, or the height and distance.', fields: () => [pair(box('slope-angle', 'Degrees', '20'), box('slope-share', 'Or percent', '')), pair(box('slope-up', 'Or up, m', ''), box('slope-along', 'over, m', '')), example('slope', { 'slope-angle': '', 'slope-share': '', 'slope-up': '40', 'slope-along': '250' })],
			answer() {
				const ids = ['slope-angle', 'slope-share', 'slope-up', 'slope-along'], [angle, share, up, along] = ids.map(number), ways = [angle !== null, share !== null, up !== null || along !== null].filter(Boolean).length;
				if (unread(ids)) return problem(UNREAD);
				if (!ways) return problem('Type the degrees, the percent, or how far up and along.');
				if (ways > 1) return problem('Use just one of the three, and leave the others empty.');
				if ((up === null) !== (along === null)) return problem('Type both how far up and how far along.');
				if ([angle, share, up].some(value => value !== null && value < 0) || (along !== null && !(along > 0))) return problem('Those can’t be below zero, and the distance has to be above it.');
				if (angle !== null && angle >= 90) return problem('90° is straight up. Type something under that.');
				const found = angle ?? Land.degrees(share ?? up / along * 100), percent = Land.percent(found);
				return [result(`${say(found)}°, or ${say(percent)}%`, percent ? `1 up for every ${say(100 / percent)} along.` : 'Flat.', found > 38 ? 'Steeper than loose rock can rest.' : found > 25 ? 'Near as steep as loose sand or rock can rest.' : ''), figure({ ramp: { angle: found } }), ...(up !== null ? [note(`Along the ground itself, it’s ${say(Math.hypot(up, along))} m.`)] : [])];
			} },

		stable: { name: 'Slope safety', about: 'Whether a long, even slope would hold. For learning, never for a real one.', fields: () => { const own = typed('stable-soil', 'sand') === 'own'; return [select('stable-soil', 'Made of', [...Land.SOILS.map(({ id, name }) => [id, name]), ['own', 'Type my own']], 'sand', () => showTool('stable')), ...(own ? [trio(box('stable-holds', 'Friction, °', '30'), box('stable-sticks', 'Cohesion, kPa', '5'), box('stable-heavy', 'Weight, kN/m³', '19'))] : []), trio(box('stable-angle', 'Slope, °', '20'), box('stable-deep', 'Depth, m', '3'), box('stable-wet', 'Under water, %', '50')), note('Depth is down to where it would slide. Under water is how much of that depth is below the water table.'), example('stable', { 'stable-soil': 'sand', 'stable-angle': '20', 'stable-deep': '3', 'stable-wet': '50' })]; },
			answer() {
				const own = typed('stable-soil', 'sand') === 'own', ids = ['stable-angle', 'stable-deep', 'stable-wet', ...(own ? ['stable-holds', 'stable-sticks', 'stable-heavy'] : [])], [angle, deep, wet, holds, sticks, heavy] = ids.map(number), soil = own ? { holds, sticks: sticks ?? 0, heavy: heavy ?? 19 } : Land.SOILS.find(({ id }) => id === typed('stable-soil', 'sand'));
				if (unread(ids)) return problem(UNREAD);
				if (angle === null || deep === null) return problem('Type the slope and the depth.');
				if (own && holds === null) return problem('Type the friction angle.');
				if (!(angle > 0 && angle < 80 && deep > 0) || (wet !== null && (wet < 0 || wet > 100)) || soil.holds < 0 || soil.holds > 60 || soil.sticks < 0 || !(soil.heavy > 10 && soil.heavy < 30)) return problem('Check those: slope from 0 to 80°, depth above 0, water 0 to 100%, friction up to 60°, and weight from 10 to 30 kN/m³.');
				const safe = share => Land.safety({ ...soil, angle, deep, wet: share }), now = safe((wet ?? 0) / 100);
				return [result(`Safety factor ${now.toFixed(2)}`, now < 1 ? 'Below 1, so this would slide.' : now < 1.3 ? 'Above 1, but only just.' : now < 1.5 ? 'It holds, with a little to spare. Engineers usually want about 1.5.' : 'It holds, with room to spare.', `Dry it would be ${safe(0).toFixed(2)}, and full of water ${safe(1).toFixed(2)}.`), table(null, [['Friction angle', `${say(soil.holds)}°`], ['Cohesion', `${say(soil.sticks)} kPa`], ['Weight', `${say(soil.heavy)} kN/m³`]]), note('This is a textbook formula with textbook numbers. Real slopes have layers, old slides and hidden water. If one is cracking or moving, stay off it and call a geotechnical engineer.')];
			} },

		river: { name: 'River flow', about: 'How fast a river goes, how much it carries, and what it can move.', fields: () => [select('river-bed', 'Bed', Land.BEDS.map(({ id, name }) => [id, name]), 'clean'), trio(box('river-wide', 'Width, m', '20'), box('river-deep', 'Depth, m', '1.5'), box('river-slope', 'Drop, m per km', '2')), example('river', { 'river-bed': 'clean', 'river-wide': '20', 'river-deep': '1.5', 'river-slope': '2' })],
			answer() {
				const ids = ['river-wide', 'river-deep', 'river-slope'], [wide, deep, slope] = ids.map(number), bed = Land.BEDS.find(({ id }) => id === typed('river-bed', 'clean'));
				if (unread(ids)) return problem(UNREAD);
				if ([wide, deep, slope].includes(null)) return problem('Type the width, depth and drop.');
				if (![wide, deep, slope].every(value => value > 0)) return problem('They all have to be above zero.');
				const made = Land.river({ wide, deep, slope: slope / 1000, rough: bed.rough });
				return [result(`${say(made.amount)} m³ a second`, `It’s going ${say(made.speed)} m/s, or ${say(made.speed * 3.6)} km/h.`, `It can roll stones up to about ${size(Land.carries(made.drag))} across.`), table(null, [['Drag on the bed', `${say(made.drag)} Pa`], ['Power, each metre', `${say(made.power)} W`], ['In a day', `${say(made.amount * 86400)} m³`]]), ...(made.speed > 5 ? [note('That’s faster than nearly any real river. Check the drop: it’s metres in a kilometre.')] : []), note('This treats the river as a plain box with an even slope, and Manning’s formula for roughness. Real ones are usually within a third or so. Not for bridges or flood maps.')];
			} },

		grains: { name: 'Sediment transport', about: 'What it takes to move a grain, and how fast it sinks.', fields: () => [pair(box('grains-size', 'Size, mm', '0.3'), box('grains-deep', 'Water depth, m', '2')), example('grains', { 'grains-size': '0.3', 'grains-deep': '2' })],
			answer() {
				const [mm, deep] = ['grains-size', 'grains-deep'].map(number);
				if (unread(['grains-size', 'grains-deep'])) return problem(UNREAD);
				if (mm === null) return problem('Type the size of the grain.');
				if (!(mm > 0) || (deep !== null && !(deep > 0))) return problem('They have to be above zero.');
				if (mm > 1000 || mm < 0.0005) return problem('Use a size from 0.0005 mm (fine clay) to 1,000 mm (a big boulder).');
				const sinks = Land.sinks(mm), time = deep === null ? null : deep / sinks, write = seconds => seconds < 90 ? `${say(seconds)} seconds` : seconds < 5400 ? `${say(seconds / 60)} minutes` : seconds < 172800 ? `${say(seconds / 3600)} hours` : `${say(seconds / 86400)} days`, drag = Land.needs(mm);
				return [result(time === null ? `Sinks ${say(sinks * 100)} cm a second` : `${write(time)} to sink ${say(deep)} m`, time === null ? '' : `It sinks ${say(sinks * 100)} cm a second in still water.`), table(null, [['Drag to start it moving', `${say(drag)} Pa`], ['That’s a river 1 m deep, dropping', `${say(drag / 9.81)} m per km`], ['Speed to pick it up, about', `${say(Land.lifts(Math.min(100, Math.max(0.001, mm))), 2)} m/s`]]), note(mm < 0.03 ? 'Fine mud clumps together, so real clay sinks faster than this, and takes more to pick up than the drag says.' : 'For quartz-like grains, all one size, in water at 20 °C. Grains tucked between bigger ones are harder to move.')];
			} },

		floods: { name: 'Flood probability', about: 'The chance of a big flood while you’re there. Or how big a one to plan for.', fields: () => [pair(box('floods-every', '1 in this many years', '100'), box('floods-years', 'Over this many years', '30')), example('floods', { 'floods-every': '100', 'floods-years': '30' })],
			answer() {
				const [every, years] = ['floods-every', 'floods-years'].map(number);
				if (unread(['floods-every', 'floods-years'])) return problem(UNREAD);
				if (every === null || years === null) return problem('Type both.');
				if (!(every > 1) || !(years > 0)) return problem('The first has to be above 1, and the second above zero.');
				const chance = Land.flood(every, years), need = 1 / (1 - 0.9 ** (1 / years));
				return [result(`${say(chance * 100)}% chance`, `That’s the chance of at least one in ${say(years)} years. In any one year it’s ${say(100 / every)}%.`), table(null, [['Chance of none', `${say((1 - chance) * 100)}%`], ['To keep it under 10%, plan for', `a 1-in-${whole(need)}-year flood`]]), note('This takes every year as the same. Short records, a changing climate, and drained or paved land upstream all make the real odds less sure.')];
			} },

		waves: { name: 'Waves', about: 'How long, how fast and how deep they reach, from how often they pass.', fields: () => [pair(box('waves-seconds', 'Seconds between waves', '8'), box('waves-high', 'Height, m', '1.5')), example('waves', { 'waves-seconds': '8', 'waves-high': '1.5' })],
			answer() {
				const [seconds, high] = ['waves-seconds', 'waves-high'].map(number);
				if (unread(['waves-seconds', 'waves-high'])) return problem(UNREAD);
				if (seconds === null) return problem('Type the seconds between waves.');
				if (!(seconds > 0 && seconds <= 30) || (high !== null && !(high > 0))) return problem('Use up to 30 seconds, and a height above zero.');
				const { long, speed, touches } = Land.wave(seconds);
				return [result(`${say(long)} m apart`, `They go ${say(speed * 3.6)} km/h in deep water, and reach down ${say(touches)} m.`, high === null ? '' : high / long > 1 / 7 ? 'That’s too tall for how short they are. Waves tip over when they’re higher than a seventh of their length.' : `They’d break in water about ${say(Land.breaks(high))} m deep.`), note('For water deeper than half their length. Closer in, they slow down and bunch up.')];
			} },
	};

	start(TOOLS);
})();
