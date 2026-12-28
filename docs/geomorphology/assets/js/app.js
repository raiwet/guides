(function () {
	const { say, whole } = Draw;

	// The problems are listed in the same order as the lessons
	const place = ({ lesson }) => Lessons.LIST.findIndex(({ id }) => id === lesson);
	Practice.KINDS.sort((a, b) => place(a) - place(b));

	// The lessons, the problems and the tabs are the shared part of every guide: learn.js. ToolParts is in learn-parts.js
	const learn = Learn({ key: 'geomorphology-guide' }), { el, data, start, number, box, pasteBox, pills, result, problem, showTool } = learn;
	const { typed, figure, pair, trio, note, table, select, example, unread, UNREAD } = ToolParts(learn);
	const SEEN = { drumlin: { ice: { kind: 'drumlin' } }, sheepback: { ice: { kind: 'sheepback' } }, esker: { ice: { kind: 'esker' } }, moraine: { ice: { kind: 'moraine' } }, kettle: { ice: { kind: 'kettle' } }, hummocks: { ice: { kind: 'hummocks' } }, spillway: { ice: { kind: 'spillway' } }, lakeplain: { ice: { kind: 'lakeplain' } }, beach: { coast: { kind: 'raised' } }, meander: { channel: { kind: 'meandering' } }, oxbow: { channel: { kind: 'meandering' } }, delta: { channel: { kind: 'delta' } }, outwash: { channel: { kind: 'braided' } }, slump: { slide: { kind: 'slump' } }, talus: { slide: { kind: 'fall' } }, creep: { slide: { kind: 'creep' } }, barchan: { dune: { kind: 'barchan' } }, parabolic: { dune: { kind: 'parabolic' } }, spit: { coast: { kind: 'spit' } }, barrier: { coast: { kind: 'barrier' } }, seacliff: { coast: { kind: 'cliff' } }, mesa: { bench: { dip: 0 } }, cuesta: { bench: { dip: 12 } }, sinkhole: { karst: {} }, cave: { karst: {} } };
	const size = mm => mm >= 1000 ? `${say(mm / 1000)} m` : mm >= 10 ? `${say(mm / 10)} cm` : `${say(mm)} mm`;

	const near = (value, digits = 2) => whole(Number(value.toPrecision(digits))), signedBox = (id, name, place) => box(id, name, place, 'text');  // an iPhone's number pad has no minus sign
	const RECORD = '1998, 41\n1999, 88\n2000, 22\n2001, 17\n2002, 35\n2003, 64\n2004, 29\n2005, 102\n2006, 95\n2007, 71\n2008, 30\n2009, 58\n2010, 83\n2011, 210\n2012, 66\n2013, 124\n2014, 141\n2015, 47\n2016, 38\n2017, 92';
	const dated = years => years >= 1e6 ? `${say(years / 1e6)} million years` : years >= 1000 ? `${near(years, 3)} years` : `${near(years)} years`;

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

		wash: { name: 'Soil loss', about: 'Soil washed off a field in a year, by the Universal Soil Loss Equation.', fields: () => [pair(select('wash-soil', 'Soil', Sums.EARTHS.map(({ id, name }) => [id, name]), 'loam'), select('wash-cover', 'Cover', Sums.COVERS.map(({ id, name }) => [id, name]), 'grain')), trio(box('wash-rain', 'Rain, R', '300'), box('wash-long', 'Length, m', '100'), box('wash-share', 'Slope, %', '5')), note('R is how hard rain hits in a usual year, in metric units. It’s roughly 200 to 500 on the southern Prairies, and 1,000 to 2,000 in southern Ontario.'), example('wash', { 'wash-soil': 'loam', 'wash-cover': 'grain', 'wash-rain': '300', 'wash-long': '100', 'wash-share': '5' })],
			answer() {
				const ids = ['wash-rain', 'wash-long', 'wash-share'], [rain, long, share] = ids.map(number);
				if (unread(ids)) return problem(UNREAD);
				if ([rain, long, share].includes(null)) return problem('Type the rain factor, the length and the slope.');
				if (!(rain > 0 && rain <= 20000 && long >= 5 && long <= 300 && share >= 0.2 && share <= 60)) return problem('Use rain up to 20,000, a length from 5 to 300 m, and a slope from 0.2 to 60%. It isn’t meant for longer or steeper ones.');
				const { soil } = Sums.EARTHS.find(({ id }) => id === typed('wash-soil', 'loam')), at = cover => Sums.wash({ rain, soil, long, share, cover }), one = Sums.COVERS.find(({ id }) => id === typed('wash-cover', 'grain')), made = at(one.cover);
				return [result(`${say(made.lost, 2)} tonnes a hectare, each year`, `About ${say(made.deep, 2)} mm of soil.`, made.lost > 11 ? 'High. Topsoil won’t last long at this rate.' : made.lost > 6 ? 'More than most soils can stand in the long run.' : made.lost > 2 ? 'Within what’s often called tolerable, but still faster than soil forms.' : 'Low.'), table(['Same field, under', 't/ha'], Sums.COVERS.map(({ name, cover }) => [name, say(at(cover).lost, 2)])), table(null, [['Soil (K)', say(soil)], ['Slope and length (LS)', say(made.both, 2)], ['Cover (C)', say(one.cover)]]), note('A long-term average for sheet and rill erosion. It leaves out gullies, wind, the plough, and snowmelt on frozen ground. The soil and cover numbers are typical ones.')];
			} },

		storm: { name: 'Storm peak flow', about: 'The most water a small basin sends out in a storm, by the rational method.', fields: () => [select('storm-land', 'Land', Sums.LANDS.map(({ id, name }) => [id, name]), 'crop'), pair(box('storm-rain', 'Rain, mm an hour', '30'), box('storm-area', 'Area, hectares', '80')), pair(box('storm-long', 'Longest path, m (optional)', '1500'), box('storm-drop', 'Drop along it, m', '20')), example('storm', { 'storm-land': 'crop', 'storm-rain': '30', 'storm-area': '80', 'storm-long': '1500', 'storm-drop': '20' })],
			answer() {
				const ids = ['storm-rain', 'storm-area', 'storm-long', 'storm-drop'], [rain, area, long, drop] = ids.map(number), land = Sums.LANDS.find(({ id }) => id === typed('storm-land', 'crop'));
				if (unread(ids)) return problem(UNREAD);
				if (rain === null || area === null) return problem('Type how hard it rains, and the area.');
				if (!(rain > 0 && rain <= 400 && area > 0)) return problem('Rain goes from 0 to 400 mm an hour, and the area has to be above zero.');
				if ((long === null) !== (drop === null)) return problem('Type both the path and the drop, or leave both empty.');
				if (long !== null && !(long > 0 && drop > 0)) return problem('The path and the drop have to be above zero.');
				const flow = Sums.peak({ share: land.share, rain, area }), minutes = long === null ? null : Sums.arrives(long, drop);
				return [result(`${say(flow, 2)} m³ a second`, `${say(land.share * 100)}% of the rain runs off.`, minutes === null ? '' : `Water from the far end takes about ${near(minutes)} minutes to arrive.`), table(['The same storm on', 'm³/s'], Sums.LANDS.map(({ name, share }) => [name, say(Sums.peak({ share, rain, area }), 2)])), ...(minutes === null ? [] : [note(`For the rain, use the hardest you’d expect to last ${near(minutes)} minutes. Shorter bursts are over before the whole basin is adding water.`)]), note(area > 800 ? 'That’s too large for this method. It’s meant for under a few square kilometres.' : 'For small basins only, and for learning. A real culvert needs local rain records and an engineer.')];
			} },

		record: { name: 'Flood frequency from a record', about: 'Turn the biggest flow of each year into 1-in-10, 1-in-50 and 1-in-100-year floods.', fields: () => [pasteBox('record', 'Year and its highest flow, m³/s, one a line', RECORD, 6), example('record', { record: RECORD })],
			answer() {
				const lines = String(typed('record')).split('\n').map(line => line.trim()).filter(Boolean), flows = [];
				if (!lines.length) return problem('Type or paste the biggest flow of each year, one a line. The year is optional.');
				for (const [i, line] of lines.entries()) {
					const values = line.split(/[\s,;]+/).filter(Boolean).map(Number);
					if (i === 0 && lines.length > 1 && values.every(Number.isNaN)) continue;  // a row of headings
					if (!values.length || !values.every(Number.isFinite) || values.at(-1) < 0) return problem(`Line ${i + 1} can’t be read: “${line.slice(0, 40)}”. It should look like 1998, 41.`);
					flows.push(values.at(-1));
				}
				if (flows.length < 10) return problem('Ten years or more, please. With fewer, the answer would mean very little.');
				if (new Set(flows).size < 3) return problem('The flows are nearly all the same, so there’s no curve to fit.');
				const made = Sums.record(flows), log = Math.log10, dots = made.ranked.map(({ flow, every }) => ({ x: log(every), y: flow, look: 'fill-main' })), far = Math.log10(200), rows = [2, 5, 10, 20, 50, 100, 200], top = Math.max(made.size(200), ...flows), biggest = made.ranked[0].flow;
				return [result(`1 in 100: about ${near(made.size(100))} m³/s`, `The biggest of your ${made.n} years, ${say(biggest)}, comes out as about a 1-in-${near(Math.min(9999, made.every(biggest)))}-year flood.`), figure({ graph: { label: 'Your floods, and the curve that fits them', x: { from: 0, to: far, name: 'once in so many years', ticks: [1, 2, 5, 10, 20, 50, 100, 200].map(every => [log(every), String(every)]) }, y: { from: 0, to: top * 1.05, name: 'm³/s' }, lines: [{ points: Array.from({ length: 80 }, (_, i) => { const every = 10 ** (0.02 + (far - 0.02) * i / 79); return [log(every), made.size(every)]; }) }], dots } }), table(['Flood', 'm³/s'], rows.map(every => [`1 in ${every} years`, near(Math.max(0, made.size(every)))])), note(`This is Gumbel’s curve, fitted by the average and the spread. ${made.n < 30 ? `With only ${made.n} years, the 1-in-100 could easily be off by a third or more. ` : ''}Prairie rivers often have a few huge years that sit above it, as sloughs fill and spill. Real studies compare several curves.`)];
			} },

		bends: { name: 'Meander size', about: 'From a river’s width to its bends, or from old bends to the river that made them.', fields: () => [pair(box('bends-wide', 'River width, m', '40'), box('bends-long', 'Or bend length, m', '')), note('Bend length is from the top of one bend to the top of the next on the same side.'), example('bends', { 'bends-wide': '', 'bends-long': '900' })],
			answer() {
				const [wide, long] = ['bends-wide', 'bends-long'].map(number);
				if (unread(['bends-wide', 'bends-long'])) return problem(UNREAD);
				if (wide === null && long === null) return problem('Type a width, or the length of a bend.');
				if (wide !== null && long !== null) return problem('Use just one, and leave the other empty.');
				if (!((wide ?? long) > 0)) return problem('It has to be above zero.');
				const across = wide ?? Sums.wideFrom(long), made = Sums.bends(across), flow = Sums.flowFrom(made.long);
				return [result(wide === null ? `A river about ${near(across)} m wide` : `Bends about ${near(made.long)} m long`, `They’d swing across a belt about ${near(made.belt)} m wide.`), table(null, [['Width', `${near(across)} m`], ['Length of a bend', `${near(made.long)} m`], ['Belt', `${near(made.belt)} m`], ['Curve’s radius', `${near(made.radius)} m`], ['Flow that fits, bank-full', `${near(flow)} m³/s`]]), figure({ channel: { kind: 'meandering' } }), note('From rivers around the world (Williams, 1986, and Dury, 1965). Any one river can be off by half or double. For the flow, by more.')];
			} },

		burst: { name: 'Glacial lake floods', about: 'How big a flood a lake makes if its ice dam lets go.', fields: () => [pair(box('burst-lake', 'Lake, million m³', '50'), box('burst-far', 'Usual river flow, m³/s (optional)', '')), example('burst', { 'burst-lake': '50', 'burst-far': '40' })],
			answer() {
				const [lake, usual] = ['burst-lake', 'burst-far'].map(number);
				if (unread(['burst-lake', 'burst-far'])) return problem(UNREAD);
				if (lake === null) return problem('Type the lake’s volume. Area × average depth gives it: 1 km² by 10 m deep is 10 million m³.');
				if (!(lake > 0) || (usual !== null && !(usual > 0))) return problem('They have to be above zero.');
				const { tunnel, over } = Sums.burst(lake);
				return [result(`${near(tunnel)} to ${near(over)} m³ a second`, 'The first is through a tunnel under the ice. The second is over or around the end.', usual ? `That’s ${near(tunnel / usual)} to ${near(over / usual)} times the usual flow.` : ''), figure({ ladder: { label: 'Peak flow, m³ a second', rows: [...(usual ? [{ name: 'Usual', value: usual }] : []), { name: 'Tunnel', value: tunnel, picked: true }, { name: 'Niagara Falls', value: 2400 }, { name: 'Over or around', value: over, picked: true }, { name: 'Amazon', value: 209000 }] } }), table(null, [['Flowing at its peak, the lake would empty in', `${say(lake * 1e6 / tunnel / 3600, 2)} hours by tunnel, or ${say(lake * 1e6 / over / 3600, 2)} over the edge`]]), note(`Fitted to glacier lakes that did this (Walder and Costa, 1996). Real ones scatter by a few times either way.${lake > 5000 ? ' Yours is far bigger than any of those, so this is only a rough idea.' : ''} Not for evacuation planning.`)];
			} },

		drift: { name: 'Longshore drift', about: 'How much sand waves move along a beach.', fields: () => [trio(box('drift-high', 'Breaking height, m', '1'), box('drift-angle', 'Angle, °', '8'), box('drift-part', 'Days a year', '60')), note('The angle is between the breaking waves and the shore. Days a year is how often waves are like this.'), example('drift', { 'drift-high': '1', 'drift-angle': '8', 'drift-part': '60' })],
			answer() {
				const ids = ['drift-high', 'drift-angle', 'drift-part'], [high, angle, days] = ids.map(number);
				if (unread(ids)) return problem(UNREAD);
				if ([high, angle, days].includes(null)) return problem('Type all three.');
				if (!(high > 0 && high <= 6 && angle >= 0 && angle <= 45 && days > 0 && days <= 365)) return problem('Use waves up to 6 m, an angle from 0 to 45°, and 1 to 365 days.');
				const at = (tall, turned) => Sums.along({ high: tall, angle: turned, part: days / 365.25 }), amount = at(high, angle);
				return [result(angle ? `About ${near(amount)} m³ a year` : 'None along the shore', angle ? `That’s ${near(amount / days)} m³ on each day like this.` : 'Straight-on waves move sand in and out, not along.'), ...(angle ? [figure({ graph: { label: 'Sand moved, by the angle of the waves', x: { from: 0, to: 45, name: 'angle, °' }, y: { from: 0, to: at(high, 45) / 1000 * 1.05, name: 'thousand m³ a year' }, lines: [{ points: Array.from({ length: 46 }, (_, i) => [i, at(high, i) / 1000]) }], dots: [{ x: angle, y: amount / 1000 }] } }), table(['If waves were', 'm³ a year'], [0.5, 1, 1.5, 2].map(tall => [`${say(tall)} m high`, near(at(tall, angle))]))] : []), note('The CERC formula, for sea water and medium sand, with waves given by their significant height. It tends to run high, and can be off by several times. Add up each direction separately: what counts for a beach is one less the other.')];
			} },

		glacier: { name: 'Glacier flow', about: 'The drag on its bed, and how fast it creeps.', fields: () => [pair(box('glacier-thick', 'Thickness, m', '150'), box('glacier-angle', 'Surface slope, °', '6')), box('glacier-moves', 'Measured speed, m a year (optional)', ''), example('glacier', { 'glacier-thick': '150', 'glacier-angle': '6', 'glacier-moves': '60' })],
			answer() {
				const ids = ['glacier-thick', 'glacier-angle', 'glacier-moves'], [thick, angle, moves] = ids.map(number);
				if (unread(ids)) return problem(UNREAD);
				if (thick === null || angle === null) return problem('Type the thickness and the slope.');
				if (!(thick > 0 && thick <= 4500 && angle > 0 && angle <= 45) || (moves !== null && moves < 0)) return problem('Use a thickness up to 4,500 m, a slope up to 45°, and a speed of zero or more.');
				const { pull, creep } = Sums.glacier({ thick, angle }), slides = moves === null ? null : moves - creep;
				return [result(`Creeps ${creep < 10 ? say(creep, 2) : near(creep)} m a year at its top`, `The drag on its bed is ${near(pull / 1000)} kPa.`, slides === null ? '' : slides > 0 ? `So about ${near(slides)} m a year is sliding: ${near(slides / moves * 100)}% of it.` : 'That’s more than it was measured at. The ice may be cold, held at its sides, or thinner than you think.'), figure({ graph: { label: 'Speed at each depth', x: { from: 0, to: Math.max(moves ?? 0, creep) * 1.05 || 1, name: 'm a year' }, y: { from: -thick, to: 0, name: 'metres deep' }, lines: [{ points: Array.from({ length: 61 }, (_, i) => { const y = -thick * (1 - i / 60); return [Math.max(0, slides ?? 0) + creep * (1 - (-y / thick) ** 4), y]; }) }] } }), note(`For wide ice at its melting point (Glen’s law, with the usual constant). ${pull > 200000 ? 'Over 200 kPa is rare: check the thickness and slope. ' : ''}Valley sides hold ice back, so real creep is often half of this or less. Colder ice is much stiffer.`)];
			} },

		exposure: { name: 'Exposure age', about: 'How long a rock has been bare, from its beryllium-10. Or how fast it wears.', fields: () => [pair(box('exposure-atoms', 'Atoms a gram of quartz', '75000'), box('exposure-high', 'Height, m', '500')), pair(box('exposure-wear', 'Wears, mm in 1,000 years', '0'), box('exposure-share', 'Sky it can see, %', '100')), example('exposure', { 'exposure-atoms': '75000', 'exposure-high': '500', 'exposure-wear': '0', 'exposure-share': '100' })],
			answer() {
				const ids = ['exposure-atoms', 'exposure-high', 'exposure-wear', 'exposure-share'], [atoms, high, wear, share] = ids.map(number);
				if (unread(ids)) return problem(UNREAD);
				if (atoms === null) return problem('Type the atoms in each gram. 75,000 can also be typed as 7.5e4.');
				if (!(atoms > 0) || (high !== null && !(high >= 0 && high <= 6000)) || (wear !== null && !(wear >= 0 && wear <= 1000)) || (share !== null && !(share > 0 && share <= 100))) return problem('Atoms have to be above zero, height from 0 to 6,000 m, wear from 0 to 1,000, and sky from 1 to 100%.');
				const rate = Sums.SEA * Sums.higher(high ?? 0) * (share ?? 100) / 100, gone = Sums.FADES + Sums.HEAVY * (wear ?? 0) / 10 / 1000 / Sums.REACH, part = atoms * gone / rate, years = part >= 1 ? Infinity : -Math.log(1 - part) / gone, plain = Sums.age(atoms, rate), evenly = Sums.wearFrom(atoms, rate);
				if (years === Infinity) return problem(wear ? `It can’t hold that many while wearing that fast. The most would be about ${near(rate / gone)} atoms. Try less wear.` : 'It can’t hold that many at this height. Check the number, or the height.');
				return [result(`Bare for about ${dated(years)}`, `Here, ${say(rate, 2)} atoms form in each gram a year.`, wear ? `With no wear, it would look like ${dated(plain)}.` : ''), figure({ graph: { label: 'Atoms building up', x: { from: 0, to: years * 1.6 / 1000, name: 'thousand years' }, y: { from: 0, to: Sums.made(years * 1.6, rate, wear ?? 0) / 1000 * 1.1, name: 'thousand atoms a gram' }, lines: [{ points: Array.from({ length: 61 }, (_, i) => { const time = years * 1.6 * i / 60; return [time / 1000, Sums.made(time, rate, wear ?? 0) / 1000]; }) }], dots: [{ x: years / 1000, y: atoms / 1000 }] } }), table(null, [['Or, if it’s been wearing evenly all along', evenly > 0 ? `${say(evenly, 2)} mm in 1,000 years` : 'not possible'], ['Time to wear that top layer off', evenly > 0 ? dated(Sums.REACH / Sums.HEAVY * 10 / evenly * 1000) : '–']]), note('A close estimate for places above about 50° north or south. Expect 10% or so of error, before snow cover, and rock that was bare earlier. Labs use fuller calculations, such as CRONUS.')];
			} },

		scarp: { name: 'Scarp age', about: 'How old a step in loose ground is, from how gentle it has become.', fields: () => [pair(box('scarp-high', 'Ground offset, m', '3'), box('scarp-steep', 'Steepest slope now, °', '14')), pair(box('scarp-flat', 'Slope around it, °', '2'), box('scarp-mix', 'Creep rate, m² in 1,000 years', '1')), example('scarp', { 'scarp-high': '3', 'scarp-steep': '14', 'scarp-flat': '2', 'scarp-mix': '1' })],
			answer() {
				const ids = ['scarp-high', 'scarp-steep', 'scarp-flat', 'scarp-mix'], [high, steep, flat, mix] = ids.map(number);
				if (unread(ids)) return problem(UNREAD);
				if (high === null || steep === null) return problem('Type the offset, and its steepest slope today.');
				if (!(high > 0 && high <= 30 && steep > 0) || (flat !== null && flat < 0) || (mix !== null && !(mix > 0))) return problem('Use an offset from 0 to 30 m, slopes above zero, and a creep rate above zero.');
				if (steep >= 34) return problem('That’s as steep as loose ground can stand, so it’s either very fresh or held together. This can’t date it.');
				const years = Sums.scarpAge({ high, steep, flat: flat ?? 0, mix: mix ?? 1 });
				if (years === null) return problem('Its steepest part has to be steeper than the ground around it.');
				return [result(`About ${dated(years * 1000)}`, `If creep has moved ${say(mix ?? 1)} m² in each 1,000 years.`), figure({ graph: { label: 'The step when fresh, and now', x: { from: -high * 6, to: high * 6, name: 'metres' }, y: { from: -high * 0.8, to: high * 0.8, name: 'metres high' }, lines: [{ points: [[-high * 6, -high / 2], [0, -high / 2], [0, high / 2], [high * 6, high / 2]], look: 'look-faint' }, { points: Array.from({ length: 121 }, (_, i) => { const x = -high * 6 + i * high / 10; return [x, Sums.scarp(x, high, years, mix ?? 1)]; }) }] } }), table(['If the creep rate were', 'Age'], [0.5, 1, 2, 5].map(rate => [say(rate), dated(1000 * Sums.scarpAge({ high, steep, flat: flat ?? 0, mix: rate }))])), note('Only for sand and gravel that isn’t cemented, and for a step made all at once. The creep rate is the weak point: about 1 in the dry western U.S., and several times that where it’s wet or freezes often. Find it from a step nearby whose age you know.')];
			} },

		change: { name: 'Elevation change', about: 'Whether a change between two surveys is real, and how much moved.', fields: () => [trio(box('change-first', 'First survey, ± cm', '15'), box('change-second', 'Second, ± cm', '8'), signedBox('change-moved', 'Change, cm', '-60')), box('change-area', 'Over an area of, m² (optional)', '2500'), note('For ±, use the standard error, often given as RMSE. A drop is below zero.'), example('change', { 'change-first': '15', 'change-second': '8', 'change-moved': '-60', 'change-area': '2500' })],
			answer() {
				const ids = ['change-first', 'change-second', 'change-moved', 'change-area'], [first, second, moved, area] = ids.map(number);
				if (unread(ids)) return problem(UNREAD);
				if ([first, second, moved].includes(null)) return problem('Type how good each survey is, and the change.');
				if (!(first >= 0 && second >= 0 && first + second > 0) || (area !== null && !(area > 0))) return problem('The errors can’t be below zero or both be zero, and the area has to be above it.');
				const made = Sums.change({ first: first / 100, second: second / 100, moved: moved / 100, area: area ?? 1 });
				return [result(made.isReal ? `Real: it ${moved < 0 ? 'dropped' : 'rose'}` : 'Too small to be sure', `A change has to beat ${say(made.least * 100, 2)} cm, and this is ${say(Math.abs(moved))} cm.`, area !== null && made.isReal ? `Over ${say(area)} m², that’s ${near(Math.abs(made.amount), 3)} m³ ${moved < 0 ? 'lost' : 'gained'}.` : ''), figure({ bars: { label: 'Centimetres', most: Math.max(Math.abs(moved), made.least * 100), rows: [{ name: 'Your change', value: Math.abs(moved), look: made.isReal ? 'fill-main' : 'fill-soft', note: `${say(Math.abs(moved))} cm` }, { name: 'Needed to be 95% sure', value: made.least * 100, look: 'fill-second', note: `${say(made.least * 100, 2)} cm` }] } }), table(null, [['Combined error', `${say(made.error * 100, 2)} cm`], ...(area !== null ? [['Volume, if every spot were off together', `± ${near(made.give, 2)} m³`]] : [])]), note('Check it on ground that can’t have moved. If that shows a change too, the surveys don’t line up, and that comes first.')];
			} },

		cases: Places.tool({ el, box, result, problem, typed, select }),

		terms: { name: 'Glossary', about: 'Terms used in geomorphology, with a note on each.', fields: () => [box('terms-find', 'Look for', 'knickpoint, loess, creep…', 'search'), select('terms-group', 'Or pick a subject', [...Facts.GROUPS.map(name => [name, name]), ['all', 'All of them']])],
			answer() {
				const find = String(typed('terms-find')).trim().toLowerCase(), group = typed('terms-group') || Facts.GROUPS[0], has = one => one.name.toLowerCase().includes(find), all = Facts.TERMS.filter(one => find ? `${one.name} ${one.means} ${one.note}`.toLowerCase().includes(find) : group === 'all' || one.group === group).sort((a, b) => (find ? has(b) - has(a) : 0) || a.name.localeCompare(b.name)), stop = words => /[.?!]$/.test(words) ? words : `${words}.`;
				if (!all.length) return problem('No term here matches that. Try part of it, or pick a subject.');
				return [el('div', { className: 'candidates' }, ...all.map(({ name, means, note: more }) => el('div', { className: 'found-item' }, el('h3', { textContent: name }), el('p', { textContent: stop(means) }), el('p', { className: 'muted', textContent: more }))))];
			} },
	};

	start(TOOLS);
})();
