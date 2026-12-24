// The things to play with in the lessons: some sliders and choices, and what they draw and say.
//   controls   { id, name, from, to, step, show } for a slider, or { id, name, options } to pick one
//   show       takes their values, and gives back { figures, words }
// Nothing here touches the page.
const Explorers = (function () {
	const { say, whole } = Draw, small = name => name[0].toLowerCase() + name.slice(1), pick = (id, name, list) => ({ id, name, options: list.map(one => [one.id, one.name]) }), degrees = value => `${whole(value)} °C`, bars = value => `${say(value)} kilobars`;
	const curve = (rule, from, to, count = 80) => Array.from({ length: count + 1 }, (_, i) => { const x = from + (to - from) * i / count; return [x, rule(x)]; });
	// A usual trip under mountains: heat, pressure, and what's going on
	const TRIP = [[150, 2, 'It’s buried under more and more rock.', 'Still shale, nearly slate.'], [320, 6, 'It’s pushed down fast, so the heat lags behind.', 'Slate.'], [480, 8.5, 'It’s nearly as deep as it will go.', 'Schist. Garnets start, and their middles are full of manganese.'], [600, 9.5, 'This is the deepest it gets, about 35 km.', 'Schist with staurolite, then kyanite.'], [690, 7.5, 'It’s rising now, but still heating up. This is the hottest.', 'Gneiss. Sillimanite takes over from kyanite, and a little melts.'], [560, 4, 'It’s coming up faster than it cools.', 'Still gneiss. The water’s gone, so little changes.'], [300, 1.5, 'Nearly up. Water gets in along cracks.', 'Chlorite grows over some of the garnet.']];
	const RINGS = [['manganese-rich', 'It started to grow.'], ['more iron', 'It was heating up.'], ['more magnesium', 'It was near its hottest.'], ['a rim that dropped back', 'It cooled, and swapped atoms with the biotite beside it.']];

	return {
		down: { controls: [{ id: 'km', name: 'How deep', from: 0, to: 60, step: 1, show: value => `${value} km` }, { id: 'each', name: 'Warming', from: 5, to: 60, step: 1, show: value => `${value} °C a km` }], show({ km, each }) {
			const heat = Heating.warmth(km, each), squeeze = Heating.pressure(km), inView = heat <= 1000 && heat >= 100 && squeeze <= 18, one = Heating.facies(heat, squeeze);
			return { figures: [{ facies: { each, ...(inView ? { heat, squeeze } : {}) } }], words: `${degrees(heat)} and ${bars(squeeze)}. ${heat > 1000 ? 'Hot enough that most rock would have melted.' : heat < 100 ? 'Hardly changed at all.' : `That’s <b>${small(one.name)}</b>. Basalt here would be: ${small(one.basalt)}. Mud would be: ${small(one.mud)}.`}` };
		} },
		textures: { controls: [pick('kind', 'Rock', Metamorphic.TEXTURES)], show({ kind }) {
			const one = Metamorphic.TEXTURES.find(({ id }) => id === kind);
			return { figures: [{ close: { kind } }], words: `<b>${one.look}.</b> ${one.means}` };
		} },
		from: { controls: [pick('rock', 'It started as', Metamorphic.FROM), { id: 'heat', name: 'Heat', from: 100, to: 850, step: 10, show: degrees }], show({ rock, heat }) {
			const start = Metamorphic.FROM.find(({ id }) => id === rock), { name, made, look } = Metamorphic.become(rock, heat), LOOKS = { Slate: 'slate', Phyllite: 'slate', 'Mica schist': 'schist', Gneiss: 'gneiss', Migmatite: 'migmatite', Marble: 'even', Quartzite: 'even', 'Granite gneiss': 'gneiss', 'Graphite schist': 'schist' };
			return { figures: LOOKS[name] ? [{ close: { kind: LOOKS[name], names: false } }] : [{ bars: { label: 'Heat', unit: ' °C', most: 850, rows: [{ name: 'Now', value: heat }] } }], words: `<b>${name}.</b> ${look}. Made of ${made}. ${start.why}` };
		} },
		zones: { controls: [pick('zone', 'Mineral', Metamorphic.ZONES)], show({ zone }) {
			const i = Metamorphic.ZONES.findIndex(({ id }) => id === zone), one = Metamorphic.ZONES[i], next = Metamorphic.ZONES[i + 1];
			return { figures: [{ zones: { picked: zone } }], words: `<b>${one.name}</b> first grows at about ${degrees(one.from)}. ${one.look}. ${next ? `Next in is ${small(next.name)}, at about ${degrees(next.from)}.` : 'Any hotter, and the mud starts to melt.'}` };
		} },
		facies: { controls: [{ id: 'heat', name: 'Heat', from: 100, to: 1000, step: 10, show: degrees }, { id: 'squeeze', name: 'Pressure', from: 0, to: 18, step: 0.5, show: bars }], show({ heat, squeeze }) {
			const one = Heating.facies(heat, squeeze);
			return { figures: [{ facies: { heat, squeeze } }], words: `<b>${one.name}.</b> ${one.looks}. <b>Basalt</b> becomes: ${small(one.basalt)}. <b>Mud</b> becomes: ${small(one.mud)}. <b>Found:</b> ${small(one.where)}. That’s ${whole(Heating.depth(squeeze))} km down${squeeze > 0 ? `, or ${whole((heat - 10) / Heating.depth(squeeze))} °C for each km` : ''}.` };
		} },
		three: { controls: [{ id: 'heat', name: 'Heat', from: 300, to: 850, step: 10, show: degrees }, { id: 'squeeze', name: 'Pressure', from: 0, to: 10, step: 0.2, show: bars }], show({ heat, squeeze }) {
			const one = Heating.aluminium(heat, squeeze);
			return { figures: [{ aluminium: { heat, squeeze } }], words: `<b>${one}</b>, about ${whole(Heating.depth(squeeze))} km down. ${{ Andalusite: 'The loosest packed, so it needs low pressure. Look beside granite.', Kyanite: 'The tightest packed, so it likes pressure. Look in mountain belts.', Sillimanite: 'The hot one. Look for needles near where rock started to melt.' }[one]}` };
		} },
		places: { controls: [pick('place', 'Where', Metamorphic.PLACES)], show({ place }) {
			const one = Metamorphic.PLACES.find(({ id }) => id === place);
			return { figures: [{ belt: { picked: place } }, { facies: { each: one.each } }], words: `About <b>${one.each} °C for each km</b>. ${one.why} Going down, you pass through: ${small(one.makes)}.` };
		} },
		bake: { controls: [{ id: 'size', name: 'Magma', from: 0, to: 4, step: 0.5, show: value => { const wide = Number((10 ** value).toPrecision(1)); return wide >= 1000 ? `${say(wide / 1000)} km wide` : `${say(wide)} m wide`; } }, { id: 'far', name: 'How far from it', from: 0, to: 2, step: 0.05, show: value => `${say(value)} widths` }], show({ size, far }) {
			const wide = Number((10 ** size).toPrecision(1)), at = away => Heat.peak({ wide, magma: 850, rock: 150, away: away * wide }), { heat, years } = at(far);
			return { figures: [{ graph: { label: 'The hottest each spot gets', x: { from: 0, to: 2, name: 'distance, in widths of the magma' }, y: { from: 0, to: 600, name: '°C' }, lines: [{ points: curve(x => at(x).heat, 0, 2, 40) }], dots: [{ x: far, y: heat }] } }], words: `At ${wide * far >= 1000 ? `${say(wide * far / 1000)} km` : `${say(wide * far)} m`}, the most it gets is <b>${degrees(heat)}</b>${far > 0 ? `, after ${Heat.write(years)}` : ', at once'}. ${heat > 480 ? 'Hornfels, tough and full of new minerals.' : heat > 350 ? 'Spotted, and harder than it was.' : heat > 230 ? 'A little harder. You might not notice.' : 'Nothing you’d see.'} The magma is 850 °C and the rock 150.` };
		} },
		trip: { controls: [{ id: 'step', name: 'The trip', from: 1, to: TRIP.length, step: 1, show: value => `${value} of ${TRIP.length}` }], show({ step }) {
			const [heat, squeeze, what, rock] = TRIP[step - 1];
			return { figures: [{ facies: { heat, squeeze, route: TRIP.slice(0, step).map(([a, b]) => [a, b]) } }], words: `${what} <b>${degrees(heat)}, ${whole(Heating.depth(squeeze))} km down.</b> ${rock}` };
		} },
		rings: { controls: [{ id: 'step', name: 'Rings', from: 1, to: 4, step: 1, show: value => `${value}` }], show({ step }) {
			return { figures: [{ garnet: { rings: RINGS.slice(0, step).map(([name]) => name) } }], words: `<b>${RINGS[step - 1][1]}</b> ${['The first garnet takes nearly all the manganese in reach.', 'With the manganese used up, it takes iron.', 'More heat lets more magnesium in.', 'This part can fool you, so measure just inside it.'][step - 1]}` };
		} },
	};
})();
