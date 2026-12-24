// The things to play with in the lessons: some sliders and choices, and what they draw and say.
//   controls   { id, name, from, to, step, show } for a slider, or { id, name, options } to pick one
//   show       takes their values, and gives back { figures, words }
// Nothing here touches the page.
const Explorers = (function () {
	const { say, whole } = Draw, small = name => name[0].toLowerCase() + name.slice(1), pick = (id, name, list) => ({ id, name, options: list.map(one => [one.id, one.name]) }), percent = value => `${value}%`;
	const curve = (rule, from, to, count = 80) => Array.from({ length: count + 1 }, (_, i) => { const x = from + (to - from) * i / count; return [x, rule(x)]; });
	const BED = { still: ['Nothing moves.', ''], ripples: ['Ripples.', 'Small, up to about 3 cm high. They leave little cross-layers.'], lower: ['Flat, slow rolling.', 'Coarse grains just roll along. It leaves faint flat layers.'], dunes: ['Dunes.', 'From ankle to house height, in deeper water. They leave cross-beds.'], flat: ['Flat, and fast.', 'The dunes are planed off. It leaves thin flat layers, with faint streaks along the flow.'], antidunes: ['Waves that build upstream.', 'The water is shallow and very fast. They’re rarely kept.'] };

	return {
		sizes: { controls: [{ id: 'even', name: 'How even', from: 0.25, to: 2.5, step: 0.25, show: value => `${say(value)} phi` }, { id: 'middle', name: 'Middle size', from: -2, to: 6, step: 0.5, show: value => `${say(Grains.size(value), 2)} mm` }], show({ even, middle }) {
			const top = 0.42 / even, bell = curve(x => top * Math.exp(-(((x - middle) / even) ** 2) / 2), -6, 10, 120);
			return { figures: [{ graph: { label: 'How much there is of each size', x: { from: -6, to: 10, name: 'phi: coarse to fine' }, y: { from: 0, to: 1.7, ticks: [], name: 'how much' }, areas: [{ points: [[-6, 0], ...bell, [10, 0]] }], lines: [{ points: bell }] } }], words: `Mostly <b>${small(Grains.named(Grains.size(middle) * 0.999).name)}</b>, and <b>${small(Grains.sorting(even))}</b>. ${even < 0.5 ? 'Think of a dune or a beach.' : even < 1 ? 'Think of a river sand.' : even < 2 ? 'Think of a flood, or a muddy rush.' : 'Think of till, or a mud flow.'}` };
		} },
		flow: { controls: [{ id: 'speed', name: 'Water', from: 0.05, to: 2, step: 0.05, show: value => `${say(value)} m/s` }, { id: 'grain', name: 'Sand', options: [['0.1', 'Very fine'], ['0.3', 'Medium'], ['1', 'Coarse']] }], show({ speed, grain }) {
			const kind = Grains.bed(Number(grain), speed), PICTURE = { ripples: 'current', dunes: 'cross', flat: 'flat', lower: 'flat' }[kind], order = ['still', 'lower', 'ripples', 'dunes', 'flat', 'antidunes'];
			const rows = []; for (let at = 0.05; at <= 2.001; at += 0.05) { const now = Grains.bed(Number(grain), at); if (rows.at(-1)?.kind !== now) rows.push({ kind: now, from: at }); rows.at(-1).to = at + 0.05; }
			return { figures: [...(PICTURE ? [{ sign: { kind: PICTURE, names: false } }] : []), { bars: { label: 'Speeds for each', unit: ' m/s', most: 2, rows: rows.sort((a, b) => order.indexOf(a.kind) - order.indexOf(b.kind)).map(({ kind: one, from, to }) => ({ name: BED[one][0].replace('.', ''), value: Math.min(speed, to) < from ? 0 : Math.min(speed, to), note: `${say(from, 2)}–${say(Math.min(2, to), 2)}`, look: one === kind ? 'fill-second' : 'fill-soft' })) } }], words: `<b>${BED[kind][0]}</b> ${BED[kind][1]}` };
		} },
		marks: { controls: [pick('kind', 'Mark', Sediments.SIGNS)], show({ kind }) {
			const one = Sediments.SIGNS.find(({ id }) => id === kind);
			return { figures: [{ sign: { kind } }], words: `<b>${one.look}.</b> ${one.means} <b>Look for it in:</b> ${small(one.where)}` };
		} },
		up: { controls: [{ id: 'kind', name: 'Mark', options: [['graded', 'Graded'], ['cross', 'Cross-beds'], ['cracks', 'Mud cracks'], ['loads', 'Flames'], ['wave', 'Wave ripples'], ['mats', 'Stromatolites']] }, { id: 'way', name: 'The bed', options: [['', 'Right way up'], ['flip', 'Upside down']] }], show({ kind, way }) {
			const one = Sediments.SIGNS.find(({ id }) => id === kind);
			return { figures: [{ sign: { kind, names: false, flip: way === 'flip' } }], words: way ? `<b>Upside down.</b> ${one.name}, turned over. The right way up: ${small(one.up)}` : `<b>Right way up.</b> ${one.up}` };
		} },
		burrows: { controls: [pick('kind', 'Burrow', Sediments.BURROWS)], show({ kind }) {
			const one = Sediments.BURROWS.find(({ id }) => id === kind), zone = Sediments.ZONES[one.zone];
			return { figures: [{ burrow: { kind } }], words: `<b>${one.look}.</b> ${one.made}. <b>Usual place:</b> ${small(zone.where)} (the ${zone.name} group).` };
		} },
		sand: { controls: [{ id: 'quartz', name: 'Quartz', from: 0, to: 100, step: 5, show: percent }, { id: 'share', name: 'Of the rest, feldspar', from: 0, to: 100, step: 5, show: percent }], show({ quartz, share }) {
			const rest = 100 - quartz, mix = { quartz, feldspar: rest * share / 100, rock: rest * (100 - share) / 100 }, name = Sediments.sand(mix.quartz, mix.feldspar, mix.rock);
			return { figures: [{ triangle: mix }], words: `<b>${name}.</b> ${Sediments.SANDS[name]}` };
		} },
		sources: { controls: [pick('kind', 'Worn from', Sediments.SOURCES)], show({ kind }) {
			const one = Sediments.SOURCES.find(({ id }) => id === kind), [quartz, feldspar, rock] = one.mix;
			return { figures: [{ triangle: { quartz, feldspar, rock, sources: true } }], words: `<b>${one.clue}.</b> ${one.why}` };
		} },
		limes: { controls: [pick('kind', 'Kind', Sediments.LIMES)], show({ kind }) {
			const one = Sediments.LIMES.find(({ id }) => id === kind);
			return { figures: [{ lime: { kind } }], words: `<b>${one.look}.</b> ${one.means}.` };
		} },
		drying: { controls: [{ id: 'gone', name: 'Dried up', from: 0, to: 99, step: 1, show: percent }], show({ gone }) {
			const left = 100 - gone, now = [...Grains.DRYING].reverse().find(({ from }) => left <= from);
			return { figures: [{ drying: { left } }], words: now ? `<b>${now.name}</b> is dropping out. A sea 1,000 m deep would leave about ${say(now.metres, 2)} m of it. ${{ lime: 'Hardly anything yet.', gypsum: 'Once it’s buried and heated, it loses its water and becomes anhydrite.', salt: 'This is most of it.', potash: 'The last, bitter brine. One splash of fresh sea water stops it.' }[now.id]}` : 'Just sea water, getting saltier. Half of it has to go before anything drops out.' };
		} },
		places: { controls: [pick('place', 'Where', Sediments.PLACES)], show({ place }) {
			const one = Sediments.PLACES.find(({ id }) => id === place);
			return { figures: [{ coast: { picked: place } }, { beds: { beds: one.beds, label: one.name } }], words: `<b>${one.clue}</b> ${one.why} <b>Shape:</b> ${small(one.shape)}.` };
		} },
		bury: { controls: [pick('kind', 'What’s buried', Grains.BURIED), { id: 'deep', name: 'How deep', from: 0, to: 5, step: 0.1, show: value => `${say(value)} km` }], show({ kind, deep }) {
			const one = Grains.BURIED.find(({ id }) => id === kind), now = Grains.pores(one, deep);
			return { figures: [{ graph: { label: 'Pores against depth', x: { from: 0, to: 5, name: 'km down' }, y: { from: 0, to: 80, name: 'pores, %' }, lines: Grains.BURIED.map(other => ({ points: curve(x => 100 * Grains.pores(other, x), 0, 5), look: other === one ? 'look-main' : 'look-faint' })), dots: [{ x: deep, y: now * 100, name: `${say(now * 100, 2)}%`, side: deep > 3.5 ? 'left' : 'right' }] } }], words: `${one.name} starts at ${whole(one.first * 100)}% pores, and has about <b>${say(now * 100, 2)}%</b> here. A bed that was 100 m thick is now <b>${whole(100 * (1 - one.first) / (1 - now))} m</b>. ${kind === 'mud' ? 'Mud starts with the most water and loses it fastest.' : kind === 'chalk' ? 'Chalk dissolves and welds together as it’s squeezed.' : 'Sand grains hold each other up, so it holds its pores longer.'}` };
		} },
		pores: { controls: [pick('kind', 'What happens', Sediments.CHANGES)], show({ kind }) {
			const one = Sediments.CHANGES.find(({ id }) => id === kind), LOOK = { pack: { room: 0.12 }, quartz: { room: 0.2, fill: 'cement' }, calcite: { room: 0.26, fill: 'cement' }, clay: { room: 0.3, fill: 'clay' }, melt: { room: 0.42 }, dolomite: { room: 0.36 } }[kind];
			return { figures: [{ packing: LOOK }], words: `<b>${one.what}</b> ${one.pores}.` };
		} },
	};
})();
