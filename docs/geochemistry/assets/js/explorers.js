// The things to play with in the lessons: some sliders and choices, and what they draw and say.
//   controls   { id, name, from, to, step, show } for a slider, or { id, name, options } to pick one
//   show       takes their values, and gives back { figures, words }
// Nothing here touches the page.
const Explorers = (function () {
	const { say } = Figures, { share, inMelt, bell } = Chemistry, whole = Math.round;
	const percent = value => `${whole(value)}%`, SIZES = [0.02, 0.05, 0.1, 0.2, 0.3, 0.5, 1];
	// Evenly spaced through a normal curve, then shuffled the same way every time
	const EVEN = [0.4, -1.2, 0.9, -0.1, 1.6, -0.6, -1.7, 0.2, 1.2, -0.4, 0.6, -0.9];

	return {
		units: { controls: [{ id: 'power', name: 'How much gold', from: -3, to: 4, step: 0.25, show: value => `${say(10 ** value)} ppm` }], show({ power }) {
			const ppm = 10 ** power;
			return { figures: [{ scale: { power } }], words: `<b>${say(ppm)} ppm</b> is ${say(ppm)} g/t, ${say(ppm * 1000)} ppb, or ${say(ppm / 1e4)}%. In a tonne of rock, that\u2019s ${ppm >= 1000 ? `${say(ppm / 1000)} kg` : `${say(ppm)} g`}.` };
		} },
		mineral: { controls: [{ id: 'which', name: 'All the metal is in', options: [['0', 'Chalcopyrite'], ['1', 'Bornite'], ['2', 'Chalcocite']] }, { id: 'copper', name: 'The assay: copper', from: 0.1, to: 10, step: 0.1, show: value => `${value.toFixed(1)}%` }], show({ which, copper }) {
			const { name, formula } = Elements.MINERALS[which], parts = Object.keys(Chemistry.atoms(formula)).map(element => ({ name: element, share: share(element, formula) }));
			return { figures: [{ stack: { parts } }], words: `${name} is ${(share('Cu', formula) * 100).toFixed(1)}% copper. So ${copper.toFixed(1)}% copper means <b>${say(copper / share('Cu', formula))}% ${name.toLowerCase()}</b> in the rock.` };
		} },
		repeats: { controls: [{ id: 'real', name: 'Really in the rock', from: 0, to: 100, step: 1, show: value => `${value} ppb` }], show({ real }) {
			const limit = 5, off = limit / 2 + real * 0.05, points = EVEN.map(z => Math.max(0, real + z * off));
			return { figures: [{ repeats: { points, real, limit } }], words: real === 0 ? 'There\u2019s nothing in it, and it still doesn\u2019t always read zero.' : `The limit is ${limit} ppb. Two times in three, the lab says between ${say(Math.max(0, real - off))} and ${say(real + off)}. That\u2019s <b>\u00b1${percent(100 * off / real)}</b>.` };
		} },
		grains: { controls: [{ id: 'size', name: 'Grains of gold', from: 0, to: SIZES.length - 1, step: 1, show: value => `${SIZES[value]} mm` }, { id: 'grams', name: 'What the lab takes', options: [['30', '30 g'], ['50', '50 g'], ['1000', '1 kg']] }], show({ size, grams }) {
			const expected = Chemistry.grainsIn(2, Number(grams), SIZES[size]), counts = [];
			// Ten bags, each at an even step through what chance would give
			for (const at of [0.35, 0.85, 0.15, 0.55, 0.95, 0.25, 0.65, 0.05, 0.75, 0.45]) { let count = 0, below = Math.exp(-expected); if (expected > 40) count = Math.max(0, whole(expected + Math.sqrt(expected) * [-0.39, 1.04, -1.04, 0.13, 1.64, -0.67, 0.39, -1.64, 0.67, -0.13][counts.length])); else while (below < at && count < 200) { count++; below += Chemistry.chanceOf(count, expected); } counts.push(count); }
			const none = Math.exp(-expected);
			return { figures: [{ grains: { counts } }], words: `This rock really holds 2 g/t. Each bag should get about <b>${say(expected)}</b> ${expected.toFixed(1) === '1.0' ? 'grain' : 'grains'}. ${none > 0.02 ? `The chance of finding no gold at all is <b>${percent(none * 100)}</b>.` : `The assays will scatter by about \u00b1${say(100 / Math.sqrt(expected))}%.`}` };
		} },
		dissolve: { controls: [{ id: 'method', name: 'Method', options: Elements.METHODS }], show: ({ method }) => ({ figures: [{ dissolved: { method } }], words: { aqua: 'Gets the <b>sulphides and gold</b>. Most of the rock itself is left behind.', four: 'Gets <b>nearly everything</b>, but a few tough minerals hold out.', fusion: 'Melts <b>all of it</b>. You lose the low detection limits, and some metals boil off.' }[method] }) },
		control: { controls: [{ id: 'what', name: 'What happened', options: [['fine', 'All good'], ['one', 'A mix-up'], ['drift', 'A drift'], ['bias', 'Reads high']] }], show({ what }) {
			const base = [0.4, -0.9, 1.1, -0.3, 0.7, -1.4, 0.2, 1.6, -0.6, 0.1, -1.1, 0.8], off = base.map((z, i) => what === 'one' && i === 6 ? -4.1 : what === 'drift' ? z * 0.6 + Math.max(0, i - 5) * 0.62 : what === 'bias' ? z * 0.5 + 1.2 : z), { failed } = Chemistry.checkStandard(off, 0, 1);
			return { figures: [{ control: { off, failed } }], words: { fine: 'Scattered on both sides, and nearly all inside 2. <b>That\u2019s what good looks like.</b>', one: 'One far out by itself. Often <b>two samples were swapped</b>, or the wrong standard was written down.', drift: 'It creeps up and stays up. <b>The lab\u2019s machine drifted</b>: redo everything from where it left the band.', bias: 'Nothing fails by itself, but they\u2019re nearly all on one side. <b>Every assay in the job is probably a bit high.</b>' }[what] };
		} },
		families: { controls: [{ id: 'family', name: 'Which ones', options: Object.entries(Elements.FAMILIES).map(([id, { name }]) => [id, name]) }], show: ({ family }) => ({ figures: [{ table: { family } }], words: { rock: 'They bond with oxygen, so they live in <b>silicates and oxides</b>: ordinary rock.', sulphide: 'They\u2019d rather bond with sulphur. Give them some, and they make <b>sulphides</b>.', iron: 'They went into <b>the Earth\u2019s core</b> with the iron. In the crust there\u2019s no loose iron, so most of these go with sulphur.', gas: 'They stay in <b>air and water</b>.' }[family] }) },
		melt: { controls: [{ id: 'left', name: 'Melt left', from: 5, to: 100, step: 5, show: value => `${value}%` }], show({ left }) {
			const at = left / 100;
			return { figures: [{ melt: { left: at, lines: [{ preference: 0.05, look: 'look-main' }, { preference: 1, look: 'look-faint' }, { preference: 5, look: 'look-second' }] } }], words: left === 100 ? 'All melt, so nothing has changed yet. Slide it down.' : `The top line is an element crystals don\u2019t want, like thorium: <b>${say(inMelt(0.05, at))}\u00d7</b> what it was. The bottom one is one they do want, like nickel in olivine: ${inMelt(5, at) < 0.001 ? 'practically gone' : `<b>${say(inMelt(5, at))}\u00d7</b>`}.` };
		} },
		rocks: { controls: [{ id: 'rock', name: 'Rock', options: Object.entries(Elements.ROCKS).map(([id, { short }]) => [id, short]) }, { id: 'set', name: 'Plot', options: [['ree', 'Rare earths'], ['multi', 'More elements']] }], show({ rock, set }) {
			const { name, values } = Elements.ROCKS[rock], norm = set === 'ree' ? 'chondrite' : 'mantle', words = {
				ree: { morb: '<b>Drops off to the left.</b> Its mantle had already lost the light ones to earlier melting.', oib: '<b>A steep slope down to the right.</b> Little melting, deep enough that garnet kept the heavy ones.', crust: '<b>High on the left, flat on the right, with a dip at europium.</b> Plagioclase took the europium and stayed below.' },
				multi: { morb: '<b>Low on the left.</b> The elements that leave first are already gone.', oib: '<b>A smooth hump, with a peak at niobium and tantalum.</b>', crust: '<b>Spiky.</b> Down at niobium, tantalum, phosphorus and titanium, and up at lead. That\u2019s what water from a sinking plate does, so arc rocks look like this too.' },
			};
			return { figures: [{ pattern: { set, norm, lines: [...Object.entries(Elements.ROCKS).filter(([id]) => id !== rock).map(([, other]) => ({ name: other.name, values: other.values, look: 'look-faint' })), { name, values, look: 'look-main' }] } }], words: `${words[set][rock]}` };
		} },
		dilute: { controls: [{ id: 'mass', name: 'Mass the rock gained or lost', from: -40, to: 60, step: 5, show: value => `${value > 0 ? '+' : ''}${value}%` }], show({ mass }) {
			const scale = 1 + mass / 100, now = value => value / scale;
			return { figures: [{ bars: { most: 28, rows: [{ name: 'Al\u2082O\u2083 %', value: now(15), was: 15 }, { name: 'TiO\u2082 % \u00d710', value: now(6), was: 6 }, { name: 'Al\u2082O\u2083 / TiO\u2082', value: 25, was: 25, look: 'bar-still' }] } }], words: mass === 0 ? 'The fresh rock. Now add quartz, or dissolve some rock away.' : `${mass > 0 ? 'Quartz came in' : 'Something dissolved out'}, so everything else is <b>${mass > 0 ? 'diluted' : 'concentrated'}</b>: Al\u2082O\u2083 went from 15% to ${say(now(15))}%. No aluminum moved, and <b>the ratio didn\u2019t change</b>.` };
		} },
		box: { controls: [{ id: 'what', name: 'Fluid turns the rock to', options: [['sericite', 'Sericite'], ['chlorite', 'Chlorite'], ['albite', 'Albite']] }, { id: 'much', name: 'How far it got', from: 0, to: 100, step: 5, show: percent }], show({ what, much }) {
			const fresh = { MgO: 1.5, FeO: 3, CaO: 2.5, Na2O: 3.5, K2O: 2.5 }, end = { sericite: { MgO: 0.8, FeO: 1.5, CaO: 0.1, Na2O: 0.2, K2O: 5.5 }, chlorite: { MgO: 11, FeO: 9, CaO: 0.2, Na2O: 0.1, K2O: 0.3 }, albite: { MgO: 0.4, FeO: 1, CaO: 0.5, Na2O: 7.5, K2O: 0.3 } }[what], rock = Object.fromEntries(Object.keys(fresh).map(name => [name, fresh[name] + (end[name] - fresh[name]) * much / 100]));
			const spot = made => ({ ai: Chemistry.ishikawa(made), index: Chemistry.chloriteIndex(made) }), now = spot(rock);
			return { figures: [{ box: { joined: true, dots: [{ ...spot(fresh), look: 'look-faint', name: 'Fresh' }, { ...now, look: 'look-second', name: 'Now' }] } }], words: `Alteration index <b>${whole(now.ai)}</b>, chlorite index <b>${whole(now.index)}</b>. Na\u2082O went from 3.5% to ${say(rock.Na2O)}%, K\u2082O from 2.5% to ${say(rock.K2O)}%, and MgO from 1.5% to ${say(rock.MgO)}%.` };
		} },
		isocon: { controls: [{ id: 'mass', name: 'Mass the rock really gained', from: -30, to: 50, step: 5, show: value => `${value > 0 ? '+' : ''}${value}%` }], show({ mass }) {
			const scale = 1 + mass / 100, fresh = { 'Na\u2082O': 3.5, 'TiO\u2082': 0.6, 'CaO': 3, 'Al\u2082O\u2083': 15, 'K\u2082O': 2 }, moved = { 'Na\u2082O': 0.3, 'CaO': 0.6, 'K\u2082O': 1.6 }, rows = Object.entries(fresh).map(([name, value]) => ({ name, fresh: value, altered: value * (moved[name] ?? 1) / scale })), potash = rows.find(({ name }) => name === 'K\u2082O');
			return { figures: [{ isocon: { rows, scale, still: ['TiO\u2082', 'Al\u2082O\u2083'] } }], words: `K\u2082O reads ${say(potash.fresh)}% fresh and ${say(potash.altered)}% altered, which looks like ${Math.abs(potash.altered / 2 - 1) < 0.01 ? 'no change' : `${potash.altered > 2 ? 'a gain' : 'a loss'} of ${percent(Math.abs(potash.altered / 2 - 1) * 100)}`}. <b>It really gained 60%.</b> Only the line through TiO\u2082 and Al\u2082O\u2083 shows it.` };
		} },
		line: { controls: [{ id: 'cut', name: 'Call it odd above', from: 20, to: 200, step: 5, show: value => `${value} ppm` }, { id: 'logs', name: 'Scale', options: [['', 'Ordinary'], ['yes', 'Log']] }], show({ cut, logs }) {
			const back = { share: 0.9, middle: 30, spread: 0.18, look: 'look-main' }, odd = { share: 0.1, middle: 110, spread: 0.16, look: 'look-second' }, above = ({ middle, spread }) => 1 - bell((Math.log10(cut) - Math.log10(middle)) / spread);
			const wrong = 900 * above(back), right = 100 * above(odd);
			return { figures: [{ spread: { groups: [back, odd], cut, logs: Boolean(logs) } }], words: `Of 1,000 samples, 100 are near copper. This line catches <b>${whole(right)}</b> of them, and flags <b>${whole(wrong)}</b> ordinary ones too.` };
		} },
		paths: { controls: [{ id: 'deposit', name: 'Deposit', options: Elements.DEPOSITS.map(({ id, name }) => [id, name]) }], show({ deposit }) { const { say: words, ...found } = Elements.DEPOSITS.find(({ id }) => id === deposit); return { figures: [{ zones: found }], words }; } },
		stream: { controls: [{ id: 'at', name: 'Sample', from: 0, to: 5, step: 1, show: value => `${[1, 2, 4, 8, 16, 32][value]} km\u00b2 upstream` }], show({ at }) {
			const spots = [1, 2, 4, 8, 16, 32].map(area => ({ area, value: Chemistry.downstream(500, 20, 0.2, area) })), { area, value } = spots[at];
			return { figures: [{ stream: { spots, at, background: 20 } }], words: `The ore is 0.2 km\u00b2 at 500 ppm, and everything else is 20. With ${area} km\u00b2 upstream, the sample reads <b>${say(value)} ppm</b>. ${value < 25 ? 'You\u2019d walk right past it.' : value < 45 ? 'Easy to miss.' : 'Hard to miss.'}` };
		} },
		hole: { controls: [{ id: 'cutoff', name: 'Cut-off', from: 0.1, to: 3, step: 0.1, show: value => `${value.toFixed(1)} g/t` }, { id: 'waste', name: 'Barren rock allowed inside', from: 0, to: 6, step: 1, show: value => `${value} m` }], show({ cutoff, waste }) {
			const rows = [0.02, 0.1, 0.4, 1.2, 0.8, 0.3, 0.05, 0.6, 14.5, 2.1, 0.7, 0.2, 0.1, 1.1, 1.4, 0.3, 0.02, 0.05].map((grade, i) => ({ from: 100 + i, to: 101 + i, grade })), found = Chemistry.intercepts(rows, { cutoff, waste }), best = found.reduce((a, b) => b.length * b.grade > a.length * a.grade ? b : a);
			return { figures: [{ hole: { rows, cutoff, found } }], words: `The headline: <b>${say(best.length)} m at ${say(best.grade)} g/t</b>. ${best.rest === null ? 'It\u2019s all one sample.' : `But one metre holds ${percent(best.bestShare * 100)} of the gold. The rest runs ${say(best.rest)} g/t.`}` };
		} },
	};
})();
