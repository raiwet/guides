// The things to play with in the lessons: some sliders, and what they draw and say.
//   controls   { id, name, from, to, step } for a slider, or { id, name, options } to pick one
//   show       takes their values, and gives back { figures, words }
// Nothing here touches the page.
const Explorers = (function () {
	const { say } = Draw, SHARE = value => `${value}%`, plain = value => String(value), WAY = { id: 'way', name: 'The top went', options: [['right', 'Right'], ['left', 'Left']] };
	const { planeText, lineText, compass, three } = Practice, { dipDirection, pole, sin } = Geometry, whole = Math.round;
	const STRIKE = { id: 'strike', name: 'Strike', from: 0, to: 355, step: 5, show: three }, DIP = { id: 'dip', name: 'Dip', from: 0, to: 90, step: 5 };
	const TREND = { id: 'trend', name: 'Trend', from: 0, to: 355, step: 5, show: three }, PLUNGE = { id: 'plunge', name: 'Plunge', from: 0, to: 90, step: 5 };
	const ALPHA = { id: 'alpha', name: 'Alpha', from: 10, to: 90, step: 5 };
	const AZIMUTH = { id: 'trend', name: 'Hole’s azimuth', from: 0, to: 355, step: 5, show: three }, HOLE = { id: 'plunge', name: 'Hole’s dip', from: 30, to: 85, step: 5 };
	const says = plane => plane.dip === 0 ? 'Flat. It has no strike, because every line on it is level.' : plane.dip === 90 ? `${three(plane.strike)}/90. Vertical, so it doesn’t dip to either side.` : `<b>${planeText(plane)}</b>. It strikes ${three(plane.strike)}, and dips ${plane.dip}° towards ${three(dipDirection(plane))} (${compass(dipDirection(plane))}).`;
	return {
		...Places.explorers,  // one for each lesson under Canada and the world (cases.js)
		plane: { controls: [STRIKE, DIP], show: plane => ({ figures: [{ block: { planes: [plane] } }], words: says(plane) }) },
		both: { controls: [STRIKE, DIP], show: plane => ({ figures: [{ net: { planes: [plane] } }, { block: { planes: [plane] } }], words: says(plane) }) },
		line: { controls: [TREND, PLUNGE], show: line => ({ figures: [{ block: { line } }], words: line.plunge === 90 ? 'Straight down, so it has no trend.' : line.plunge === 0 ? `Level, along ${three(line.trend)}.` : `<b>${lineText(line)}</b>. It heads towards ${three(line.trend)} (${compass(line.trend)}), going down at ${line.plunge}°.` }) },
		rake: { controls: [STRIKE, { ...DIP, from: 10 }, { id: 'rake', name: 'Rake', from: 0, to: 180, step: 5 }], show({ strike, dip, rake }) {
			const plane = { strike, dip }, line = Geometry.lineFromRake(plane, rake);
			return { figures: [{ block: { planes: [plane], line, rake } }], words: `On ${planeText(plane)}, a rake of ${rake}° from the ${three(strike)} end is a line plunging <b>${lineText(line)}</b>.` };
		} },
		apparent: { controls: [{ id: 'section', name: 'Section runs towards', from: 0, to: 355, step: 5, show: three }, STRIKE, { ...DIP, to: 85 }], show({ strike, dip, section }) {
			const plane = { strike, dip }, seen = Geometry.apparentDip(plane, section);
			return { figures: [{ block: { planes: [plane], section } }], words: `The true dip is ${dip}°. On this section, it looks like <b>${whole(seen.plunge)}°</b>${seen.plunge < 0.5 ? '' : `, going down towards ${three(seen.trend)}`}.` };
		} },
		pole: { controls: [STRIKE, DIP], show: plane => ({ figures: [{ net: { planes: [plane], poles: [pole(plane)] } }], words: plane.dip === 0 ? 'Flat, so its pole is straight down, in the middle.' : `${planeText(plane)}. Its pole points <b>${lineText(pole(plane))}</b>.` }) },
		meet: { controls: [{ ...STRIKE, name: 'Vein’s strike' }, { ...DIP, name: 'Vein’s dip' }, { ...STRIKE, id: 'strike2', name: 'Fault’s strike' }, { ...DIP, id: 'dip2', name: 'Fault’s dip' }], show({ strike, dip, strike2, dip2 }) {
			const planes = [{ strike, dip }, { strike: strike2, dip: dip2 }], line = Geometry.intersection(...planes);
			return { figures: [{ net: { planes, lines: line ? [line] : [] } }, { block: { planes } }], words: line ? `They meet along <b>${lineText(line)}</b>, ${whole(Geometry.angleOfPlanes(...planes))}° apart.` : 'They’re parallel, so they never meet.' };
		} },
		fold: { controls: [{ id: 'between', name: 'Angle between the limbs', from: 20, to: 170, step: 10 }, { ...TREND, name: 'Axis trend' }, { ...PLUNGE, name: 'Axis plunge', to: 80 }], show({ trend, plunge, between }) {
			const axis = { trend, plunge }, along = Geometry.lineVector(axis), level = Geometry.unit(Geometry.cross(along, [0, 0, 1])), up = Geometry.cross(level, along), spread = (180 - between) / 2;
			// More of the beds are on the limbs than around the hinge
			const poles = Array.from({ length: 15 }, (_, i) => { const angle = spread * Math.sin((i - 7) / 7 * Math.PI / 2); return Geometry.lineFrom(Geometry.plus(Geometry.times(up, Math.cos(angle * Math.PI / 180)), Geometry.times(level, sin(angle)))); });
			return { figures: [{ fold: { between } }, { net: { poles, planes: [{ ...Geometry.planeFromPole(along), look: 'girdle' }], lines: [{ ...axis, look: 'axis' }] } }], words: `The poles spread along the dashed curve. The axis is square to it, at <b>${lineText(axis)}</b>.` };
		} },
		alpha: { controls: [ALPHA], show: ({ alpha }) => ({ figures: [{ core: { alpha, beta: 0 } }], words: `Alpha ${alpha}°. ${alpha === 90 ? 'Straight through.' : `Each metre of core is ${sin(alpha).toFixed(2)} m of true thickness.`}` }) },
		ring: { controls: [ALPHA, AZIMUTH, { ...HOLE, to: 90 }], show({ trend, plunge, alpha }) {
			const hole = { trend, plunge }, dips = Array.from({ length: 180 }, (_, i) => Geometry.planeFromCore(hole, alpha, i * 2).dip), low = whole(Math.min(...dips)), high = whole(Math.max(...dips));
			return { figures: [{ net: { cone: { hole, alpha: Math.min(alpha, 89.5) }, lines: [hole] } }], words: low === high ? `Every plane that fits dips <b>${low}°</b>, but it could be any way.` : `The square is the hole, and the ring is every pole that fits. The dip could be anything from <b>${low}° to ${high}°</b>.` };
		} },
		beta: { controls: [{ ...ALPHA, to: 85 }, { id: 'beta', name: 'Beta', from: 0, to: 355, step: 5 }, AZIMUTH, HOLE], show({ trend, plunge, alpha, beta }) {
			const hole = { trend, plunge }, plane = Geometry.planeFromCore(hole, alpha, beta), rounded = { strike: whole(plane.strike) % 360, dip: whole(plane.dip) };
			return { figures: [{ core: { alpha, beta } }, { block: { planes: [plane], line: hole } }], words: `The arrow is the hole. The plane is <b>${planeText(rounded)}</b>.` };
		} },
		thickness: { controls: [{ id: 'away', name: 'The bed dips', options: [['', 'Against the hole'], ['yes', 'The same way']] }, { id: 'hole', name: 'Hole’s dip', from: 30, to: 90, step: 5 }, { ...DIP, name: 'Bed’s dip' }], show({ hole, dip, away }) {
			const apart = away ? Math.abs(hole - dip) : hole + dip, alpha = apart > 90 ? 180 - apart : apart;
			return { figures: [{ drilled: { hole, dip, away: Boolean(away) } }], words: alpha < 1 ? 'The hole runs along the bed, and may never leave it. Alpha is 0.' : `Alpha is ${alpha}°. For every 10 m in the core, the bed is <b>${(10 * sin(alpha)).toFixed(1)} m</b> thick.` };
		} },
		fault: { controls: [{ id: 'kind', name: 'It moved', options: [['normal', 'Normal'], ['reverse', 'Reverse'], ['left', 'Left-lateral'], ['right', 'Right-lateral']] }, { ...DIP, name: 'Dip, for normal and reverse', from: 20, to: 80 }], show: ({ kind, dip }) => ({ figures: [{ fault: { kind, dip } }], words: { normal: `<b>Normal.</b> The hanging wall, on the right, went down. The rock got longer.`, reverse: `<b>Reverse${dip <= 45 ? ', and gentle enough to call a thrust' : ''}.</b> The hanging wall, on the right, went up. The rock got shorter.`, left: '<b>Left-lateral</b> (sinistral). Stand on either side and look across: the other side went left.', right: '<b>Right-lateral</b> (dextral). Stand on either side and look across: the other side went right.' }[kind] }) },
		traces: { controls: [{ id: 'up', name: 'North side went up by', from: -60, to: 60, step: 10, show: value => `${value} m`.replace('-', '\u2212') }, { ...DIP, name: 'Bed’s dip, to the east', from: 20 }], show({ up, dip }) {
			const shift = whole(Math.abs(up / Geometry.tan(dip)));
			return { figures: [{ traces: { up, dip } }], words: up === 0 ? 'Nothing has moved.' : shift < 1 ? 'The bed is vertical, so moving up or down doesn’t shift its line on the map at all.' : `On the map, the bed is shifted <b>${shift} m</b>, as if the fault were ${up > 0 ? 'right' : 'left'}-lateral. It only moved straight ${up > 0 ? 'up' : 'down'}.` };
		} },
		squeezed: { controls: [{ id: 'push', name: 'Pushed hardest', options: [['up', 'From above'], ['across', 'From the sides, giving upward'], ['map', 'From the sides, giving sideways']] }], show: ({ push }) => ({ figures: [{ squeezed: push === 'map' ? { push: 'across', view: 'map' } : { push } }], words: { up: '<b>Normal faults,</b> dipping about 60°. The rock gives sideways.', across: '<b>Thrusts,</b> dipping about 30°. The rock gives upward.', map: '<b>Strike-slip faults,</b> nearly vertical, seen here on a map. The rock gives sideways.' }[push] }) },
		opening: { controls: [{ id: 'push', name: 'Pushed hardest', options: [['up', 'From above'], ['across', 'From the sides, giving upward'], ['map', 'From the sides, giving sideways']] }], show: ({ push }) => ({ figures: [{ squeezed: { push: push === 'up' ? 'up' : 'across', view: push === 'map' ? 'map' : 'side', vein: true } }], words: { up: '<b>Steep veins.</b> They open sideways, the way the rock gives.', across: '<b>Flat veins.</b> They open upward, lifting the rock above. It takes high fluid pressure.', map: '<b>Steep veins,</b> lined up with the push on a map.' }[push] }) },
		shear: { controls: [{ id: 'way', name: 'The top went', options: [['right', 'Right'], ['left', 'Left']] }, { id: 'show', name: 'Look at', options: [['circles', 'Circles'], ['foliation', 'Foliation'], ['gashes', 'Gashes']] }, { id: 'strain', name: 'How much shear', from: 0.2, to: 4, step: 0.2, show: value => value.toFixed(1) }], show({ way, show, strain }) {
			const angle = whole(Figures.foliationAngle(strain));
			return { figures: [{ shear: { strain: show === 'gashes' ? Math.min(strain, 1.6) : strain, toRight: way === 'right', show } }], words: show === 'gashes' ? `The gashes lean <b>back against</b> the movement${strain > 0.6 ? ', and their middles have been turned with it' : ''}.` : show === 'circles' ? `These were circles. The stretch is <b>${angle}°</b> from the zone, leaning ${way}.` : `The foliation leans <b>${way}</b>, the way the top went, at ${angle}° to the zone.` };
		} },
		nose: { controls: [{ id: 'syncline', name: 'The fold', options: [['', 'Anticline'], ['yes', 'Syncline']] }, { ...PLUNGE, from: 5, to: 60 }, { ...TREND, name: 'Plunges towards', step: 15, to: 345 }], show: ({ syncline, plunge, trend }) => ({ figures: [{ nose: { syncline: Boolean(syncline), plunge, turn: trend } }], words: syncline ? `<b>Syncline.</b> The youngest beds are in the middle, and the nose points towards ${three(trend + 180)}, the opposite way from the plunge.` : `<b>Anticline.</b> The oldest beds are in the middle, and the nose points towards ${three(trend)}, the way it plunges.` }) },
		cleaved: { controls: [{ id: 'at', name: 'Move along the bed', from: 0, to: 100, step: 2, show: value => `${value}%` }], show({ at }) {
			const { dip, isUpright, sameWay } = Figures.spotOn(at), lean = Figures.LEAN;
			return { figures: [{ cleaved: { at } }], words: `Bedding ${whole(dip)}°${sameWay ? '' : ', the other way'}, cleavage ${lean}°. ${!sameWay ? 'They dip opposite ways: <b>the right way up</b>.' : isUpright ? 'The cleavage is steeper: <b>the right way up</b>.' : 'The bedding is steeper: <b>overturned</b>.'}` };
		} },
		younging: { controls: [{ id: 'clue', name: 'Look at', options: [['graded', 'Graded beds'], ['crossbeds', 'Cross-beds'], ['pillows', 'Pillow lava'], ['loads', 'Loads and flames']] }, { id: 'flipped', name: 'Turn it', options: [['', 'As it formed'], ['yes', 'Upside down']] }], show: ({ clue, flipped }) => ({ figures: [{ younging: { clue, flipped: Boolean(flipped) } }], words: `${{ graded: 'Big grains settle first, so each bed gets finer towards the <b>top</b>.', crossbeds: 'The slanting layers curve in gently at the <b>bottom</b>, and are cut off sharply at the <b>top</b>.', pillows: 'Pillows have rounded <b>tops</b>. Their bottoms sag into the gaps below, in a point.', loads: 'Heavy sand sinks into soft mud in bulges, and the mud squeezes <b>up</b> between them in points.' }[clue]} The top is ${flipped ? 'down' : 'up'} the page.` }) },
		jog: { controls: [{ id: 'flipped', name: 'The bend steps', options: [['', 'Left'], ['yes', 'Right']] }, { id: 'slip', name: 'How far it slides', from: -40, to: 40, step: 4, show: value => value === 0 ? 'Not yet' : `${Math.abs(value)} m ${value < 0 ? 'left' : 'right'}-lateral` }], show({ flipped, slip }) {
			const moved = flipped ? -slip : slip;
			return { figures: [{ jog: { slip: moved, flipped: Boolean(flipped) } }], words: slip === 0 ? 'Slide it one way, then the other.' : moved < 0 ? 'The bend <b>pulls open</b>. That’s where fluid goes, and where a thick vein can form.' : 'The bend is <b>squeezed</b>. The rock is crushed or pushed up, and there’s little room for a vein.' };
		} },
		spin: { controls: [{ id: 'error', name: 'How far the line is off, at most', from: 0, to: 180, step: 10 }], show({ error }) {
			const hole = { trend: 60, plunge: 60 };
			let seed = 11;
			const random = () => { seed = seed * 48271 % 2147483647; return seed / 2147483647; };
			for (let i = 0; i < 5; i++) random();
			const poles = Array.from({ length: 26 }, () => pole(Geometry.planeFromCore(hole, 45 + 6 * (random() - 0.5), 130 + 6 * (random() - 0.5) + 2 * error * (random() - 0.5))));
			return { figures: [{ net: { poles, lines: [hole] } }], words: error < 10 ? 'One steady cleavage, measured 26 times with good lines: a tight cluster.' : `The same cleavage, with lines up to ${error}° off. The square is the hole.${error > 90 ? ' That’s a ring, and it means nothing.' : ''}` };
		} },

		// ── Planes and lines ──
		points: { controls: [{ ...STRIKE, step: 15, to: 345 }, { ...DIP, from: 10, to: 80 }], show: ({ strike, dip }) => ({ figures: [{ depths: { strike, dip } }], words: `The lines join places where the surface is at the same height. They run along the strike, <b>${three(strike)}</b>, and are ${whole(50 / Geometry.tan(dip))} m apart for every 50 m down.` }) },
		vee: { controls: [{ ...STRIKE, step: 15, to: 345 }, DIP], show({ strike, dip }) {
			const along = dip === 90 ? 99 * Math.sign(Math.round(Geometry.cos(strike - 90) * 100)) : Geometry.tan(dip) * Geometry.cos(strike - 90), isAlong = Math.abs(Geometry.cos(strike - 90)) < 0.3;
			return { figures: [{ valley: { strike, dip } }], words: dip === 0 ? 'Flat, so it follows the contours: one height, all the way round.' : dip === 90 ? 'Vertical, so it’s a straight line, whatever the ground does.' : isAlong ? 'It runs along the valley, so it hardly makes a V at all.' : along < 0 ? 'It dips <b>up</b> the valley, and the V points <b>upstream</b>.' : along <= 0.121 ? 'It dips down the valley, but more gently than the stream does. The V still points <b>upstream</b>. This is the odd one out.' : 'It dips <b>down</b> the valley, more steeply than the stream, and the V points <b>downstream</b>.' };
		} },
		width: { controls: [{ ...DIP, from: 10, to: 90 }, { id: 'slope', name: 'The ground climbs, to the right', from: -30, to: 30, step: 5, show: value => `${value}°`.replace('-', '\u2212') }], show({ dip, slope }) {
			const part = Math.abs(sin(dip + slope));
			return { figures: [{ outcrop: { dip, slope } }], words: part < 0.02 ? 'The ground runs right down the bed, so it covers the whole slope however thin it is.' : `The bed is 100 m wide on the ground, but only <b>${whole(part * 100)} m</b> thick: 100 × sin(${slope < 0 ? `${dip} \u2212 ${-slope}` : `${dip} + ${slope}`}).` };
		} },

		// ── Stereonets ──
		tracing: { controls: [{ id: 'step', name: 'Step', from: 1, to: 4, step: 1, show: plain }, { ...STRIKE, step: 10, to: 350 }, { ...DIP, from: 10, to: 80 }], show: ({ step, strike, dip }) => ({ figures: [{ tracing: { plane: { strike, dip }, step } }], words: [`Mark north on the tracing paper. Then mark the strike, <b>${three(strike)}</b>, on the rim.`, 'Turn the paper until the strike mark is at north.', `Count <b>${dip}°</b> in from the right side, at east, and trace the curve that’s there. The right side keeps you to the right-hand rule.`, `Turn north back to the top. That’s ${planeText({ strike, dip })}.`][step - 1] }) },
		sure: { controls: [{ id: 'many', name: 'Measurements', from: 3, to: 60, step: 1, show: plain }, { id: 'rough', name: 'How rough the surface is', from: 2, to: 20, step: 1 }], show({ many, rough }) {
			let seed = 23; const random = () => { seed = seed * 48271 % 2147483647; return seed / 2147483647; }, wobble = () => (random() + random() + random() + random() - 2) * 1.73 * rough * Math.PI / 180; for (let i = 0; i < 4; i++) random();
			const middle = Geometry.poleVector({ strike: 200, dip: 55 }), level = Geometry.unit(Geometry.cross(middle, [0, 0, 1])), other = Geometry.cross(middle, level), vectors = Array.from({ length: many }, () => Geometry.unit(Geometry.plus(middle, Geometry.times(level, wobble()), Geometry.times(other, wobble())))), { mean, sure } = Geometry.spread(vectors), plane = Geometry.planeFromPole(Geometry.lineVector(mean));
			return { figures: [{ net: { poles: vectors.map(Geometry.lineFrom), crowd: vectors.map(Geometry.lineFrom) } }], words: `The average is ${planeText(plane)}, and it’s good to about <b>${sure < 1 ? 'one degree' : `${whole(sure)}°`}</b> either way. The lines show where the dots crowd together.` };
		} },
		flat: { controls: [{ id: 'tilt', name: 'How far the beds were tilted', from: 0, to: 85, step: 5 }, { id: 'back', name: 'Tilt taken off', from: 0, to: 100, step: 10, show: SHARE }], show({ tilt, back }) {
			const bed = { strike: 120, dip: tilt }, along = Geometry.strikeVector(bed), slope = Geometry.poleVector({ strike: 310, dip: 25 }), now = tilt * (1 - back / 100), pole = Geometry.lineFrom(Geometry.turned(slope, along, now)), seen = Geometry.planeFromPole(Geometry.lineVector(pole)), beds = { strike: 120, dip: now };
			return { figures: [{ net: { planes: [beds, seen] } }], words: `The first curve is the beds, now dipping ${whole(now)}°. The second is a slanting layer inside them, which dips towards <b>${three(dipDirection(seen))}</b>. ${now < 1 ? 'The beds are flat again, so that’s the way the water really went.' : 'That’s not the way the water went: the tilt is still in it.'}` };
		} },

		// ── Core ──
		gamma: { controls: [{ ...ALPHA, from: 20 }, { id: 'gamma', name: 'Gamma', from: 0, to: 175, step: 5 }], show({ alpha, gamma }) {
			const hole = { trend: 0, plunge: 60 }, line = Geometry.lineInCore(hole, alpha, 60, gamma), from = whole(Geometry.angleBetween(Geometry.lineVector(line), Geometry.lineVector(hole)));
			return { figures: [{ ellipse: { alpha, gamma } }], words: `The line’s ${gamma}° round from the ellipse’s down-hole end, and ${from}° from the core’s axis. In a hole at 60° to the north, with beta 60, it plunges <b>${lineText(line)}</b>.` };
		} },
		rings: { controls: [{ id: 'one', name: 'Alpha in the first hole', from: 10, to: 85, step: 5 }, { id: 'two', name: 'Alpha in the second hole', from: 10, to: 85, step: 5 }], show({ one, two }) {
			const holes = [{ hole: { trend: 60, plunge: 60 }, alpha: one }, { hole: { trend: 330, plunge: 55 }, alpha: two }], found = Geometry.planesFromAlphas(holes);
			return { figures: [{ net: { cones: holes, lines: holes.map(({ hole }) => hole), poles: found.map(pole) } }], words: found.length === 0 ? 'The rings never meet, so no single plane fits. An alpha’s wrong, or the structure bends between the holes.' : `<b>${{ 1: 'One plane fits', 2: 'Two planes fit', 3: 'Three planes fit', 4: 'Four planes fit' }[found.length]}</b>: ${found.map(planeText).join(', ')}. The squares are the holes.` };
		} },
		bias: { controls: [ALPHA, { id: 'apart', name: 'They’re really this far apart', from: 0.5, to: 5, step: 0.5, show: value => `${value} m` }], show: ({ alpha, apart }) => ({ figures: [{ core: { alpha, beta: 0 } }], words: `The hole meets one every <b>${(apart / sin(alpha)).toFixed(1)} m</b>${alpha === 90 ? '' : ', not every ' + apart + ' m'}. So in 100 m of core, you’d count ${whole(100 * sin(alpha) / apart)} of them, where a hole square to them would count ${whole(100 / apart)}.` }) },

		// ── Stress and strain ──
		strain: { controls: [{ id: 'kind', name: 'What happened', options: [['pure', 'Squashed'], ['simple', 'Sheared']] }, { id: 'much', name: 'How much', from: 0, to: 2, step: 0.1, show: value => value.toFixed(1) }], show({ kind, much }) {
			const by = 1 + much * 0.5, { long } = Forces.stretchOf(much), times = kind === 'pure' ? by : long;
			return { figures: [{ deformed: { kind, much: kind === 'pure' ? by : much } }], words: much === 0 ? 'Nothing yet. It’s a circle in a square.' : `The longest way across is now <b>${times.toFixed(2)} times</b> what it was. ${kind === 'pure' ? 'It hasn’t turned: the corners of the square are still square.' : 'It leans the way the top went, and it turns as it goes.'}` };
		} },
		mohr: { controls: [{ id: 'most', name: 'Hardest push, σ1', from: 40, to: 200, step: 5, show: value => `${value} MPa` }, { id: 'least', name: 'Weakest push, σ3', from: 10, to: 40, step: 5, show: value => `${value} MPa` }, { id: 'water', name: 'Fluid pressure', from: 0, to: 40, step: 5, show: value => `${value} MPa` }], show({ most, least, water }) {
			const mu = 0.6, grip = 15, { share } = Forces.strength({ most, least, water, mu, grip });
			return { figures: [{ mohr: { most, least, water, mu, grip } }], words: share >= 1 ? '<b>It breaks.</b> The circle has reached the line.' : `<b>It holds.</b> It’s ${whole(share * 100)}% of the way to breaking.${water > least ? ' But the fluid’s pressure is more than the weakest push, so a vein could open.' : ''}` };
		} },
		crust: { controls: [{ id: 'warm', name: 'It gets hotter by, for each km', from: 15, to: 40, step: 1 }], show({ warm }) {
			const deep = Forces.turnsAt(warm), line = (from, to, get) => Array.from({ length: 41 }, (_, i) => { const at = from + (to - from) * i / 40; return [get(at), -at]; });
			return { figures: [{ graph: { label: 'How strong the crust is, by depth', x: { from: 0, to: 450, name: 'strength, MPa' }, y: { from: -25, to: 0, name: 'depth, km', ticks: [[0, '0'], [-5, '5'], [-10, '10'], [-15, '15'], [-20, '20'], [-25, '25']] }, tall: 270, lines: [{ points: line(0, Math.min(deep, 25), Forces.cracks) }, ...(deep < 25 ? [{ points: line(deep, 25, at => Forces.flows(at, warm)), look: 'look-second' }] : [])], marks: deep < 25 ? [{ y: -deep, name: 'quartz starts to flow' }] : [] } }], words: `Above about <b>${whole(deep)} km</b>, rock breaks. Below it, quartz flows: it’s about ${whole((10 + warm * deep) / 10) * 10} °C there. It’s strongest right at the change.` };
		} },
		joints: { controls: [{ id: 'older', name: 'Two outcrops', options: [['across', 'The first'], ['up', 'The second']] }], show: ({ older }) => ({ figures: [{ abut: { older } }], words: older === 'across' ? 'The set running <b>side to side</b> is older. The others stop when they reach it.' : 'The set running <b>up and down</b> is older. The others stop when they reach it.' }) },
		boudins: { controls: [{ id: 'stretch', name: 'Stretched to', from: 100, to: 190, step: 10, show: SHARE }], show: ({ stretch }) => ({ figures: [{ boudins: { stretch: stretch / 100 } }], words: stretch === 100 ? 'A stiff layer, such as quartz or basalt, in softer rock.' : stretch < 130 ? 'It couldn’t flow, so it snapped. The soft rock is starting to squeeze in.' : 'The soft rock bends into the gaps, and quartz fills what’s left. Each gap runs <b>square to the stretch</b>.' }) },

		// ── Faults ──
		slip: { controls: [{ id: 'rake', name: 'The scratches rake', from: 10, to: 170, step: 5 }], show({ rake }) {
			const fault = { strike: 90, dip: 60 }, bed = { strike: 0, dip: 45 }, made = Forces.slipFrom({ fault, bed, shift: 50, rake });
			return { figures: [{ block: { planes: [fault, bed], line: Geometry.lineFromRake(fault, rake), rake } }], words: made && made.slip < 1000 ? `The bed looks shifted 50 m on the map. It really slid <b>${whole(made.slip)} m</b>: ${whole(made.sideways)} m sideways, and ${whole(made.dip)} m up or down the fault.` : 'It slid almost along the bed, so 50 m on the map would take an enormous slip. A bed can’t tell you here.' };
		} },
		holed: { controls: [{ id: 'kind', name: 'The fault', options: [['normal', 'Normal'], ['reverse', 'Reverse']] }], show: ({ kind }) => ({ figures: [{ holed: { kind } }], words: kind === 'normal' ? 'Going down the hole: A, B, then the fault, then D. <b>C is missing.</b>' : 'Going down the hole: C, D, E, then the fault, then D and E again. <b>They’re repeated.</b>' }) },
		steps: { controls: [{ id: 'way', name: 'The missing side went', options: [['right', 'Right'], ['left', 'Left']] }], show: ({ way }) => ({ figures: [{ steps: { toRight: way === 'right' } }], words: `The fibres step <b>down to the ${way}</b>, so the side that’s gone went ${way}. Rub your hand along it: the smooth way is the way it went.` }) },
		ramp: { controls: [{ id: 'moved', name: 'How far it’s been pushed', from: 0, to: 120, step: 10, show: value => value ? `${value * 10} m` : 'Not yet' }], show: ({ moved }) => ({ figures: [{ pushed: { kind: 'ramp', moved } }], words: moved === 0 ? 'A flat fault along one weak bed, a ramp up through the others, then another flat.' : 'The beds have to bend to climb the ramp, so a fold grows over it. <b>Beds are repeated</b> where they’ve been carried over themselves.' }) },
		curved: { controls: [{ id: 'moved', name: 'How far it’s been pulled', from: 0, to: 80, step: 5, show: value => value ? `${value * 10} m` : 'Not yet' }], show: ({ moved }) => ({ figures: [{ pushed: { kind: 'curved', moved } }], words: moved === 0 ? 'A fault that’s steep at the top, and flattens out below.' : 'The beds sag back into the gap, and dip <b>towards the fault</b>. New sediment fills the hole, thickest beside it.' }) },
		riedel: { controls: [{ id: 'way', name: 'The big fault is', options: [['right', 'Right-lateral'], ['left', 'Left-lateral']] }, { id: 'picked', name: 'Show', options: [['', 'All'], ['R', 'R'], ['R2', 'R′'], ['P', 'P'], ['T', 'Veins'], ['F', 'Folds']] }], show({ way, picked }) {
			const all = Forces.beside(90, way === 'right'), one = all.find(({ id }) => id === picked);
			return { figures: [{ riedel: { isRight: way === 'right', picked } }], words: one ? `<b>${one.name}</b>, striking ${three(one.strike)}, ${Math.abs(one.turn)}° from the big fault. ${one.what}.` : 'The big fault runs east. Each kind of small structure beside it has its own direction.' };
		} },
		again: { controls: [{ id: 'angle', name: 'Between the fault and the push', from: 5, to: 85, step: 5 }], show({ angle }) {
			const hard = Forces.restart(0.6, angle);
			return { figures: [{ angled: { angle } }], words: Number.isFinite(hard) && hard < 60 ? `The hardest push has to be <b>${hard.toFixed(1)} times</b> the weakest one to move it.${hard < 3.3 ? ' It’s about as easy as it gets.' : hard > 8 ? ' It’d be easier to break new rock.' : ''}` : '<b>Locked.</b> Pushing harder only clamps it tighter. It needs fluid pressure high enough to hold it open.' };
		} },
		rocks: { controls: [{ id: 'which', name: 'Fault rock', options: Facts.FAULT_ROCKS.map(({ name }) => [name, name.replace('Fault ', '').replace(/^./, first => first.toUpperCase())]) }], show({ which }) { const one = Facts.FAULT_ROCKS.find(({ name }) => name === which); return { figures: [], words: `<b>${one.name}:</b> ${one.what}. ${one.where}. ${one.clue}.` }; } },

		// ── Shear zones ──
		clast: { controls: [WAY, { id: 'kind', name: 'Look at', options: [['sigma', 'Sigma tails'], ['delta', 'Delta tails'], ['bands', 'Shear bands']] }], show: ({ way, kind }) => ({ figures: [{ clast: { kind, toRight: way === 'right' } }], words: { sigma: `The tails <b>step up</b> the way the top went. The one on the ${way} is higher.`, delta: 'The grain rolled, and wound its tails round itself. They cross over the middle line.', bands: `Small bands cut <b>down to the ${way}</b> through the foliation, and drag it. They go the same way as the whole zone.` }[kind] }) },
		fabric: { controls: [{ id: 'kind', name: 'The rock has', options: [['S', 'Sheets'], ['L', 'Lines'], ['LS', 'Both']] }], show({ kind }) {
			const line = { trend: 60, plunge: 30 }, along = Geometry.lineVector(line), level = Geometry.unit(Geometry.cross(along, [0, 0, 1])), up = Geometry.cross(level, along), small = i => ((i * 37) % 11 - 5) / 60, sheets = Array.from({ length: 16 }, (_, i) => { const angle = kind === 'L' ? i * 180 / 16 : 20 + ((i * 7) % 9 - 4) * 2.2; return Geometry.lineFrom(Geometry.plus(Geometry.times(level, Geometry.cos(angle)), Geometry.times(up, sin(angle)), Geometry.times(along, small(i)))); }), lines = Array.from({ length: 8 }, (_, i) => Geometry.lineFrom(Geometry.plus(along, Geometry.times(level, small(i)), Geometry.times(up, small(i + 5)))));
			return { figures: [{ net: { poles: sheets, lines: kind === 'S' ? [] : lines } }], words: { S: '<b>Squashed,</b> like a pancake. The poles to the sheets make one cluster, and there’s no line to see.', L: '<b>Stretched,</b> like a pencil. The lines cluster, and any sheets are wrapped round them, so their poles make a band.', LS: '<b>Both,</b> the usual kind in a shear zone. The lines (squares) lie in the sheets, along the way it flowed.' }[kind] };
		} },

		// ── Folds ──
		tight: { controls: [{ id: 'between', name: 'Angle between the limbs', from: 5, to: 175, step: 5 }], show: ({ between }) => ({ figures: [{ fold: { between } }], words: `<b>${Facts.called(Facts.TIGHT, between)}.</b> The limbs are ${between}° apart.` }) },
		buckle: { controls: [{ id: 'thick', name: 'The stiff bed’s thickness', from: 4, to: 16, step: 1, show: value => `${value} cm` }, { id: 'times', name: 'How many times stiffer', from: 5, to: 60, step: 5, show: value => `${value} times` }], show({ thick, times }) { const wave = Forces.waves(thick, times); return { figures: [{ buckled: { thick, wave } }], words: `The folds start about <b>${whole(wave)} cm</b> apart, from one crest to the next. That’s ${(wave / thick).toFixed(0)} times the bed’s thickness.` }; } },
		small: { controls: [{ id: 'at', name: 'Move along the fold', from: 10, to: 90, step: 1, show: SHARE }], show({ at }) { const { shape, isTrough } = Figures.smallShape(at); return { figures: [{ parasitic: { at } }], words: shape === 'M' ? `<b>${isTrough ? 'W' : 'M'} folds:</b> even on both sides. You’re at a hinge.` : `<b>${shape} folds.</b> One side of each is long and the other short, and they trace out ${shape === 'S' ? 'an S' : 'a Z'}. The arch is to the ${shape === 'Z' ? 'right' : 'left'}.` }; } },
		twice: { controls: [{ id: 'kind', name: 'The pattern', options: [['1', 'Domes'], ['2', 'Mushrooms'], ['3', 'Hooks']] }, { id: 'much', name: 'The second folding', from: 0, to: 100, step: 10, show: SHARE }], show: ({ kind, much }) => ({ figures: [{ refold: { kind: Number(kind), much: much / 100 } }], words: much === 0 ? 'Folded once. On this map, that’s only stripes that repeat.' : { 1: '<b>Domes and basins.</b> Two upright foldings, at right angles, make bumps and hollows, like an egg box.', 2: '<b>Mushrooms and crescents.</b> The first folds were lying over, and the second ones cross them.', 3: '<b>Hooks.</b> Both foldings share the same axis, and the second one bends the first one’s limbs.' }[kind] }) },
		history: { controls: [{ id: 'step', name: 'Event', from: 1, to: 5, step: 1, show: plain }], show({ step }) {
			const STEPS = [['Beds laid down', 'S0'], ['First folding, and cleavage', 'D1: F1, S1'], ['A dyke cuts them both', 'It isn’t bent by F1'], ['Second folding bends it all', 'D2: F2, S2'], ['A fault cuts everything', 'D3']], WHY = ['Beds come first. They’re called S0, for surface nought.', 'The first cleavage, S1, runs along the first folds’ axial surfaces.', 'The dyke cuts across F1 and S1, so it’s younger. Date it, and D1 has to be older than that.', 'S1 and the dyke are both folded, so D2 came after them.', 'It cuts and shifts everything, and nothing cuts it.'];
			return { figures: [{ flow: { steps: STEPS.slice(0, step).map(([name, note], i) => ({ name, note, picked: i === step - 1 })), label: 'What happened' } }], words: WHY[step - 1] };
		} },

		// ── Veins and ore, and using it ──
		valve: { controls: [{ id: 'step', name: 'Step', from: 1, to: 4, step: 1, show: plain }], show({ step }) {
			const STEPS = [['The fault is stuck', 'Fluid builds up below'], ['Pressure lifts the rock', 'Flat veins open'], ['The fault slips', 'Fluid rushes up it'], ['Pressure drops', 'Quartz and gold seal it']], WHY = ['Steep reverse faults sit at a bad angle to the push, so they stick.', 'Once the fluid’s pressure is more than the weight of rock above, <b>flat cracks</b> open and fill.', 'The same pressure unclamps the fault, and it slips. That’s an earthquake.', 'The sudden drop makes minerals fall out in the <b>steep vein</b>. It seals, and it all starts again.'];
			return { figures: [{ flow: { steps: STEPS.map(([name, note], i) => ({ name, note, picked: i === step - 1 })), label: 'One turn of a fault valve' } }], words: WHY[step - 1] };
		} },
		key: { controls: [], show: () => ({ figures: [{ symbols: {} }], words: 'Styles differ a little from one survey to the next, so check the map’s own legend.' }) },
		slant: { controls: [{ id: 'times', name: 'Stretched upward', from: 1, to: 10, step: 1, show: value => `${value} times` }, { ...DIP, name: 'The real dip', to: 60 }], show: ({ times, dip }) => ({ figures: [{ slanted: { dip, times } }], words: `A real dip of ${dip}° is drawn at <b>${whole(Forces.stretched(dip, times))}°</b>. The dashed line is the real one.` }) },
		face: { controls: [{ id: 'dip', name: 'The joints dip out of the face', from: -60, to: 80, step: 5, show: value => value < 0 ? `${-value}° into it` : `${value}°` }, { id: 'slope', name: 'The face', from: 40, to: 85, step: 5 }, { id: 'grip', name: 'Friction angle', from: 20, to: 45, step: 5 }], show({ dip, slope, grip }) {
			const could = dip > grip && dip < slope;
			return { figures: [{ face: { slope, dip, moves: could } }], words: could ? `<b>It could slide.</b> The joints come out of the face, and they’re steeper than ${grip}°.` : dip < 0 ? dip < -(90 - (slope - grip)) ? '<b>It won’t slide, but it could topple.</b> Steep slabs that lean into the face can fall out of it.' : 'They dip into the face, so it can’t slide out on them.' : dip >= slope ? 'They’re as steep as the face or steeper, so they never come out of it.' : `They come out of the face, but friction holds: they’re no steeper than ${grip}°.` };
		} },
		areas: { controls: [{ id: 'which', name: 'Plot', options: [['', 'Everything'], ['north', 'The north half'], ['south', 'The south half']] }], show({ which }) {
			const group = (strike, dip, shift) => Array.from({ length: 14 }, (_, i) => pole({ strike: Geometry.around(strike + ((i * 7 + shift) % 13 - 6) * 1.6), dip: dip + ((i * 5 + shift) % 11 - 5) * 1.3 })), north = group(40, 60, 0), south = group(110, 45, 3), poles = [...(which === 'south' ? [] : north), ...(which === 'north' ? [] : south).map(one => ({ ...one, look: 'second' }))], { mean } = Geometry.spread(poles.map(Geometry.lineVector)), plane = Geometry.planeFromPole(Geometry.lineVector(mean));
			return { figures: [{ net: { poles } }], words: which ? `One cluster. The average, <b>${planeText(plane)}</b>, means something here.` : `Two clusters. The average is ${planeText(plane)}, and <b>nothing on the map really lies that way</b>.` };
		} },
		doubt: { controls: [], show: () => ({ figures: [{ crowd: { groups: [{ many: 21, look: 'fill-second', name: 'saw the right kind of structure' }, { many: 79, look: 'fill-faint', name: 'saw something else' }], label: 'Out of every 100 interpreters' } }], words: 'Out of every 100 people who were shown the same picture.' }) },
		home: { controls: [{ id: 'which', name: 'Structure', options: Facts.HOME.map(({ name }) => [name, name.replace('Flin Flon’s ore lenses', 'Flin Flon').replace(' at McArthur River', '').replace(' Shear Zone', '').replace(' shear zone', '').replace('The Regina', 'Regina').replace('’s veins', '')]) }], show({ which }) { const one = Facts.HOME.find(({ name }) => name === which); return { figures: [], words: `<b>${one.name}:</b> ${one.what}. ${one.where}. <b>What it shows:</b> ${one.lesson.replace(/^./, first => first.toLowerCase())}.` }; } },
	};
})();
