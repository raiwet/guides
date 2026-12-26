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
		from: { controls: [pick('rock', 'It started as', Metamorphic.FROM), { id: 'heat', name: 'Temperature', from: 100, to: 850, step: 10, show: degrees }], show({ rock, heat }) {
			const start = Metamorphic.FROM.find(({ id }) => id === rock), { name, made, look } = Metamorphic.become(rock, heat), LOOKS = { Slate: 'slate', Phyllite: 'slate', 'Mica schist': 'schist', Gneiss: 'gneiss', Migmatite: 'migmatite', Marble: 'even', Quartzite: 'even', 'Granite gneiss': 'gneiss', 'Graphite schist': 'schist' };
			return { figures: LOOKS[name] ? [{ close: { kind: LOOKS[name], names: false } }] : [{ bars: { label: 'Temperature', unit: ' °C', most: 850, rows: [{ name: 'Now', value: heat }] } }], words: `<b>${name}.</b> ${look}. Made of ${made}. ${start.why}` };
		} },
		zones: { controls: [pick('zone', 'Mineral', Metamorphic.ZONES)], show({ zone }) {
			const i = Metamorphic.ZONES.findIndex(({ id }) => id === zone), one = Metamorphic.ZONES[i], next = Metamorphic.ZONES[i + 1];
			return { figures: [{ zones: { picked: zone } }], words: `<b>${one.name}</b> first grows at about ${degrees(one.from)}. ${one.look}. ${next ? `Next in is ${small(next.name)}, at about ${degrees(next.from)}.` : 'Any hotter, and the mud starts to melt.'}` };
		} },
		facies: { controls: [{ id: 'heat', name: 'Temperature', from: 100, to: 1000, step: 10, show: degrees }, { id: 'squeeze', name: 'Pressure', from: 0, to: 18, step: 0.5, show: bars }], show({ heat, squeeze }) {
			const one = Heating.facies(heat, squeeze);
			return { figures: [{ facies: { heat, squeeze } }], words: `<b>${one.name}.</b> ${one.looks}. <b>Basalt</b> becomes: ${small(one.basalt)}. <b>Mud</b> becomes: ${small(one.mud)}. <b>Found:</b> ${small(one.where)}. That’s ${whole(Heating.depth(squeeze))} km down${squeeze > 0 ? `, or ${whole((heat - 10) / Heating.depth(squeeze))} °C for each km` : ''}.` };
		} },
		three: { controls: [{ id: 'heat', name: 'Temperature', from: 300, to: 850, step: 10, show: degrees }, { id: 'squeeze', name: 'Pressure', from: 0, to: 10, step: 0.2, show: bars }], show({ heat, squeeze }) {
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
			return { figures: [{ garnet: { rings: RINGS.slice(0, step).map(([name]) => name) } }], words: `<b>${RINGS[step - 1][1]}</b> ${['The first garnet takes nearly all the manganese in reach.', 'With the manganese used up, it takes iron.', 'A higher temperature lets more magnesium in.', 'This part can fool you, so measure just inside it.'][step - 1]}` };
		} },

		// ── Facts to flip through ──
		...Object.fromEntries(Object.entries(Facts.SETS).map(([id, { label, items }]) => [`set_${id}`, { controls: [{ id: 'which', name: label, options: items.map(([name]) => [name, name]) }], show({ which }) { const [name, words, steps] = items.find(([name]) => name === which); return { figures: [{ flow: { steps: steps.map((step, i) => ({ name: step, picked: i === steps.length - 1 })), label: name } }], words: `<b>${name}.</b> ${words}${/[.?!]$/.test(words) ? '' : '.'}` }; } }])),
		...Places.explorers,  // one for each lesson under Canada and the world (cases.js)

		// ── How it works ──
		squeeze: { controls: [{ id: 'side', name: 'Extra push from two sides', from: 0, to: 100, step: 5, show: value => `${value}%` }], show: ({ side }) => ({ figures: [{ flakes: { side } }], words: side < 15 ? '<b>Even pressure.</b> Flakes grow every way. This is how hornfels looks.' : side < 60 ? '<b>Starting to line up.</b> Flakes turn away from the push.' : '<b>A strong foliation.</b> The rock is thinner one way, longer the other, and splits between the flakes.' }) },
		given: { controls: [{ id: 'rock', name: 'It started as', options: [['mud', 'Shale'], ['basalt', 'Wet basalt'], ['peridotite', 'Serpentinite']] }, { id: 'step', name: 'Heating', from: 0, to: 4, step: 1, show: value => ['Not yet', 'A little', 'Middling', 'A lot', 'All the way'][value] }], show({ rock, step }) {
			const list = Sums.HELD[rock], at = Math.min(step, list.length - 1), [name, held] = list[at], lost = list[0][1] - held;
			return { figures: [{ bars: { label: 'Water held', unit: '%', most: list[0][1], rows: list.map(([name, value], i) => ({ name, value, look: i === at ? 'fill-main' : 'fill-soft' })) } }], words: `<b>${name}</b> holds about ${say(held)}% water by weight. ${lost ? `A cubic kilometre has given off about <b>${whole(Sums.water({ from: list[0][1], to: held, cube: 1 }).tonnes / 1e6)} million tonnes</b> so far.` : 'Nothing has left yet.'}` };
		} },
		soak: { controls: [{ id: 'wide', name: 'Rock to heat', from: 0, to: 5, step: 1, show: value => ['1 m', '10 m', '100 m', '1 km', '10 km', '35 km'][value] }], show({ wide }) {
			const years = metres => metres ** 2 / 1e-6 / 3.15576e7, list = [1, 10, 100, 1000, 10000, 35000], one = years(list[wide]);
			return { figures: [{ graph: { label: 'Time for heat to soak through rock', x: { from: 0, to: 4.6, name: 'metres of rock', ticks: [0, 1, 2, 3, 4].map(tick => [tick, tick < 4 ? whole(10 ** tick) : '10,000']) }, y: { from: -2, to: 8, name: 'years', ticks: [0, 2, 4, 6, 8].map(tick => [tick, tick ? Draw.power(tick) : '1']) }, lines: [{ points: [[0, Math.log10(years(1))], [4.6, Math.log10(years(10 ** 4.6))]] }], dots: [{ x: Math.log10(list[wide]), y: Math.log10(one) }] } }], words: `Heat takes about <b>${Heat.write(Number(one.toPrecision(1)))}</b> to soak through that much. Ten times as far takes a hundred times as long. Moving water or magma is much faster.` };
		} },

		// ── Textures ──
		timing: { controls: [{ id: 'when', name: 'It grew', options: [['before', 'Before'], ['during', 'During'], ['after', 'After']] }], show: ({ when }) => ({ figures: [{ timing: { when } }], words: { before: '<b>Before the squeezing.</b> The rock flattened around a crystal that was already hard.', during: '<b>During it.</b> Lines inside are bent like an S, and join the foliation outside. The crystal turned, or the rock did, as it grew.', after: '<b>After it.</b> The crystal grew over a finished foliation, and trapped it in straight lines.' }[when] }) },
		mosaic: { controls: [{ id: 'hot', name: 'Kept hot for', from: 1, to: 5, step: 1, show: value => ['a short time', 'longer', 'longer still', 'a very long time', 'the longest'][value - 1] }], show: ({ hot }) => ({ figures: [{ mosaic: { hot } }], words: `${['<b>Fine.</b> Many small grains, with lots of edge between them.', '<b>Small ones are vanishing.</b> Their neighbours take them over.', '<b>Sugary.</b> Look at the corners: nearly all are three grains meeting.', '<b>Coarse.</b> Growth slows down as the grains get larger.', '<b>Very coarse.</b> Each grain may be over a centimetre.'][hot - 1]} Nothing was added: it’s the same calcite.` }) },

		// ── What it was ──
		spare: { controls: [{ id: 'value', name: 'Aluminum, against what feldspar can use', from: 0.4, to: 3, step: 0.05, show: value => say(value, 2) }], show({ value }) {
			return { figures: [{ bars: { label: 'Al ÷ (Ca + Na + K), in moles', most: 3, rows: [['Peridotite', 0.5], ['Basalt', 0.6], ['Granite', 1.05], ['Granite from melted mud', 1.2], ['Average shale', 2.2]].map(([name, at]) => ({ name, value: at, look: 'fill-soft' })).concat([{ name: 'Yours', value, look: 'fill-second' }]) } }], words: value < 0.9 ? '<b>Short of aluminum.</b> It has calcium to spare, so it grows hornblende or pyroxene. Basalt is like this.' : value < 1.1 ? '<b>Balanced.</b> Nearly all feldspar and quartz. Most granite.' : value < 1.4 ? '<b>A little spare.</b> Mica, and perhaps garnet. Granite made from mud, or a dirty sandstone.' : '<b>Plenty to spare.</b> Kyanite, staurolite and garnet can grow. It was clay once, or hot water took out the rest.' };
		} },

		// ── Grade ──
		lowest: { controls: [{ id: 'heat', name: 'Temperature', from: 40, to: 400, step: 10, show: degrees }], show({ heat }) {
			const cai = heat < 80 ? ['1', 'pale amber'] : heat < 110 ? ['1.5', 'dark amber'] : heat < 140 ? ['2', 'light brown'] : heat < 190 ? ['3', 'dark brown'] : heat < 300 ? ['4', 'nearly black'] : ['5', 'black'], zone = heat < 200 ? 'Diagenesis: still sedimentary rock' : heat < 300 ? 'The “anchizone”: almost metamorphic' : 'The “epizone”: slate', ro = Math.exp(0.0124 * heat - 1.68);
			return { figures: [{ flow: { label: 'Zones below slate', steps: [['Diagenesis: under 200 °C', heat < 200], ['Anchizone: 200 to 300 °C', heat >= 200 && heat < 300], ['Epizone: over 300 °C', heat >= 300]].map(([name, picked]) => ({ name, picked })) } }], words: `<b>${zone}.</b> Conodonts: ${cai[1]} (${cai[0]}). Vitrinite: ${ro > 5 ? 'over 5' : `about ${say(ro, 2)}`}%. Clay: ${heat < 70 ? 'smectite' : heat < 130 ? 'smectite turning to illite' : heat < 300 ? 'illite, getting sharper' : 'fine white mica'}. Lava: ${heat < 150 ? 'hardly changed' : heat < 220 ? 'zeolites' : heat < 300 ? 'prehnite and pumpellyite' : 'turning green'}.` };
		} },
		sinking: { controls: [{ id: 'km', name: 'How deep the plate is', from: 0, to: 90, step: 5, show: value => `${value} km` }], show({ km }) {
			const heat = 20 + 8 * km, dense = km < 15 ? 2.95 : km < 45 ? 3.05 + (km - 15) * 0.004 : km < 65 ? 3.17 + (km - 45) * 0.0145 : 3.46, name = km < 15 ? 'Basalt, with zeolites' : km < 45 ? 'Blueschist' : km < 65 ? 'Turning to eclogite' : 'Eclogite';
			return { figures: [{ bars: { label: 'Density', unit: ' g/cm³', most: 3.6, rows: [{ name: 'The plate’s basalt', value: Number(dense.toFixed(2)) }, { name: 'The mantle around it', value: 3.3, look: 'fill-soft' }] } }], words: `<b>${name},</b> at only about ${degrees(heat)}. ${dense > 3.3 ? 'It’s heavier than the mantle now, so it pulls the plate behind it down.' : 'It’s still lighter than the mantle. The cold mantle part of the plate does the pulling.'} Numbers are typical, not exact.` };
		} },
		dense: { controls: [{ id: 'squeeze', name: 'Pressure', from: 0, to: 60, step: 1, show: value => `${value} kilobars` }], show({ squeeze }) {
			const km = Math.min(squeeze, 12) * 3.64 + Math.max(0, squeeze - 12) * 3.1, coesite = squeeze >= 27, diamond = squeeze >= 38;
			return { figures: [{ bars: { label: 'Density', unit: ' g/cm³', most: 3.6, rows: [{ name: coesite ? 'Silica: coesite' : 'Silica: quartz', value: coesite ? 2.92 : 2.65 }, { name: diamond ? 'Carbon: diamond' : 'Carbon: graphite', value: diamond ? 3.51 : 2.23, look: 'fill-second' }] } }], words: `About <b>${whole(km)} km down.</b> ${diamond ? 'Diamond and coesite are both stable. Only a few pieces of continent are known to have come back from here.' : coesite ? 'Quartz has turned to coesite. Carbon is still graphite.' : squeeze > 12 ? 'Eclogite depths, but quartz is still quartz.' : 'Ordinary crust.'} That’s at about 800 °C. The changes move with temperature.` };
		} },
		series: { controls: [{ id: 'kind', name: 'Series', options: [['barrow', 'Barrovian'], ['buchan', 'Buchan'], ['blue', 'Subduction']] }], show({ kind }) {
			const ROUTES = { barrow: [[300, 4], [450, 5.5], [550, 6.8], [620, 7.4], [700, 7.2]], buchan: [[300, 1.8], [450, 2.6], [550, 3.1], [620, 3.4], [700, 3.7]], blue: [[200, 6], [300, 9], [400, 12], [480, 15], [560, 17.5]] };
			return { figures: [{ facies: { route: ROUTES[kind] } }], words: { barrow: '<b>Barrovian.</b> Biotite, garnet, staurolite, <b>kyanite</b>, then sillimanite. About 25 km down at the hottest.', buchan: '<b>Buchan.</b> Biotite, cordierite, <b>andalusite</b>, then sillimanite. Only 10 to 14 km down.', blue: '<b>Subduction.</b> Chlorite, then glaucophane, with garnet late. Never very hot, and very deep.' }[kind] + ' Each arrow goes from cooler rocks in the belt to hotter ones.' };
		} },

		// ── Heat, pressure and time ──
		titan: { controls: [{ id: 'ti', name: 'Titanium in biotite', from: 0.05, to: 0.6, step: 0.01, show: value => say(value, 2) }, { id: 'mg', name: 'Mg ÷ (Mg + Fe)', from: 0.3, to: 0.9, step: 0.05, show: value => say(value, 2) }], show({ ti, mg }) {
			const heat = Sums.biotite(ti, mg), good = heat >= 480 && heat <= 800;
			return { figures: [{ graph: { label: 'Temperature from titanium in biotite', x: { from: 0, to: 0.6, name: 'titanium atoms, for 22 oxygens' }, y: { from: 400, to: 850, name: '°C' }, lines: [{ points: curve(x => Math.max(400, Math.min(850, Sums.biotite(x, mg))), 0.02, 0.6) }], dots: heat >= 400 && heat <= 850 ? [{ x: ti, y: heat }] : [] } }], words: good ? `About <b>${degrees(heat)}</b>, give or take 25. ${heat < 580 ? 'Its biotite would look brown or greenish.' : heat < 680 ? 'Its biotite would look reddish brown.' : 'Its biotite would look deep red-brown.'} The curve flattens out, so it’s sharpest at low titanium.` : 'Outside the range it was tested for, 480 to 800 °C, so don’t use it here.' };
		} },
		calcium: { controls: [{ id: 'ca', name: 'Calcium in garnet', from: 2, to: 25, step: 1, show: value => `${value}%` }, { id: 'heat', name: 'Temperature', from: 500, to: 800, step: 10, show: degrees }], show({ ca, heat }) {
			const at = x => Sums.barometer(heat, x / 100, 0.3), squeeze = at(ca);
			return { figures: [{ graph: { label: 'Pressure from calcium in garnet, beside plagioclase with 30% anorthite', x: { from: 2, to: 25, name: 'calcium share in garnet, %' }, y: { from: 0, to: 20, name: 'kilobars' }, lines: [{ points: curve(x => Math.max(0, at(x)), 2, 25).filter(([, y]) => y <= 20) }], dots: squeeze > 0 && squeeze <= 20 ? [{ x: ca, y: squeeze }] : [] } }], words: squeeze > 0 ? `About <b>${say(squeeze, 2)} kilobars</b>, or ${whole(Heating.depth(squeeze))} km down, give or take 5. Beside plagioclase that’s 30% anorthite.` : 'Too little calcium for this heat. The two can’t have been in balance.' };
		} },
		overlap: { controls: [{ id: 'which', name: 'Seen together', options: [['garnet', 'Garnet and biotite'], ['staurolite', '+ staurolite'], ['kyanite', '+ kyanite'], ['melt', 'Garnet, sillimanite, melt'], ['low', 'Andalusite, cordierite']] }], show({ which }) {
			const SETS = { garnet: ['Garnet', 'Biotite'], staurolite: ['Garnet', 'Biotite', 'Staurolite'], kyanite: ['Garnet', 'Biotite', 'Staurolite', 'Kyanite'], melt: ['Garnet', 'Sillimanite', 'Streaks of melt'], low: ['Biotite', 'Andalusite', 'Cordierite'] }, { heat, squeeze } = Sums.together('mud', SETS[which]);
			return { figures: [{ facies: { zone: { heat, squeeze }, names: false } }], words: `All of these fit somewhere in the box: <b>${whole(heat[0])} to ${degrees(heat[1])}</b>, and ${say(squeeze[0])} to ${bars(squeeze[1])}. ${{ garnet: 'That’s wide. Neither says much alone.', staurolite: 'Staurolite narrows the temperature sharply.', kyanite: 'Kyanite cuts off the shallow end.', melt: 'Hot, at any ordinary depth.', low: 'Shallow, and warm.' }[which]}` };
		} },
		closing: { controls: [{ id: 'clock', name: 'Clock', options: Sums.CLOCKS.map(({ id, name }) => [id, name]) }, { id: 'rate', name: 'Cooling', from: -1, to: 2, step: 0.5, show: value => `${say(Number((10 ** value).toPrecision(1)))} °C in a million years` }], show({ clock, rate }) {
			const one = Sums.CLOCKS.find(({ id }) => id === clock), pace = Number((10 ** rate).toPrecision(1)), at = Sums.closure(one, one.size, pace);
			return { figures: [{ bars: { label: 'When each clock starts', unit: ' °C', most: 750, rows: Sums.CLOCKS.map(other => ({ name: other.name, value: Math.round(Sums.closure(other, other.size, pace)), look: other === one ? 'fill-main' : 'fill-soft' })) } }], words: `<b>${one.name}:</b> starts keeping time at about <b>${degrees(at)}</b>, for crystals ${whole(one.size * 2)} thousandths of a mm across. Slower cooling lowers them all.` };
		} },
		comingup: { controls: [{ id: 'rate', name: 'Rising', from: 0.1, to: 5, step: 0.1, show: value => `${say(value)} mm a year` }, { id: 'km', name: 'From', from: 5, to: 40, step: 1, show: value => `${value} km down` }], show({ rate, km }) {
			const years = km / rate;
			return { figures: [{ graph: { label: 'Depth through time', x: { from: 0, to: Math.max(10, Math.ceil(years / 10) * 10), name: 'million years' }, y: { from: -40, to: 0, name: 'km down', ticks: [0, 10, 20, 30, 40].map(at => [-at, String(at)]) }, lines: [{ points: [[0, -km], [years, 0]] }], dots: [{ x: years, y: 0 }] } }], words: `<b>${say(years, 2)} million years</b> to the surface. ${rate < 0.3 ? 'Slow: old, worn-down mountains. It has plenty of time to cool on the way.' : rate < 1 ? 'Usual for a mountain belt.' : rate < 3 ? 'Fast: steep, wet mountains, or a fault helping.' : 'As fast as it gets, as in New Zealand or parts of the Himalaya. The rock is still hot when it’s nearly up.'}` };
		} },

		// ── Shear, shock and melting ──
		brittle: { controls: [{ id: 'km', name: 'How deep', from: 0, to: 35, step: 1, show: value => `${value} km` }], show({ km }) {
			const heat = 10 + 25 * km, flows = [['Calcite', 200], ['Quartz', 300], ['Feldspar', 450], ['Garnet', 700]], breaks = at => 0.28 * at, creep = at => 45 * Math.exp(-(at - 4) / 4.6), strength = at => Math.min(breaks(at), creep(at));
			return { figures: [{ graph: { label: 'How strong the crust is at each depth', x: { from: 0, to: 6, name: 'strength, kilobars' }, y: { from: -35, to: 0, name: 'km down', ticks: [0, 10, 20, 30].map(at => [-at, String(at)]) }, lines: [{ points: Array.from({ length: 141 }, (_, i) => [strength(i / 4), -i / 4]) }], dots: [{ x: strength(km), y: -km }] } }], words: `About ${degrees(heat)}. ${breaks(km) < creep(km) ? '<b>It breaks.</b> Fault breccia and gouge, and earthquakes.' : '<b>It flows.</b> Mylonite, and slow creep.'} ${flows.filter(([, from]) => heat >= from).length ? `Able to flow by now: ${flows.filter(([, from]) => heat >= from).map(([name]) => small(name)).join(', ')}.` : 'None of the common minerals can flow yet.'} The curve is a sketch, for quartz-rich rock.` };
		} },
		shocked: { controls: [{ id: 'squeeze', name: 'Shock', from: 0, to: 150, step: 5, show: value => `${value * 10} kilobars` }], show({ squeeze }) {
			const steps = [[2, 'Cracks', 'Broken, but no proof of an impact.'], [8, 'Shatter cones', 'Nested cones, from millimetres to metres. You can see them in outcrop.'], [35, 'Planar features in quartz', 'Straight, glassy lines in several directions, a few thousandths of a mm apart.'], [50, 'Glass without melting', 'Quartz and feldspar lose their order, but keep their shape.'], [100, 'Melted', 'Whole rock melts as the pressure lets go.'], [Infinity, 'Vapour', 'Rock boils away. Close to where it hit.']], at = steps.findIndex(([to]) => squeeze <= to);
			return { figures: [{ flow: { label: 'What a shock does', steps: steps.map(([, name], i) => ({ name, picked: i === at })) } }], words: `<b>${steps[at][1]}.</b> ${steps[at][2]} The base of the crust is at about 10 kilobars.` };
		} },
		melted: { controls: [{ id: 'heat', name: 'Temperature', from: 600, to: 950, step: 10, show: degrees }], show({ heat }) {
			const share = at => at < 660 ? 0 : at < 730 ? 9 * (at - 660) / 70 : at < 780 ? 9 + 3 * (at - 730) / 50 : at < 870 ? 12 + 28 * (at - 780) / 90 : 40 + 10 * (at - 870) / 80, now = share(heat);
			return { figures: [{ graph: { label: 'How much of a mudstone melts, with no water added', x: { from: 600, to: 950, name: '°C' }, y: { from: 0, to: 55, name: 'melted, %' }, marks: [{ y: 7, name: 'gets weak' }], lines: [{ points: curve(share, 600, 950) }], dots: [{ x: heat, y: now }] } }], words: `About <b>${whole(now)}%</b> melted. ${heat < 660 ? 'Mica is still holding its water.' : heat < 730 ? 'Muscovite is breaking down. Pale streaks begin.' : heat < 780 ? 'The muscovite’s gone, and biotite is holding on.' : heat < 870 ? 'Biotite is breaking down. Garnet grows as it melts.' : 'What’s left is granulite.'} It’s a sketch, for about 25 km down.` };
		} },

		// ── At work ──
		goldwater: { controls: [{ id: 'cube', name: 'Greenstone temperatureed', from: 10, to: 1000, step: 10, show: value => `${whole(value)} km³` }, { id: 'part', name: 'Gold in the water', from: 1, to: 30, step: 1, show: value => `${value} parts per billion` }], show({ cube, part }) {
			const { tonnes, gold, ounces } = Sums.water({ from: 3.5, to: 1.5, cube, carries: part });
			return { figures: [{ bars: { label: 'Gold', unit: ' million oz', rows: [{ name: 'Carried in all', value: Number((ounces / 1e6).toPrecision(2)), look: 'fill-soft' }, { name: 'If a tenth is trapped', value: Number((ounces / 1e7).toPrecision(2)) }] } }], words: `<b>${say(tonnes / 1e9, 2)} billion tonnes</b> of water, with ${say(gold, 2)} tonnes of gold. Most never drops out in one place. A cube of rock ${say(Math.cbrt(cube), 2)} km on a side is enough to do this.` };
		} },
		slip: { controls: [{ id: 'dip', name: 'Foliation dips', from: 10, to: 85, step: 5, show: value => `${value}°` }], show({ dip }) {
			return { figures: [{ slope: { dip } }], words: `The cut is 60°. ${dip >= 60 ? '<b>Foliation is steeper than the cut,</b> so slabs aren’t undercut. They can still topple.' : dip > 30 ? '<b>Slabs can slide out.</b> The foliation comes out in the cut, and it’s steeper than most rock can hold by friction, about 30°.' : dip > 15 ? '<b>It depends what’s on it.</b> Clean rock holds at this angle. Wet talc or graphite may not.' : '<b>Usually too gentle to slide,</b> unless water pushes up under it.'} For understanding only: a real slope needs an engineer.` };
		} },
	};
})();
