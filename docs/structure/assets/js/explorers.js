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
