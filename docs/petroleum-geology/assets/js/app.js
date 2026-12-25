(function () {
	const { say, whole } = Draw, { BARRELS } = Reservoir;

	// The lessons, the problems and the tabs are the shared part of every guide: learn.js. ToolParts is in learn-parts.js
	const learn = Learn({ key: 'petroleum-geology-guide' }), { el, start, number, isIn, box, pills, result, problem } = learn;
	const { typed, figure, pair, trio, note, table, example, unread, UNREAD } = ToolParts(learn);
	const empty = (...ids) => ids.some(id => number(id) === null);

	const TOOLS = {
		volume: { name: 'Volumes', about: 'How much oil or gas is in the rock, with a low and a high guess.', fields: () => [pills('volume-what', 'What’s in it', [['oil', 'Oil'], ['gas', 'Gas']], () => learn.showTool('volume')), trio(box('volume-area', 'Area, km²', '2.6'), box('volume-thick', 'Net pay, m', '5'), box('volume-holes', 'Porosity, %', '16')), typed('volume-what', 'oil') === 'gas' ? trio(box('volume-water', 'Water, %', '35'), box('volume-kpa', 'Pressure, kPa', '8000'), box('volume-heat', 'Heat, °C', '35')) : pair(box('volume-water', 'Water, %', '35'), box('volume-shrink', 'Shrinkage (Bo)', '1.15')), box('volume-get', 'How much comes out, %', '15'), note('A section of land is 2.59 km². Bo is how much a cubic metre of oil took up underground.'), example('volume', { 'volume-what': 'oil', 'volume-area': '2.59', 'volume-thick': '5', 'volume-holes': '16', 'volume-water': '35', 'volume-shrink': '1.15', 'volume-get': '15' })],
			answer() {
				const isGas = typed('volume-what', 'oil') === 'gas', ids = ['volume-area', 'volume-thick', 'volume-holes', 'volume-water', ...(isGas ? ['volume-kpa', 'volume-heat'] : ['volume-shrink'])];
				if (empty(...ids)) return problem('Fill in every box but the last.');
				if (unread([...ids, 'volume-get'])) return problem(UNREAD);
				if (!(number('volume-area') > 0 && number('volume-thick') > 0)) return problem('The area and thickness have to be more than zero.');
				if (!isIn(number('volume-holes'), 0.1, 50)) return problem('Porosity is usually 5 to 30%.');
				if (!isIn(number('volume-water'), 0, 99.9)) return problem('Water is a share of the holes, from 0 to 100%.');
				if (isGas ? !(number('volume-kpa') > 101 && number('volume-heat') > -50) : !isIn(number('volume-shrink'), 1, 4)) return problem(isGas ? 'The pressure should be more than 101 kPa, the air’s own.' : 'Shrinkage is 1 or more. Heavy oil is near 1.05, and light, gassy oil can be 1.5.');
				const set = { area: number('volume-area'), thick: number('volume-thick'), holes: number('volume-holes') / 100, water: number('volume-water') / 100, shrink: number('volume-shrink'), pressure: number('volume-kpa'), heat: number('volume-heat') }, sum = isGas ? Reservoir.gas : Reservoir.oil, there = sum(set), get = number('volume-get'), write = value => isGas ? `${say(value / 1e6)} million m³` : `${say(value)} m³`;
				const low = sum({ ...set, area: set.area * 0.8, thick: set.thick * 0.8, holes: set.holes * 0.9, water: Math.min(0.999, set.water * 1.15) }), high = sum({ ...set, area: set.area * 1.2, thick: set.thick * 1.2, holes: set.holes * 1.1, water: set.water * 0.85 });
				return [result(`${write(there)} in place`, isGas ? `That’s ${say(there * 35.3147 / 1e9)} billion cubic feet. Each cubic metre down there becomes ${say(Reservoir.grows(set))} m³ at the surface.` : `That’s ${say(there * BARRELS)} barrels.`, isIn(get, 0.01, 100) ? `At ${say(get)}% out, you’d get ${write(there * get / 100)}${isGas ? '' : `, or ${say(there * get / 100 * BARRELS)} barrels`}.` : ''), table(['If you’re off by a bit', 'In place'], [['Everything low', write(low)], ['As typed', write(there)], ['Everything high', write(high)]]), note(`Low and high change the area and thickness by 20%, porosity by 10% and water by 15%, all at once.${isGas ? ' Gas is taken as 10% denser than an ideal gas (Z = 0.9).' : ''} It’s a rough size, not a reserve.`)];
			} },

		api: { name: 'API gravity', about: 'Changes an oil’s weight between API degrees and kg/m³.', fields: () => [pills('api-from', 'I have', [['api', 'API degrees'], ['weight', 'kg/m³']]), box('api-value', 'Number', '14'), example('api', { 'api-from': 'api', 'api-value': '14' })],
			answer() {
				if (empty('api-value')) return problem('Type a number.');
				if (unread(['api-value'])) return problem(UNREAD);
				const value = number('api-value'), isApi = typed('api-from', 'api') === 'api';
				if (isApi ? !isIn(value, -10, 90) : !isIn(value, 600, 1200)) return problem(isApi ? 'Oil runs from about 5 to 60° API.' : 'Oil weighs about 750 to 1,050 kg/m³.');
				const degrees = isApi ? value : Reservoir.api(value), weight = isApi ? Reservoir.density(value) : value, kind = Reservoir.kind(degrees);
				return [result(isApi ? `${whole(weight)} kg/m³` : `${say(degrees)}° API`, `It’s ${kind} oil. ${weight > 999 ? 'It sinks in fresh water.' : 'It floats on water.'}`), table(null, [['Barrels in a tonne', say(1000 / weight * BARRELS)], ['Tonnes in a cubic metre', say(weight / 1000)], ['Pressure it adds', `${say(Reservoir.pressure(weight, 1))} kPa a metre`]]), figure({ bars: { label: 'API gravity', unit: '°', most: 50, rows: [{ name: 'This oil', value: Math.max(0, degrees), look: 'fill-second', note: `${say(degrees)}°` }, { name: 'Lloydminster, about', value: 14 }, { name: 'Weyburn, about', value: 30 }, { name: 'Bakken, about', value: 41 }] } }), note('For oil measured at 60 °F, or 15.6 °C.')];
			} },

		pressure: { name: 'Mud weight and pressure', about: 'The pressure mud makes at the bottom, and the mud needed to match a pressure.', fields: () => [pair(box('pressure-depth', 'Depth straight down, m', '1500'), box('pressure-mud', 'Mud, kg/m³', '1200')), box('pressure-rock', 'Pressure in the rock, kPa (if known)', '16500'), note('Use true vertical depth, not the length of the hole.'), example('pressure', { 'pressure-depth': '1500', 'pressure-mud': '1200', 'pressure-rock': '16500' })],
			answer() {
				const ids = ['pressure-depth', 'pressure-mud', 'pressure-rock'];
				if (empty('pressure-depth') || (empty('pressure-mud') && empty('pressure-rock'))) return problem('Type a depth, and either the mud or the pressure.');
				if (unread(ids)) return problem(UNREAD);
				const [depth, mud, rock] = ids.map(number);
				if (!isIn(depth, 1, 12000)) return problem('The depth should be from 1 to 12,000 m.');
				if (mud !== null && !isIn(mud, 500, 2600)) return problem('Mud is about 1,000 to 2,400 kg/m³. Plain water is 1,000.');
				if (rock !== null && !(rock > 0)) return problem('The pressure has to be more than zero.');
				const made = mud === null ? null : Reservoir.pressure(mud, depth), grows = rock === null ? null : rock / depth, over = made !== null && rock !== null ? made - rock : null;
				return [result(made === null ? `${whole(Reservoir.weightFor(rock, depth))} kg/m³ would just match it` : `${whole(made)} kPa at the bottom`, over === null ? '' : over > 0 ? `That’s ${whole(over)} kPa more than the rock: it’s held back.` : `That’s ${whole(-over)} kPa less than the rock: fluid could flow in.`, made !== null && rock !== null ? `${whole(Reservoir.weightFor(rock, depth))} kg/m³ would just match the rock.` : '', grows === null ? '' : `The rock’s pressure grows by ${say(grows)} kPa a metre. ${grows < 9.3 ? 'That’s under normal.' : grows <= 11.8 ? 'That’s about normal.' : 'That’s over normal.'}`), table(['Fluid', 'kPa a metre', `At ${whole(depth)} m`], [['Fresh water', 1000], ['Salty water', 1100], ['Light oil', 820], ...(mud === null ? [] : [['Your mud', mud]])].map(([name, weight]) => [name, say(Reservoir.pressure(weight, 1)), `${whole(Reservoir.pressure(weight, depth))} kPa`])), note('For learning and checking. The mud weight on a real well is the drilling supervisor’s call, with a margin added.')];
			} },

		steer: { name: 'Geosteering', about: 'The angle to follow a bed, and where you’ll leave it if you don’t change.', fields: () => [el('h3', { textContent: 'How the bed tilts' }), trio(box('steer-one', 'Depth of a marker, m', '1512.0'), box('steer-two', 'The same one, ahead', '1517.2'), box('steer-far', 'Distance between, m', '300')), note('Straight-down depths, and the flat distance between them, along the way you’re drilling.'), el('h3', { textContent: 'Your hole' }), trio(box('steer-lean', 'Angle, degrees', '90'), box('steer-thick', 'Zone thickness, m', '4'), box('steer-down', 'You’re below its top by, m', '2')), example('steer', { 'steer-one': '1512', 'steer-two': '1517.2', 'steer-far': '300', 'steer-lean': '90', 'steer-thick': '4', 'steer-down': '2' })],
			answer() {
				const ids = ['steer-one', 'steer-two', 'steer-far', 'steer-lean', 'steer-thick', 'steer-down'];
				if (empty('steer-one', 'steer-two', 'steer-far')) return problem('Type two depths for one marker, and how far apart they are.');
				if (unread(ids)) return problem(UNREAD);
				const [one, two, far, lean, thick, down] = ids.map(number);
				if (!(far > 0)) return problem('The distance has to be more than zero.');
				const dip = Reservoir.dipBetween(one, two, far);
				if (Math.abs(dip) > 30) return problem('That’s a tilt of over 30°. Check the depths.');
				const follow = 90 - dip, first = result(`${say(follow, 4)}° follows the bed`, `It tilts ${Math.abs(dip) < 0.005 ? 'not at all' : `${say(Math.abs(dip), 2)}° ${dip > 0 ? 'down' : 'up'}`} ahead: ${say(Math.abs(two - one) / far * 100, 2)} m every 100 m.`), last = note('It takes the bed as flat between your two points. Real ones roll and break, so keep checking against gamma and cuttings.');
				if (lean === null) return [first, last];
				if (!isIn(lean, 60, 120)) return [first, ...problem('This is for a hole that’s nearly flat: 60 to 120°.')];
				const each = Reservoir.through(100, lean, dip), words = `At ${say(lean, 4)}°, you move ${say(Math.abs(each), 2)} m ${each > 0 ? 'down' : 'up'} through the bed every 100 m.`;
				if (thick === null || down === null) return [first, result('', words), last];
				if (!(thick > 0 && down >= 0 && down <= thick)) return [first, ...problem('You need to be inside the zone: between its top and its base.')];
				const room = each > 0 ? thick - down : down, out = Math.abs(each) < 0.005 ? Infinity : room / Math.abs(each) * 100, long = Math.min(2000, Math.max(200, out > 1600 ? 1000 : Math.ceil(out * 1.4 / 100) * 100));
				return [first, result(out > 5000 ? 'You’ll stay in' : `Out the ${each > 0 ? 'base' : 'top'} in ${whole(out)} m`, words), figure({ steer: { lean, dip: Number(dip.toFixed(2)), thick, at: down, long } }), last];
			} },

		heat: { name: 'Thermal maturity', about: 'How hot a source rock is, or was, and what it would make.', fields: () => [trio(box('heat-depth', 'Deepest it’s been, m', '2500'), box('heat-gradient', 'Hotter by, °C a km', '30'), box('heat-top', 'At surface, °C', '5')), note('Southern Saskatchewan is about 30 °C a kilometre, and hotter around Weyburn and Estevan.'), example('heat', { 'heat-depth': '2500', 'heat-gradient': '32', 'heat-top': '5' })],
			answer() {
				if (empty('heat-depth', 'heat-gradient')) return problem('Type a depth, and how fast it gets hotter.');
				if (unread(['heat-depth', 'heat-gradient', 'heat-top'])) return problem(UNREAD);
				const depth = number('heat-depth'), gradient = number('heat-gradient'), top = number('heat-top') ?? 5;
				if (!isIn(depth, 0, 15000) || !isIn(gradient, 5, 200)) return problem('Use a depth up to 15,000 m, and 5 to 200 °C a kilometre.');
				const degrees = Reservoir.heat(depth, gradient, top), makes = Reservoir.makes(degrees), at = heat => Math.max(0, (heat - top) / gradient * 1000);
				return [result(`About ${whole(degrees)} °C`, `A source rock there makes ${makes}.`), table(['Here', 'From', 'To'], [['Oil', `${whole(at(60))} m`, `${whole(at(120))} m`], ['Wet gas', `${whole(at(120))} m`, `${whole(at(150))} m`], ['Dry gas', `${whole(at(150))} m`, `${whole(at(220))} m`]]), note('Time matters as well, so these edges are fuzzy. Old rock can start making oil a bit cooler.')];
			} },

		column: { name: 'Seals', about: 'How tall a column of oil or gas a seal can hold back.', fields: () => [pills('column-fluid', 'Under it', [['oil', 'Oil'], ['gas', 'Gas']]), trio(box('column-throat', 'Widest way through, µm', '0.1'), box('column-water', 'Water, kg/m³', '1100'), box('column-weight', 'Oil or gas there, kg/m³', '800')), example('column', { 'column-fluid': 'oil', 'column-throat': '0.1', 'column-water': '1100', 'column-weight': '800' })],
			answer() {
				const ids = ['column-throat', 'column-water', 'column-weight'];
				if (empty(...ids)) return problem('Fill in all three.');
				if (unread(ids)) return problem(UNREAD);
				const [throat, water, weight] = ids.map(number), isGas = typed('column-fluid', 'oil') === 'gas';
				if (!(throat > 0) || !(weight > 0)) return problem('Those have to be more than zero.');
				if (weight >= water) return problem('It has to be lighter than the water, or it won’t rise.');
				const tall = Reservoir.column({ throat, tension: isGas ? 50 : 25, lighter: water - weight });
				return [result(`About ${say(tall, 2)} m`, `Past that, ${isGas ? 'gas' : 'oil'} pushes into the seal and leaks.`), table(['A seal of', 'Holds'], [['Good shale, 0.02 µm', 0.02], ['Silty shale, 0.1 µm', 0.1], ['Silt, 1 µm', 1], ['Fine sand, 10 µm', 10]].map(([name, size]) => [name, `${say(Reservoir.column({ throat: size, tension: isGas ? 50 : 25, lighter: water - weight }), 2)} m`])), note(`It takes the pull between ${isGas ? 'gas and water as 50' : 'oil and water as 25'} mN/m, and rock that water clings to. Cracks would let it through sooner.`)];
			} },

		decline: { name: 'Decline curves', about: 'How a well fades, and how much it will make.', fields: () => [trio(box('decline-start', 'First rate, m³ a day', '25'), box('decline-lost', 'Lost in year one, %', '60'), box('decline-end', 'Not worth it under', '0.5')), pills('decline-bend', 'How it fades', [['0', 'Steadily'], ['0.5', 'Slows down'], ['0.9', 'Slows down a lot']]), example('decline', { 'decline-start': '25', 'decline-lost': '60', 'decline-end': '0.5', 'decline-bend': '0.5' })],
			answer() {
				if (empty('decline-start', 'decline-lost')) return problem('Type the first rate, and how much is lost in the first year.');
				if (unread(['decline-start', 'decline-lost', 'decline-end'])) return problem(UNREAD);
				const first = number('decline-start'), lost = number('decline-lost'), end = number('decline-end') ?? 0.5, bend = Number(typed('decline-bend', '0'));
				if (!(first > 0) || !isIn(lost, 1, 95)) return problem('Use a rate over zero, and a loss from 1 to 95%.');
				if (!(end > 0 && end < first)) return problem('The last rate has to be over zero, and under the first.');
				const set = { start: first, fade: Reservoir.nominal(lost / 100, bend), bend }; let years = bend < 1e-6 ? Math.log(first / end) / set.fade : ((first / end) ** bend - 1) / (bend * set.fade); const stops = years > 40; years = Math.min(40, years);
				const total = Reservoir.made({ ...set, years }), shown = Math.min(40, Math.max(3, Math.ceil(years))), rows = [1, 2, 3, 5, 10, 20].filter(year => year <= years);
				return [result(`${say(total)} m³ in ${say(years, 2)} years`, `That’s ${say(total * BARRELS)} barrels.`, stops ? 'It’s cut off at 40 years. Nobody can see further than that.' : `Then it’s down to ${say(end)} m³ a day.`), figure({ graph: { label: 'Rate over time', x: { from: 0, to: shown, name: 'years' }, y: { from: 0, to: first, name: 'm³ a day' }, lines: [{ points: Array.from({ length: 121 }, (_, i) => [i / 120 * shown, Reservoir.rate({ ...set, years: i / 120 * shown })]) }], marks: [{ y: end, name: 'not worth it' }] } }), ...(rows.length ? [table(['After', 'Rate', 'Made so far', 'Of the total'], rows.map(year => { const made = Reservoir.made({ ...set, years: year }); return [`${year} year${year === 1 ? '' : 's'}`, `${say(Reservoir.rate({ ...set, years: year }))} m³`, `${say(made)} m³`, `${whole(made / total * 100)}%`]; }))] : []), note('Arps’ curves. They only work if the well keeps being run the same way, and wells that slow down a lot are easy to be too hopeful about.')];
			} },
	};
	start(TOOLS);
})();
