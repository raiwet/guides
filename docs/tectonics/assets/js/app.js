(function () {
	const { say, whole } = Draw, { STAGES, OROGENIES, OCEANS, SUPERS, PLATES, EDGES, CLUES } = Tectonics;

	// The lessons, the problems and the tabs are the shared part of every guide: learn.js. ToolParts is in learn-parts.js
	const learn = Learn({ key: 'tectonics-guide' }), { el, start, data, keep, number, box, pills, result, problem, showTool, showAnswer } = learn;
	const { typed, figure, pair, trio, note, table, select, example, unread, UNREAD } = ToolParts(learn);
	const ticks = (id, all) => el('div', { className: 'choices' }, ...all.map(([value, name]) => el('label', {}, el('input', { type: 'checkbox', name: `tick-${id}`, value, checked: (data.typed[id] || []).includes(value), onchange() { data.typed[id] = [...document.querySelectorAll(`[name="tick-${id}"]:checked`)].map(input => input.value); keep(); showAnswer(); } }), el('span', { textContent: name }))));  // tick any that apply
	const curve = (rule, from, to, count = 60) => Array.from({ length: count + 1 }, (_, i) => { const x = from + (to - from) * i / count; return [x, rule(x)]; });
	const plate = id => Tectonics.find(PLATES, id), ages = ({ from, to }) => to ? `${whole(from)} to ${whole(to)} Ma` : `about ${whole(from)} Ma to now`, small = text => text[0].toLowerCase() + text.slice(1), dotted = text => /[.?!]$/.test(text) ? text : `${text}.`, capital = text => text[0].toUpperCase() + text.slice(1);
	const card = (title, under, ...lines) => el('div', { className: 'found-item' }, el('h3', { textContent: title }), el('p', { className: 'muted', textContent: under }), ...lines.filter(Boolean).map(textContent => el('p', { textContent })));
	// A place, as degrees with north or south, and east or west, so nobody needs a minus sign
	const place = () => [trio(box('speed-north', 'Latitude, °', '48.5'), pills('speed-ns', '', [['', 'North'], ['s', 'South']])), trio(box('speed-east', 'Longitude, °', '126.5'), pills('speed-ew', '', [['', 'West'], ['e', 'East']]))];
	const names = PLATES.map(({ id, name }) => [id, name]).sort((a, b) => a[1].localeCompare(b[1], 'en'));

	const TOOLS = {
		speed: { name: 'Plate speed', about: 'How fast one plate moves past another, at any place.', fields: () => [select('speed-place', 'Fill in a place', [['', 'Choose one…'], ...EDGES.map(({ name }) => [name, name])], '', () => { const one = EDGES.find(({ name }) => name === typed('speed-place')); if (one) Object.assign(data.typed, { 'speed-north': String(Math.abs(one.north)), 'speed-ns': one.north < 0 ? 's' : '', 'speed-east': String(Math.abs(one.east)), 'speed-ew': one.east > 0 ? 'e' : '', 'speed-one': one.moves, 'speed-other': one.against }); keep(); showTool('speed'); }), select('speed-one', 'Plate', names, 'jf'), select('speed-other', 'Measured against', [...names, ['none', 'All plates together']], 'na'), ...place(), example('speed', { 'speed-place': 'Off Vancouver Island', 'speed-one': 'jf', 'speed-other': 'na', 'speed-north': '48.5', 'speed-ns': '', 'speed-east': '126.5', 'speed-ew': '' })],
			answer() {
				const ids = ['speed-north', 'speed-east'], [north, east] = ids.map(number), one = plate(typed('speed-one', 'jf')), against = typed('speed-other', 'na'), other = against === 'none' ? null : plate(against);
				if (unread(ids)) return problem(UNREAD);
				if (north === null || east === null) return problem('Type a latitude and longitude, or choose a place above.');
				if (!(north >= 0 && north <= 90 && east >= 0 && east <= 180)) return problem('Latitude is from 0 to 90, and longitude from 0 to 180. Use the buttons for north, south, east and west.');
				if (one === other) return problem('Pick two different plates.');
				const { speed, heading } = Sums.motion(one, other, typed('speed-ns') === 's' ? -north : north, typed('speed-ew') === 'e' ? east : -east), known = EDGES.find(({ name }) => name === typed('speed-place'));
				return [result(`${say(speed / 10, 2)} cm a year, ${Sums.toward(heading)}`, `${one.name}, measured against ${other ? other.name : 'all plates taken together'}.`, known && known.moves === one.id && known.against === against ? known.what : ''), figure({ heading: { way: heading, speed } }), table(null, [['Direction', `${whole(heading)}° from north`], ['In a million years', `${say(speed, 2)} km`], ['Since 1700', `${say(speed * (new Date().getFullYear() - 1700) / 1000, 2)} m`]]), note('Averages over about the past 3 million years (NNR-MORVEL56). They hold for the stiff middle of each plate. Near an edge, the ground can move quite differently. This doesn’t check that your place is on either plate.')];
			} },

		stages: { name: 'Wilson cycle stages', about: 'What each stage is, what it leaves, and where to see it.', fields: () => [select('stages-id', 'Stage', STAGES.map(({ id, name, short }, i) => [id, `${i + 1}. ${name}: ${short}`]))],
			answer() {
				const one = Tectonics.find(STAGES, typed('stages-id') || 'rift');
				return [result(`${one.name}: ${one.short}`, one.what), figure({ stage: { id: one.id } }), table(null, [['Plates are', small(one.motion)], ['Now', one.now], ['Before', one.old], ['Rocks', one.rocks], ['How to recognize it', one.look], ['Ore', one.ore]])];
			} },

		belt: { name: 'Read a belt', about: 'Tick what you see in an old belt, and get the stages it records.', fields: () => [el('b', { textContent: 'What’s there' }), ticks('belt-clues', CLUES.map(({ id, name }) => [id, name])), example('belt', { 'belt-clues': ['c3', 'c5', 'c9', 'c10'] })],
			answer() {
				const ids = typed('belt-clues', []) || [];
				if (!ids.length) return problem('Tick everything you’ve seen in the belt, whatever its age.');
				const { got, last, missing } = Tectonics.read(ids), closed = ids.some(id => ['suture'].includes(CLUES.find(clue => clue.id === id).stage)), sea = ids.some(id => ['c4', 'c5', 'c6', 'c11'].includes(id)), lines = [];
				if (closed && !sea) lines.push('It was squeezed or heated, but nothing here shows an ocean closed. It could be an old rift that was inverted, or the evidence may be gone.');
				if (closed && sea) lines.push('An ocean probably closed here. Next, work out which side has the arc: that was the upper plate.');
				if (last.id === 'rift') lines.push('This much could be a failed rift. Look for clean sandstone and limestone over it.');
				if (!closed && ['declining', 'terminal'].includes(last.id)) lines.push('Sea floor was sinking, but there’s no sign yet that two continents met.');
				return [result(got.length === 1 ? `One stage: ${small(got[0].name)}` : `${got.length} stages, up to ${small(last.name)}`, ...lines), figure({ flow: { label: 'Stages recorded', steps: STAGES.map(stage => ({ name: `${stage.name}: ${got.includes(stage) ? 'recorded' : missing.includes(stage) ? 'missing' : 'not seen'}`, picked: got.includes(stage), look: 'fill-faint' })) } }), ...(missing.length ? [el('p', {}, el('b', { textContent: 'What to look for next' })), ...missing.map(stage => card(stage.name, capital(stage.short), dotted(stage.look)))] : []), note('This sorts clues. It doesn’t weigh them, or check their ages: rock from two different cycles can sit side by side. Date it before you believe it.')];
			} },

		ocean: { name: 'Opening and closing an ocean', about: 'How wide it gets, how long it lasts, and how deep it is.', fields: () => [pair(box('ocean-speed', 'Opening, cm a year', '4'), box('ocean-age', 'For, million years', '100')), box('ocean-closing', 'Then closing, cm a year', '6'), example('ocean', { 'ocean-speed': '4', 'ocean-age': '100', 'ocean-closing': '6' })],
			answer() {
				const ids = ['ocean-speed', 'ocean-age', 'ocean-closing'], [speed, age, closing] = ids.map(number);
				if (unread(ids)) return problem(UNREAD);
				if (speed === null || age === null) return problem('Type how fast it opens, counting both sides, and for how long.');
				if (!(speed > 0 && speed <= 30 && age > 0 && age <= 1000 && (closing === null || (closing > 0 && closing <= 30)))) return problem('Use speeds over 0 and up to 30 cm a year, and up to 1,000 million years.');
				const wide = Sums.wide(speed, age), shut = closing ? wide / (closing * 10) : null;
				return [result(`${whole(wide)} km wide`, shut ? `Closed again in ${say(shut, 3)} million years, so ${say(age + shut, 3)} million in all.` : ''), figure({ graph: { label: 'Width over time', x: { from: 0, to: age + (shut ?? 0), name: 'million years' }, y: { from: 0, to: wide * 1.1, name: 'km wide' }, lines: [{ points: [[0, 0], [age, wide], ...(shut ? [[age + shut, 0]] : [])] }] } }), table(null, [['Oldest sea floor when widest', `${say(age, 3)} million years`], ['Depth there', `${say(Sums.depth(age), 2)} km, before sediment`], ['That floor is', Sums.sinks(age) > 5 ? 'dense enough to sink' : Sums.sinks(age) > -5 ? 'about as dense as the mantle' : 'too light to sink easily'], ['Depth at the ridge', '2.6 km']]), note(`${wide > 20000 ? 'No ocean on Earth could get that wide. ' : ''}Real oceans open while other parts close, and speeds change. The depths are averages (Stein and Stein, 1992).`)];
			} },

		stretch: { name: 'Stretching and subsidence', about: 'How deep a rifted margin or basin sinks.', fields: () => [pair(box('stretch-times', 'Stretched, times', '2'), box('stretch-age', 'Million years since', '100')), box('stretch-crust', 'Crust before, km', '31.2'), example('stretch', { 'stretch-times': '2', 'stretch-age': '100', 'stretch-crust': '31.2' })],
			answer() {
				const ids = ['stretch-times', 'stretch-age', 'stretch-crust'], [times, age, given] = ids.map(number), crust = given ?? 31.2;
				if (unread(ids)) return problem(UNREAD);
				if (times === null || age === null) return problem('Type the stretching factor and the time since. If the crust was 30 km thick and is now 15, the factor is 2.');
				if (!(times >= 1 && times <= 20 && age >= 0 && age <= 1000 && crust >= 20 && crust <= 60)) return problem('Use a factor from 1 to 20, up to 1,000 million years, and crust from 20 to 60 km.');
				const made = Sums.stretched(times, age, crust), at = when => -Sums.stretched(times, when, crust).total, most = Math.max(150, age);
				return [result(`${say(made.total, 2)} km under water`, `Or about ${say(Sums.filled(made.total), 2)} km of beds, if sediment kept it full.`), figure({ graph: { label: 'Depth over time', x: { from: 0, to: most, name: 'million years after' }, y: { from: Math.floor(Math.min(-1, -made.first - made.most)), to: Math.max(0, Math.ceil(at(0))), name: 'km' }, lines: [{ points: curve(at, 0, most) }], dots: [{ x: age, y: at(age) }] } }), table(null, [['Crust now', `${say(made.crust, 2)} km`], ['Sank at once', `${say(made.first, 2)} km`], ['Sank as it cooled', `${say(made.later, 2)} km`], ['Still to come', `${say(made.most - made.later, 2)} km`]]), note(`${made.first < 0 ? 'Crust this thin to begin with rises at first, as hot mantle takes the place of cold. ' : ''}${times > 4.5 ? 'At this much stretching, sea floor has usually formed. ' : ''}McKenzie’s model (1978): even stretching, all at once, with no magma added and no water depth to begin with. Real margins took 10 to 50 million years to stretch.`)];
			} },

		height: { name: 'Crust thickness and height', about: 'How high thick crust stands, and how long it takes to wear down.', fields: () => { const kind = typed('height-kind'); return [pills('height-kind', 'You know', [['', 'Thickness'], ['high', 'Height']], () => showTool('height')), kind ? box('height-high', 'Average height, km', '4') : box('height-thick', 'Crust, km thick', '60'), box('height-age', 'Worn for, million years', '50'), example('height', kind ? { 'height-kind': 'high', 'height-high': '4', 'height-age': '50' } : { 'height-kind': '', 'height-thick': '60', 'height-age': '50' })]; },
			answer() {
				const byHeight = typed('height-kind') === 'high', id = byHeight ? 'height-high' : 'height-thick', given = number(id), age = number('height-age');
				if (unread([id, 'height-age'])) return problem(UNREAD);
				if (given === null) return problem(byHeight ? 'Type the average height of the area, not of a peak.' : 'Type how thick the crust is.');
				if (byHeight ? !(given >= 0 && given <= 8) : !(given >= 5 && given <= 90)) return problem(byHeight ? 'Use a height from 0 to 8 km.' : 'Use a thickness from 5 to 90 km.');
				if (age !== null && !(age >= 0 && age <= 2000)) return problem('Use up to 2,000 million years.');
				const thick = byHeight ? Sums.thickness(given) : given, high = byHeight ? given : Sums.height(given), wear = age !== null && high > 0 ? Sums.worn(high, age) : null;
				return [result(byHeight ? `Crust about ${whole(thick)} km thick` : high >= 0 ? `About ${say(high, 2)} km high` : `About ${say(-high, 2)} km under water`, high > 0 ? `Its base is ${whole(thick - high)} km below sea level.` : ''), ...(thick >= 35 ? [figure({ columns: { thick: Math.min(90, thick) } })] : []), ...(wear ? [table(null, [[`After ${whole(age)} million years`, wear.left < 0.05 ? 'nearly flat' : `${say(wear.left, 2)} km high`], ['Rock worn off', `${say(wear.off, 2)} km`], ['Wearing then', `${say(wear.rate, 2)} mm a year`], ['To wear flat, in all', `${say(thick - 35, 2)} km of rock`]])] : []), note(`${thick > 75 ? 'Crust over about 75 km thick hardly exists: its base would flow. ' : ''}This is for crust of ordinary density on ordinary mantle, with 35 km standing at sea level. Hot mantle can hold land up a kilometre or two higher, as in British Columbia, and a cold root can hold it down, as in the Shield. Wearing down uses an average for large rivers (Ahnert, 1970), and real rates vary by over ten times.`)];
			} },

		shortening: { name: 'Shortening', about: 'From a cross-section: how much, how thick, and how fast.', fields: () => [pair(box('shortening-before', 'Length before, km', '350'), box('shortening-after', 'Length now, km', '150')), pair(box('shortening-thick', 'Thickness before, km', '35'), box('shortening-age', 'Over, million years', '100')), example('shortening', { 'shortening-before': '350', 'shortening-after': '150', 'shortening-thick': '12', 'shortening-age': '100' })],
			answer() {
				const ids = ['shortening-before', 'shortening-after', 'shortening-thick', 'shortening-age'], [before, after, given, age] = ids.map(number), layer = given ?? 35;
				if (unread(ids)) return problem(UNREAD);
				if (before === null || after === null) return problem('Type the length before and now. The length before is the beds’ own length, measured along them in the section.');
				if (!(before > 0 && after > 0 && before <= 20000)) return problem('Both have to be above zero.');
				if (after > before) return problem(`That’s stretching, by ${say(after / before, 3)} times. For that, use Stretching and subsidence.`);
				if (!(layer > 0 && layer <= 100) || (age !== null && !(age > 0))) return problem('Use a thickness over 0 and up to 100 km, and a time above zero.');
				const { short, share, thick } = Sums.shorten(before, after, layer);
				return [result(`${say(short, 3)} km, or ${whole(share * 100)}%`, `That’s shortened to ${whole(after / before * 100)}% of its length.`), figure({ bars: { label: 'Length', unit: ' km', rows: [{ name: 'Before', value: before }, { name: 'Now', value: after, look: 'fill-second' }] } }), table(null, [['Thickness, if none was lost', `${say(thick, 3)} km`], ...(age ? [['Average rate', `${say(short / age, 2)} mm a year`]] : [])]), note('It’s a lower limit. Beds that wore off the top, went down with the plate, or shrank by cleavage aren’t counted. It only works for a section drawn along the direction of slip, with nothing moving in or out of it.')];
			} },

		wedge: { name: 'Critical taper', about: 'The shape a thrust belt settles at.', fields: () => [pair(box('wedge-inside', 'Friction inside', '1.1'), box('wedge-base', 'Friction on the base', '0.85')), pair(box('wedge-pressure', 'Water pressure, share of the rock’s weight', '0.68'), box('wedge-dip', 'Dip of the base, °', '6')), example('wedge', { 'wedge-inside': '1.1', 'wedge-base': '0.85', 'wedge-pressure': '0.675', 'wedge-dip': '6' })],
			answer() {
				const ids = ['wedge-inside', 'wedge-base', 'wedge-pressure', 'wedge-dip'], [inside, base, pressure, dip] = ids.map(number);
				if (unread(ids)) return problem(UNREAD);
				if ([inside, base, pressure, dip].includes(null)) return problem('Type all four. Rock usually has a friction of 0.6 to 1.1 inside. Water pressure is about 0.4 if it’s ordinary, and up to 0.95 if it’s trapped.');
				if (!(inside > 0 && inside <= 2 && base > 0 && base <= 2 && pressure >= 0 && pressure < 1 && dip >= 0 && dip <= 30)) return problem('Use frictions over 0 and up to 2, pressure from 0 to under 1, and a dip from 0 to 30°.');
				if (base >= inside) return problem('The base has to be weaker than the inside. If it isn’t, there’s nothing for the wedge to slide on.');
				const made = Sums.wedge({ inside, base, pressure, dip });
				if (!made) return problem('No wedge can hold that shape. Try a weaker base or a gentler dip.');
				return [result(made.slope >= 0 ? `Surface slope ${say(made.slope, 2)}°` : 'No surface slope needed', `Taper ${say(made.taper, 2)}°, from surface to base.`), ...(made.slope >= 0 ? [figure({ wedge: { slope: made.slope, dip } })] : [note('The base already dips more than this wedge needs, so it can slide with a flat top, or one that slopes back.')]), note('If the real slope is gentler than this, the belt should be breaking up inside. If it’s steeper, it should be sliding at the base and growing at the front. Dahlen’s formula (1984) for dry land and rock with no cohesion, with the same water pressure all through. The example is western Taiwan, where the measured slope is 2.9°.')];
			} },

		basin: { name: 'Foreland basin', about: 'How far a plate bends down beside mountains.', fields: () => [pair(box('basin-high', 'Rock piled on, km', '3'), box('basin-wide', 'Belt’s width, km', '200')), box('basin-stiff', 'Stiff part of the plate, km', '50'), example('basin', { 'basin-high': '3', 'basin-wide': '200', 'basin-stiff': '50' })],
			answer() {
				const ids = ['basin-high', 'basin-wide', 'basin-stiff'], [high, wide, stiff] = ids.map(number);
				if (unread(ids)) return problem(UNREAD);
				if ([high, wide, stiff].includes(null)) return problem('Type all three. The stiff part is called the elastic thickness: about 10 to 30 km for young or warm plates, and 50 to 100 or more for old ones.');
				if (!(high > 0 && high <= 15 && wide >= 10 && wide <= 2000 && stiff >= 2 && stiff <= 150)) return problem('Use up to 15 km of rock, a width from 10 to 2,000 km, and a stiff part from 2 to 150 km.');
				const { deep, edge, bulge, rise } = Sums.bend({ high, wide, stiff });
				return [result(`${say(deep, 2)} km deep, ${whole(edge)} km wide`, 'Full of sediment, and measured from the front of the mountains.'), figure({ basin: { high, wide, stiff } }), table(null, [['Top of the bulge', `${whole(bulge)} km from the front`], ['Bulge’s height', `about ${whole(rise)} m`]]), note('One even load, on an unbroken plate of the same strength all over. A broken plate, or load hidden below, gives a deeper and narrower basin. The rock piled on isn’t the height of the mountains: most of it ends up below the old surface.')];
			} },

		exhumation: { name: 'Exhumation rate', about: 'How fast rock came up, from a cooling age.', fields: () => [select('exhumation-clock', 'Mineral and method', [['70', 'Apatite, helium: 70 °C'], ['110', 'Apatite, fission tracks: 110 °C'], ['180', 'Zircon, helium: 180 °C'], ['240', 'Zircon, fission tracks: 240 °C'], ['300', 'Biotite, argon: 300 °C'], ['400', 'Muscovite, argon: 400 °C'], ['530', 'Hornblende, argon: 530 °C']], '110'), pair(box('exhumation-age', 'Age, million years', '20'), box('exhumation-each', '°C for each km', '25')), box('exhumation-surface', 'Surface, °C', '10'), example('exhumation', { 'exhumation-clock': '110', 'exhumation-age': '20', 'exhumation-each': '25', 'exhumation-surface': '10' })],
			answer() {
				const ids = ['exhumation-age', 'exhumation-each', 'exhumation-surface'], [age, each, top] = ids.map(number), heat = Number(typed('exhumation-clock') || 110), surface = Number.isFinite(top) && top !== null ? top : 10;
				if (unread(ids)) return problem(UNREAD);
				if (age === null || each === null) return problem('Type the age and how fast it warms with depth. If you don’t know, 25 °C a km is usual.');
				if (!(age > 0 && age <= 4500 && each >= 5 && each <= 150 && surface >= -30 && surface <= 40)) return problem('Use an age up to 4,500 million years, 5 to 150 °C a km, and a surface from −30 to 40 °C.');
				const { deep, rate } = Sums.exhumed(heat, each, age, surface);
				return [result(`${say(rate, 2)} mm a year`, `It was ${say(deep, 2)} km down, ${say(age, 3)} million years ago.`, rate > 3 ? 'That’s very fast: an active range, a wet one, or a large normal fault.' : rate > 0.5 ? 'That’s fast: a mountain belt while it’s active.' : rate > 0.05 ? 'That’s middling: an old belt, or gentle hills.' : 'That’s very slow: a craton.'), ...(rate > 1 ? [note('At over about 1 mm a year, rock carries its heat up with it, so it warms faster with depth than you typed. The true rate is probably lower.')] : []), note('It’s an average since then, and it may have come in bursts. It’s how fast rock neared the surface, not how fast the land rose. Closing temperatures move by tens of degrees with grain size and cooling rate: the Metamorphic Guide has a tool for that.')];
			} },

		magnetism: { name: 'Latitude from magnetism', about: 'Where a rock formed, from its tilt, and how wide an ocean was.', fields: () => [pair(box('magnetism-one', 'Tilt in one block, °', '20'), box('magnetism-two', 'In another, same age, °', '55')), example('magnetism', { 'magnetism-one': '20', 'magnetism-two': '55' })],
			answer() {
				const ids = ['magnetism-one', 'magnetism-two'], [one, two] = ids.map(number);
				if (unread(ids)) return problem(UNREAD);
				if (one === null) return problem('Type the tilt, after putting the beds back to level. Leave off any minus sign.');
				if (![one, two ?? 0].every(value => value >= 0 && value <= 90)) return problem('Tilt is from 0 to 90°.');
				const first = Sums.latitude(Math.min(one, 89.99)), second = two === null ? null : Sums.latitude(Math.min(two, 89.99)), km = value => value * 111.2;
				return [result(`${whole(first)}° from the equator${second === null ? '' : `, and ${whole(second)}°`}`, second === null ? 'North or south: the tilt alone doesn’t say.' : `At least ${say(km(Math.abs(first - second)), 2)} km apart, north to south, if both were on the same side of the equator.`), figure({ graph: { label: 'Tilt by latitude', x: { from: 0, to: 90, name: 'degrees from the equator' }, y: { from: 0, to: 90, name: 'tilt, degrees' }, lines: [{ points: curve(at => Sums.tilt(Math.min(at, 89.9)), 0, 90) }], dots: [{ x: first, y: one, name: 'one' }, ...(second === null ? [] : [{ x: second, y: two, name: 'another', look: 'fill-third' }])] } }), ...(second === null ? [] : [table(null, [['On opposite sides of the equator', `${say(km(first + second), 2)} km apart`]])]), note('For an average of many samples over 10,000 years or more. It can’t give distance east to west. Sediment often reads 5 to 15° too shallow, since grains are flattened as it’s buried. An error of 5° in latitude is 550 km.')];
			} },

		orogenies: { name: 'Orogenies', about: 'When each happened, what met, and what it left.', fields: () => [box('orogenies-find', 'Look for', 'Grenville, Quebec, gold…', 'search'), select('orogenies-region', 'Where', [['', 'Everywhere'], ['Canada', 'Canada'], ['World', 'The rest of the world']])],
			answer() {
				const find = String(typed('orogenies-find')).trim().toLowerCase(), region = typed('orogenies-region'), all = OROGENIES.filter(one => (!region || one.region === region) && `${one.name} ${one.where} ${one.met} ${one.ocean} ${one.left}`.toLowerCase().includes(find)).sort((a, b) => b.from - a.from);
				if (!all.length) return problem('No orogeny here matches that. Try a place, or part of a name.');
				return [figure({ chart: { label: 'Orogenies', rows: all, ...(all.length === 1 ? { from: all[0].from * 1.2, to: 0 } : {}) } }), ...all.map(one => card(one.name, `${capital(ages(one))}. ${capital(one.where)}`, `What met: ${small(dotted(one.met)).replace(/^(north|china|europe|india|arabia|greenland|iberia|laurentia|nazca)\b/, capital)}`, one.ocean && `Ocean closed: ${dotted(one.ocean)}`, `What it left: ${/^(The |A |Some |Long |Folded|Granite|Tin|Gem|Marble|Base)/.test(one.left) ? small(dotted(one.left)) : dotted(one.left)}`)), note('Ma is millions of years ago. Dates are rounded, and differ between authors and along each belt.')];
			} },

		oceans: { name: 'Oceans, lost and living', about: 'When each opened and closed, and where its remains are.', fields: () => [box('oceans-find', 'Look for', 'Iapetus, Tibet, Yukon…', 'search')],
			answer() {
				const find = String(typed('oceans-find')).trim().toLowerCase(), all = OCEANS.filter(one => `${one.name} ${one.between} ${one.remains} ${one.note}`.toLowerCase().includes(find)).sort((a, b) => b.opened - a.opened);
				if (!all.length) return problem('No ocean here matches that. Try a place where its remains might be.');
				return [figure({ chart: { label: 'Oceans', rows: all.map(({ name, opened, closed }) => ({ name, from: opened, to: closed })), ...(all.length === 1 ? { from: all[0].opened * 1.2, to: 0 } : {}) } }), ...all.map(one => card(one.name, one.closed ? `Opened about ${whole(one.opened)} Ma, and closed by about ${whole(one.closed)}` : `Opened about ${whole(one.opened)} Ma. Still there`, `Between ${dotted(one.between)}`, one.closed ? `What’s left: ${dotted(one.remains.replace(/^(The|Central|Under) /, small))}` : '', dotted(one.note))), note('Opening dates are for the first sea floor, and are rough for the older ones.')];
			} },

		when: { name: 'What was happening', about: 'Type an age, and see what was colliding and which oceans were open.', fields: () => [box('when-age', 'Million years ago', '430'), example('when', { 'when-age': '1850' })],
			answer() {
				const age = number('when-age');
				if (unread(['when-age'])) return problem(UNREAD);
				if (age === null) return problem('Type an age in millions of years, like 430. For 1.85 billion, type 1850.');
				if (!(age >= 0 && age <= 4540)) return problem('Use 0 to 4,540 million years. If you typed billions, multiply by 1,000.');
				if (age > 3000) return [result('Before this list starts', 'The oldest orogeny here began about 2,720 million years ago. Older rock has been through its own, but how plates worked then is still debated.')];
				const { active, open, whole: joined, older, newer } = Tectonics.at(age), order = [...active].sort((a, b) => (a.region === 'Canada' ? 0 : 1) - (b.region === 'Canada' ? 0 : 1));
				return [result(age === 0 ? 'Now' : `${whole(age)} million years ago`, joined ? `Most land was together, in ${joined.name}. ${joined.sure}.` : older && newer ? `Between ${older.name} and ${newer.name}.` : older ? `Since ${older.name} broke up.` : 'Before the first supercontinent in this list.'), figure({ chart: { label: 'Supercontinents', age, rows: SUPERS.map(one => ({ name: one.name.split(',')[0], from: one.whole[0], to: one.whole[1], picked: one === joined })), to: 0, from: Math.max(2750, age) } }), el('h3', { textContent: order.length ? 'Orogenies' : 'No orogeny in this list' }), ...order.map(one => card(one.name, `${capital(ages(one))}. ${capital(one.where)}`, dotted(one.met))), ...(open.length ? [el('h3', { textContent: 'Oceans open' }), el('p', { textContent: `${open.map(({ name }) => name).join(', ')}.` })] : []), note('Only what’s in this guide’s lists, which lean toward Canada. There was always more going on.')];
			} },

		cases: Places.tool({ el, box, result, problem, typed, select }),

		terms: { name: 'Glossary', about: 'Terms used for plates and mountains, with a note on each.', fields: () => [box('terms-find', 'Look for', 'aulacogen, vergence, nappe…', 'search'), select('terms-group', 'Or pick a subject', [...Facts.GROUPS.map(name => [name, name]), ['all', 'All of them']])],
			answer() {
				const find = String(typed('terms-find')).trim().toLowerCase(), group = typed('terms-group') || Facts.GROUPS[0], has = one => one.name.toLowerCase().includes(find), all = Facts.TERMS.filter(one => find ? `${one.name} ${one.means} ${one.note}`.toLowerCase().includes(find) : group === 'all' || one.group === group).sort((a, b) => (find ? has(b) - has(a) : 0) || a.name.localeCompare(b.name));
				if (!all.length) return problem('No term here matches that. Try part of it, or pick a subject.');
				return [el('div', { className: 'candidates' }, ...all.map(({ name, means, note: more }) => el('div', { className: 'found-item' }, el('h3', { textContent: name }), el('p', { textContent: dotted(means) }), el('p', { className: 'muted', textContent: more }))))];
			} },
	};

	start(TOOLS);
})();
