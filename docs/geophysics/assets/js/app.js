(function () {
	const { say } = Figures, { ROCKS, PROPERTIES, LOGS, METHODS, TARGETS, suited, rockOf } = Properties, whole = Math.round;

	// The lessons, the problems and the tabs are the shared part of every guide: learn.js
	const learn = Learn({ key: 'geophysics-guide' }), { el, data, keep, start, isIn, box, pasteBox, pills, result, problem, showTool, showAnswer } = learn, parts = ToolParts(learn), { read, given, or } = Amounts(parts.typed);  // given: 1,500 is fifteen hundred

	// ── Pieces the tools share ───────────────────
	const { figure, pair, trio, note, table, typed, select, example } = parts;
	const UNREAD = 'One of those numbers can’t be read.';
	const rounded = (value, places = 0) => Number(value.toFixed(places)).toLocaleString('en-CA');
	const facts = pairs => el('dl', { className: 'facts' }, ...pairs.map(([name, value]) => el('div', {}, el('dt', { textContent: name }), el('dd', { textContent: value })))), broken = ids => ids.some(id => given(id) !== null && !Number.isFinite(given(id))), say2 = value => value.toLocaleString('en-CA', { minimumFractionDigits: 1, maximumFractionDigits: 2 });
	const SCORES = ['No use here', 'Helps a little', 'Good', 'Best bet'];

	const TOOLS = {
		choose: { name: 'Survey selection', about: 'Ranks survey methods for a target and its depth of cover.', fields: () => [select('target', 'Looking for', TARGETS.map(({ id, name }) => [id, name]), 'vms'), box('cover', 'Cover on top, in metres', '40'), pills('clay', 'Is there much clay on top?', [['', 'No'], ['yes', 'Yes']]), example('choose', { target: 'uranium', cover: '300', clay: '' })],
			answer() {
				const cover = given('cover') ?? 0, target = TARGETS.find(({ id }) => id === typed('target', 'vms')) ?? TARGETS[0];
				if (!(cover >= 0)) return problem('Type the depth of cover as a number, in metres.');
				const all = suited(target.id, cover, Boolean(typed('clay'))), [best] = all, unused = Object.keys(METHODS).filter(id => !(id in target.suits));
				return [result(best.score >= 1 ? METHODS[best.method].name : 'Nothing sees it well', best.score >= 1 ? best.why : 'It’s too deep, or too hidden. Look for something bigger beside it, or drill.'),
					el('div', { className: 'surveys' }, ...all.map(({ method, score, why, notes }) => { const { name, costs, bad } = METHODS[method]; return el('div', { className: `survey${score < 1 ? ' survey-weak' : ''}` }, el('h3', {}, name, el('span', { className: 'survey-score', textContent: SCORES[Math.round(score)] })), el('p', { textContent: [why, ...notes].join(' ') }), el('p', { className: 'muted', textContent: `${costs} Watch for: ${bad.charAt(0).toLowerCase()}${bad.slice(1)}` })); })),
					...(unused.length ? [note(`Not much help for this one: ${unused.map(id => METHODS[id].name.toLowerCase().replace(/^ip\b/, 'IP')).join(', ')}.`)] : []), ...(target.deposit ? [el('p', {}, el('a', { href: `/guides/deposit/?deposit=${target.deposit}`, textContent: `${target.name} in the Deposit Guide` }))] : []), note('The depth limits are rough. A big target shows from deeper, and a small one from less.')];
			} },

		body: { name: 'Anomaly depth', about: 'Turns the width and height of a gravity or magnetic high into a depth, and what might be there.', fields: () => [pills('body-field', 'Survey', [['', 'Gravity'], ['magnetic', 'Magnetics']], () => showTool('body')), ...(typed('body-field') ? [] : [pills('body-shape', 'Shape', [['', 'Round'], ['pipe', 'Long and flat-lying']])]), pair(box('body-half', 'Half-width, m', '80'), box('body-peak', typed('body-field') ? 'Peak, nT' : 'Peak, mGal', typed('body-field') ? '150' : '0.4')), note('The half-width is how far from the peak it takes to drop to half. Take away the broad background first.'), ...(typed('body-field') ? [] : [box('body-contrast', 'How much denser than the rock around it, g/cm³', '1.5')]), example('body', typed('body-field') ? { 'body-half': '80', 'body-peak': '150' } : { 'body-half': '80', 'body-peak': '0.4', 'body-contrast': '1.5' })],
			answer() {
				const half = given('body-half'), peak = given('body-peak'), contrast = given('body-contrast'), isMagnetic = Boolean(typed('body-field')), isPipe = !isMagnetic && typed('body-shape') === 'pipe';
				if (half === null) return problem('Type the half-width.');
				if (broken(['body-half', 'body-peak', 'body-contrast']) || !(half > 0) || (peak !== null && !(peak > 0)) || (contrast !== null && !(contrast > 0))) return problem('Use numbers above zero. For a low, type its size without the minus, and read “denser” as “lighter”.');
				const depth = half * Physics.HALF[isMagnetic ? 'magnet' : isPipe ? 'pipe' : 'ball'], out = [`That’s to the middle, and it’s about the deepest it could be. The top is closer. A wide, shallow body can look just the same.`];
				let radius = null;
				if (peak && !isMagnetic) {
					if (!isPipe) { const tonnes = Physics.extraTonnes(peak, depth); out.push(`It holds about ${say(tonnes)} tonnes more than the rock it replaced.`); }
					if (contrast) { radius = isPipe ? Math.sqrt(peak * depth / (1e5 * 2 * Math.PI * 6.6743e-11 * contrast * 1000)) : Math.cbrt(peak * depth * depth / (1e5 * 4 / 3 * Math.PI * 6.6743e-11 * contrast * 1000)); out.push(radius < depth ? `At ${say(contrast)} g/cm³ heavier, it would be about ${say(radius)} m in radius, so its top is ${say(depth - radius)} m down.` : 'At that contrast, it would stick out of the ground. So it’s denser, or it isn’t that shape.'); }
				}
				const size = radius && radius < depth ? radius : depth * 0.25, reads = isMagnetic ? x => (peak || 100) * Physics.magnetBall(x, depth, size, 1, 90) / Physics.magnetBall(0, depth, size, 1, 90) : x => (peak || 1) * (isPipe ? Physics.pipe(x, depth, size, 1) / Physics.pipe(0, depth, size, 1) : Physics.ball(x, depth, size, 1) / Physics.ball(0, depth, size, 1));
				return [result(`About ${say(depth)} m deep`, ...out), figure({ anomaly: { bodies: [{ x: 0, depth, radius: size, look: isMagnetic ? 'body magnet' : 'body' }], reads, half, unit: peak ? (isMagnetic ? 'nT' : 'mGal') : '', span: Math.max(half * 3.2, 1) } }), ...(isMagnetic ? [note('This assumes the field points nearly straight down, as it does in Saskatchewan, and that the rock hasn’t kept an old field of its own.')] : [])];
			} },

		rocks: { name: 'Rock properties', about: 'What rocks are like to each survey, and if two of them can be told apart.', fields: () => [pair(select('rock-one', 'This', ROCKS.map(({ id, name }) => [id, name]), 'pyrite'), select('rock-other', 'Against this', ROCKS.map(({ id, name }) => [id, name]), 'granite'))],
			answer() {
				const one = rockOf(typed('rock-one', 'pyrite')) ?? ROCKS[0], other = rockOf(typed('rock-other', 'granite')) ?? ROCKS[1];
				if (one === other) return problem('That’s the same rock twice. Change either one.');
				const range = ([from, to]) => `${say(from)} to ${say(to)}`, SURVEY = { density: 'gravity', magnetic: 'magnetics', resistivity: 'EM or resistivity', velocity: 'seismic' };
				const isApart = id => one[id][0] > other[id][1] || other[id][0] > one[id][1], apart = Object.keys(PROPERTIES).filter(isApart);
				return [result(apart.length ? `Try ${apart.map(id => SURVEY[id]).join(', ')}` : 'No sure way', apart.length ? 'Their ranges don’t overlap for those, so the contrast should be real.' : 'Every range overlaps. Measure some of your own samples: a real pair is usually clearer than a table.'),
					...Object.entries(PROPERTIES).map(([id, [name, unit]]) => el('div', {}, el('h3', { textContent: `${name}${isApart(id) ? '' : ': overlaps'}` }), figure({ ranges: { isLog: ['magnetic', 'resistivity'].includes(id), unit, rows: [one, other].map((rock, i) => ({ name: rock.name.replace('Massive pyrite or zinc', 'Massive pyrite'), from: rock[id][0], to: rock[id][1], picked: !i })) } }))),
					el('p', { textContent: `${one.name}: ${one.note}` }), el('p', { textContent: `${other.name}: ${other.note}` }),
					el('details', {}, el('summary', { textContent: 'The whole table' }), table(['', 'Density', 'Magnetic', 'Resistivity', 'Velocity'], ROCKS.map(rock => [rock.name, ...Object.keys(PROPERTIES).map(id => range(rock[id]))])))];
			} },

		seismic: { name: 'Seismic reflection', about: 'Time to depth and back, reflection strength, and the thinnest bed you can resolve.', fields: () => [el('h3', { textContent: 'Time and depth' }), trio(box('velocity', 'Velocity, km/s', '3'), box('two-way', 'Two-way time, ms', '1000'), box('echo-depth', 'Or depth, m', '')), box('hertz', 'Main frequency, Hz', '40'), el('h3', { textContent: 'An echo' }), pair(box('above-density', 'Density above', '2.45'), box('above-velocity', 'Velocity above', '2.9')), pair(box('below-density', 'Density below', '2.65'), box('below-velocity', 'Velocity below', '5')), example('seismic', { velocity: '3', 'two-way': '1000', 'echo-depth': '', hertz: '40', 'above-density': '2.45', 'above-velocity': '2.9', 'below-density': '2.65', 'below-velocity': '5' })],
			answer() {
				const [velocity, time, depth, hertz] = ['velocity', 'two-way', 'echo-depth', 'hertz'].map(given), sides = ['above-density', 'above-velocity', 'below-density', 'below-velocity'].map(given), out = [];
				if (broken(['velocity', 'two-way', 'echo-depth', 'hertz', 'above-density', 'above-velocity', 'below-density', 'below-velocity'])) return problem(UNREAD);
				if ([velocity, time, depth, hertz, ...sides].some(value => value !== null && !(value > 0))) return problem('These all have to be above zero.');
				if (velocity > 10 || sides[1] > 10 || sides[3] > 10) return problem('Velocity is in km/s here, so 3,000 m/s is 3.');
				if (velocity && time) out.push(result(`${rounded(Physics.depthOf(time, velocity))} m deep`, `${say(velocity)} km/s × ${rounded(time)} ms / 2. It’s only as good as the average velocity: 5% off there is 5% off here.`));
				else if (velocity && depth) out.push(result(`${rounded(2 * depth / velocity)} ms`, 'Two-way time: down and back.'));
				if (velocity && hertz) out.push(result(`${say(Physics.thinnest(velocity, hertz))} m is the thinnest bed`, 'About a quarter of a wavelength. The top and base of thinner ones merge.'));
				if (sides.every(Boolean)) { const bounce = Physics.reflection(sides.slice(0, 2), sides.slice(2)); out.push(result(`${whole(Math.abs(bounce) * 100)}% is reflected`, Math.abs(bounce) < 0.03 ? 'That’s very weak. It may not show.' : bounce > 0 ? 'It’s right way up: the rock below is stiffer.' : 'It’s flipped: the rock below is softer.', sides[1] < sides[3] ? `Refraction works here. Past ${say(Physics.critical(sides[1], sides[3]))}°, sound runs along the top of the faster layer.` : 'Refraction can’t see this one, since the layer below is slower.')); }
				return out.length ? out : problem('Type a velocity, and a time or a depth. Or fill in both sides of an echo.');
			} },

		logs: { name: 'Log interpretation', about: 'Names the rock from its log readings, and works out porosity, shale and water.', fields: () => [el('h3', { textContent: 'The readings' }), trio(box('log-gamma', 'Gamma, API', '30'), box('log-density', 'Density, g/cm³', '2.35'), box('log-neutron', 'Neutron, %', '15', 'text')), trio(box('log-sonic', 'Sonic, µs/m', ''), box('log-resist', 'Resistivity, ohm-m', '20'), box('log-water', 'Water resistivity', '0.05')), note('Neutron is on a limestone scale, in percent. Leave out what you don’t have.'),
			select('log-rock', 'The rock', [['', 'Work it out'], ...['sandstone', 'limestone', 'dolomite'].map(id => [id, LOGS[id].name])], ''), el('details', { open: ['log-clean', 'log-shale'].some(id => typed(id)) }, el('summary', { textContent: 'Gamma for shale' }), pair(box('log-clean', 'Clean rock reads', '20'), box('log-shale', 'Shale reads', '110'))), example('logs', { 'log-gamma': '25', 'log-density': '2.35', 'log-neutron': '15', 'log-sonic': '', 'log-resist': '20', 'log-water': '0.05', 'log-rock': '' })],
			answer() {
				const [gamma, density, neutron, sonic, resist, water] = ['log-gamma', 'log-density', 'log-neutron', 'log-sonic', 'log-resist', 'log-water'].map(given), clean = given('log-clean') ?? 20, shale = given('log-shale') ?? 110;
				if (broken(['log-gamma', 'log-density', 'log-neutron', 'log-sonic', 'log-resist', 'log-water', 'log-clean', 'log-shale'])) return problem(UNREAD);
				if ([gamma, density, neutron, sonic, resist].every(value => value === null)) return problem('Type the readings from one bed.');
				if (density !== null && !isIn(density, 1, 5)) return problem('Density should be between 1 and 5 g/cm³. In kg/m³, divide by 1,000.');
				if (neutron !== null && !isIn(neutron, -15, 100)) return problem('Neutron should be a percent. If yours is a fraction, like 0.15, multiply by 100.');
				if ([gamma, sonic, resist, water].some(value => value !== null && !(value >= 0)) || !(shale > clean)) return problem('Readings can’t be below zero, and shale has to read higher than clean rock.');
				const guesses = guessRock({ gamma, density, neutron, sonic }), picked = typed('log-rock'), [first, second] = guesses, rock = picked || (first && ['sandstone', 'limestone', 'dolomite'].includes(first.rock) ? first.rock : ''), out = [];
				if (first && !picked) out.push(result(first.rock ? `${LOGS[first.rock].name}${first.gas ? ', maybe with gas' : ''}` : first.name, first.why, second && second.off < first.off + 0.35 ? `It could also be ${(second.rock ? LOGS[second.rock].name : second.name).toLowerCase()}. Check the cuttings.` : ''));
				const lines = [];
				if (gamma !== null && !['halite', 'sylvite', 'carnallite', 'anhydrite', 'coal'].includes(first?.rock)) { const share = Physics.clay(gamma, clean, shale); lines.push(['Shale', `${whole(share * 100)}% at most`]); }
				let holes = null;
				if (rock) {
					const solid = LOGS[rock], found = [];
					if (density !== null) found.push(['From density', Physics.porosity(density, solid.density, 1)]);
					if (neutron !== null) found.push(['From neutron', (neutron - solid.neutron) / 100]);
					if (sonic) found.push(['From sonic', Physics.porosity(sonic, solid.sonic, Properties.WATER.sonic)]);
					for (const [name, value] of found) lines.push([name, `${say(whole(value * 1000) / 10)}%`]);
					const both = found.filter(([name]) => name !== 'From sonic').map(([, value]) => Math.max(0, value));
					holes = both.length === 2 ? (both[0] - both[1] > 0.06 ? Physics.both(...both) : (both[0] + both[1]) / 2) : found.length ? Math.max(0, found[0][1]) : null;
					if (both.length === 2) lines.push([both[0] - both[1] > 0.06 ? 'Together, for gas' : 'Averaged', `${say(whole(holes * 1000) / 10)}%`]);
					if (found.some(([name, value]) => name === 'From density' && value < -0.01)) out.push(note(`It’s denser than solid ${rock}, so it isn’t only ${rock}.`));
				}
				if (holes !== null && resist && water) {
					if (holes < 0.03) lines.push(['Water', 'Too tight to say']); else { const share = Physics.waterShare(resist, holes, water); lines.push(['Water saturation', `${whole(share * 100)}%`], ['Oil or gas', `${whole((1 - share) * 100)}%`]); }
				}
				if (lines.length) out.push(el('div', {}, el('h3', { textContent: rock ? `As ${LOGS[rock].name.toLowerCase()}` : 'Also' }), table(['', ''], lines)));
				out.push(note(`Porosity takes the water as 1 g/cm³ and 620 µs/m.${lines.some(([name]) => /^Water/.test(name)) ? ' Water uses Archie’s rule, with a = 1 and m = n = 2. It’s no good in shaly rock.' : ''} Always check it against the cuttings.`));
				return out;
			} },

		lag: { name: 'Lag time', about: 'How long cuttings take to come up, and which depth they’re from.', fields: () => [pasteBox('lag-sections', 'Hole, pipe and length on each row: mm, mm, m', '222 127 1650\n222 165 150', 4), note('One row for each part with a different size: around the casing, the drill pipe, the collars.'), pair(box('lag-pump', 'Pump, m³/min', '2'), box('lag-stroke', 'Each stroke, m³', '0.012')), pair(box('lag-rate', 'Drilling, m/hour', '20'), box('lag-depth', 'Bit depth now, m', '1800')), box('lag-washout', 'Washout, %', '0'), example('lag', { 'lag-sections': '222 127 1650\n222 165 150', 'lag-pump': '2', 'lag-stroke': '0.012', 'lag-rate': '20', 'lag-depth': '1800', 'lag-washout': '' })],
			answer() {
				const rows = String(typed('lag-sections')).split('\n').filter(line => /\S/.test(line)), sections = rows.map(line => line.trim().split(/[\s,;]+/).map(Number)), [pump, stroke, rate, depth, washout] = ['lag-pump', 'lag-stroke', 'lag-rate', 'lag-depth', 'lag-washout'].map(given);
				if (!rows.length) return problem('Type the hole and pipe sizes. For one size all the way down, one row is enough.');
				if (broken(['lag-pump', 'lag-stroke', 'lag-rate', 'lag-depth', 'lag-washout'])) return problem(UNREAD);
				const bad = sections.findIndex(([hole, pipe, length, ...rest]) => rest.length || !(hole > pipe) || !(pipe > 0) || !(length > 0));
				if (bad >= 0) return problem(`Row ${bad + 1} needs three numbers: hole, pipe, then length. The hole has to be wider than the pipe.`);
				if (sections.some(([hole]) => hole < 40)) return problem('Sizes are in millimetres here. For inches, multiply by 25.4.');
				if ([pump, stroke, rate, depth].some(value => value !== null && !(value > 0)) || washout < 0) return problem('These all have to be above zero.');
				const plain = Physics.annulus(sections.map(([hole, pipe, length]) => ({ hole, pipe, length }))), volume = plain * (1 + (washout ?? 0) / 100), minutes = pump ? volume / pump : null, behind = minutes && rate ? rate * minutes / 60 : null, total = sections.reduce((sum, [, , length]) => sum + length, 0);
				return [result(minutes ? `${rounded(minutes, minutes < 20 ? 1 : 0)} minutes` : `${say(volume)} m³ around the pipe`, minutes ? `There’s ${say(volume)} m³ around the pipe${washout ? `, with ${say(washout)}% added for washouts` : ''}.` : 'Type the pump rate to get the time.', stroke ? `${rounded(volume / stroke)} strokes. Count these instead of minutes if the pump changes speed.` : '',
					behind ? depth ? behind < depth ? `The rock on the shaker now was cut at about ${rounded(depth - behind, 1)} m, ${say(behind)} m above the bit.` : 'Nothing from this depth has come up yet.' : `The rock on the shaker is from ${say(behind)} m above the bit.` : ''), figure({ well: { up: 1 } }),
					...(depth && Math.abs(depth - total) > 5 ? [note(`Your rows add up to ${rounded(total)} m, but the bit is at ${rounded(depth)}. They should match.`)] : []), note('It leaves out washouts unless you add some, tool joints, and chips slipping back. Check it with a tracer.')];
			} },

		gravity: { name: 'Gravity reduction', about: 'Turns a tied gravity reading into free-air and Bouguer anomalies.', fields: () => [box('gravity-reading', 'Gravity, mGal', '981,020.5'), pair(box('gravity-latitude', 'Latitude, degrees', '54.77'), box('gravity-height', 'Height, m', '305')), pair(box('gravity-density', 'Slab density, g/cm³', '2.67'), box('gravity-terrain', 'Terrain correction, mGal', '0')), example('gravity', { 'gravity-reading': '981,392.4', 'gravity-latitude': '54.77', 'gravity-height': '305', 'gravity-density': '2.67', 'gravity-terrain': '0.12' })],
			answer() {
				const ids = ['gravity-reading', 'gravity-latitude', 'gravity-height'], [reading, latitude, height] = ids.map(given), density = or('gravity-density', 2.67), terrain = or('gravity-terrain');
				if (ids.every(id => given(id) === null)) return problem('Type a reading, with its latitude and height, or fill in the example.');
				if (broken([...ids, 'gravity-density', 'gravity-terrain'])) return problem(UNREAD);
				if (ids.some(id => given(id) === null)) return problem('It needs all three: the reading, the latitude and the height.');
				if (Math.abs(latitude) > 90) return problem('Latitude runs from −90 to 90.');
				if (reading < 976000 || reading > 984000) return problem('Absolute gravity is near 981,000 mGal in Saskatchewan. Tie the meter’s reading to a base station first.');
				if (!(density > 0) || density > 5) return problem('Rock density is usually 1.8 to 3.3 g/cm³.');
				const { normal, free, bouguer } = Sums.reduce({ reading, latitude, height, density, terrain }), mgal = value => `${(Math.round(value * 100) / 100 || 0).toLocaleString('en-CA', { minimumFractionDigits: 2, maximumFractionDigits: 2 }).replace('-', '−')} mGal`;
				return [result(`${mgal(bouguer)}, ${terrain ? 'complete' : 'simple'} Bouguer`, `The free-air anomaly is ${mgal(free)}.`), table(['Step', 'mGal'], [['Reading', mgal(reading)], ['Normal gravity at this latitude (GRS80)', `−${mgal(normal)}`], ['Free-air, 0.3086 a metre', `+${mgal(Sums.freeAir(height))}`], [`Slab at ${say(density)} g/cm³`, `−${mgal(Sums.slab(height, density))}`], ['Terrain', `+${mgal(terrain)}`]].map(([name, value]) => [name, value.replace(' mGal', '').replace('+−', '−').replace('−−', '+')])), note('A regional low of tens of milligals is normal over thick crust. Look at differences between stations, not the value itself. It leaves out the atmosphere and the Earth’s curvature, which matter for regional work.')];
			} },

		profile: { name: 'Residual and half-width', about: 'Removes a straight background from a profile, then measures the peak and its half-width.', fields: () => [pasteBox('profile-rows', 'Distance and reading on each line', '0 1.02\n50 1.05\n100 1.21', 8), pair(box('profile-ends', 'Background points each end', '3'), select('profile-kind', 'Survey', [['ball', 'Gravity'], ['magnet', 'Magnetics']])), example('profile', { 'profile-kind': 'ball', 'profile-ends': '3', 'profile-rows': '0 2.10\n50 2.13\n100 2.17\n150 2.22\n200 2.29\n250 2.41\n300 2.58\n350 2.72\n400 2.67\n450 2.56\n500 2.50\n550 2.50\n600 2.52\n650 2.55\n700 2.58' })],
			answer() {
				const lines = String(typed('profile-rows')).split('\n').filter(line => /\S/.test(line)), points = lines.map(line => line.trim().split(/[\s;]+/).slice(0, 2).map(read)), ends = or('profile-ends', 3), kind = typed('profile-kind', 'ball');
				if (!lines.length) return problem('Paste a profile, or fill in the example.');
				const bad = points.findIndex(point => point.length < 2 || point.some(value => !Number.isFinite(value)));
				if (bad >= 0) return problem(`Row ${bad + 1} needs two numbers: distance, then reading.`);
				if (!(ends >= 1) || !Number.isInteger(ends) || points.length < 2 * ends + 3) return problem('It needs at least three points between the background ones at each end.');
				if (new Set(points.map(([x]) => x)).size < points.length) return problem('Two rows have the same distance.');
				const { left, peak, at, half, back } = Sums.residual(points, ends), xs = left.map(([x]) => x), ys = left.map(([, y]) => y), high = Math.max(...ys, 0), low = Math.min(...ys, 0), room = (high - low) * 0.12 || 1, all = [...points].sort((a, b) => a[0] - b[0]), raw = all.map(([, y]) => y);
				if (!peak) return problem('There’s nothing left after the background is removed.');
				const deep = half && half * Physics.HALF[kind];
				return [result(`Peak ${say(peak)} at ${say(at)} m`, half ? `Half-width: ${say(half)} m. For a compact body, that puts its centre near ${say(deep)} m deep${kind === 'magnet' ? ', if the field is steep' : ''}.` : 'The curve doesn’t fall to half on either side, so extend the line.', half && kind === 'ball' ? `Excess mass: about ${say(Physics.extraTonnes(Math.abs(peak), deep))} tonnes${peak < 0 ? ' missing' : ''}, if the readings are in mGal and metres.` : ''),
					figure({ graph: { label: 'The profile, and the background', x: { from: xs[0], to: xs.at(-1), name: 'Metres' }, y: { from: Math.min(...raw) - room, to: Math.max(...raw) + room, name: 'Reading' }, lines: [{ points: all }, { points: [[xs[0], back(xs[0])], [xs.at(-1), back(xs.at(-1))]], look: 'look-second' }] } }), figure({ graph: { label: 'The residual', x: { from: xs[0], to: xs.at(-1), name: 'Metres' }, y: { from: low - room, to: high + room, name: 'Residual' }, lines: [{ points: left }] } }), note('Try more or fewer background points. If the answer changes a lot, the background isn’t well defined.')];
			} },

		lines: { name: 'Line spacing and cost', about: 'Line-kilometres, cost, and whether the spacing suits the target.', fields: () => [trio(box('lines-area', 'Area, km²', '50'), box('lines-spacing', 'Spacing, m', '100'), box('lines-tie', 'Tie lines, m', '1,000')), trio(box('lines-height', 'Sensor height, m', '40'), box('lines-cover', 'Cover, m', '30'), box('lines-target', 'Target width, m', 'Optional')), pair(box('lines-rate', 'Price a line-km, $', 'Optional'), box('lines-fixed', 'Mobilization, $', 'Optional')), example('lines', { 'lines-area': '60', 'lines-spacing': '100', 'lines-tie': '1,000', 'lines-height': '35', 'lines-cover': '40', 'lines-target': '150', 'lines-rate': '95', 'lines-fixed': '60,000' })],
			answer() {
				const [area, spacing] = ['lines-area', 'lines-spacing'].map(given), tie = or('lines-tie'), height = or('lines-height', 40), cover = or('lines-cover'), target = given('lines-target'), rate = given('lines-rate'), fixed = or('lines-fixed');
				if (area === null && spacing === null) return problem('Type an area and a line spacing.');
				if (broken(['lines-area', 'lines-spacing', 'lines-tie', 'lines-height', 'lines-cover', 'lines-target', 'lines-rate', 'lines-fixed'])) return problem(UNREAD);
				if (!(area > 0) || !(spacing > 0)) return problem('The area and the spacing have to be above zero.');
				if ([tie, cover, fixed].some(value => value < 0) || !(height > 0) || (target !== null && !(target > 0)) || (rate !== null && !(rate > 0))) return problem('Those have to be above zero.');
				const long = Sums.lineLength({ area, spacing, tie }), away = height + cover, lost = 100 * Sums.aliased(away, spacing);
				return [result(`${rounded(long)} line-kilometres`, rate ? `About $${rounded(long * rate + fixed)}${fixed ? ', with mobilization' : ''}.` : '', target ? target >= 2 * spacing ? `At least two lines will cross a target ${say(target)} m wide.` : target >= spacing ? 'One line is sure to cross the target, but maybe not two. Aim for half its width.' : `The target could fall between lines. There’s about a ${whole(100 * target / spacing)}% chance that one crosses it.` : ''),
					figure({ rows: { rows: [0.5, 1, 2].map(times => ({ name: `${say(spacing * times)} m lines`, value: Sums.lineLength({ area, spacing: spacing * times, tie }), note: `${rounded(Sums.lineLength({ area, spacing: spacing * times, tie }))} km`, look: times === 1 ? 'fill-second' : 'fill-soft' })) } }),
					el('p', { textContent: `For magnetics, sources ${say(away)} m from the sensor lose about ${lost < 0.1 ? 'under 0.1' : say(lost)}% of their detail at this spacing. ${lost < 5 ? 'That’s well sampled.' : lost < 21 ? 'That’s acceptable for mapping, and rough for derivatives.' : 'That’s undersampled: expect beads along the lines.'}` }), note('The detail lost comes from how the magnetic spectrum fades with height. Prices vary a lot with season and access, so get quotes.')];
			} },

		array: { name: 'Electrode arrays', about: 'Median depth, spread length and geometric factor, and apparent resistivity from a reading.', fields: () => [select('array-kind', 'Array', Facts.ARRAYS.map(({ id, name }) => [id, name]), 'dipole', () => showTool('array')), pair(box('array-spacing', 'Electrode spacing, m', '25'), ...(['wenner', 'polepole'].includes(typed('array-kind', 'dipole')) ? [] : [box('array-n', 'Separation, n', '6')])), pair(box('array-volts', 'Voltage, mV', 'Optional'), box('array-amps', 'Current, mA', 'Optional')), example('array', { 'array-kind': 'dipole', 'array-spacing': '50', 'array-n': '6', 'array-volts': '1.2', 'array-amps': '900' })],
			answer() {
				const kind = typed('array-kind', 'dipole'), { name, layout, good, weak } = Facts.ARRAYS.find(({ id }) => id === kind) ?? Facts.ARRAYS[0], isFixed = ['wenner', 'polepole'].includes(kind), spacing = given('array-spacing'), n = isFixed ? 1 : or('array-n', 1), volts = given('array-volts'), amps = given('array-amps');
				if (spacing === null) return problem('Type the electrode spacing.');
				if (broken(['array-spacing', ...(isFixed ? [] : ['array-n']), 'array-volts', 'array-amps'])) return problem(UNREAD);
				if (!(spacing > 0) || !(n > 0) || n > 50) return problem('The spacing has to be above zero, and n from about 1 to 20.');
				if ((volts === null) !== (amps === null)) return problem('For resistivity, it needs both the voltage and the current.');
				if (amps !== null && !(amps > 0)) return problem('The current has to be above zero.');
				const deep = Sums.median(kind, spacing, n), factor = Sums.factor(kind, spacing, n), spread = { wenner: 3, schlumberger: 2 * n + 1, dipole: n + 2, poledipole: n + 1, polepole: 1 }[kind] * spacing;
				return [result(`Median depth about ${say(deep)} m`, `Half the signal comes from above that, in uniform ground. The spread is ${say(spread)} m long${/pole-|polep|poledi/.test(kind) || kind.startsWith('pole') ? ', plus the distant electrode' : ''}.`, volts !== null ? `Apparent resistivity: ${say(factor * Math.abs(volts) / amps)} ohm-metres.` : ''), facts([['Layout', `${layout.charAt(0).toUpperCase()}${layout.slice(1)}.`], ['Geometric factor', `${say(factor)} m`], ['Good for', `${good.charAt(0).toUpperCase()}${good.slice(1)}.`], ['Weakness', `${weak.charAt(0).toUpperCase()}${weak.slice(1)}.`]]),
					...(isFixed ? [] : [table(['n', 'Median depth, m', 'Factor, m'], [1, 2, 3, 4, 5, 6, 8].map(value => [String(value), say(Sums.median(kind, spacing, value)), say(Sums.factor(kind, spacing, value))]))]), note('Conductive layers near surface make it see less deeply. Resistive ones make it see deeper.')];
			} },

		emdepth: { name: 'EM depth', about: 'Skin depth for a frequency, or diffusion depth for a time.', fields: () => [box('em-resistivity', 'Resistivity, ohm-metres', '1,000'), pair(box('em-hertz', 'Frequency, Hz', '30'), box('em-time', 'Or time after switch-off, ms', '5')), example('emdepth', { 'em-resistivity': '5,000', 'em-hertz': '30', 'em-time': '2' })],
			answer() {
				const resistivity = given('em-resistivity'), hertz = given('em-hertz'), time = given('em-time'), out = [];
				if (resistivity === null || (hertz === null && time === null)) return problem('Type a resistivity, and a frequency or a time.');
				if (broken(['em-resistivity', 'em-hertz', 'em-time'])) return problem(UNREAD);
				if (!(resistivity > 0) || (hertz !== null && !(hertz > 0)) || (time !== null && !(time > 0))) return problem('These all have to be above zero.');
				const metres = value => value >= 1000 ? `${say(value / 1000)} km` : `${say(value)} m`;
				if (hertz !== null) out.push(result(`Skin depth: ${metres(Physics.skinDepth(resistivity, hertz))}`, `At ${say(hertz)} Hz, the signal is down to 37% there.`));
				if (time !== null) out.push(result(`Diffusion depth: ${metres(Sums.diffusion(resistivity, time))}`, `Where currents are strongest, ${say(time)} ms after switch-off.`));
				return [...out, table(['Ground', 'Ohm-metres', ...(hertz !== null ? ['Skin depth'] : []), ...(time !== null ? ['Diffusion depth'] : [])], [['Salty clay', 5], ['Prairie till', 25], ['Shield till', 300], ['Athabasca sandstone', 5000], ['Fresh granite', 20000]].map(([name, value]) => [name, say(value), ...(hertz !== null ? [metres(Physics.skinDepth(value, hertz))] : []), ...(time !== null ? [metres(Sums.diffusion(value, time))] : [])])), note('It’s for uniform ground. How deep a system can detect a conductor also depends on its power, the noise, and the conductor’s size.')];
			} },

		conductor: { name: 'Conductance', about: 'Conductance from the decay of an EM response, and what might cause it.', fields: () => [note('Either type the time constant, or two late readings and their times.'), box('conductor-tau', 'Time constant, ms', '4'), pair(box('conductor-t1', 'First time, ms', '5'), box('conductor-v1', 'Reading', '120')), pair(box('conductor-t2', 'Second time, ms', '10'), box('conductor-v2', 'Reading', '35')), box('conductor-size', 'Smaller dimension of the conductor, m', '200'), example('conductor', { 'conductor-tau': '', 'conductor-t1': '6', 'conductor-v1': '88', 'conductor-t2': '12', 'conductor-v2': '31', 'conductor-size': '200' })],
			answer() {
				const two = ['conductor-t1', 'conductor-v1', 'conductor-t2', 'conductor-v2'], [t1, v1, t2, v2] = two.map(given), typedTau = given('conductor-tau'), size = or('conductor-size', 200);
				if (typedTau === null && two.every(id => given(id) === null)) return problem('Type a time constant, or two late readings with their times.');
				if (broken(['conductor-tau', 'conductor-size', ...two])) return problem(UNREAD);
				if (!(size > 0) || (typedTau !== null && !(typedTau > 0))) return problem('These have to be above zero.');
				if (typedTau === null && (two.some(id => !(given(id) > 0)) || !(t2 > t1))) return problem('It needs both times and both readings, above zero, with the later time second.');
				if (typedTau === null && !(v2 < v1)) return problem('The second reading should be smaller than the first, since the response decays.');
				const tau = typedTau ?? (t2 - t1) / Math.log(v1 / v2), siemens = Sums.conductanceOf(tau, size);
				return [result(`About ${say(siemens)} siemens`, `Time constant: ${say(tau)} ms.`, siemens < 5 ? 'That’s weak: clay, a shear zone, or salty water.' : siemens < 30 ? 'Moderate: graphite or stringer sulphide are both possible.' : siemens < 200 ? 'Strong: massive sulphide, or thick graphite.' : 'Very strong. Nickel-copper sulphide and thick pyrrhotite reach this.'),
					figure({ decays: { lines: [{ name: 'Overburden', constant: 0.25, look: 'look-faint' }, { name: 'This conductor', constant: Math.min(60, Math.max(0.05, tau)), look: 'look-main' }] } }), note('It uses the usual thin-plate rule, S = 10τ / (μ₀ × size). A size that’s wrong by half makes the conductance wrong by half. Use late times, where the decay is a straight line on a log plot. The pale curve is typical conductive cover.')];
			} },

		radar: { name: 'Radar depth', about: 'Depth from an echo’s time, or time from a depth, with the resolution.', fields: () => [select('radar-ground', 'Material', Facts.RADAR.filter(({ name }) => name !== 'Air').map(({ name }) => [name, name]), 'Dry sand'), pair(box('radar-time', 'Echo time, ns', '120'), box('radar-depth', 'Or depth, m', '')), pair(box('radar-hertz', 'Antenna, MHz', '200'), box('radar-own', 'Your own permittivity', 'Optional')), example('radar', { 'radar-ground': 'Dry sand', 'radar-time': '120', 'radar-depth': '', 'radar-hertz': '200', 'radar-own': '' })],
			answer() {
				const picked = Facts.RADAR.find(({ name }) => name === typed('radar-ground', 'Dry sand')) ?? Facts.RADAR[2], own = given('radar-own'), time = given('radar-time'), depth = given('radar-depth'), hertz = or('radar-hertz', 200), permittivity = own ?? picked.permittivity;
				if (time === null && depth === null) return problem('Type an echo time or a depth.');
				if (broken(['radar-own', 'radar-time', 'radar-depth', 'radar-hertz'])) return problem(UNREAD);
				if ([time, depth].some(value => value !== null && !(value > 0)) || !(hertz > 0)) return problem('These have to be above zero.');
				if (!(permittivity >= 1) || permittivity > 100) return problem('Permittivity runs from 1, for air, to about 80, for water.');
				const speed = Sums.radarSpeed(permittivity), out = time !== null ? `${say(Sums.radarDepth(time, permittivity))} m deep` : `${say(2 * depth / speed)} ns`;
				return [result(out, `Velocity: ${speed.toFixed(3)} m/ns, at a permittivity of ${say(permittivity)}.`, `At ${say(hertz)} MHz, layers closer than about ${say(100 * Sums.radarWave(hertz, permittivity) / 4)} cm merge.`), ...(own === null ? [el('p', { textContent: `Typical reach in ${picked.name.toLowerCase()}: ${picked.reach}.` })] : []), note('Moisture changes permittivity more than anything else. Measure the velocity on site, from a hyperbola over a pipe or a reflector at a known depth.')];
			} },

		ratios: { name: 'Radiometric ratios', about: 'Compares potassium, uranium and thorium with average crust, and works out the ratios.', fields: () => [trio(box('ratio-k', 'K, %', '2.3'), box('ratio-u', 'eU, ppm', '2.7'), box('ratio-th', 'eTh, ppm', '10.5')), example('ratios', { 'ratio-k': '5.2', 'ratio-u': '3.1', 'ratio-th': '9.4' })],
			answer() {
				const ids = ['ratio-k', 'ratio-u', 'ratio-th'], [K, U, Th] = ids.map(given), { ORDINARY } = Figures;
				if (ids.every(id => given(id) === null)) return problem('Type the three concentrations.');
				if (broken(ids)) return problem(UNREAD);
				if (ids.some(id => !(given(id) > 0))) return problem('All three have to be above zero.');
				if (K > 60) return problem('Potassium is in percent. Pure sylvite is 52%.');
				const times = { K: K / ORDINARY.K, U: U / ORDINARY.U, Th: Th / ORDINARY.Th }, byK = times.K / times.Th, byU = times.U / times.Th, isLow = Object.values(times).every(value => value < 0.4);
				return [result(isLow ? 'All three are low' : byK > 1.5 && byU > 1.5 ? 'Potassium and uranium are both raised' : byK > 1.5 ? 'Potassium is raised' : byU > 1.5 ? 'Uranium is raised' : byK < 0.6 ? 'Potassium is low for its thorium' : 'In proportion', isLow ? 'Water, wet soil, or a mafic or carbonate rock.' : byK > 1.5 ? 'Thorium hasn’t kept up, so potassium may have been added by fluid. Some granites do this as well.' : byU > 1.5 ? 'Uranium may have been added, or it’s radon. Check the ground, and the time of day it was flown.' : byK < 0.6 ? 'It may have been leached by weathering, or it’s a thorium-rich rock.' : 'It looks like ordinary variation in rock type.'),
					figure({ counts: { K, U, Th } }), table(['Ratio', 'Here', 'Average crust'], [['K/Th', say(K / Th), say(ORDINARY.K / ORDINARY.Th)], ['U/Th', say(U / Th), say(ORDINARY.U / ORDINARY.Th)], ['U/K', say(U / K), say(ORDINARY.U / ORDINARY.K)], ['Heat production, µW/m³', say(Sums.heat({ K, U, Th })), say(Sums.heat(ORDINARY))], ['Gamma log, about', `${whole(Sums.api({ K, U, Th }))} API`, `${whole(Sums.api(ORDINARY))} API`]]), note('K/Th is in percent over ppm. Compare with your own background, not only with the crust. Heat production uses Rybach’s formula, at 2.7 g/cm³.')];
			} },

		probe: { name: 'Gamma probe grade', about: 'Corrects counts for dead time, and turns them into eU₃O₈.', fields: () => [pasteBox('probe-rows', 'Depth and counts a second on each line', '421.0 1200\n421.1 5400\n421.2 18800', 7), pair(box('probe-dead', 'Dead time, µs', '4'), box('probe-factor', 'Counts a second for 1% eU₃O₈', '20,000')), pair(box('probe-hole', 'Hole correction, ×', '1'), box('probe-cutoff', 'Cut-off, %', '0.1')), example('probe', { 'probe-rows': '421.0 900\n421.1 2600\n421.2 9800\n421.3 27500\n421.4 41000\n421.5 38200\n421.6 21400\n421.7 7300\n421.8 1900\n421.9 800', 'probe-dead': '4', 'probe-factor': '20,000', 'probe-hole': '1.08', 'probe-cutoff': '0.1' })],
			answer() {
				const lines = String(typed('probe-rows')).split('\n').filter(line => /\S/.test(line)), rows = lines.map(line => line.trim().split(/[\s;]+/).slice(0, 2).map(read)), dead = or('probe-dead'), factor = given('probe-factor'), hole = or('probe-hole', 1), cutoff = or('probe-cutoff', 0.1);
				if (!lines.length) return problem('Paste the depths and counts, or fill in the example.');
				if (broken(['probe-dead', 'probe-factor', 'probe-hole', 'probe-cutoff'])) return problem(UNREAD);
				const bad = rows.findIndex(row => row.length < 2 || row.some(value => !Number.isFinite(value) || value < 0));
				if (bad >= 0) return problem(`Row ${bad + 1} needs two numbers: depth, then counts a second.`);
				if (rows.length < 2 || rows.some(([depth], i) => i && !(depth > rows[i - 1][0]))) return problem('It needs at least two rows, with depth increasing.');
				if (!(factor > 0)) return problem('Type the probe’s calibration: how many counts a second it gives for 1% eU₃O₈.');
				if (dead < 0 || !(hole > 0) || cutoff < 0) return problem('Those can’t be below zero.');
				const most = Math.max(...rows.map(([, count]) => count)) * dead * 1e-6;
				if (most >= 0.7) return problem('The probe is nearly blind at those counts, so no correction can be trusted. Use a less sensitive detector.');
				const graded = rows.map(([depth, count]) => ({ depth, count, real: Sums.trueCount(count, dead), grade: Sums.trueCount(count, dead) * hole / factor })), step = (rows.at(-1)[0] - rows[0][0]) / (rows.length - 1), over = graded.filter(({ grade }) => grade >= cutoff), metal = over.reduce((sum, { grade }) => sum + grade * step, 0), long = over.length * step;
				return [result(over.length ? `${say(long)} m at ${say(metal / long)}% eU₃O₈` : 'Nothing above the cut-off', over.length ? `Between ${say2(over[0].depth)} and ${say2(over.at(-1).depth)} m, at a cut-off of ${say(cutoff)}%. Grade × thickness: ${say(metal)} m%.` : '', most > 0.05 ? `At the peak, dead time hid ${whole(most * 100)}% of the counts.` : ''),
					figure({ graph: { label: 'Grade down the hole', x: { from: rows[0][0], to: rows.at(-1)[0], name: 'Depth, m', ticks: [0, 0.5, 1].map(part => { const depth = rows[0][0] + part * (rows.at(-1)[0] - rows[0][0]); return [depth, say2(depth)]; }) }, y: { from: 0, to: Math.max(...graded.map(({ grade }) => grade), cutoff) * 1.15, name: '% eU₃O₈' }, lines: [{ points: graded.map(({ depth, grade }) => [depth, grade]) }], marks: [{ y: cutoff, name: 'cut-off' }] } }), ...(graded.length <= 40 ? [table(['Depth', 'Counts', 'Corrected', '% eU₃O₈'], graded.map(({ depth, count, real, grade }) => [say2(depth), rounded(count), rounded(real), say(grade)]))] : []), note('Use your own probe’s factors, from its test pits. This doesn’t separate thin beds, which a probe smears over about half a metre. eU₃O₈ also assumes uranium and its decay products have stayed together, so check it against assays.')];
			} },

		refraction: { name: 'Refraction depth', about: 'Depth to bedrock from velocities and an intercept time, and how long a line you’d need.', fields: () => [pair(box('refract-slow', 'Cover velocity, km/s', '1.5'), box('refract-fast', 'Bedrock velocity, km/s', '5')), pair(box('refract-time', 'Intercept time, ms', '25'), box('refract-depth', 'Or depth to plan for, m', '')), example('refraction', { 'refract-slow': '1.6', 'refract-fast': '5.2', 'refract-time': '28', 'refract-depth': '' })],
			answer() {
				const [slow, fast, time, depth] = ['refract-slow', 'refract-fast', 'refract-time', 'refract-depth'].map(given);
				if (slow === null || fast === null || (time === null && depth === null)) return problem('Type both velocities, and an intercept time or a depth.');
				if (broken(['refract-slow', 'refract-fast', 'refract-time', 'refract-depth'])) return problem(UNREAD);
				if (slow > 20 || fast > 20) return problem('Velocities are in km/s here: 1,500 m/s is 1.5.');
				if (!(slow > 0) || [time, depth].some(value => value !== null && !(value > 0))) return problem('These have to be above zero.');
				if (!(fast > slow)) return problem('Bedrock has to be faster than the cover. If it isn’t, refraction can’t see it.');
				const deep = time !== null ? Sums.refractor({ intercept: time, slow, fast }) : depth, zero = Sums.interceptOf(deep, slow, fast), cross = Sums.crossover(deep, slow, fast), end = cross * 2.2;
				return [result(time !== null ? `Bedrock at about ${say(deep)} m` : `Intercept: ${say(zero)} ms`, `Bedrock’s wave arrives first beyond ${say(cross)} m. Use a line of at least ${say(Math.ceil(cross * 2 / 10) * 10)} m, and shoot both ends.`),
					figure({ graph: { label: 'First arrivals against distance', x: { from: 0, to: end, name: 'Metres from the shot' }, y: { from: 0, to: (zero + end / fast) * 1.35, name: 'Milliseconds' }, lines: [{ points: [[0, 0], [end, end / slow]], look: 'look-second' }, { points: [[0, zero], [end, zero + end / fast]] }], marks: [{ x: cross, name: 'crossover' }] } }), note('It’s for two flat layers. If bedrock slopes, the two ends give different answers, and the truth is between them.')];
			} },

		stiffness: { name: 'Velocity and stiffness', about: 'Poisson’s ratio and elastic moduli from P- and S-wave velocities.', fields: () => [trio(box('stiff-p', 'Vp, km/s', '5.8'), box('stiff-s', 'Vs, km/s', '3.3'), box('stiff-density', 'Density, g/cm³', '2.65')), note('From a sonic log in µs/m, divide 1,000 by the reading.'), example('stiffness', { 'stiff-p': '4.6', 'stiff-s': '2.5', 'stiff-density': '2.55' })],
			answer() {
				const [p, s] = ['stiff-p', 'stiff-s'].map(given), own = given('stiff-density');
				if (p === null || s === null) return problem('Type both velocities.');
				if (broken(['stiff-p', 'stiff-s', 'stiff-density'])) return problem(UNREAD);
				if (p > 20) return problem('Velocities are in km/s here: 5,800 m/s is 5.8.');
				if (!(s > 0) || !(p > 0) || (own !== null && !(own > 0))) return problem('These have to be above zero.');
				if (!(p > s * Math.SQRT2)) return problem('P has to be at least 1.41 times S in any ordinary rock. Check the picks.');
				const density = own ?? Sums.gardner(p), { shear, poisson, young, bulk } = Sums.stiffness({ p, s, density });
				return [result(`Poisson’s ratio ${poisson.toFixed(2)}`, `Vp/Vs is ${(p / s).toFixed(2)}. ${poisson < 0.15 ? 'That’s low: gas, or very quartz-rich rock.' : poisson < 0.32 ? 'That’s typical of solid rock.' : poisson < 0.42 ? 'That’s high: soft shale, or fractured and wet.' : 'That’s very high: soft, saturated ground.'}`), table(['Modulus', 'GPa'], [['Young’s', say(young)], ['Shear', say(shear)], ['Bulk', say(bulk)]]), note(`${own === null ? `Density is estimated from Vp, at ${density.toFixed(2)} g/cm³ (Gardner’s rule, for sedimentary rock). ` : ''}These are dynamic values. A press in a lab usually gives lower ones, so don’t design with these directly.`)];
			} },

		avo: { name: 'AVO', about: 'How a reflection changes with angle, from the rock above and below.', fields: () => [note('Above the boundary'), trio(box('avo-p1', 'Vp, km/s', '2.9'), box('avo-s1', 'Vs, km/s', '1.35'), box('avo-d1', 'Density', '2.42')), note('Below it'), trio(box('avo-p2', 'Vp, km/s', '2.3'), box('avo-s2', 'Vs, km/s', '1.45'), box('avo-d2', 'Density', '2.1')), example('avo', { 'avo-p1': '2.9', 'avo-s1': '1.35', 'avo-d1': '2.42', 'avo-p2': '2.3', 'avo-s2': '1.45', 'avo-d2': '2.1' })],
			answer() {
				const ids = ['avo-p1', 'avo-s1', 'avo-d1', 'avo-p2', 'avo-s2', 'avo-d2'], [p1, s1, d1, p2, s2, d2] = ids.map(given);
				if (ids.every(id => given(id) === null)) return problem('Type the velocities and densities, or fill in the example.');
				if (broken(ids)) return problem(UNREAD);
				if (ids.some(id => !(given(id) > 0))) return problem('It needs all six, above zero.');
				if (Math.max(p1, p2) > 20 || Math.max(d1, d2) > 6) return problem('Velocities are in km/s, and densities in g/cm³.');
				if (!(p1 > s1 * 1.2) || !(p2 > s2 * 1.2)) return problem('P has to be clearly faster than S, on both sides.');
				const { intercept, gradient, at, kind } = Sums.shuey({ p: p1, s: s1, density: d1 }, { p: p2, s: s2, density: d2 }), most = Math.max(...[0, 15, 30, 35].map(angle => Math.abs(at(angle))), 0.05) * 1.2, minus = value => value.toFixed(3).replace('-', '−');
				return [result(kind ? `Class ${kind} response` : 'Not a gas-sand pattern', { 1: 'A peak that weakens with angle.', 2: 'Weak straight down, with a trough that grows.', 3: 'A trough that strengthens with angle.', 4: 'A trough that weakens with angle.', '': 'A peak that gets stronger with angle, or nearly no change.' }[kind], `Intercept ${minus(intercept)}, gradient ${minus(gradient)}.`), figure({ graph: { label: 'Reflection strength against angle', x: { from: 0, to: 35, name: 'Angle of incidence, degrees' }, y: { from: -most, to: most, name: 'Reflection coefficient' }, lines: [{ points: Array.from({ length: 36 }, (_, angle) => [angle, at(angle)]) }] } }), note('It uses Shuey’s two-term approximation, which is good to about 30°. The class describes a shape. It isn’t proof of gas, so run it again with water in the same rock.')];
			} },

		water: { name: 'Water saturation', about: 'Archie’s equation with your own exponents, and water resistivity corrected for temperature.', fields: () => [pair(box('water-rt', 'Deep resistivity, ohm-m', '12'), box('water-phi', 'Porosity, %', '14')), trio(box('water-rw', 'Water resistivity', '0.08'), box('water-from', 'Measured at, °C', '25'), box('water-to', 'Formation, °C', '60')), trio(box('water-a', 'a', '1'), box('water-m', 'm', '2'), box('water-n', 'n', '2')), example('water', { 'water-rt': '12', 'water-phi': '14', 'water-rw': '0.08', 'water-from': '25', 'water-to': '60', 'water-a': '1', 'water-m': '2', 'water-n': '2' })],
			answer() {
				const ids = ['water-rt', 'water-phi', 'water-rw'], [resist, share, given_rw] = ids.map(given), from = given('water-from'), to = given('water-to'), [a, m, n] = [['water-a', 1], ['water-m', 2], ['water-n', 2]].map(([id, usual]) => or(id, usual));
				if (ids.every(id => given(id) === null)) return problem('Type the resistivity, porosity and water resistivity.');
				if (broken([...ids, 'water-from', 'water-to', 'water-a', 'water-m', 'water-n'])) return problem(UNREAD);
				if (ids.some(id => !(given(id) > 0)) || !(a > 0) || !(m > 0) || !(n > 0)) return problem('It needs all three, above zero.');
				if (share < 1 || share > 60) return problem('Porosity is in percent here: 0.14 is 14.');
				if ((from === null) !== (to === null)) return problem('To correct for temperature, it needs both temperatures.');
				if ([from, to].some(value => value !== null && (value < -10 || value > 250))) return problem('Those temperatures don’t look right.');
				const real = from === null ? given_rw : Sums.warmer(given_rw, from, to), pores = share / 100, wet = a * real / pores ** m, at = (one, power) => 100 * Physics.waterShare(resist, pores, real, { a, m: one, n: power }), sat = at(m, n);
				return [result(`${whole(sat)}% water`, `So ${whole(100 - sat)}% oil or gas. ${sat > 99 ? 'It’s wet.' : sat > 60 ? 'It would mostly produce water.' : sat > 45 ? 'Marginal, unless the water is held in place by small pores.' : 'Encouraging, if the zone is clean and thick enough.'}`, `Full of water, it would read ${say(wet)} ohm-metres.`), ...(from === null ? [] : [el('p', { textContent: `At ${say(to)} °C, the water’s resistivity is ${say(real)} ohm-metres.` })]), figure({ rows: { unit: '%', most: 100, rows: [m - 0.2, m, m + 0.2].map(one => ({ name: `m = ${one.toFixed(1)}`, value: at(one, n), note: `${whole(at(one, n))}% water`, look: one === m ? 'fill-second' : 'fill-soft' })) } }), note('The bars show how much the answer depends on m. It’s for clean rock: with shale, it overstates the water.')];
			} },

		imagedip: { name: 'Dip from a televiewer', about: 'Dip of a plane from the height of its sine curve.', fields: () => [pair(box('image-high', 'Height of the curve, mm', '140'), box('image-hole', 'Hole diameter, mm', '96')), box('image-low', 'Direction of the lowest point, degrees', 'Optional'), example('imagedip', { 'image-high': '140', 'image-hole': '96', 'image-low': '215' })],
			answer() {
				const [high, hole, low] = ['image-high', 'image-hole', 'image-low'].map(given);
				if (high === null || hole === null) return problem('Type the curve’s height and the hole’s diameter.');
				if (broken(['image-high', 'image-hole', 'image-low'])) return problem(UNREAD);
				if (high < 0 || !(hole > 0)) return problem('The height can’t be below zero, and the diameter has to be above it.');
				if (low !== null && (low < 0 || low > 360)) return problem('A direction runs from 0 to 360.');
				const dip = Math.atan(high / hole) * 180 / Math.PI, compass = value => String(whole(value) % 360).padStart(3, '0');
				return [result(`${whole(dip)}° dip${low === null ? '' : `, toward ${compass(low)}`}`, low === null ? 'Add the direction of the lowest point to get the dip direction.' : `Strike ${compass((low + 270) % 360)}, by the right-hand rule.`, `In core, its alpha angle would be ${whole(90 - dip)}°.`), figure({ graph: { label: 'The curve on the unrolled wall', x: { from: 0, to: 360, name: 'Around the hole', ticks: [[0, 'N'], [90, 'E'], [180, 'S'], [270, 'W'], [360, 'N']] }, y: { from: -Math.max(high, 10) * 0.7, to: Math.max(high, 10) * 0.7, name: 'mm', ticks: [0] }, lines: [{ points: Array.from({ length: 91 }, (_, i) => i * 4).map(x => [x, -high / 2 * Math.cos((x - (low ?? 180)) * Math.PI / 180)]) }] } }), el('p', {}, 'This is for a vertical hole. For an angled one, use the alpha and beta tools in the ', el('a', { href: '/guides/structure/', textContent: 'Structure Guide' }), '.')];
			} },

		tools: { name: 'Logging tools', about: 'What each log measures, what it’s for, and what misleads it.', fields: () => [select('tools-which', 'Log', [...Facts.LOGGING.map(({ name }) => [name, name]), ['mineral', 'Tools for mineral holes']])],
			answer() {
				if (typed('tools-which') === 'mineral') return [el('div', { className: 'surveys' }, ...Facts.MINERAL.map(({ name, use }) => el('div', { className: 'survey' }, el('h3', { textContent: name }), el('p', { textContent: `${use.charAt(0).toUpperCase()}${use.slice(1)}.` }))))];
				const { name, measures, tells, fooled } = Facts.LOGGING.find(({ name }) => name === typed('tools-which')) ?? Facts.LOGGING[0], big = text => `${text.charAt(0).toUpperCase()}${text.slice(1)}.`;
				return [el('h2', { textContent: name }), facts([['Measures', big(measures)], ['Used for', big(tells)], ['Misled by', big(fooled)]])];
			} },

		province: { name: 'Saskatchewan surveys', about: 'Which surveys are used in each part of the province, and what they show.', fields: () => [select('province-area', 'Area', Facts.SASK.map(({ name }) => [name, name]))],
			answer() { const { name, target, surveys, see, limit } = Facts.SASK.find(({ name }) => name === typed('province-area')) ?? Facts.SASK[0], big = text => `${text.charAt(0).toUpperCase()}${text.slice(1)}.`; return [el('h2', { textContent: name }), facts([['Target', big(target)], ['Surveys', big(surveys)], ['What shows', big(see)], ['The limit', big(limit)]])]; } },

		checklist: { name: 'Survey checklist', about: 'What to confirm before, during and after a survey.', fields: () => [],
			answer() {
				const done = typed('checked', []), all = Facts.CHECKS.flatMap(([, list]) => list), left = all.filter(one => !done.includes(one)).length;
				return [result(left ? `${all.length - left} of ${all.length} done` : 'All done', left ? '' : 'Keep a copy with the report.'), ...Facts.CHECKS.map(([when, list]) => el('div', {}, el('h3', { textContent: when }), ...list.map(text => el('label', { className: 'check' }, el('input', { type: 'checkbox', checked: done.includes(text), onchange() { const now = new Set(typed('checked', [])); if (this.checked) now.add(text); else now.delete(text); data.typed.checked = [...now]; keep(); showAnswer(); } }), ' ', el('span', { textContent: text }))))), el('div', { className: 'row' }, el('button', { type: 'button', textContent: 'Clear', onclick() { data.typed.checked = []; keep(); showAnswer(); } }))];
			} },

		cases: Places.tool({ el, box, result, problem, typed, select }),

		terms: { name: 'Glossary', about: 'Terms used in geophysics, with a note on each.', fields: () => [box('terms-find', 'Look for', 'aliasing, skin depth, stack…', 'search'), select('terms-group', 'Or pick a subject', [...Facts.GROUPS.map(name => [name, name]), ['all', 'All of them']])],
			answer() {
				const find = String(typed('terms-find')).trim().toLowerCase(), group = typed('terms-group') || Facts.GROUPS[0], has = one => one.name.toLowerCase().includes(find), all = Facts.TERMS.filter(one => find ? `${one.name} ${one.means} ${one.note}`.toLowerCase().includes(find) : group === 'all' || one.group === group).sort((a, b) => (find ? has(b) - has(a) : 0) || a.name.localeCompare(b.name));
				if (!all.length) return problem('No term here matches that. Try part of it, or pick a subject.');
				return [el('div', { className: 'surveys' }, ...all.map(({ name, means, note: more }) => el('div', { className: 'survey' }, el('h3', { textContent: name }), el('p', { textContent: `${means}.` }), el('p', { className: 'muted', textContent: more }))))];
			} },
	};

	// ── Which rock reads like this? ──
	// Tries each rock with a range of porosity, and gas in sandstone, and sees which comes closest. off is in tool error widths
	function guessRock({ gamma, density, neutron, sonic }) {
		if (density === null && neutron === null && gamma === null) return [];
		const WIDTH = { gamma: 25, density: 0.045, neutron: 3.5, sonic: 18 }, MOST = { sandstone: 0.35, limestone: 0.3, dolomite: 0.3 }, WHY = { sandstone: 'Low gamma, and neutron reads a bit less than density porosity.', limestone: 'Low gamma, and density and neutron agree.', dolomite: 'Low gamma, and neutron reads more than density porosity.', shale: 'High gamma, and neutron is far above density porosity.', anhydrite: 'Very dense, with no hydrogen.', halite: 'Light, quiet, and no hydrogen.', sylvite: 'High gamma with almost no hydrogen, and very light.', carnallite: 'High gamma, very light, and full of hydrogen: that’s the water in the crystal.', coal: 'Far lighter than any other rock.' };
		const off = made => { const parts = Object.entries({ gamma, density, neutron, sonic }).filter(([, value]) => value !== null).map(([name, value]) => { const apart = Math.abs(value - made[name]) / (name === 'gamma' ? Math.max(WIDTH.gamma, made.gamma * 0.3) : WIDTH[name]); return Math.min(6, apart) ** 2; }); return Math.sqrt(parts.reduce((sum, value) => sum + value, 0) / parts.length); };
		const tries = [];
		for (const rock of Object.keys(LOGS)) {
			for (let holes = 0; holes <= (MOST[rock] ?? 0) + 1e-9; holes += 0.01) { tries.push({ rock, off: off(Physics.reads(rock, holes)), why: WHY[rock] }); if (rock === 'sandstone' && holes > 0.05) for (const gas of [0.5, 1]) tries.push({ rock, gas: true, off: off(Physics.reads(rock, holes, gas)) + 0.05, why: 'Low gamma, and density and neutron cross over by a lot. Gas does that. Check that resistivity is high.' }); }
			// Potash is nearly always mixed with salt
			if (['sylvite', 'carnallite'].includes(rock)) for (let share = 0.2; share < 1; share += 0.1) { const salt = LOGS.halite, pure = LOGS[rock]; tries.push({ rock, off: off(Object.fromEntries(['gamma', 'density', 'neutron', 'sonic'].map(name => [name, pure[name] * share + salt[name] * (1 - share)]))), why: `${WHY[rock]} About ${whole(share * 10) * 10}% of it, mixed with salt.` }); }
		}
		const best = Object.keys(LOGS).map(rock => tries.filter(one => one.rock === rock).reduce((a, b) => b.off < a.off ? b : a)).sort((a, b) => a.off - b.off);
		return best[0].off > 2.2 ? [{ name: 'Nothing here fits', off: best[0].off, why: 'It may be a mix, a washed-out hole, or a rock that isn’t in the list. Look at the caliper and the cuttings.' }] : best;
	}

	start(TOOLS);
})();
