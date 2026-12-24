// The things to play with in the lessons: some sliders, and what they draw and say.
//   controls   { id, name, from, to, step } for a slider, or { id, name, options } to pick one
//   show       takes their values, and gives back { figures, words }
// Nothing here touches the page.
const Explorers = (function () {
	const { planeText, lineText, compass, three } = Practice, { dipDirection, pole, sin } = Geometry, whole = Math.round;
	const STRIKE = { id: 'strike', name: 'Strike', from: 0, to: 355, step: 5, show: three }, DIP = { id: 'dip', name: 'Dip', from: 0, to: 90, step: 5 };
	const TREND = { id: 'trend', name: 'Trend', from: 0, to: 355, step: 5, show: three }, PLUNGE = { id: 'plunge', name: 'Plunge', from: 0, to: 90, step: 5 };
	const ALPHA = { id: 'alpha', name: 'Alpha', from: 10, to: 90, step: 5 };
	const AZIMUTH = { id: 'trend', name: 'Hole\u2019s azimuth', from: 0, to: 355, step: 5, show: three }, HOLE = { id: 'plunge', name: 'Hole\u2019s dip', from: 30, to: 85, step: 5 };
	const says = plane => plane.dip === 0 ? 'Flat. It has no strike, because every line on it is level.' : plane.dip === 90 ? `${three(plane.strike)}/90. Vertical, so it doesn\u2019t dip to either side.` : `<b>${planeText(plane)}</b>. It strikes ${three(plane.strike)}, and dips ${plane.dip}\u00b0 towards ${three(dipDirection(plane))} (${compass(dipDirection(plane))}).`;
	return {
		plane: { controls: [STRIKE, DIP], show: plane => ({ figures: [{ block: { planes: [plane] } }], words: says(plane) }) },
		both: { controls: [STRIKE, DIP], show: plane => ({ figures: [{ net: { planes: [plane] } }, { block: { planes: [plane] } }], words: says(plane) }) },
		line: { controls: [TREND, PLUNGE], show: line => ({ figures: [{ block: { line } }], words: line.plunge === 90 ? 'Straight down, so it has no trend.' : line.plunge === 0 ? `Level, along ${three(line.trend)}.` : `<b>${lineText(line)}</b>. It heads towards ${three(line.trend)} (${compass(line.trend)}), going down at ${line.plunge}\u00b0.` }) },
		rake: { controls: [STRIKE, { ...DIP, from: 10 }, { id: 'rake', name: 'Rake', from: 0, to: 180, step: 5 }], show({ strike, dip, rake }) {
			const plane = { strike, dip }, line = Geometry.lineFromRake(plane, rake);
			return { figures: [{ block: { planes: [plane], line, rake } }], words: `On ${planeText(plane)}, a rake of ${rake}\u00b0 from the ${three(strike)} end is a line plunging <b>${lineText(line)}</b>.` };
		} },
		apparent: { controls: [{ id: 'section', name: 'Section runs towards', from: 0, to: 355, step: 5, show: three }, STRIKE, { ...DIP, to: 85 }], show({ strike, dip, section }) {
			const plane = { strike, dip }, seen = Geometry.apparentDip(plane, section);
			return { figures: [{ block: { planes: [plane], section } }], words: `The true dip is ${dip}\u00b0. On this section, it looks like <b>${whole(seen.plunge)}\u00b0</b>${seen.plunge < 0.5 ? '' : `, going down towards ${three(seen.trend)}`}.` };
		} },
		pole: { controls: [STRIKE, DIP], show: plane => ({ figures: [{ net: { planes: [plane], poles: [pole(plane)] } }], words: plane.dip === 0 ? 'Flat, so its pole is straight down, in the middle.' : `${planeText(plane)}. Its pole points <b>${lineText(pole(plane))}</b>.` }) },
		meet: { controls: [{ ...STRIKE, name: 'Vein\u2019s strike' }, { ...DIP, name: 'Vein\u2019s dip' }, { ...STRIKE, id: 'strike2', name: 'Fault\u2019s strike' }, { ...DIP, id: 'dip2', name: 'Fault\u2019s dip' }], show({ strike, dip, strike2, dip2 }) {
			const planes = [{ strike, dip }, { strike: strike2, dip: dip2 }], line = Geometry.intersection(...planes);
			return { figures: [{ net: { planes, lines: line ? [line] : [] } }, { block: { planes } }], words: line ? `They meet along <b>${lineText(line)}</b>, ${whole(Geometry.angleOfPlanes(...planes))}\u00b0 apart.` : 'They\u2019re parallel, so they never meet.' };
		} },
		fold: { controls: [{ id: 'between', name: 'Angle between the limbs', from: 20, to: 170, step: 10 }, { ...TREND, name: 'Axis trend' }, { ...PLUNGE, name: 'Axis plunge', to: 80 }], show({ trend, plunge, between }) {
			const axis = { trend, plunge }, along = Geometry.lineVector(axis), level = Geometry.unit(Geometry.cross(along, [0, 0, 1])), up = Geometry.cross(level, along), spread = (180 - between) / 2;
			// More of the beds are on the limbs than around the hinge
			const poles = Array.from({ length: 15 }, (_, i) => { const angle = spread * Math.sin((i - 7) / 7 * Math.PI / 2); return Geometry.lineFrom(Geometry.plus(Geometry.times(up, Math.cos(angle * Math.PI / 180)), Geometry.times(level, sin(angle)))); });
			return { figures: [{ fold: { between } }, { net: { poles, planes: [{ ...Geometry.planeFromPole(along), look: 'girdle' }], lines: [{ ...axis, look: 'axis' }] } }], words: `The poles spread along the dashed curve. The axis is square to it, at <b>${lineText(axis)}</b>.` };
		} },
		alpha: { controls: [ALPHA], show: ({ alpha }) => ({ figures: [{ core: { alpha, beta: 0 } }], words: `Alpha ${alpha}\u00b0. ${alpha === 90 ? 'Straight through.' : `Each metre of core is ${sin(alpha).toFixed(2)} m of true thickness.`}` }) },
		ring: { controls: [ALPHA, AZIMUTH, { ...HOLE, to: 90 }], show({ trend, plunge, alpha }) {
			const hole = { trend, plunge }, dips = Array.from({ length: 180 }, (_, i) => Geometry.planeFromCore(hole, alpha, i * 2).dip), low = whole(Math.min(...dips)), high = whole(Math.max(...dips));
			return { figures: [{ net: { cone: { hole, alpha: Math.min(alpha, 89.5) }, lines: [hole] } }], words: low === high ? `Every plane that fits dips <b>${low}\u00b0</b>, but it could be any way.` : `The square is the hole, and the ring is every pole that fits. The dip could be anything from <b>${low}\u00b0 to ${high}\u00b0</b>.` };
		} },
		beta: { controls: [{ ...ALPHA, to: 85 }, { id: 'beta', name: 'Beta', from: 0, to: 355, step: 5 }, AZIMUTH, HOLE], show({ trend, plunge, alpha, beta }) {
			const hole = { trend, plunge }, plane = Geometry.planeFromCore(hole, alpha, beta), rounded = { strike: whole(plane.strike) % 360, dip: whole(plane.dip) };
			return { figures: [{ core: { alpha, beta } }, { block: { planes: [plane], line: hole } }], words: `The arrow is the hole. The plane is <b>${planeText(rounded)}</b>.` };
		} },
		thickness: { controls: [{ id: 'away', name: 'The bed dips', options: [['', 'Against the hole'], ['yes', 'The same way']] }, { id: 'hole', name: 'Hole\u2019s dip', from: 30, to: 90, step: 5 }, { ...DIP, name: 'Bed\u2019s dip' }], show({ hole, dip, away }) {
			const apart = away ? Math.abs(hole - dip) : hole + dip, alpha = apart > 90 ? 180 - apart : apart;
			return { figures: [{ drilled: { hole, dip, away: Boolean(away) } }], words: alpha < 1 ? 'The hole runs along the bed, and may never leave it. Alpha is 0.' : `Alpha is ${alpha}\u00b0. For every 10 m in the core, the bed is <b>${(10 * sin(alpha)).toFixed(1)} m</b> thick.` };
		} },
		fault: { controls: [{ id: 'kind', name: 'It moved', options: [['normal', 'Normal'], ['reverse', 'Reverse'], ['left', 'Left-lateral'], ['right', 'Right-lateral']] }, { ...DIP, name: 'Dip, for normal and reverse', from: 20, to: 80 }], show: ({ kind, dip }) => ({ figures: [{ fault: { kind, dip } }], words: { normal: `<b>Normal.</b> The hanging wall, on the right, went down. The rock got longer.`, reverse: `<b>Reverse${dip <= 45 ? ', and gentle enough to call a thrust' : ''}.</b> The hanging wall, on the right, went up. The rock got shorter.`, left: '<b>Left-lateral</b> (sinistral). Stand on either side and look across: the other side went left.', right: '<b>Right-lateral</b> (dextral). Stand on either side and look across: the other side went right.' }[kind] }) },
		traces: { controls: [{ id: 'up', name: 'North side went up by', from: -60, to: 60, step: 10, show: value => `${value} m`.replace('-', '\u2212') }, { ...DIP, name: 'Bed\u2019s dip, to the east', from: 20 }], show({ up, dip }) {
			const shift = whole(Math.abs(up / Geometry.tan(dip)));
			return { figures: [{ traces: { up, dip } }], words: up === 0 ? 'Nothing has moved.' : shift < 1 ? 'The bed is vertical, so moving up or down doesn\u2019t shift its line on the map at all.' : `On the map, the bed is shifted <b>${shift} m</b>, as if the fault were ${up > 0 ? 'right' : 'left'}-lateral. It only moved straight ${up > 0 ? 'up' : 'down'}.` };
		} },
		squeezed: { controls: [{ id: 'push', name: 'Pushed hardest', options: [['up', 'From above'], ['across', 'From the sides, giving upward'], ['map', 'From the sides, giving sideways']] }], show: ({ push }) => ({ figures: [{ squeezed: push === 'map' ? { push: 'across', view: 'map' } : { push } }], words: { up: '<b>Normal faults,</b> dipping about 60\u00b0. The rock gives sideways.', across: '<b>Thrusts,</b> dipping about 30\u00b0. The rock gives upward.', map: '<b>Strike-slip faults,</b> nearly vertical, seen here on a map. The rock gives sideways.' }[push] }) },
		opening: { controls: [{ id: 'push', name: 'Pushed hardest', options: [['up', 'From above'], ['across', 'From the sides, giving upward'], ['map', 'From the sides, giving sideways']] }], show: ({ push }) => ({ figures: [{ squeezed: { push: push === 'up' ? 'up' : 'across', view: push === 'map' ? 'map' : 'side', vein: true } }], words: { up: '<b>Steep veins.</b> They open sideways, the way the rock gives.', across: '<b>Flat veins.</b> They open upward, lifting the rock above. It takes high fluid pressure.', map: '<b>Steep veins,</b> lined up with the push on a map.' }[push] }) },
		shear: { controls: [{ id: 'way', name: 'The top went', options: [['right', 'Right'], ['left', 'Left']] }, { id: 'show', name: 'Look at', options: [['circles', 'Circles'], ['foliation', 'Foliation'], ['gashes', 'Gashes']] }, { id: 'strain', name: 'How much shear', from: 0.2, to: 4, step: 0.2, show: value => value.toFixed(1) }], show({ way, show, strain }) {
			const angle = whole(Figures.foliationAngle(strain));
			return { figures: [{ shear: { strain: show === 'gashes' ? Math.min(strain, 1.6) : strain, toRight: way === 'right', show } }], words: show === 'gashes' ? `The gashes lean <b>back against</b> the movement${strain > 0.6 ? ', and their middles have been turned with it' : ''}.` : show === 'circles' ? `These were circles. The stretch is <b>${angle}\u00b0</b> from the zone, leaning ${way}.` : `The foliation leans <b>${way}</b>, the way the top went, at ${angle}\u00b0 to the zone.` };
		} },
		nose: { controls: [{ id: 'syncline', name: 'The fold', options: [['', 'Anticline'], ['yes', 'Syncline']] }, { ...PLUNGE, from: 5, to: 60 }, { ...TREND, name: 'Plunges towards', step: 15, to: 345 }], show: ({ syncline, plunge, trend }) => ({ figures: [{ nose: { syncline: Boolean(syncline), plunge, turn: trend } }], words: syncline ? `<b>Syncline.</b> The youngest beds are in the middle, and the nose points towards ${three(trend + 180)}, the opposite way from the plunge.` : `<b>Anticline.</b> The oldest beds are in the middle, and the nose points towards ${three(trend)}, the way it plunges.` }) },
		cleaved: { controls: [{ id: 'at', name: 'Move along the bed', from: 0, to: 100, step: 2, show: value => `${value}%` }], show({ at }) {
			const { dip, isUpright, sameWay } = Figures.spotOn(at), lean = Figures.LEAN;
			return { figures: [{ cleaved: { at } }], words: `Bedding ${whole(dip)}\u00b0${sameWay ? '' : ', the other way'}, cleavage ${lean}\u00b0. ${!sameWay ? 'They dip opposite ways: <b>the right way up</b>.' : isUpright ? 'The cleavage is steeper: <b>the right way up</b>.' : 'The bedding is steeper: <b>overturned</b>.'}` };
		} },
		younging: { controls: [{ id: 'clue', name: 'Look at', options: [['graded', 'Graded beds'], ['crossbeds', 'Cross-beds'], ['pillows', 'Pillow lava'], ['loads', 'Loads and flames']] }, { id: 'flipped', name: 'Turn it', options: [['', 'As it formed'], ['yes', 'Upside down']] }], show: ({ clue, flipped }) => ({ figures: [{ younging: { clue, flipped: Boolean(flipped) } }], words: `${{ graded: 'Big grains settle first, so each bed gets finer towards the <b>top</b>.', crossbeds: 'The slanting layers curve in gently at the <b>bottom</b>, and are cut off sharply at the <b>top</b>.', pillows: 'Pillows have rounded <b>tops</b>. Their bottoms sag into the gaps below, in a point.', loads: 'Heavy sand sinks into soft mud in bulges, and the mud squeezes <b>up</b> between them in points.' }[clue]} The top is ${flipped ? 'down' : 'up'} the page.` }) },
		jog: { controls: [{ id: 'flipped', name: 'The bend steps', options: [['', 'Left'], ['yes', 'Right']] }, { id: 'slip', name: 'How far it slides', from: -40, to: 40, step: 4, show: value => value === 0 ? 'Not yet' : `${Math.abs(value)} m ${value < 0 ? 'left' : 'right'}-lateral` }], show({ flipped, slip }) {
			const moved = flipped ? -slip : slip;
			return { figures: [{ jog: { slip: moved, flipped: Boolean(flipped) } }], words: slip === 0 ? 'Slide it one way, then the other.' : moved < 0 ? 'The bend <b>pulls open</b>. That\u2019s where fluid goes, and where a thick vein can form.' : 'The bend is <b>squeezed</b>. The rock is crushed or pushed up, and there\u2019s little room for a vein.' };
		} },
		spin: { controls: [{ id: 'error', name: 'How far the line is off, at most', from: 0, to: 180, step: 10 }], show({ error }) {
			const hole = { trend: 60, plunge: 60 };
			let seed = 11;
			const random = () => { seed = seed * 48271 % 2147483647; return seed / 2147483647; };
			for (let i = 0; i < 5; i++) random();
			const poles = Array.from({ length: 26 }, () => pole(Geometry.planeFromCore(hole, 45 + 6 * (random() - 0.5), 130 + 6 * (random() - 0.5) + 2 * error * (random() - 0.5))));
			return { figures: [{ net: { poles, lines: [hole] } }], words: error < 10 ? 'One steady cleavage, measured 26 times with good lines: a tight cluster.' : `The same cleavage, with lines up to ${error}\u00b0 off. The square is the hole.${error > 90 ? ' That\u2019s a ring, and it means nothing.' : ''}` };
		} },
	};
})();
