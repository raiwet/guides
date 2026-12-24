(function () {
	const { say } = Figures, { ROCKS, PROPERTIES, LOGS, METHODS, TARGETS, suited, rockOf } = Properties, whole = Math.round;

	// The lessons, the problems and the tabs are the shared part of every guide: learn.js
	const { el, data, keep, start, number, isIn, box, pasteBox, pills, result, problem, showTool, showAnswer } = Learn({ key: 'geophysics-guide' });

	// ── Pieces the tools share ───────────────────
	const figure = spec => { const [name] = Object.keys(spec); return el('figure', { className: 'figure', innerHTML: Figures[name](spec[name]) }); };
	const typed = (id, first = '') => data.typed[id] ?? first;
	const pair = (...boxes) => el('div', { className: 'pair' }, ...boxes), trio = (...boxes) => el('div', { className: 'pair pair-3' }, ...boxes);
	const note = textContent => el('p', { className: 'muted', textContent });
	const table = (heads, rows) => el('div', { className: 'table-wrap' }, el('table', {}, el('thead', {}, el('tr', {}, ...heads.map(textContent => el('th', { textContent })))), el('tbody', {}, ...rows.map(row => el('tr', {}, ...row.map(textContent => el('td', { textContent })))))));
	function select(id, name, options, first) {
		const made = el('select', { id: `box-${id}`, onchange() { data.typed[id] = this.value; keep(); showAnswer(); } }, ...options.map(([value, textContent]) => el('option', { value, textContent })));
		made.value = typed(id, first);
		return el('div', {}, el('label', { htmlFor: `box-${id}`, textContent: name }), made);
	}
	const example = (tool, values) => el('div', { className: 'row' }, el('button', { type: 'button', className: 'example', textContent: 'Fill in an example', onclick() { Object.assign(data.typed, values); keep(); showTool(tool); } }));
	const unread = ids => ids.some(id => number(id) !== null && Number.isNaN(number(id))), UNREAD = 'One of those numbers can\u2019t be read.';
	const rounded = (value, places = 0) => Number(value.toFixed(places)).toLocaleString('en-CA');
	const SCORES = ['No use here', 'Helps a little', 'Good', 'Best bet'];

	const TOOLS = {
		choose: { name: 'Which survey?', about: 'Pick what you\u2019re after and how deeply it\u2019s covered, and it ranks the surveys.', fields: () => [select('target', 'Looking for', TARGETS.map(({ id, name }) => [id, name]), 'vms'), box('cover', 'Cover on top, in metres', '40'), pills('clay', 'Is there much clay on top?', [['', 'No'], ['yes', 'Yes']]), example('choose', { target: 'uranium', cover: '300', clay: '' })],
			answer() {
				const cover = number('cover') ?? 0, target = TARGETS.find(({ id }) => id === typed('target', 'vms')) ?? TARGETS[0];
				if (!(cover >= 0)) return problem('Type the depth of cover as a number, in metres.');
				const all = suited(target.id, cover, Boolean(typed('clay'))), [best] = all, unused = Object.keys(METHODS).filter(id => !(id in target.suits));
				return [result(best.score >= 1 ? METHODS[best.method].name : 'Nothing sees it well', best.score >= 1 ? best.why : 'It\u2019s too deep, or too hidden. Look for something bigger beside it, or drill.'),
					el('div', { className: 'surveys' }, ...all.map(({ method, score, why, notes }) => { const { name, costs, bad } = METHODS[method]; return el('div', { className: `survey${score < 1 ? ' survey-weak' : ''}` }, el('h3', {}, name, el('span', { className: 'survey-score', textContent: SCORES[Math.round(score)] })), el('p', { textContent: [why, ...notes].join(' ') }), el('p', { className: 'muted', textContent: `${costs} Watch for: ${bad.charAt(0).toLowerCase()}${bad.slice(1)}` })); })),
					...(unused.length ? [note(`Not much help for this one: ${unused.map(id => METHODS[id].name.toLowerCase().replace(/^ip\b/, 'IP')).join(', ')}.`)] : []), ...(target.deposit ? [el('p', {}, el('a', { href: `/guides/deposit/?deposit=${target.deposit}`, textContent: `${target.name} in the Deposit Guide` }))] : []), note('The depth limits are rough. A big target shows from deeper, and a small one from less.')];
			} },

		body: { name: 'How deep?', about: 'Turns the width and height of a gravity or magnetic high into a depth, and what might be there.', fields: () => [pills('body-field', 'Survey', [['', 'Gravity'], ['magnetic', 'Magnetics']], () => showTool('body')), ...(typed('body-field') ? [] : [pills('body-shape', 'Shape', [['', 'Round'], ['pipe', 'Long and flat-lying']])]), pair(box('body-half', 'Half-width, m', '80'), box('body-peak', typed('body-field') ? 'Peak, nT' : 'Peak, mGal', typed('body-field') ? '150' : '0.4')), note('The half-width is how far from the peak it takes to drop to half. Take away the broad background first.'), ...(typed('body-field') ? [] : [box('body-contrast', 'How much denser than the rock around it, g/cm\u00b3', '1.5')]), example('body', typed('body-field') ? { 'body-half': '80', 'body-peak': '150' } : { 'body-half': '80', 'body-peak': '0.4', 'body-contrast': '1.5' })],
			answer() {
				const half = number('body-half'), peak = number('body-peak'), contrast = number('body-contrast'), isMagnetic = Boolean(typed('body-field')), isPipe = !isMagnetic && typed('body-shape') === 'pipe';
				if (half === null) return problem('Type the half-width.');
				if (unread(['body-half', 'body-peak', 'body-contrast']) || !(half > 0) || (peak !== null && !(peak > 0)) || (contrast !== null && !(contrast > 0))) return problem('Use numbers above zero. For a low, type its size without the minus, and read \u201cdenser\u201d as \u201clighter\u201d.');
				const depth = half * Physics.HALF[isMagnetic ? 'magnet' : isPipe ? 'pipe' : 'ball'], out = [`That\u2019s to the middle, and it\u2019s about the deepest it could be. The top is closer. A wide, shallow body can look just the same.`];
				let radius = null;
				if (peak && !isMagnetic) {
					if (!isPipe) { const tonnes = Physics.extraTonnes(peak, depth); out.push(`It holds about ${say(tonnes)} tonnes more than the rock it replaced.`); }
					if (contrast) { radius = isPipe ? Math.sqrt(peak * depth / (1e5 * 2 * Math.PI * 6.6743e-11 * contrast * 1000)) : Math.cbrt(peak * depth * depth / (1e5 * 4 / 3 * Math.PI * 6.6743e-11 * contrast * 1000)); out.push(radius < depth ? `At ${say(contrast)} g/cm\u00b3 heavier, it would be about ${say(radius)} m in radius, so its top is ${say(depth - radius)} m down.` : 'At that contrast, it would stick out of the ground. So it\u2019s denser, or it isn\u2019t that shape.'); }
				}
				const size = radius && radius < depth ? radius : depth * 0.25, reads = isMagnetic ? x => (peak || 100) * Physics.magnetBall(x, depth, size, 1, 90) / Physics.magnetBall(0, depth, size, 1, 90) : x => (peak || 1) * (isPipe ? Physics.pipe(x, depth, size, 1) / Physics.pipe(0, depth, size, 1) : Physics.ball(x, depth, size, 1) / Physics.ball(0, depth, size, 1));
				return [result(`About ${say(depth)} m deep`, ...out), figure({ anomaly: { bodies: [{ x: 0, depth, radius: size, look: isMagnetic ? 'body magnet' : 'body' }], reads, half, unit: peak ? (isMagnetic ? 'nT' : 'mGal') : '', span: Math.max(half * 3.2, 1) } }), ...(isMagnetic ? [note('This assumes the field points nearly straight down, as it does in Saskatchewan, and that the rock hasn\u2019t kept an old field of its own.')] : [])];
			} },

		rocks: { name: 'Rock properties', about: 'What rocks are like to each survey, and if two of them can be told apart.', fields: () => [pair(select('rock-one', 'This', ROCKS.map(({ id, name }) => [id, name]), 'pyrite'), select('rock-other', 'Against this', ROCKS.map(({ id, name }) => [id, name]), 'granite'))],
			answer() {
				const one = rockOf(typed('rock-one', 'pyrite')) ?? ROCKS[0], other = rockOf(typed('rock-other', 'granite')) ?? ROCKS[1];
				if (one === other) return problem('That\u2019s the same rock twice. Change either one.');
				const range = ([from, to]) => `${say(from)} to ${say(to)}`, SURVEY = { density: 'gravity', magnetic: 'magnetics', resistivity: 'EM or resistivity', velocity: 'seismic' };
				const isApart = id => one[id][0] > other[id][1] || other[id][0] > one[id][1], apart = Object.keys(PROPERTIES).filter(isApart);
				return [result(apart.length ? `Try ${apart.map(id => SURVEY[id]).join(', ')}` : 'No sure way', apart.length ? 'Their ranges don\u2019t overlap for those, so the contrast should be real.' : 'Every range overlaps. Measure some of your own samples: a real pair is usually clearer than a table.'),
					...Object.entries(PROPERTIES).map(([id, [name, unit]]) => el('div', {}, el('h3', { textContent: `${name}${isApart(id) ? '' : ': overlaps'}` }), figure({ ranges: { isLog: ['magnetic', 'resistivity'].includes(id), unit, rows: [one, other].map((rock, i) => ({ name: rock.name, from: rock[id][0], to: rock[id][1], picked: !i })) } }))),
					el('p', { textContent: `${one.name}: ${one.note}` }), el('p', { textContent: `${other.name}: ${other.note}` }),
					el('details', {}, el('summary', { textContent: 'The whole table' }), table(['', 'Density', 'Magnetic', 'Resistivity', 'Velocity'], ROCKS.map(rock => [rock.name, ...Object.keys(PROPERTIES).map(id => range(rock[id]))])))];
			} },

		seismic: { name: 'Seismic', about: 'Time to depth and back, how loud an echo is, and the thinnest bed you can see.', fields: () => [el('h3', { textContent: 'Time and depth' }), trio(box('velocity', 'Velocity, km/s', '3'), box('two-way', 'Two-way time, ms', '1000'), box('echo-depth', 'Or depth, m', '')), box('hertz', 'Main frequency, Hz', '40'), el('h3', { textContent: 'An echo' }), pair(box('above-density', 'Density above', '2.45'), box('above-velocity', 'Velocity above', '2.9')), pair(box('below-density', 'Density below', '2.65'), box('below-velocity', 'Velocity below', '5')), example('seismic', { velocity: '3', 'two-way': '1000', 'echo-depth': '', hertz: '40', 'above-density': '2.45', 'above-velocity': '2.9', 'below-density': '2.65', 'below-velocity': '5' })],
			answer() {
				const [velocity, time, depth, hertz] = ['velocity', 'two-way', 'echo-depth', 'hertz'].map(number), sides = ['above-density', 'above-velocity', 'below-density', 'below-velocity'].map(number), out = [];
				if (unread(['velocity', 'two-way', 'echo-depth', 'hertz', 'above-density', 'above-velocity', 'below-density', 'below-velocity'])) return problem(UNREAD);
				if ([velocity, time, depth, hertz, ...sides].some(value => value !== null && !(value > 0))) return problem('These all have to be above zero.');
				if (velocity > 10 || sides[1] > 10 || sides[3] > 10) return problem('Velocity is in km/s here, so 3,000 m/s is 3.');
				if (velocity && time) out.push(result(`${rounded(Physics.depthOf(time, velocity))} m deep`, `${say(velocity)} km/s \u00d7 ${rounded(time)} ms / 2. It\u2019s only as good as the average velocity: 5% off there is 5% off here.`));
				else if (velocity && depth) out.push(result(`${rounded(2 * depth / velocity)} ms`, 'Two-way time: down and back.'));
				if (velocity && hertz) out.push(result(`${say(Physics.thinnest(velocity, hertz))} m is the thinnest bed`, 'About a quarter of a wavelength. Thinner ones blur together.'));
				if (sides.every(Boolean)) { const bounce = Physics.reflection(sides.slice(0, 2), sides.slice(2)); out.push(result(`${whole(Math.abs(bounce) * 100)}% bounces back`, Math.abs(bounce) < 0.03 ? 'Hardly anything. You may not see this one.' : bounce > 0 ? 'It\u2019s right way up: the rock below is stiffer.' : 'It\u2019s flipped: the rock below is softer.', sides[1] < sides[3] ? `Refraction works here. Past ${say(Physics.critical(sides[1], sides[3]))}\u00b0, sound runs along the top of the faster layer.` : 'Refraction can\u2019t see this one, since the layer below is slower.')); }
				return out.length ? out : problem('Type a velocity, and a time or a depth. Or fill in both sides of an echo.');
			} },

		logs: { name: 'Well logs', about: 'Names the rock from its log readings, and works out porosity, shale and water.', fields: () => [el('h3', { textContent: 'The readings' }), trio(box('log-gamma', 'Gamma, API', '30'), box('log-density', 'Density, g/cm\u00b3', '2.35'), box('log-neutron', 'Neutron, %', '15', 'text')), trio(box('log-sonic', 'Sonic, \u00b5s/m', ''), box('log-resist', 'Resistivity, ohm-m', '20'), box('log-water', 'Water resistivity', '0.05')), note('Neutron is on a limestone scale, in percent. Leave out what you don\u2019t have.'),
			select('log-rock', 'The rock', [['', 'Work it out'], ...['sandstone', 'limestone', 'dolomite'].map(id => [id, LOGS[id].name])], ''), el('details', { open: ['log-clean', 'log-shale'].some(id => typed(id)) }, el('summary', { textContent: 'Gamma for shale' }), pair(box('log-clean', 'Clean rock reads', '20'), box('log-shale', 'Shale reads', '110'))), example('logs', { 'log-gamma': '25', 'log-density': '2.35', 'log-neutron': '15', 'log-sonic': '', 'log-resist': '20', 'log-water': '0.05', 'log-rock': '' })],
			answer() {
				const [gamma, density, neutron, sonic, resist, water] = ['log-gamma', 'log-density', 'log-neutron', 'log-sonic', 'log-resist', 'log-water'].map(number), clean = number('log-clean') ?? 20, shale = number('log-shale') ?? 110;
				if (unread(['log-gamma', 'log-density', 'log-neutron', 'log-sonic', 'log-resist', 'log-water', 'log-clean', 'log-shale'])) return problem(UNREAD);
				if ([gamma, density, neutron, sonic, resist].every(value => value === null)) return problem('Type the readings from one bed.');
				if (density !== null && !isIn(density, 1, 5)) return problem('Density should be between 1 and 5 g/cm\u00b3. In kg/m\u00b3, divide by 1,000.');
				if (neutron !== null && !isIn(neutron, -15, 100)) return problem('Neutron should be a percent. If yours is a fraction, like 0.15, multiply by 100.');
				if ([gamma, sonic, resist, water].some(value => value !== null && !(value >= 0)) || !(shale > clean)) return problem('Readings can\u2019t be below zero, and shale has to read higher than clean rock.');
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
					if (found.some(([name, value]) => name === 'From density' && value < -0.01)) out.push(note(`It\u2019s denser than solid ${rock}, so it isn\u2019t only ${rock}.`));
				}
				if (holes !== null && resist && water) {
					if (holes < 0.03) lines.push(['Water', 'Too tight to say']); else { const share = Physics.waterShare(resist, holes, water); lines.push(['Water in the holes', `${whole(share * 100)}%`], ['Oil or gas', `${whole((1 - share) * 100)}%`]); }
				}
				if (lines.length) out.push(el('div', {}, el('h3', { textContent: rock ? `As ${LOGS[rock].name.toLowerCase()}` : 'Also' }), table(['', ''], lines)));
				out.push(note(`Porosity takes the water as 1 g/cm\u00b3 and 620 \u00b5s/m.${lines.some(([name]) => /^Water/.test(name)) ? ' Water uses Archie\u2019s rule, with a = 1 and m = n = 2. It\u2019s no good in shaly rock.' : ''} Always check it against the cuttings.`));
				return out;
			} },

		lag: { name: 'Lag', about: 'How long cuttings take to come up, and which depth they\u2019re from.', fields: () => [pasteBox('lag-sections', 'Hole, pipe and length on each row: mm, mm, m', '222 127 1650\n222 165 150', 4), note('One row for each part with a different size: around the casing, the drill pipe, the collars.'), pair(box('lag-pump', 'Pump, m\u00b3/min', '2'), box('lag-stroke', 'Each stroke, m\u00b3', '0.012')), pair(box('lag-rate', 'Drilling, m/hour', '20'), box('lag-depth', 'Bit depth now, m', '1800')), box('lag-washout', 'Washout, %', '0'), example('lag', { 'lag-sections': '222 127 1650\n222 165 150', 'lag-pump': '2', 'lag-stroke': '0.012', 'lag-rate': '20', 'lag-depth': '1800', 'lag-washout': '' })],
			answer() {
				const rows = String(typed('lag-sections')).split('\n').filter(line => /\S/.test(line)), sections = rows.map(line => line.trim().split(/[\s,;]+/).map(Number)), [pump, stroke, rate, depth, washout] = ['lag-pump', 'lag-stroke', 'lag-rate', 'lag-depth', 'lag-washout'].map(number);
				if (!rows.length) return problem('Type the hole and pipe sizes. For one size all the way down, one row is enough.');
				if (unread(['lag-pump', 'lag-stroke', 'lag-rate', 'lag-depth', 'lag-washout'])) return problem(UNREAD);
				const bad = sections.findIndex(([hole, pipe, length, ...rest]) => rest.length || !(hole > pipe) || !(pipe > 0) || !(length > 0));
				if (bad >= 0) return problem(`Row ${bad + 1} needs three numbers: hole, pipe, then length. The hole has to be wider than the pipe.`);
				if (sections.some(([hole]) => hole < 40)) return problem('Sizes are in millimetres here. For inches, multiply by 25.4.');
				if ([pump, stroke, rate, depth].some(value => value !== null && !(value > 0)) || washout < 0) return problem('These all have to be above zero.');
				const plain = Physics.annulus(sections.map(([hole, pipe, length]) => ({ hole, pipe, length }))), volume = plain * (1 + (washout ?? 0) / 100), minutes = pump ? volume / pump : null, behind = minutes && rate ? rate * minutes / 60 : null, total = sections.reduce((sum, [, , length]) => sum + length, 0);
				return [result(minutes ? `${rounded(minutes, minutes < 20 ? 1 : 0)} minutes` : `${say(volume)} m\u00b3 around the pipe`, minutes ? `There\u2019s ${say(volume)} m\u00b3 around the pipe${washout ? `, with ${say(washout)}% added for washouts` : ''}.` : 'Type the pump rate to get the time.', stroke ? `${rounded(volume / stroke)} strokes. Count these instead of minutes if the pump changes speed.` : '',
					behind ? depth ? behind < depth ? `The rock on the shaker now was cut at about ${rounded(depth - behind, 1)} m, ${say(behind)} m above the bit.` : 'Nothing from this depth has come up yet.' : `The rock on the shaker is from ${say(behind)} m above the bit.` : ''), figure({ well: { up: 1 } }),
					...(depth && Math.abs(depth - total) > 5 ? [note(`Your rows add up to ${rounded(total)} m, but the bit is at ${rounded(depth)}. They should match.`)] : []), note('It leaves out washouts unless you add some, tool joints, and chips slipping back. Check it with a tracer.')];
			} },
	};

	// ── Which rock reads like this? ──
	// Tries each rock with a range of porosity, and gas in sandstone, and sees which comes closest. off is in tool error widths
	function guessRock({ gamma, density, neutron, sonic }) {
		if (density === null && neutron === null && gamma === null) return [];
		const WIDTH = { gamma: 25, density: 0.045, neutron: 3.5, sonic: 18 }, MOST = { sandstone: 0.35, limestone: 0.3, dolomite: 0.3 }, WHY = { sandstone: 'Low gamma, and neutron reads a bit less than density porosity.', limestone: 'Low gamma, and density and neutron agree.', dolomite: 'Low gamma, and neutron reads more than density porosity.', shale: 'High gamma, and neutron is far above density porosity.', anhydrite: 'Very dense, with no hydrogen.', halite: 'Light, quiet, and no hydrogen.', sylvite: 'High gamma with almost no hydrogen, and very light.', carnallite: 'High gamma, very light, and full of hydrogen: that\u2019s the water in the crystal.', coal: 'Far lighter than any other rock.' };
		const off = made => { const parts = Object.entries({ gamma, density, neutron, sonic }).filter(([, value]) => value !== null).map(([name, value]) => { const apart = Math.abs(value - made[name]) / (name === 'gamma' ? Math.max(WIDTH.gamma, made.gamma * 0.3) : WIDTH[name]); return Math.min(6, apart) ** 2; }); return Math.sqrt(parts.reduce((sum, value) => sum + value, 0) / parts.length); };
		const tries = [];
		for (const rock of Object.keys(LOGS)) {
			for (let holes = 0; holes <= (MOST[rock] ?? 0) + 1e-9; holes += 0.01) { tries.push({ rock, off: off(Physics.reads(rock, holes)), why: WHY[rock] }); if (rock === 'sandstone' && holes > 0.05) for (const gas of [0.5, 1]) tries.push({ rock, gas: true, off: off(Physics.reads(rock, holes, gas)) + 0.05, why: 'Low gamma, and density and neutron cross over by a lot. Gas does that. Check that resistivity is high.' }); }
			// Potash is nearly always mixed with salt
			if (['sylvite', 'carnallite'].includes(rock)) for (let share = 0.2; share < 1; share += 0.1) { const salt = LOGS.halite, pure = LOGS[rock]; tries.push({ rock, off: off(Object.fromEntries(['gamma', 'density', 'neutron', 'sonic'].map(name => [name, pure[name] * share + salt[name] * (1 - share)]))), why: `${WHY[rock]} About ${whole(share * 10) * 10}% of it, mixed with salt.` }); }
		}
		const best = Object.keys(LOGS).map(rock => tries.filter(one => one.rock === rock).reduce((a, b) => b.off < a.off ? b : a)).sort((a, b) => a.off - b.off);
		return best[0].off > 2.2 ? [{ name: 'Nothing here fits', off: best[0].off, why: 'It may be a mix, a washed-out hole, or a rock that isn\u2019t in the list. Look at the caliper and the cuttings.' }] : best;
	}

	start(TOOLS);
})();
