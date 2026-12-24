// The things to play with in the lessons: some sliders and choices, and what they draw and say.
//   controls   { id, name, from, to, step, show } for a slider, or { id, name, options } to pick one
//   show       takes their values, and gives back { figures, words }
// Nothing here touches the page.
const Explorers = (function () {
	const { say, whole } = Draw, small = name => name[0].toLowerCase() + name.slice(1), pick = (id, name, list) => ({ id, name, options: list.map(one => [one.id, one.name]) }), degrees = value => `${whole(value)} °C`, percent = value => `${value}%`;
	const curve = (rule, from, to, count = 80) => Array.from({ length: count + 1 }, (_, i) => { const x = from + (to - from) * i / count; return [x, rule(x)]; });
	// How hot it is under old sea floor: up quickly to about 100 km, then hardly at all
	const usual = km => 1340 * (1 - Math.exp(-km / 42)) + 0.35 * km, wet = km => 1000 + 260 * Math.exp(-km / 22) - 0.2 * km, dry = km => Magma.solidus(km / Magma.KM);

	return {
		melt: { controls: [{ id: 'way', name: 'What changes', options: [['none', 'Nothing'], ['rise', 'It rises'], ['water', 'Water gets in'], ['heat', 'More heat']] }], show({ way }) {
			const at = 80, here = usual(at), x = { from: 0, to: 150, name: 'km down' }, y = { from: 0, to: 1700, name: '°C' };
			const lines = [{ points: curve(usual, 0, 150), look: 'look-faint' }, { points: curve(way === 'water' ? wet : dry, 0, 150) }], HOW = { none: { dots: [{ x: at, y: here, name: 'mantle' }], arrows: [] }, rise: { dots: [{ x: at, y: here }], arrows: [{ from: [at, here], to: [18, here - 24], look: 'look-second', name: '' }] }, water: { dots: [{ x: at, y: here, name: 'it melts', side: 'right' }], arrows: [] }, heat: { dots: [{ x: at, y: here }], arrows: [{ from: [at, here], to: [at, 1500], look: 'look-second' }] } }[way];
			return { figures: [{ graph: { label: 'How hot the mantle is, and where it melts', x, y, lines, ...HOW } }], words: { none: 'The upper line is where dry mantle melts. The lower one is how hot it really is. They don’t touch, so <b>the mantle is solid</b>.', rise: '<b>The pressure drops.</b> It rises too fast to cool, and crosses the melting line on the way up. This is how nearly all basalt is made.', water: '<b>The melting line drops.</b> The rock is no hotter than before, but now it’s above the line. This is why volcanoes stand over sinking sea floor.', heat: '<b>It gets hotter.</b> This is what everyone pictures, but it’s the least common in the mantle. It’s how crust melts, when hot magma sits under it.' }[way] };
		} },
		rise: { controls: [{ id: 'heat', name: 'How hot the mantle is', from: 1250, to: 1600, step: 10, show: degrees }], show({ heat }) {
			const { km, most, crust } = Magma.melting(heat), to = 180;
			return { figures: [{ graph: { label: 'Rising mantle meets its melting point', x: { from: 0, to, name: 'km down' }, y: { from: 1100, to: 1900, name: '°C', ticks: [1200, 1400, 1600, 1800].map(tick => [tick, String(tick)]) }, lines: [{ points: curve(at => Magma.solidus(at / Magma.KM), 0, to) }, { points: curve(at => Magma.rising(heat, at / Magma.KM), 0, to), look: 'look-second' }], dots: km > 0 && km < to ? [{ x: km, y: Magma.rising(heat, km / Magma.KM), name: 'starts to melt', side: 'right' }] : [] } }], words: `It starts to melt about <b>${whole(km)} km</b> down, and by the top about ${whole(most * 100)}% of it has. If all the melt got out, it would make crust <b>${whole(crust)} km</b> thick. ${heat < 1300 ? 'That’s a slow, cold ridge.' : heat < 1420 ? 'Most sea floor is about 7 km thick, so this is ordinary mantle.' : heat < 1520 ? 'That’s like Iceland, which sits on a hot spot.' : 'The early Earth was like this, and it made komatiite.'}` };
		} },
		pair: { controls: [{ id: 'share', name: 'Anorthite in it', from: 0, to: 100, step: 2, show: percent }, { id: 'heat', name: 'Heat', from: 1240, to: 1570, step: 5, show: degrees }], show({ share, heat }) {
			const at = Magma.pair(share, heat), crystal = at.first;
			return { figures: [{ freezing: { share, heat } }], words: at.melt === 100 ? `<b>All melt.</b> Cool it to ${degrees(at.top)}, and ${crystal === 'both' ? 'both start' : `${crystal} starts`} to grow.` : at.melt === 0 ? '<b>All crystals.</b> The last bit froze at 1,274 °C, with both growing together.' : `<b>${whole(at.melt)}% melt</b>, with ${crystal} crystals in it. The melt itself is now ${whole(at.liquid)}% anorthite. It slides along the line toward the low point as more ${crystal} leaves it.` };
		} },
		loop: { controls: [{ id: 'share', name: 'Anorthite in it', from: 10, to: 90, step: 5, show: percent }, { id: 'heat', name: 'Heat', from: 1120, to: 1550, step: 5, show: degrees }], show({ share, heat }) {
			const at = Magma.feldspar(share, heat);
			return { figures: [{ loop: { share, heat } }], words: at.melt === 100 ? `<b>All melt.</b> It starts to freeze at ${degrees(at.top)}, and the first crystals are ${whole(Magma.loop(at.top).solid)}% anorthite.` : at.melt === 0 ? `<b>All crystals,</b> if it cooled slowly enough for them to keep up. In a rock that cooled faster, each crystal has a calcium-rich middle and a sodium-rich rim.` : `<b>${whole(at.melt)}% melt.</b> The crystals are ${whole(at.solid)}% anorthite, and the melt is ${whole(at.liquid)}%. Both change as it cools.` };
		} },
		cooling: { controls: [{ id: 'heat', name: 'Heat', from: 680, to: 1280, step: 10, show: degrees }], show({ heat }) {
			const grown = Igneous.ORDER.filter(({ from }) => from >= heat);
			return { figures: [{ order: { heat } }], words: grown.length ? `So far: <b>${grown.map(({ name }) => small(name)).join(', ')}</b>. ${heat > 1100 ? 'If it froze quickly now, it would be basalt with big olivine crystals in it.' : heat > 850 ? 'What’s left of the melt has more and more silica.' : heat > 700 ? 'The melt left over is close to granite.' : 'All frozen. The last of it was quartz and potassium feldspar.'}` : 'All melt.' };
		} },
		textures: { controls: [pick('kind', 'Rock', Igneous.TEXTURES.map(({ id, word }) => ({ id, name: word })))], show({ kind }) {
			const one = Igneous.TEXTURES.find(({ id }) => id === kind);
			return { figures: [{ thin: { kind } }], words: `<b>${one.name}.</b> ${one.means} For example: ${small(one.like)}.` };
		} },
		sheet: { controls: [{ id: 'size', name: 'How wide', from: 0, to: 4, step: 0.5, show: value => { const wide = 10 ** value; return wide >= 1000 ? `${say(wide / 1000, 1)} km` : `${say(wide, 1)} m`; } }, { id: 'rock', name: 'Rock around it', from: 0, to: 400, step: 50, show: degrees }], show({ size, rock }) {
			const wide = Number((10 ** size).toPrecision(1)), years = Heat.middle({ wide, magma: 1150, rock, to: 950 }), times = [0.15, 1, 4], shape = age => curve(x => Heat.sheet({ wide, magma: 1150, rock, away: x * wide - wide / 2, years: age }), -1.5, 1.5, 90);
			return { figures: [{ graph: { label: 'Heat across a cooling dyke', x: { from: -1.5, to: 1.5, name: 'distance from the middle, in widths' }, y: { from: 0, to: 1200, name: '°C' }, areas: [{ points: [[-0.5, 0], [-0.5, 1200], [0.5, 1200], [0.5, 0]], look: 'fill-faint' }], lines: times.map((time, i) => ({ points: shape(years * time), look: ['look-second', 'look-main', 'look-faint'][i] })) } }], words: `Its middle is solid, at 950 °C, after about <b>${Heat.write(years)}</b>. That’s the middle line. The highest one is early on, and the lowest is four times as long. The edges never get past ${degrees((1150 + rock) / 2)}. ${size < 1 ? 'Expect fine crystals.' : size < 2.5 ? 'Expect crystals you can just see, and finer edges.' : 'Expect big crystals.'}` };
		} },
		leave: { controls: [{ id: 'likes', name: 'Crystals take', options: [['0.01', 'None of it'], ['0.5', 'Half as much'], ['2', 'Twice as much'], ['10', '10 times as much']] }, { id: 'frozen', name: 'Turned to crystals', from: 0, to: 95, step: 5, show: percent }], show({ likes, frozen }) {
			const D = Number(likes), left = 1 - frozen / 100, now = Magma.leaving(100, D, left), most = D < 1 ? 1000 : 120;
			return { figures: [{ graph: { label: 'What’s left in the melt', x: { from: 0, to: 95, name: 'turned to crystals, %' }, y: { from: 0, to: most, name: 'ppm in the melt' }, lines: [{ points: curve(x => Magma.leaving(100, D, 1 - x / 100), 0, 95) }, { points: curve(x => Magma.staying(100, D, 1 - x / 100), 0, 95), look: 'look-faint' }], dots: [{ x: frozen, y: Math.min(most, now) }] } }], words: `It started at 100 ppm. Now the melt has <b>${say(now)} ppm</b>. ${{ 0.01: 'Nothing wants it, so it builds up: zirconium, thorium, lithium, water.', 0.5: 'It builds up slowly.', 2: 'It drops slowly: strontium, as plagioclase grows.', 10: 'It’s gone almost at once: nickel, as olivine grows.' }[likes]} The fainter line is if the crystals stay in the melt and keep swapping with it.` };
		} },
		mix: { controls: [{ id: 'share', name: 'Rhyolite', from: 0, to: 100, step: 5, show: percent }], show({ share }) {
			const at = share / 100, silica = Magma.mixed(73, 50, at), magnesia = Magma.mixed(0.4, 8, at), name = silica < 52 ? 'basalt' : silica < 57 ? 'basaltic andesite' : silica < 63 ? 'andesite' : silica < 69 ? 'dacite' : 'rhyolite';
			return { figures: [{ graph: { label: 'Mixing basalt and rhyolite', x: { from: 45, to: 78, name: 'silica, %' }, y: { from: 0, to: 10, name: 'magnesium oxide, %' }, lines: [{ points: [[50, 8], [73, 0.4]] }, { points: [[50, 8], [52, 5.6], [55, 4], [60, 2.6], [66, 1.4], [73, 0.4]], look: 'look-faint' }], dots: [{ x: silica, y: magnesia, name, side: silica > 60 ? 'left' : 'right' }] } }], words: `${say(silica)}% silica, so it’s <b>${name}</b>. Mixtures always make a straight line. The bent line is what you’d get if crystals left the basalt instead, because olivine and pyroxene take the magnesium early.` };
		} },
		shapes: { controls: [pick('kind', 'Shape', Igneous.BODIES)], show: ({ kind }) => ({ figures: [{ bodies: { picked: kind } }], words: `<b>${Igneous.BODIES.find(({ id }) => id === kind).name}.</b> ${Igneous.BODIES.find(({ id }) => id === kind).what}` }) },
		volcanoes: { controls: [pick('kind', 'Kind', Igneous.VOLCANOES)], show({ kind }) {
			const one = Igneous.VOLCANOES.find(({ id }) => id === kind);
			return { figures: [{ volcano: { kind } }], words: `${one.shape} <b>Made of:</b> ${small(one.magma)}. <b>How steep:</b> ${small(one.steep)}. <b>For example:</b> ${one.like}. <b>Watch for:</b> ${small(one.danger)}` };
		} },
		sticky: { controls: [pick('kind', 'Lava', Magma.RUNNY)], show({ kind }) {
			const one = Magma.RUNNY.find(({ id }) => id === kind);
			return { figures: [{ ladder: { label: 'How sticky, next to water at 0.001', rows: [{ name: 'Honey', value: 10 }, ...Magma.RUNNY.map(({ id, name, thick }) => ({ name, value: thick, picked: id === kind }))] } }], words: `About ${one.silica}% silica, at about ${degrees(one.heat)}. It’s about as runny as <b>${one.like}</b>. ${{ komatiite: 'It would run like oil, and could melt its way into the ground.', basalt: 'Gas gets out easily, so it fountains and flows.', andesite: 'Gas gets stuck, so it can explode.', dacite: 'It piles up in domes, or blows up.', rhyolite: 'It hardly moves. Trapped gas can shatter it all at once.' }[kind]}` };
		} },
		name: { controls: [{ id: 'quartz', name: 'Quartz', from: 0, to: 60, step: 5, show: percent }, { id: 'share', name: 'Of the feldspar, plagioclase', from: 0, to: 100, step: 5, show: percent }], show({ quartz, share }) {
			const rest = 100 - quartz, [potassium, plagioclase] = [rest * (100 - share) / 100, rest * share / 100], name = Igneous.named(quartz, potassium, plagioclase);
			return { figures: [{ triangle: { quartz, potassium, plagioclase } }], words: `<b>${name}.</b> ${name === 'Granite' ? 'The field is wide, so granites can look quite different.' : /diorite or/.test(name) ? 'To choose, look at the dark minerals. Hornblende says diorite. Pyroxene or olivine says gabbro.' : /syenite/i.test(name) ? 'Hardly any quartz, and mostly potassium feldspar.' : quartz >= 20 ? 'Enough quartz to belong with the granites.' : 'Not enough quartz to be a granite.'}` };
		} },
		places: { controls: [pick('kind', 'Where', Igneous.PLACES)], show({ kind }) {
			const one = Igneous.PLACES.find(({ id }) => id === kind);
			return { figures: [{ place: { kind } }], words: `<b>Why it melts:</b> ${small(one.why)}. ${one.words} <b>It makes:</b> ${small(one.makes)}. <b>Look for:</b> ${small(one.look)}` };
		} },
		drawn: { controls: [{ id: 'kind', name: 'Show', options: [['pipe', 'The pipe'], ['blades', 'Komatiite'], ['giant', 'Pegmatite']] }], show: ({ kind }) => ({ figures: [kind === 'pipe' ? { pipe: {} } : { thin: { kind } }], words: { pipe: '<b>A kimberlite pipe.</b> Gas drove it up, probably in hours or days, and it tore off pieces of everything on the way.', blades: '<b>Spinifex.</b> Blades of olivine, some longer than your hand, from lava far hotter than any today. The blades spread downward, so they show which way was up.', giant: '<b>Pegmatite.</b> Water in the melt lets atoms move easily, so a few crystals grow huge.' }[kind] }) },
	};
})();
