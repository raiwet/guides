// The practice problems. Each kind makes a new one every time, with wrong answers that come from
// real mistakes, so a wrong pick can say what likely happened. Nothing here touches the page.
//   id, name, lesson    lesson is where it's taught (lessons.js)
//   make(random)        { ask, figure, choices: [{ text, right, why }], worked, after }
//                       figure and after are { slide }, { contours } and so on: what figures.js draws
const Practice = (function () {
	const { say, whole } = Draw, { anyOf, between, mixed, words, numbers, asked } = Problems, unit = name => value => `${say(value)} ${name}`;
	const small = name => name[0].toLowerCase() + name.slice(1), others = (random, list, one) => mixed(random, list.filter(other => other !== one)), from = (random, list, one) => others(random, list, one).map(([, name, why]) => [name, why]);

	const SLIDES = [['fall', 'Fall', 'In a fall, rock drops free through the air.'], ['slide', 'Slide', 'In a slide, a slab goes down a flat break, all together.'], ['slump', 'Slump', 'In a slump, the break is curved, so the top tips back.'], ['flow', 'Flow', 'A flow runs like a thick liquid, and spreads out at the bottom.'], ['creep', 'Creep', 'Creep is too slow to see. You only see leaning posts and bent trees.']];
	const PATTERNS = [['dendritic', 'Branching, like a tree', 'That’s for ground that’s the same all over: flat beds, till or granite.'], ['trellis', 'A garden trellis', 'That’s for folded or tilted beds, where streams follow the soft ones.'], ['radial', 'Out from a middle', 'That’s for a volcano or a dome.'], ['parallel', 'Side by side', 'That’s for one long, even slope.'], ['rectangular', 'Square corners', 'That’s for rock with two sets of cracks.'], ['deranged', 'A mess of lakes', 'That’s for land the ice left recently.']];
	const RIVERS = [['meandering', 'Meandering', 'A meandering river swings in loops, with sand on the inside of each.'], ['braided', 'Braided', 'A braided river splits and joins around gravel bars.'], ['straight', 'Straight', 'Straight ones are rare, and usually follow a fault or were dug.'], ['delta', 'Delta', 'In a delta, the channels only split, where they meet still water.']];
	const DUNES = [['barchan', 'Barchan', 'Barchans are separate crescents, with horns pointing downwind.'], ['parabolic', 'Parabolic', 'Parabolic dunes have long arms held by plants, pointing upwind.'], ['transverse', 'Transverse', 'Transverse dunes are long ridges across the wind.'], ['linear', 'Linear', 'Linear dunes run along between two winds.'], ['star', 'Star', 'Star dunes have arms in all directions, from winds that keep changing.']];
	const COASTS = [['spit', 'Spit', 'A spit is a finger of sand, joined at one end.'], ['barrier', 'Barrier islands', 'Barrier islands are long sand islands with a lagoon behind.'], ['cliff', 'Sea cliff and stack', 'Those are cut from rock by waves.'], ['fiord', 'Fiord', 'A fiord is a valley dug by ice and filled by the sea.'], ['raised', 'Raised beaches', 'Those are old shores, left dry above the water.']];
	const ICE = ['drumlin', 'sheepback', 'esker', 'moraine', 'kettle', 'spillway', 'lakeplain', 'hummocks'].map(Landforms.find);
	const SHAPES = [['hill', 'A hill', 'For a hill, the rings get higher going in.'], ['steep', 'A hill with one steep side', 'For that, the lines crowd together on one side.'], ['valley', 'A valley', 'In a valley, the lines point uphill, toward higher numbers.'], ['spur', 'A spur', 'On a spur, the lines point downhill, toward lower numbers.'], ['saddle', 'A saddle between two hills', 'For that, you’d see two sets of rings.'], ['hollow', 'A hollow', 'For a hollow, the rings get lower going in.']];
	const FROZEN = [
		['Ground in the far north is covered in a net of ridges, in shapes 20 m across. What’s under the ridges?', 'Wedges of ice', [['Tree roots', 'Not in a net like that, on tundra.'], ['Drumlins', 'Those all point one way. These make a net.'], ['Dried mud', 'Mud cracks are centimetres to a metre across, not 20 m.']], 'Cold ground cracks, and meltwater freezes in the cracks, year after year.'],
		['A round, lonely hill, 40 m high, stands on flat tundra, with a crack across its top. What is it?', 'A pingo', [['A drumlin', 'Drumlins come in swarms, and are long, not round.'], ['A volcano', 'It’s tundra over ice, not lava.'], ['A kettle', 'That’s a hollow, not a hill.']], 'Water froze under pressure and pushed up the ground.'],
		['A road is built on permafrost, and the plants are stripped off first. What happens?', 'The ice melts, and the road sinks', [['It freezes harder', 'Plants and moss keep summer heat out. Without them, it thaws.'], ['Nothing', 'Plants and moss were keeping it cold.'], ['It dries out and gets stronger', 'Thawed ground full of ice turns to soup.']], 'Moss is a blanket that keeps the cold in. Take it off, and the ground thaws.'],
		['Why are so many wetlands found on permafrost, where it hardly rains?', 'The frozen ground won’t let water drain', [['It rains more than you’d think', 'Much of the Arctic gets as little rain as a desert.'], ['The rivers flood them', 'Many are far from any river.'], ['The snow never melts', 'It does, each summer. Then it has nowhere to go.']], 'Only the top metre or so thaws. The water sits on the frozen ground below.'],
		['A fence post rises a bit out of the ground each spring. Why?', 'Freezing water lifts it, and dirt falls in under it', [['The wood swells', 'Not by that much, and it would shrink back.'], ['Animals dig it out', 'Not every post, every year.'], ['The ground is wearing away', 'Then all of the ground would drop, over far longer.']], 'It’s called frost heave. Ice lenses grow in silty ground, and push things up.'],
	];
	const WEATHER = [
		['A granite cliff at the edge of a glacier, where it freezes most nights', 'Frost cracking', 'Water swells by 9% when it freezes, and pries the rock apart.'], ['Limestone in a warm, rainy place', 'Dissolving', 'Rain picks up a little acid from air and soil, and limestone dissolves in it.'], ['Granite in a hot, wet jungle', 'Feldspar turning to clay', 'Heat and water speed up chemistry. The granite rots, metres deep.'], ['A granite dome that was once kilometres down', 'Peeling in sheets', 'With the weight gone, the rock swells and splits in layers, like an onion.'], ['A boulder with a pine growing out of a crack', 'Roots', 'Roots get into cracks and widen them as they grow.'],
	];
	const MADE = ['spillway', 'lakeplain', 'parabolic', 'hummocks', 'esker', 'delta', 'badlands', 'slump', 'drumlin', 'sinkhole', 'cuesta', 'oxbow'].map(Landforms.find);
	const GRAINS = [[0.002, 'Clay'], [0.03, 'Silt'], [0.3, 'Medium sand'], [2, 'Very coarse sand'], [10, 'A pea-sized pebble'], [60, 'A big pebble'], [200, 'A cobble']];

	// Streams that join. A stream only goes up an order where two of its own order meet
	function tree(random, order) {
		const grow = (n, side) => { if (n === 1) return { order: 1, kids: [] }; const main = { order: n, kids: mixed(random, [grow(n - 1, false), grow(n - 1, false)]) }; return side && random() < 0.6 ? { order: n, kids: mixed(random, [main, grow(between(random, 1, n - 1), false)]) } : main; };
		const root = grow(order, true), depth = node => 1 + Math.max(0, ...node.kids.map(depth)), leaves = node => node.kids.length ? node.kids.reduce((sum, kid) => sum + leaves(kid), 0) : 1, step = 176 / depth(root), wide = 300 / leaves(root), lines = [];
		let next = 0;
		const place = (node, level) => { node.y = 196 - level * step; node.x = node.kids.length ? node.kids.map(kid => place(kid, level + 1)).reduce((sum, x) => sum + x, 0) / node.kids.length : 20 + wide * (next++ + 0.5); return node.x; };
		place(root, 1);
		const draw = (node, to) => { lines.push({ from: [node.x, node.y], to, order: node.order }); node.kids.forEach(kid => draw(kid, [node.x, node.y])); };
		draw(root, [root.x, 218]);
		return lines;
	}

	const bank = (id, name, lesson, list) => ({ id, name, lesson, make: random => asked(random, list) });

	const KINDS = [
		{ id: 'rate', name: 'Rates of change', lesson: 'rise', make(random) {
			const [what, speed] = anyOf(random, [['A mountain range wears down', 0.1], ['Old, flat Shield wears down', 0.004], ['A range rises', 2], ['A river cuts down', 0.3], ['Soil washes off a ploughed field', 0.5]]), metres = anyOf(random, [1, 10, 100, 500]), years = metres * 1000 / speed, write = value => value >= 1e6 ? `${say(value / 1e6)} million years` : `${whole(Number(value.toPrecision(3)))} years`;
			return { ask: `${what} at ${speed} mm a year. How long does it take to do ${metres} m?`, choices: numbers(random, years, [[years / 1000, 'You took mm for metres. There are 1,000 mm in a metre.'], [years * 10, 'Ten times too long. Turn the metres into mm, then divide.'], [years / 10, 'Ten times too short. Turn the metres into mm, then divide.'], [metres * 1000 * speed, 'Divide by the speed. Don’t multiply.']], write), worked: `${metres} m is ${whole(metres * 1000)} mm. Divide by ${speed}: ${write(years)}. Handy: 1 mm a year is 1 km in a million years.` };
		} },
		{ id: 'weather', name: 'Types of weathering', lesson: 'weather', make(random) {
			const one = anyOf(random, WEATHER);
			return { ask: `${one[0]}. What’s breaking it down the most?`, choices: words(random, one[1], others(random, WEATHER, one).map(([where, name]) => [name, `Think of that for something else: ${small(where)}.`])), worked: `${one[1]}. ${one[2]}` };
		} },
		{ id: 'percent', name: 'Degrees and percent', lesson: 'slopes', make(random) {
			if (random() < 0.5) { const angle = anyOf(random, [5, 10, 15, 20, 30, 35, 45]), right = Land.percent(angle); return { ask: `A slope is ${angle}°. What’s that in percent?`, choices: numbers(random, right, [[angle, 'Percent isn’t degrees. 45° is 100%.'], [Land.sin(angle) * 100, 'You used sin. Percent is up ÷ along, so it’s tan.'], [angle / 90 * 100, 'Percent isn’t out of 90. A 45° slope is 100%.'], [right * 2, 'tan(angle) × 100.'], [right / 2, 'tan(angle) × 100.']], value => `${whole(value)}%`), worked: `tan ${angle}° × 100 = ${whole(right)}%.`, after: { ramp: { angle } } }; }
			const share = anyOf(random, [5, 8, 12, 25, 50, 100]), right = Land.degrees(share);
			return { ask: `A slope goes up ${share} m for every 100 m along. How many degrees is that?`, choices: numbers(random, right, [[share, 'That’s the percent.'], [share * 0.9, 'It isn’t out of 90. 100% is 45°.'], [right * 2, 'Take tan⁻¹ of up ÷ along.'], [right / 2, 'Take tan⁻¹ of up ÷ along.']], value => `${say(value)}°`), worked: `tan⁻¹(${share} ÷ 100) = ${say(right)}°.`, after: { ramp: { angle: right } } };
		} },
		{ id: 'slidekind', name: 'Types of landslide', lesson: 'slides', make(random) {
			const one = anyOf(random, SLIDES);
			return { ask: 'How is this coming down?', figure: { slide: { kind: one[0], names: false } }, choices: words(random, one[1], from(random, SLIDES, one)), worked: one[2] };
		} },
		{ id: 'safety', name: 'Safety factor', lesson: 'safety', make(random) {
			const holds = anyOf(random, [30, 32, 35]), angle = anyOf(random, [15, 18, 20, 24, 26]), wet = random() < 0.5, heavy = 19.62, safe = Land.safety({ angle, deep: 3, holds, sticks: 0, heavy, wet: wet ? 1 : 0 }), dry = Land.tan(holds) / Land.tan(angle), write = value => `${value.toFixed(2)}: it ${value >= 1 ? 'holds' : 'slides'}`;
			return { ask: `Sand with a friction angle of ${holds}° lies on a ${angle}° slope. ${wet ? 'After heavy rain it’s full of water, and weighs twice as much as water does.' : 'It’s dry.'} What’s its safety factor?`, choices: numbers(random, safe, [[wet ? dry : dry / 2, wet ? 'That’s for dry sand. The water takes half of its grip away.' : 'That’s if it were full of water.'], [1 / safe, 'Upside down. It’s what holds it ÷ what pulls it.'], [holds / angle * (wet ? 0.5 : 1), 'Use tan of each angle, not the angles.'], [safe * 1.4, 'Too high. tan(friction) ÷ tan(slope), then halve it if it’s full of water.'], [safe * 0.7, 'Too low. tan(friction) ÷ tan(slope), then halve it if it’s full of water.']], write, 0.04), worked: `tan ${holds}° ÷ tan ${angle}° = ${dry.toFixed(2)}.${wet ? ` Water carries half of the weight, so halve it: ${safe.toFixed(2)}.` : ''} ${safe >= 1 ? 'Above 1, so it holds.' : 'Below 1, so it slides.'}${safe >= 1 && safe < 1.3 ? ' Only just. Engineers want about 1.5.' : ''}` };
		} },
		{ id: 'order', name: 'Stream order', lesson: 'basins', make(random) {
			const order = between(random, 2, 4), lines = tree(random, order), many = lines.filter(line => line.order === 1).length;
			return { ask: 'What order is the stream at the bottom?', figure: { network: { lines, names: false } }, choices: words(random, String(order), [[String(many === order ? many + 2 : many), 'That’s how many small streams there are.'], [String(order + 1), 'It only goes up where two of the same order meet.'], [String(order - 1), 'Start with 1 at every tip, and go down.'], [String(order + 2), 'It only goes up where two of the same order meet.']].filter(([text]) => Number(text) > 0)), worked: `Every tip is 1. Where two of the same order meet, it goes up by one. Where a smaller one joins, nothing changes. That gives ${order}.`, after: { network: { lines } } };
		} },
		{ id: 'pattern', name: 'Drainage patterns', lesson: 'basins', make(random) {
			const one = anyOf(random, PATTERNS), SAYS = { dendritic: 'The ground is the same all over', trellis: 'The beds are folded or tilted', radial: 'It’s a volcano or a dome', parallel: 'It’s one long, even slope', rectangular: 'The rock has two sets of cracks', deranged: 'Ice left here recently' };
			return { ask: 'What does this pattern of streams tell you?', figure: { pattern: { kind: one[0] } }, choices: words(random, SAYS[one[0]], others(random, PATTERNS, one).map(([id]) => [SAYS[id], { dendritic: 'Then they’d branch like a tree.', trellis: 'Then long streams would run side by side in the soft beds, with short ones joining square on.', radial: 'Then they’d run out from the middle.', parallel: 'Then they’d all run side by side.', rectangular: 'Then they’d turn sharp corners.', deranged: 'Then there’d be lakes everywhere, and streams going nowhere.' }[id]])), worked: { dendritic: 'Like a tree. Nothing steers the streams, so the ground is much the same all over.', trellis: 'Streams follow the soft beds, and cut through the hard ones where they can.', radial: 'Water runs off a high point in every direction.', parallel: 'Every stream takes the same straight way down.', rectangular: 'Water follows cracks, and they cross at about right angles.', deranged: 'There hasn’t been time to sort it out. Most of the Shield looks like this.' }[one[0]] };
		} },
		{ id: 'lift', name: 'Sediment transport', lesson: 'carry', make(random) {
			let grain, speed; do { grain = anyOf(random, GRAINS); speed = anyOf(random, [0.02, 0.05, 0.1, 0.3, 0.5, 1, 1.5, 2.5]); } while (Math.abs(Math.log(speed / Land.lifts(grain[0]))) < 0.25 || Math.abs(Math.log(speed / Land.drops(grain[0]))) < 0.25);
			const fate = Land.fate(grain[0], speed), NAMES = { lifts: 'It gets picked up', carries: 'If it’s already moving, it keeps going', drops: 'It settles' };
			return { ask: `${grain[1]} (${say(grain[0])} mm) is in water going ${speed} m/s. What happens to it?`, choices: words(random, NAMES[fate], others(random, Object.keys(NAMES), fate).map(id => [NAMES[id], id === 'lifts' ? `It would take about ${say(Land.lifts(grain[0]), 2)} m/s to pick it up.` : id === 'drops' ? grain[0] < 0.02 ? 'Mud this fine needs almost still water.' : `It only drops below about ${say(Land.drops(grain[0]), 2)} m/s.` : fate === 'lifts' ? 'It’s fast enough to pick it up from the bed too.' : 'It’s too slow even for that.'])), worked: grain[0] < 0.05 ? `Fine mud sticks together, so it takes about ${say(Land.lifts(grain[0]), 2)} m/s to pick up. Once it’s up, it stays up in almost any current.` : `It takes about ${say(Land.lifts(grain[0]), 2)} m/s to pick it up, and it drops below about ${say(Land.drops(grain[0]), 2)}.` };
		} },
		{ id: 'river', name: 'Channel patterns', lesson: 'rivers', make(random) {
			const one = anyOf(random, RIVERS);
			return { ask: 'What kind of river is this?', figure: { channel: { kind: one[0] } }, choices: words(random, one[1], from(random, RIVERS, one)), worked: { meandering: 'It swings in loops: a cut bank outside, a sandy point bar inside. That’s for gentle slopes and banks of mud.', braided: 'Lots of gravel, a steep slope, and flow that goes up and down, like below a glacier.', straight: 'Rare. Usually it’s following a fault, or people dug it.', delta: 'The channels split and don’t join up again, because the water has reached a lake or the sea.' }[one[0]] };
		} },
		{ id: 'bend', name: 'River bends', lesson: 'rivers', make(random) {
			const [ask, right, wrong, worked] = anyOf(random, [
				['You’re buying a cabin on a bend in a river. Which side is losing ground?', 'The outside of the bend', [['The inside of the bend', 'That side is gaining sand.'], ['Both the same', 'Water swings to the outside.'], ['Neither', 'Bends always move.']], 'Water swings to the outside, runs faster there and cuts the bank. The inside gets a sandy beach.'],
				['You want to find sand beside a winding river. Where do you look?', 'The inside of a bend', [['The outside of a bend', 'That’s the cut bank. It’s steep and wearing away.'], ['The deepest part', 'Fast water sweeps it clean.'], ['Right in the straight part', 'It’s spread thin there. Slow water on the inside piles it up.']], 'It slows down on the inside, and drops its sand there. That’s a point bar.'],
				['Where in a bend is the water deepest?', 'Near the outside bank', [['Near the inside bank', 'It’s shallow there, over the sand.'], ['In the middle', 'It’s off to the outside, where the water’s fastest.'], ['The same all over', 'A bend is lopsided.']], 'The fastest water digs the deepest, and it’s on the outside.'],
				['A river cuts through the neck of a loop in a flood. What’s left behind?', 'An oxbow lake', [['A delta', 'That’s at the end of a river.'], ['A terrace', 'That’s an old floodplain, left high.'], ['A kettle', 'That’s from a buried block of ice.']], 'The old loop gets cut off, and slowly fills with mud.'],
			]);
			return { ask, choices: words(random, right, wrong), worked, after: { channel: { kind: 'meandering' } } };
		} },
		{ id: 'amount', name: 'Discharge', lesson: 'flow', make(random) {
			const wide = between(random, 4, 60, 2), deep = anyOf(random, [0.5, 1, 1.5, 2, 3]), speed = anyOf(random, [0.3, 0.5, 0.8, 1.2, 2]), right = wide * deep * speed;
			return { ask: `A river is ${wide} m wide and ${deep} m deep on average, going ${speed} m/s. How much water passes each second?`, choices: numbers(random, right, [[wide * deep, 'That’s only its area. Times the speed.'], [wide * speed, 'You left out the depth.'], [wide * deep / speed, 'Multiply by the speed. Don’t divide.'], [right * 10, 'Check the decimal.'], [right / 2, 'Width × depth × speed.'], [right * 1.5, 'Width × depth × speed.']], unit('m³')), worked: `${wide} × ${deep} × ${speed} = ${say(right)} m³ a second. A cubic metre is a tonne.` };
		} },
		{ id: 'mover', name: 'Drag and stone size', lesson: 'flow', make(random) {
			const deep = anyOf(random, [0.5, 1, 2, 3]), slope = anyOf(random, [0.0005, 0.001, 0.002, 0.005, 0.01]), drag = 9810 * deep * slope;
			return { ask: `A wide river is ${deep} m deep, and drops ${say(slope * 1000)} m in each km. How hard does it drag on its bed, and about how big a stone can that move? (Water: 9,810 N/m³.)`, choices: numbers(random, drag, [[drag * 10, 'Check the slope: metres down ÷ metres along.'], [drag / 10, 'Check the slope: metres down ÷ metres along.'], [9810 * slope, deep === 1 ? '' : 'You left out the depth.'], [drag / 9.81 * 0.3, 'It’s 9,810 × depth × slope.'], [drag * 3, 'It’s 9,810 × depth × slope.']].filter(([, why]) => why), value => `${say(value)} Pa, about ${say(Land.carries(value), 2)} mm`), worked: `9,810 × ${deep} × ${say(slope)} = ${say(drag)} Pa. A handy rule for gravel is a bit under 1 Pa for each mm, so it can move stones of about ${say(Land.carries(drag), 2)} mm.` };
		} },
		{ id: 'flood', name: 'Flood probability', lesson: 'floods', make(random) {
			const every = anyOf(random, [10, 20, 50, 100, 200]), years = anyOf(random, [5, 10, 25, 30, 50]), right = Land.flood(every, years) * 100;
			return { ask: `What’s the chance of at least one “1-in-${every}-year” flood over ${years} years?`, choices: numbers(random, right, [[Math.min(100, years / every * 100), years / every > 0.25 ? 'You can’t just add them up. Work out the chance of none, then take it from 100%.' : ''], [100 / every, 'That’s for one year.'], [100 - right, 'That’s the chance of none.'], [right / 2, 'Work out the chance of none: (1 − 1/T) to the power of the years.'], [Math.min(99, right * 1.5), 'Work out the chance of none: (1 − 1/T) to the power of the years.']].filter(([, why]) => why), value => `${say(value, 2)}%`), worked: `The chance of none is (1 − 1/${every}) to the power of ${years}, or ${say(100 - right, 2)}%. So the chance of at least one is ${say(right, 2)}%.` };
		} },
		{ id: 'wind', name: 'Wind direction from dunes', lesson: 'wind', make(random) {
			const kind = anyOf(random, ['barchan', 'parabolic']), wind = anyOf(random, [1, -1]), side = wind > 0 ? 'left' : 'right', other = wind > 0 ? 'right' : 'left';
			return { ask: `These dunes are seen from above${kind === 'parabolic' ? ', with grass holding their arms' : ', in a bare desert'}. Where does the wind come from?`, figure: { dune: { kind, wind, names: false } }, choices: words(random, `The ${side}`, mixed(random, [[`The ${other}`, kind === 'barchan' ? 'A barchan’s horns point the way the wind blows, so it comes from the other side.' : 'With plants, the arms get left behind, so they point into the wind.'], ['The top', 'The dunes would open up or down the page.'], ['Every direction', 'Then they’d be stars.']])), worked: kind === 'barchan' ? 'The thin horns move fastest, so they point downwind. The steep side is between them.' : 'Plants hold the arms back while the middle moves on, so the arms point into the wind.', after: { dune: { kind, wind } } };
		} },
		{ id: 'dune', name: 'Dune types', lesson: 'wind', make(random) {
			const one = anyOf(random, DUNES);
			return { ask: 'What kind of dune is this, from above?', figure: { dune: { kind: one[0] } }, choices: words(random, one[1], from(random, DUNES, one)), worked: one[2] };
		} },
		{ id: 'wave', name: 'Waves', lesson: 'coasts', make(random) {
			const seconds = between(random, 4, 14), { long, touches } = Land.wave(seconds), isDeep = random() < 0.5;
			return isDeep ? { ask: `Waves go by every ${seconds} s, out in deep water. They’re ${say(long)} m apart. How deep does the water have to be before they stop touching the bottom?`, choices: numbers(random, touches, [[long, 'They reach down only half as far as they’re long.'], [long / 4, 'It’s half, not a quarter.'], [long * 2, 'It’s half of the length, not double.'], [seconds, 'That’s their timing, in seconds.']], unit('m')), worked: `Half of the length: ${say(touches)} m. In shallower water, they feel the bottom, slow down, and start moving sand.` }
				: { ask: `Waves go by every ${seconds} s, out in deep water. How far apart are they? The length is about 1.56 × seconds².`, choices: numbers(random, long, [[1.56 * seconds, 'You forgot to square the seconds.'], [seconds ** 2, 'Times 1.56.'], [long * 2, '1.56 × seconds × seconds.'], [long / 2, 'That’s how deep they reach.']], unit('m')), worked: `1.56 × ${seconds}² = ${say(long)} m. Slow, long waves come from far-off storms.` };
		} },
		{ id: 'coast', name: 'Coastal landforms', lesson: 'coasts', make(random) {
			const one = anyOf(random, COASTS);
			return { ask: 'Which of these is it?', figure: { coast: { kind: one[0], names: false } }, choices: words(random, one[1], from(random, COASTS, one)), worked: one[2], after: { coast: { kind: one[0] } } };
		} },
		{ id: 'iceform', name: 'Glacial landforms', lesson: 'ice', make(random) {
			const one = anyOf(random, ICE);
			return { ask: one.id === 'esker' ? 'This is seen from above. What is it?' : 'This is seen from the side. What is it?', figure: { ice: { kind: one.id, names: false } }, choices: words(random, one.name, others(random, ICE, one).map(({ name, what }) => [name, `That’s ${small(what)}`])), worked: `${one.name}. ${one.made}` };
		} },
		{ id: 'iceway', name: 'Ice flow direction', lesson: 'ice', make(random) {
			const kind = anyOf(random, ['drumlin', 'sheepback']), flow = anyOf(random, [1, -1]), side = flow > 0 ? 'right' : 'left', other = flow > 0 ? 'left' : 'right';
			return { ask: `This is ${kind === 'drumlin' ? 'a drumlin, a hill of till' : 'a bump of bare bedrock'}, from the side. Which way was the ice going?`, figure: { ice: { kind, flow, names: false } }, choices: words(random, `To the ${side}`, mixed(random, [[`To the ${other}`, kind === 'drumlin' ? 'A drumlin’s steep, blunt end faces the ice, and its tail trails away.' : 'Ice grinds the side it climbs smooth, and breaks blocks off the far side.'], ['Toward you', 'Its shape is stretched from side to side.'], ['Straight down', 'Ice presses down, but it’s the sliding that shapes things.']])), worked: kind === 'drumlin' ? 'The steep end faces where the ice came from.' : 'The smooth side faces where the ice came from. It’s the opposite of a drumlin, so check if it’s rock or till first.', after: { ice: { kind, flow } } };
		} },
		{ id: 'frozen', name: 'Permafrost', lesson: 'frozen', make(random) { const [ask, right, wrong, worked] = anyOf(random, FROZEN); return { ask, choices: words(random, right, wrong), worked }; } },
		{ id: 'bench', name: 'Mesas, cuestas, hogbacks', lesson: 'bench', make(random) {
			const [dip, name] = anyOf(random, [[0, 'Mesa'], [anyOf(random, [8, 12, 20]), 'Cuesta'], [anyOf(random, [50, 60, 75]), 'Hogback']]);
			return { ask: `A hard bed between soft ones ${dip ? `dips ${dip}°` : 'lies flat'}. After it’s worn for a long time, what hill does it make?`, choices: words(random, name, mixed(random, [['Mesa', 'That needs the hard bed to lie flat.'], ['Cuesta', 'That needs a gentle dip, under about 30°.'], ['Hogback', 'That needs a steep dip.'], ['Drumlin', 'Ice makes those, out of till.']].filter(([other]) => other !== name))), worked: { Mesa: 'A flat, hard cap makes a flat top.', Cuesta: 'Gentle on one side, along the bed, and steep on the other.', Hogback: 'Steep on both sides, like the back of a pig.' }[name], after: { bench: { dip } } };
		} },
		{ id: 'shape', name: 'Reading contours', lesson: 'contours', make(random) {
			const one = anyOf(random, SHAPES);
			return { ask: 'What shape is this ground?', figure: { contours: { kind: one[0], cut: false } }, choices: words(random, one[1], from(random, SHAPES, one)), worked: one[2], after: { contours: { kind: one[0] } } };
		} },
		{ id: 'mapslope', name: 'Slope from a map', lesson: 'contours', make(random) {
			const step = anyOf(random, [5, 10, 20]), lines = between(random, 2, 8), along = anyOf(random, [100, 200, 250, 400, 500]), up = step * lines, right = up / along * 100;
			return { ask: `The lines on a map are ${step} m apart in height. Going ${along} m across the ground, you climb ${lines} of them. How steep is it?`, choices: numbers(random, right, [[lines / along * 100, 'Each line is more than 1 m. Times the step.'], [along / up, 'Upside down. It’s up ÷ along.'], [right * 2, 'Up ÷ along × 100.'], [right / 2, 'Up ÷ along × 100.'], [up, up === right ? '' : 'That’s how many metres you went up.']].filter(([, why]) => why), value => `${say(value)}%`), worked: `${lines} × ${step} = ${up} m up, over ${along} m. That’s ${say(right)}%, or ${say(Land.degrees(right))}°.` };
		} },
		{ id: 'made', name: 'Origin of landforms', lesson: 'saskatchewan', make(random) {
			const one = anyOf(random, MADE), WHERE = { spillway: 'the Qu’Appelle Valley, 2 km wide with a small river in it', lakeplain: 'the dead-flat clay around Regina', parabolic: 'the U-shaped dunes of the Great Sand Hills', hummocks: 'the lumpy hills and sloughs of the Missouri Coteau', esker: 'the winding gravel ridges up north', delta: 'the wetlands around Cumberland House', badlands: 'the striped, bare hills of the Big Muddy', slump: 'the bumpy, stepped sides of the Qu’Appelle Valley', drumlin: 'the swarms of egg-shaped hills near Reindeer Lake', sinkhole: 'the round hole of Crater Lake, in the southeast', cuesta: 'the Manitoba Escarpment, steep on the east and gentle on the west', oxbow: 'the horseshoe lakes by the Souris River' };
			return { ask: `What made ${WHERE[one.id]}?`, choices: words(random, one.made, others(random, MADE, one).map(({ name, made }) => [made, `That makes ${/^[aeiou]/i.test(name) ? 'an' : 'a'} ${small(name)}.`.replace('a badlands', 'badlands').replace('a hummocky', 'hummocky')])), worked: `It’s ${one.id === 'badlands' || one.id === 'hummocks' ? '' : /^[aeiou]/i.test(one.name) ? 'an ' : 'a '}${small(one.name)}. ${one.spot}` };
		} },
		// ── The newer ones. bank(id, name in the list, lesson, questions) ──
		bank('ideas', 'History of the subject', 'ideas', [
			['Who showed that a river can’t cut below the sea it runs to?', 'John Wesley Powell', [['Louis Agassiz', 'He argued for the ice age'], ['Robert Horton', 'He counted and ordered streams'], ['William Morris Davis', 'He described a cycle of erosion']], 'He called it base level, after running the Colorado River.'],
			['What did Gilbert mean by balance in a landscape?', 'Form adjusts until work is spread evenly', [['Hills are equally spaced', 'They seldom are'], ['Nothing ever moves', 'Everything moves, but the shape can hold'], ['Every river is the same size', 'They vary hugely']], 'Steep, weak places wear faster until they match the rest.'],
			['Which question is about process, not history?', 'How fast does this slope creep today?', [['When did the ice leave?', 'That’s what happened, and when'], ['Which terrace is oldest?', 'That’s about order'], ['Was this once a lake?', 'That’s about the past']], 'Process studies measure what’s happening now.'],
			['What did Leopold and others find about river size?', 'Width, depth and speed all grow with flow in a regular way', [['Big rivers are always slow', 'They’re about as fast on average'], ['Width doesn’t depend on flow', 'It’s the one that grows fastest'], ['Every river has its own rule', 'The same pattern fits most of them']], 'It’s called hydraulic geometry.'],
		]),
		{ id: 'lifting', name: 'Rebound after erosion', lesson: 'lifting', make(random) {
			const worn = anyOf(random, [300, 600, 900, 1200, 1800, 2400, 3000]), right = worn - Sums.buoyed(worn);
			return { ask: `Erosion takes ${whole(worn)} m of rock off a wide region. The crust is 2.75 t/m³ and the mantle is 3.3. How much lower does the land end up?`, choices: numbers(random, right, [[worn, 'That’s with no rebound.'], [worn - right, 'That’s how much comes back up.'], [worn * 0.5, 'More than half comes back up. Use the densities.'], [right / 2, 'It’s worn × (1 − 2.75 ÷ 3.3).'], [right * 1.8, 'It’s worn × (1 − 2.75 ÷ 3.3).']], value => `${whole(value)} m`), worked: `${whole(worn)} × 2.75 ÷ 3.3 = ${whole(worn - right)} m comes back up. So it’s ${whole(right)} m lower: about a sixth.` };
		} },
		bank('events', 'Magnitude and frequency', 'events', [
			['Which flow usually shapes a river’s channel the most?', 'One that just fills the banks', [['The lowest flow of the year', 'It can hardly move anything'], ['The biggest flood in 500 years', 'It’s strong, but too rare in most rivers'], ['The average flow', 'It’s usually too weak to move the bed much']], 'It comes every year or two.'],
			['Where do rare, huge events matter most?', 'Where it takes a lot to get anything moving', [['Where the bed is fine sand', 'Ordinary flows move that'], ['Where rain is steady all year', 'There, common events do the work'], ['Where nothing ever changes', 'Then no event matters']], 'Boulders, bedrock and dry slopes wait for the big day.'],
			['You measure erosion for five dry years. What’s the risk?', 'You miss the rare storm that does most of the work', [['Five years is always too long', 'Longer is better'], ['Dry years have the most erosion', 'Usually the least'], ['There’s none', 'Short records often mislead']], 'Compare with lake mud or isotopes, which average over centuries.'],
			['Event A does 10 units of work, 50 times a century. Event B does 200, twice. Which does more?', 'A', [['B', 'B does 400. A does 500'], ['They’re equal', 'It’s 500 against 400'], ['You need the dates', 'You only need size times how often']], '10 × 50 = 500, and 200 × 2 = 400.'],
		]),
		bank('thresholds', 'Balance and thresholds', 'thresholds', [
			['A hole forms in a riverbed. Water slows there and drops sand. What is this?', 'Negative feedback', [['Positive feedback', 'That would make the hole grow'], ['A threshold', 'No limit was passed'], ['A relict', 'It’s happening now']], 'The change works against itself, so the bed evens out.'],
			['Which is positive feedback?', 'A bare patch on a dune lets wind in, which makes it bigger', [['A steep bank slumps and gets gentler', 'That settles it down'], ['A wide river drops sand and narrows', 'That works against the change'], ['A thick soil slows weathering', 'That limits itself']], 'It feeds itself until something else stops it.'],
			['A slope fails in a storm no bigger than dozens before. Why?', 'It had been weakening, and reached its limit', [['The storm was secretly bigger', 'It was measured, and it wasn’t'], ['Slopes fail at random', 'There’s a cause, but it was slow'], ['Rain gets heavier with age', 'Rain hasn’t changed. The slope has']], 'The trigger was small, because the limit was near.'],
			['A river’s shape stays the same for 300 years while gravel keeps moving through. What is it in?', 'Equilibrium', [['Old age', 'That’s from Davis’s cycle, and it isn’t this'], ['A frozen state', 'It’s busy the whole time'], ['A surge', 'That’s a burst of change']], 'What comes in matches what goes out.'],
		]),
		bank('climates', 'Climate and landforms', 'climates', [
			['Why can half-dry land lose more soil than wet forest?', 'It gets rain, but too few plants to hold the soil', [['It gets more rain', 'It gets less'], ['It’s always steeper', 'Slope doesn’t depend on climate'], ['Its rock is softer', 'Not because of climate']], 'Cover counts for more than total rain.'],
			['Deep red soil over rotted rock, tens of metres down. Which climate?', 'Hot and wet', [['Cold and dry', 'Chemistry nearly stops there'], ['Under a glacier', 'Ice scrapes soil away'], ['Hot and dry', 'There’s too little water']], 'Heat and water speed up chemical weathering.'],
			['Most hills on the Prairies were shaped by what?', 'A climate that’s gone', [['Today’s rain', 'It has only added gullies and wash'], ['Today’s wind', 'It works in the sand hills, but not on most hills'], ['Earthquakes', 'They’re rare and small here']], 'Ice and meltwater did it.'],
			['The same granite is smooth and round in one place, and sharp and blocky in another. What likely differs?', 'The climate', [['The minerals', 'It’s the same granite'], ['Its age', 'That wouldn’t change the shape by itself'], ['Its colour', 'It has no effect worth speaking of']], 'Chemical weathering rounds, and frost splits.'],
		]),
		bank('regolith', 'Regolith and its origin', 'regolith', [
			['Unsorted, angular stones in soil at the foot of a slope. What is it?', 'Colluvium', [['Alluvium', 'Rivers sort and round stones'], ['Saprolite', 'That hasn’t moved'], ['Loess', 'That’s silt, with no stones']], 'Gravity and slope wash brought it down.'],
			['Which sample tells you most about the rock right under it?', 'Residual soil', [['Lake clay', 'It settled from far away'], ['Dune sand', 'Wind brought it'], ['River gravel', 'It’s from all over the basin']], 'It formed in place.'],
			['Why does soil get made more slowly under thick soil?', 'Water, roots and frost can’t reach the rock as well', [['Rock gets harder with depth', 'That isn’t the main reason'], ['Thick soil is older, so it stops', 'Age isn’t what slows it'], ['Gravity is weaker', 'It’s the same']], 'So soil depth tends to settle down.'],
			['Which of these can be an ore?', 'Laterite', [['Loess', 'It’s fine soil, and not ore'], ['Colluvium', 'Usually not by itself'], ['Lake clay', 'Good for bricks at best']], 'Bauxite, nickel and iron are mined from it.'],
		]),
		bank('soils', 'Soils', 'soils', [
			['Which horizon has the most rotted plants in it?', 'A', [['B', 'It gathers clay, iron or lime'], ['C', 'It’s nearly unchanged'], ['Bedrock', 'That’s below the soil']], 'It’s at the top, where roots and leaves are.'],
			['An ash-white sand layer sits over a rusty one, under pines. What soil is it?', 'Podzol', [['Chernozem', 'That’s dark and grassy'], ['Cryosol', 'That has permafrost'], ['Solonetz', 'That has a hard, salty clay layer']], 'Acid water strips iron from the pale layer and drops it below.'],
			['What’s the main soil of the prairie grassland?', 'Chernozem', [['Podzol', 'That’s for acid, sandy forest'], ['Luvisol', 'That’s under aspen and spruce'], ['Oxisol', 'That’s tropical']], 'Brown, dark brown or black, from dry to moist.'],
			['A dark, buried soil lies between two layers of dune sand. What does it mean?', 'The dunes stood still long enough for grass to grow', [['A flood came through', 'It would leave silt, not a rooted soil'], ['The sand changed colour with age', 'It holds roots and plant matter'], ['There was a fire', 'That leaves a thin black line, not a soil']], 'And its charcoal or grains can date it.'],
		]),
		bank('catenas', 'Soils and slope position', 'catenas', [
			['Where on a slope is soil usually thickest?', 'At the foot', [['On the shoulder', 'It’s worn thin there'], ['On the crest', 'It’s dry, and loses soil'], ['It’s even all along', 'Creep and wash move it down']], 'Soil from above collects there.'],
			['Which part of a slope gathers water?', 'A hollow that curves inward', [['A nose that curves outward', 'It spreads water'], ['The crest', 'Water leaves it both ways'], ['A straight, even slope', 'It passes water along']], 'That’s also where debris flows start.'],
			['White crust and few plants at the foot of a prairie slope. What’s likely?', 'Salts left as groundwater evaporates', [['Ash from a volcano', 'It wouldn’t sit only at the foot'], ['Frost', 'It’s there in summer as well'], ['Lime from the plough', 'That shows on knolls instead']], 'Water seeps out there and leaves its salt.'],
			['What stays the same along a catena?', 'Climate and parent material', [['Water', 'It’s what changes most'], ['Soil depth', 'It gets thicker downhill'], ['Colour', 'It gets darker, then greyer']], 'So the differences come from the slope itself.'],
		]),
		{ id: 'washing', name: 'Soil loss', lesson: 'washing', make(random) {
			const rain = anyOf(random, [250, 300, 400]), soil = anyOf(random, [0.03, 0.04, 0.05]), shape = anyOf(random, [0.5, 1, 1.5, 2]), [name, cover] = anyOf(random, [['bare soil', 1], ['ploughed grain', 0.35], ['no-till grain', 0.1], ['pasture', 0.04]]), right = rain * soil * shape * cover;
			return { ask: `A field has rain (R) of ${rain}, soil (K) of ${soil}, slope (LS) of ${shape}, and is under ${name} (C = ${cover}). There’s no other protection. How much soil does it lose in a year?`, choices: numbers(random, right, [[rain * soil * shape, cover === 1 ? '' : 'You left out the cover.'], [rain * soil * cover, shape === 1 ? '' : 'You left out the slope.'], [right * 10, 'Check the decimal.'], [right / 10, 'Check the decimal.'], [right * 2, 'R × K × LS × C.'], [right / 2, 'R × K × LS × C.']].filter(([, why]) => why), value => `${say(value, 2)} t/ha`), worked: `${rain} × ${soil} × ${shape} × ${cover} = ${say(right, 2)} tonnes from each hectare. That’s ${say(right / 13, 2)} mm of soil.` };
		} },
		bank('hillslopes', 'Hillslope form', 'hillslopes', [
			['Why are soil-covered hilltops rounded?', 'Creep needs a steeper slope to pass on more soil', [['Rain falls harder on top', 'It falls about the same'], ['Ice polished them', 'They’re round where ice never was'], ['Wind blows them round', 'It has little to do with it']], 'Each step down has to carry its own soil and all of that from above.'],
			['What tends to make the foot of a hill hollow?', 'Flowing water that gathers strength', [['Falling rocks', 'They pile up, and don’t hollow'], ['Frost heave', 'It lifts soil, mostly'], ['Tree roots', 'They hold soil in place']], 'With more water, it can carry its load on a gentler slope.'],
			['A sharp-edged step in loose gravel is probably what?', 'Young', [['Very old', 'Loose edges round off within thousands of years'], ['Made of granite', 'It’s loose gravel'], ['A river’s source', 'Its edge tells you age, not that']], 'Creep blunts edges fast at first.'],
			['What sets the shape of a bare rock face?', 'Cracks and rock strength', [['Soil creep', 'There’s no soil on it'], ['Its height above the sea', 'Not directly'], ['The grass on it', 'It’s bare']], 'Look at the joints and beds first.'],
		]),
		bank('debris', 'Debris flows', 'debris', [
			['Which three does a debris flow need?', 'Steep channel, loose material, sudden water', [['Flat land, clay and wind', 'It needs a steep slope'], ['A quake, lava and snow', 'They can help, but aren’t needed'], ['A lake, a dam and rain', 'Not usually']], 'Take away any one and it won’t start.'],
			['Why are burned slopes dangerous for a few years?', 'Bare ground sheds water, so less rain is enough', [['Ash makes the slope steeper', 'It barely changes the slope'], ['Burned trees fall in the creek', 'Some do, but that isn’t the main thing'], ['Heat dries out the creek', 'The creek fills again with the first storm']], 'Roots also rot, so slopes can weaken again years later.'],
			['Which clue on a fan points to debris flows, not floods?', 'Boulders as big as cars, sitting on mud', [['Rounded, sorted gravel', 'That’s from streams'], ['Ripples in sand', 'So are those'], ['A layer of peat', 'That took quiet ground']], 'Only a thick slurry can carry them.'],
			['Where do debris flows usually stop?', 'Where the channel opens onto gentler ground', [['At the top of the slope', 'That’s where they start'], ['Only at the sea', 'Few get that far'], ['Halfway down, on the steepest part', 'They speed up there']], 'It thins out, drains and sets. That’s the fan.'],
		]),
		bank('rockfalls', 'Rockfall and rock slides', 'rockfalls', [
			['Two cracks cross, and their line points out of a rock face. What could happen?', 'A wedge slides out', [['It topples', 'That needs steep cracks dipping into the slope'], ['Nothing at all', 'If it’s steep enough, it goes'], ['It turns to clay', 'Not in time to matter']], 'Plot them on a stereonet to check.'],
			['A cliff is 50 m high. With a 30° reach line, how far out could rocks roll on flat ground?', 'About 87 m', [['About 29 m', 'You multiplied by tan. Divide'], ['About 50 m', 'That’s for 45°'], ['About 100 m', 'You divided by sin. It’s height ÷ tan']], '50 ÷ tan 30° = 87 m.'],
			['What’s odd about very large rock avalanches?', 'They run much farther than friction should allow', [['They fall uphill', 'They can run up the far side, but not from rest'], ['They’re always slow', 'They can pass 200 km/h'], ['They stay in one piece', 'They shatter']], 'The larger they are, the farther they go for their height.'],
			['When are rockfalls most common on many Canadian highways?', 'In freeze and thaw, and in heavy rain', [['In mid-winter deep cold', 'Ice holds rock in place then'], ['On calm, dry summer days', 'They happen, but less often'], ['At high tide', 'Highways seldom depend on that']], 'Water gets into cracks, then pushes.'],
		]),
		bank('quickclay', 'Sensitive clay', 'quickclay', [
			['Where in Canada is Leda clay?', 'The St. Lawrence and Ottawa valleys', [['The Regina Plain', 'That’s lake clay, never salty'], ['The Rockies', 'No sea was there at the time'], ['The Athabasca Basin', 'That’s sandstone']], 'It settled in the Champlain Sea.'],
			['What removes the salt from the clay?', 'Fresh groundwater seeping through', [['Sunlight', 'It can’t reach'], ['Frost', 'It works only near the top'], ['Farm ploughs', 'They only touch the top']], 'It takes thousands of years.'],
			['How can a small bank slip destroy a whole field?', 'Each slice that flows away leaves a new, unsupported face', [['The whole field was already sliding', 'It stood still until the bank went'], ['The river suddenly doubles in size', 'It needn’t change'], ['Its weight breaks the bedrock', 'The rock below isn’t part of it']], 'It eats back until it meets firmer ground.'],
			['What shape are old quick clay scars?', 'Bowls with a narrow mouth at the river', [['Long, straight trenches', 'Those are more like spillways'], ['Perfect cones', 'Those are fans or cinder cones'], ['Rows of small steps', 'That’s ordinary slumping']], 'The liquid clay drained through the gap.'],
		]),
		bank('triggers', 'Triggers and fixes', 'triggers', [
			['Why do reservoir banks slide when water drops fast?', 'Water left in the bank still pushes, with nothing outside to push back', [['The bank gets heavier', 'It only gets lighter as it drains'], ['The water was glue', 'It wasn’t sticking anything'], ['The bank freezes', 'It happens in summer too']], 'It’s called rapid drawdown.'],
			['Which usually helps most with a slow, wet slide?', 'Draining it', [['Cutting its foot', 'That takes away its support'], ['Loading its top', 'That pushes it along'], ['Watering the grass', 'That adds to the problem']], 'Less water pressure means more friction.'],
			['A slope starts to move faster each day. What should you do?', 'Get people away', [['Wait for it to stop', 'Speeding up often means it’s about to fail'], ['Dig at its foot', 'That removes its support'], ['Measure once a year', 'It could be gone within days']], 'That’s what saved people at Blatten in 2025.'],
			['Where should rock be added to steady a slump?', 'At its foot', [['At its top', 'That adds to the push'], ['Spread over all of it', 'Some of that pushes too'], ['Beside it', 'It wouldn’t hold anything']], 'Weight there resists the turning.'],
		]),
		{ id: 'runoff', name: 'Storm peak flow', lesson: 'runoff', make(random) {
			const { name, share } = anyOf(random, Sums.LANDS), rain = anyOf(random, [20, 30, 40, 60]), area = anyOf(random, [18, 36, 72, 90, 120]), right = Sums.peak({ share, rain, area });
			return { ask: `A storm brings ${rain} mm an hour to a basin of ${area} hectares. The land is “${small(name)}”, so ${say(share * 100)}% runs off. What’s the peak flow? (Share × mm/h × ha ÷ 360.)`, choices: numbers(random, right, [[right / share, 'You left out the share that runs off.'], [right * 10, 'Check the decimal.'], [share * rain * area, 'Divide by 360 to get m³ a second.'], [right / 2, 'Share × mm/h × ha ÷ 360.'], [rain * area * (1 - share) / 360, 'That’s what soaks in.']], unit('m³/s')), worked: `${share} × ${rain} × ${area} ÷ 360 = ${say(right)} m³ a second.` };
		} },
		bank('meanders', 'Meanders and river size', 'meanders', [
			['A river is 100 m wide. About how long are its bends?', 'About 1,200 m', [['About 100 m', 'They’re 10 to 14 times its width'], ['About 12,000 m', 'That’s ten times too long'], ['About 300 m', 'Too short. Think 10 to 14 widths']], '10 to 14 times the width.'],
			['Going downstream, which grows fastest as flow increases?', 'Width', [['Speed', 'It grows only a little'], ['Depth', 'It grows, but less than width'], ['Slope', 'It gets smaller']], 'Width goes up with about the square root of flow.'],
			['Old bends are twice as long as today’s. How did the old flow compare?', 'About four times as much', [['About the same', 'Bigger bends need more water'], ['About half', 'That would make them smaller'], ['Exactly twice', 'Length goes with the root of flow, so square it']], '2² = 4.'],
			['A farmer clears the trees off a river’s outside bank. What’s likely?', 'The bank wears back much faster', [['The river stops moving', 'Roots were holding the bank'], ['The bend straightens at once', 'It would grow, not vanish'], ['Nothing', 'Roots matter a lot in soft banks']], 'Willows are often planted to undo this.'],
		]),
		bank('profiles', 'Long profiles', 'profiles', [
			['What shape is a settled river’s long profile?', 'Hollow: steep at the top, gentle at the mouth', [['A straight line', 'Flow grows downstream, so less slope is needed'], ['Rounded, like a hill', 'That’s a sign of recent uplift'], ['Flat all the way', 'Then it couldn’t flow']], 'More water can do the same work on less slope.'],
			['Sea level drops. Where does the river cut down first?', 'At its mouth', [['At its source', 'The change has to travel there'], ['Everywhere at once', 'It moves upstream over time'], ['Nowhere', 'It has farther to fall now']], 'Then the step works its way inland.'],
			['A waterfall has stayed in one place for ages. What holds it there?', 'Hard rock, or a fault that keeps moving', [['A drop in the sea', 'That makes a step that moves'], ['Low flow', 'It wouldn’t stay sharp'], ['Its height', 'Height alone doesn’t fix it']], 'Check the geology before you call it a knickpoint.'],
			['Below a knickpoint, terraces stand high above the river. Above it, there are none. Why?', 'The river has cut down below, but the change hasn’t reached above', [['Rock is softer above', 'Then it would cut faster there'], ['Terraces only form near the sea', 'They form anywhere a river cuts'], ['Ice removed them above', 'Possible, but this fits without it']], 'It’s a frontier between old and new.'],
		]),
		{ id: 'terraces', name: 'Terraces', lesson: 'terraces', make(random) {
			if (random() < 0.5) return asked(random, [
				['Three terraces step up from a river. Which is usually the oldest?', 'The highest', [['The lowest', 'It’s the last floodplain the river left'], ['The middle one', 'They get older upward'], ['They’re all the same age', 'Each marks its own pause']], 'The river has only cut down since.'],
				['What’s a terrace made of, before it was a terrace?', 'A floodplain', [['A beach', 'That’s a different kind of step'], ['A landslide', 'Slides can look like steps, but they tip back'], ['A dune', 'Dunes aren’t flat']], 'Look for rounded river gravel under it.'],
				['Terraces match in height on both sides of a valley. What does that suggest?', 'The river paused, then cut again', [['It never stopped cutting', 'Then they’d be at different heights'], ['A fault runs through it', 'That would offset one side'], ['The valley is a graben', 'Not from terraces alone']], 'They’re called paired terraces.'],
				['Why do prairie towns often stand on terraces?', 'They’re level, dry and near water', [['They’re safe from tornadoes', 'Nowhere is'], ['They’re close to bedrock', 'Often it’s far below'], ['They flood each spring', 'They’re above the floods']], 'And they have gravel for building.'],
			]);
			const high = anyOf(random, [6, 12, 20, 45, 80]), age = anyOf(random, [5, 8, 10, 12, 20, 40]), right = high / age;
			return { ask: `A terrace stands ${high} m above a river, and its gravel is ${age},000 years old. How fast has the river cut down, on average?`, choices: numbers(random, right, [[age / high, 'Upside down. It’s height ÷ time.'], [right * 10, 'Check the units: 1 m in 1,000 years is 1 mm a year.'], [right / 10, 'Check the units: 1 m in 1,000 years is 1 mm a year.'], [right * 2, 'Height ÷ time.'], [right / 2, 'Height ÷ time.']], unit('mm a year')), worked: `${high} m in ${age},000 years is ${say(right)} m in each 1,000, or ${say(right)} mm a year.` };
		} },
		bank('fans', 'Fans and deltas', 'fans', [
			['Which delta shape do strong waves make?', 'A smooth front lined with beaches', [['Long fingers out to sea', 'That’s when the river wins'], ['Long sand bars in line with the flow', 'That’s for strong tides'], ['A steep cone of boulders', 'That’s a debris-flow fan']], 'Waves spread the sand sideways, as on the Nile.'],
			['What makes a channel on a fan jump?', 'It fills until it’s higher than the ground beside it', [['A change in rock type', 'A fan is loose gravel all through'], ['Its banks harden', 'That would hold it in place'], ['Its water dries up', 'It jumps when there’s plenty']], 'It’s called avulsion.'],
			['Gravel beds slope at 30° above an old lake plain. What are they?', 'The front of a Gilbert delta', [['A folded limestone', 'It’s loose gravel, laid down that way'], ['A fault scarp', 'Those cut beds, and don’t lay them'], ['A river terrace', 'Its gravel lies nearly flat']], 'The top of the slope marks the old water level.'],
			['A delta’s river gets dammed. What happens at the coast?', 'It shrinks', [['It grows faster', 'Its sand is stuck behind the dam'], ['Nothing', 'It depends on new sediment to keep up'], ['It rises out of the sea', 'Deltas sink under their own weight']], 'The Nile’s has been wearing back since the dams at Aswan.'],
		]),
		bank('jams', 'River ice', 'jams', [
			['Why can an ice jam flood a town at only moderate flow?', 'The ice blocks the channel, so water backs up', [['Ice makes extra water', 'It only blocks it'], ['Cold water takes up more room', 'By a tiny amount'], ['Ice is heavier than water', 'It floats']], 'Level and flow are different things.'],
			['Which river is known for break-up jams, at Fort McMurray?', 'The Athabasca', [['The Fraser', 'It has a different flood season'], ['The Qu’Appelle', 'It isn’t there'], ['The St. John', 'It jams as well, but in New Brunswick']], 'It flows north, and jammed badly in 2020.'],
			['Trees along a bank have scars and missing bark up to 4 m. What did it?', 'Moving ice at break-up', [['A forest fire', 'It would leave char, and no even level'], ['Lightning', 'It wouldn’t follow one level'], ['Wind', 'It breaks tops and branches']], 'The top of the scars shows how high ice has reached.'],
			['Groundwater seeps onto a road all winter and freezes in layers. What’s this?', 'Overflow ice', [['A break-up jam', 'That’s in a river, in spring'], ['Permafrost', 'That’s frozen ground'], ['A glacier', 'That starts as snow']], 'It’s also called aufeis or icing.'],
		]),
		bank('dams', 'Dams and altered rivers', 'dams', [
			['What’s “hungry water”?', 'Clear water with spare power to carry sediment', [['Water with little oxygen', 'That affects fish, but isn’t this'], ['Water full of mud', 'That’s the opposite'], ['Very cold water', 'Cold isn’t the point']], 'It cuts the bed below a dam.'],
			['What often happens to sandbars far below a dam?', 'Trees take them over', [['They turn to rock', 'Not in our time'], ['They double each year', 'There’s less sand coming'], ['They move upstream', 'Sand goes down']], 'There are no big floods left to clear them.'],
			['A winding creek is straightened. What follows?', 'It cuts down, and the cut spreads upstream', [['It fills with gravel at once', 'It’s now too strong for that'], ['It slows', 'A shorter path is steeper'], ['Nothing changes', 'Slope has gone up']], 'Banks then get tall and fall in.'],
			['What did the Elwha River do after its dams came out?', 'It rebuilt its delta within a few years', [['It dried up', 'It flows freely now'], ['It stayed the same for decades', 'Change was quick'], ['It cut a canyon in granite', 'It moved the stored sand and gravel']], 'Salmon came back as well.'],
		]),
		bank('prairie', 'Prairie drainage', 'prairie', [
			['What’s a non-contributing area?', 'Land that doesn’t drain to the river in most years', [['Land with no rain', 'It has rain and snow'], ['Land with no farms', 'Much of it is farmed'], ['Land below sea level', 'Not on the Prairies']], 'Its water sits in sloughs.'],
			['Why do prairie lakes with no outlet turn salty?', 'Water evaporates and leaves its salts', [['They touch the sea', 'They’re far from it'], ['Road salt', 'It adds a little, but they were salty long before'], ['Salt rock at the surface', 'It’s deep below, and most of this salt comes from soil']], 'Every stream brings a bit more.'],
			['In which year would draining sloughs matter most to a flood?', 'A wet one, when others are already full', [['A drought', 'There’s little water to drain'], ['It never matters', 'Water arrives sooner and in larger amounts'], ['Only in winter', 'It’s frozen']], 'Stored water that used to stay gets sent on.'],
			['A valley 2 km wide has a creek 10 m wide. What’s the creek called?', 'Underfit', [['Braided', 'That’s about many channels'], ['Antecedent', 'That’s older than the hills it crosses'], ['Radial', 'That’s a pattern of streams']], 'Something bigger cut the valley.'],
		]),
		bank('dunesawake', 'Dune activity', 'dunesawake', [
			['What holds most prairie dunes still?', 'Plants', [['Ice', 'It’s gone each summer'], ['Clay', 'There’s hardly any in dune sand'], ['Their weight', 'Bare dunes weigh as much, and move']], 'Grass, creeping juniper and chokecherry.'],
			['It’s windy enough 30% of the time, and rain meets 0.2 of the demand. What’s the mobility index?', '150', [['6', 'Divide, don’t multiply'], ['0.0067', 'Upside down'], ['30', 'That’s only the wind']], '30 ÷ 0.2 = 150: mostly on the move.'],
			['When were the Great Sand Hills last widely active?', 'From about 1800, for some 80 years', [['Only during the ice age', 'The dates are much younger'], ['In the 1980s', 'They were settling by then'], ['Never', 'Their shapes show they moved']], 'Dating by light found it, and tree rings show a drought.'],
			['Why is it a mistake to judge dunes by this year’s weather?', 'They take decades to settle after they wake', [['Sand never moves in rain', 'That’s about a day, not decades'], ['Weather never affects them', 'It does, with a delay'], ['They ignore plants', 'Plants are what stop them']], 'What you see may be from an old drought.'],
		]),
		bank('dust', 'Loess and dust', 'dust', [
			['How does loess change away from its source?', 'It gets thinner and finer', [['It gets thicker and coarser', 'Coarse grains drop first'], ['It turns to sand', 'It never picks that up'], ['It doesn’t', 'It’s one of the best clues to the wind']], 'So a thickness map shows the wind.'],
			['A soft yellow bank stands straight up, with no layers or stones. What is it?', 'Loess', [['Till', 'That has stones'], ['Lake clay', 'That has fine layers'], ['Dune sand', 'It can’t stand upright']], 'It’s wind-blown silt.'],
			['What’s the danger in building on dry loess?', 'It can collapse when it gets wet', [['It explodes', 'It doesn’t'], ['It’s too hard to dig', 'It’s easy to dig'], ['It’s radioactive', 'No more than other soil']], 'Water weakens the links between grains.'],
			['Where did most of the thick loess of the U.S. Midwest come from?', 'Bare floodplains of meltwater rivers', [['Volcanoes', 'That would be ash'], ['The sea floor', 'It’s far from there'], ['The Sahara', 'Dust reaches Florida, but not in such amounts']], 'Ice ground the silt, rivers spread it, and wind lifted it.'],
		]),
		bank('deserts', 'Desert landforms', 'deserts', [
			['About how much of the world’s desert is covered in sand?', 'A fifth', [['Nearly all', 'Most is rock and gravel'], ['Four fifths', 'That’s the part that isn’t sand'], ['None', 'There are great sand seas']], 'Films show the sandy part.'],
			['A sheet of stones, one layer deep, lies over fine soil. What is it?', 'Desert pavement', [['A road', 'Though it looks like one'], ['Till', 'Stones would be mixed all through'], ['A playa', 'That’s flat clay and salt']], 'Dust works in under the stones and lifts them.'],
			['Which one is made by blowing sand?', 'Ventifact', [['Pediment', 'Water and weathering cut it'], ['Playa', 'It’s left by water drying'], ['Alluvial fan', 'Rivers build it']], 'A stone with flat, polished faces.'],
			['Why camp outside a dry wash, under a clear sky?', 'A storm far upstream can flood it', [['Sand is too soft', 'It’s comfortable, which is the trap'], ['It’s colder', 'A little, but that isn’t the danger'], ['Rocks fall in', 'They can, but floods kill more']], 'The water can arrive as a wall.'],
		]),
		bank('beaches', 'Beaches', 'beaches', [
			['Which beach is steepest?', 'One of cobbles', [['One of fine sand', 'It packs hard, and backwash flattens it'], ['One of mud', 'Mud flats are nearly level'], ['They’re all alike', 'Grain size makes a big difference']], 'Water sinks between big stones, so it can’t drag them back.'],
			['Where does beach sand go in a storm?', 'To bars just offshore', [['Up into the dunes', 'Some gets washed over, but most goes out'], ['Down to the deep sea', 'A little, in the biggest storms'], ['It dissolves', 'Quartz barely does']], 'Calm waves bring it back.'],
			['You compare beach photos from January and July and see “erosion”. What’s wrong?', 'Beaches are thinner in the stormy season', [['Nothing', 'Seasons alone can do that'], ['Photos can’t show beaches', 'They’re very useful'], ['Sand shrinks in the cold', 'It doesn’t']], 'Compare the same month, years apart.'],
			['What’s the flat step at the top of a beach?', 'A berm', [['A groyne', 'That’s a wall people build'], ['A tombolo', 'That joins an island to the shore'], ['A thalweg', 'That’s in a river']], 'Gentle waves build it up.'],
		]),
		bank('drift', 'Longshore drift', 'drift', [
			['Waves meet a beach at an angle. What does the sand do?', 'It moves along the shore', [['It stays put', 'Only if waves come straight on'], ['It goes straight out', 'Mainly in storms'], ['It goes inland', 'Only what wind picks up']], 'Up at an angle, straight back down, over and over.'],
			['A jetty goes in. What happens on the side past it?', 'The beach shrinks', [['The beach grows', 'That’s on the side sand comes from'], ['Nothing', 'Its supply has been cut'], ['The sea gets deeper everywhere', 'Only close by']], 'It keeps losing sand, and none arrives.'],
			['More sand leaves a stretch of beach than comes in. What is this?', 'A sediment budget in the red', [['A spring tide', 'That’s about water level'], ['A normal season', 'Seasons even out over a year'], ['Rebound', 'That’s land rising']], 'The shore has to move back.'],
			['What’s a drawback of a sea wall?', 'The beach in front of it tends to disappear', [['It makes the sea rise', 'It doesn’t'], ['It makes sand', 'It cuts sand off'], ['It works only at low tide', 'It works at high tide too']], 'Waves bounce off it, and the shore can’t move back.'],
		]),
		bank('marshes', 'Tides and marshes', 'marshes', [
			['What decides which plants grow where in a salt marsh?', 'How often the tide covers them', [['The colour of the mud', 'It’s a result, not a cause'], ['Distance from a road', 'Not naturally'], ['Wave height', 'Marshes are sheltered']], 'A few centimetres of height makes a new zone.'],
			['Sea level rises 3 mm a year, and a marsh builds up 5 mm. What happens?', 'It keeps up', [['It drowns', 'It’s rising faster than the sea'], ['It dries into forest at once', 'It would take a long time'], ['It floats', 'It’s rooted in mud']], 'It would drown if the sea rose faster than 5.'],
			['A dyke stands right behind a marsh, and the sea is rising. What’s the risk?', 'The marsh is squeezed out', [['It spreads inland', 'The dyke is in the way'], ['It gets bigger', 'It loses its seaward edge and can’t move'], ['Nothing', 'It needs somewhere to go']], 'It’s called coastal squeeze.'],
			['Which coast has the highest tides?', 'The Bay of Fundy', [['Lake Superior', 'Lakes have almost none'], ['The Mediterranean', 'Its tides are tiny'], ['The Gulf of Mexico', 'Under a metre, mostly']], 'Up to about 16 m at its head.'],
		]),
		{ id: 'sealevel', name: 'Rising and falling coasts', lesson: 'sealevel', make(random) {
			if (random() < 0.5) return asked(random, [
				['A long bay has many branching arms, like a river system. What made it?', 'The sea flooded river valleys', [['A meteorite', 'That would be round'], ['Waves cut it', 'Waves smooth a coast'], ['Lava flowed', 'It would build out, not in']], 'It’s a drowned valley, or ria.'],
				['Flat benches climb a hillside by the sea, with beach pebbles on them. What happened?', 'The land rose, a bit at a time', [['The sea dug them from above', 'Each was once at the shore'], ['A river left them', 'The pebbles are from a beach'], ['Tides reached that high', 'Not by tens of metres']], 'Marine terraces, on active coasts.'],
				['How much lower was the sea 20,000 years ago?', 'About 120 to 130 m', [['About 12 m', 'Ten times more'], ['About 1,200 m', 'Ten times less'], ['It was higher', 'So much water was locked up in ice']], 'You could walk from Siberia to Alaska.'],
				['The world’s sea rises 3 mm a year, but it’s falling at Churchill, Manitoba. How?', 'The land there is rising faster', [['Hudson Bay leaks', 'It’s joined to the ocean'], ['The gauge is broken', 'Beaches show it as well'], ['It rains less there', 'That doesn’t change the sea']], 'It’s still rebounding from the ice, by about 10 mm a year.'],
			]);
			const rise = anyOf(random, [0.2, 0.3, 0.5, 1]), wide = anyOf(random, [300, 480, 600, 900, 1200]), right = Sums.retreat(rise, wide, 10);
			return { ask: `The sea rises ${rise} m. Waves work the sand out to ${wide} m from shore, where it’s 10 m deep, and the beach stands 2 m above the sea. By Bruun’s rule, how far does the shore move back? (Rise × width ÷ total height.)`, choices: numbers(random, right, [[rise * wide / 10, 'Total height is depth plus the 2 m of beach.'], [rise * wide, 'Divide by the total height, 12 m.'], [rise * 12, 'You left out the width.'], [right / 2, 'Rise × width ÷ 12.'], [right * 1.6, 'Rise × width ÷ 12.']], unit('m')), worked: `${rise} × ${wide} ÷ (10 + 2) = ${say(right)} m. It’s a first guess only.` };
		} },
		bank('lakeshores', 'Lakes and reservoirs', 'lakeshores', [
			['What’s fetch?', 'The open water that wind blows across', [['The height of a wave', 'That depends on fetch'], ['The depth of a lake', 'That’s something else'], ['How far a boat goes', 'Not in this sense']], 'More of it makes bigger waves.'],
			['Why do new reservoirs often lose their banks quickly?', 'Waves reach soft slopes that have no beach to protect them', [['The water is acidic', 'It’s ordinary river water'], ['Dams shake', 'Not so that you’d notice'], ['Banks dissolve', 'Clay and sand don’t']], 'It slows once a shelf forms.'],
			['A strong north wind blows down Lake Winnipeg. What happens at the south end?', 'The water rises', [['It falls', 'That’s at the north end'], ['It freezes', 'Not from wind alone'], ['Nothing', 'Wind can tilt a big lake by a metre or more']], 'When the wind drops, the lake sloshes back. That’s a seiche.'],
			['A ridge of boulders lines a small lake’s shore. What pushed them?', 'Lake ice', [['People, always', 'Sometimes, but ice does it all over Canada'], ['Rivers', 'They don’t line a whole shore'], ['Tides', 'Small lakes don’t have any to speak of']], 'Ice expands, or wind shoves it ashore.'],
		]),
		{ id: 'moving', name: 'Glacier motion', lesson: 'moving', make(random) {
			if (random() < 0.6) return asked(random, [
				['A glacier’s front backs up each year. Which way does its ice move?', 'Forward, downhill', [['Backward', 'Ice can’t flow uphill to where it came from'], ['It doesn’t', 'It keeps flowing the whole time'], ['Sideways', 'Not as a whole']], 'It melts faster than it arrives.'],
				['Above the equilibrium line, a glacier does what?', 'Gains more than it loses', [['Loses more than it gains', 'That’s below the line'], ['Nothing', 'Snow builds up there'], ['Floats', 'Only at the sea']], 'Below it, melting wins.'],
				['Why did some old, rotted hilltops survive under ice sheets?', 'The ice was frozen to the ground there', [['The ice went around them', 'It covered them'], ['They’re extra hard', 'Rotted rock is quite weak'], ['Ice can’t wear rock', 'It does when it slides']], 'Without sliding, there’s hardly any erosion.'],
				['Why do crevasses rarely go deeper than about 50 m?', 'Deeper ice flows and closes them', [['The rock starts there', 'Glaciers can be far thicker'], ['Water fills them', 'Water can push them deeper'], ['The ice gets softer from warmth', 'It’s pressure that does it']], 'Pressure makes ice below that bend.'],
			]);
			const thick = anyOf(random, [50, 100, 150, 200, 300]), angle = anyOf(random, [2, 3, 5, 8]), right = Sums.glacier({ thick, angle }).pull / 1000;
			return { ask: `A glacier is ${thick} m thick, and its surface slopes ${angle}°. What’s the drag on its bed? (Density 917 kg/m³ × 9.81 × thickness × sin of the slope.)`, choices: numbers(random, right, [[917 * 9.81 * thick / 1000, 'You left out the slope.'], [right * 10, 'Check the decimal. 1,000 Pa is 1 kPa.'], [right / 10, 'Check the decimal. 1,000 Pa is 1 kPa.'], [right * 1.09 * 1.4, 'Use ice’s density, 917, and the sine.'], [right / 2, 'Density × 9.81 × thickness × sin.']], unit('kPa')), worked: `917 × 9.81 × ${thick} × sin ${angle}° = ${whole(right * 1000)} Pa, or ${say(right)} kPa. Most glaciers sit near 50 to 150.` };
		} },
		bank('carving', 'Glacial erosion', 'carving', [
			['What does most of a glacier’s scratching?', 'Stones frozen into its base', [['The ice itself', 'Clean ice is softer than most rock'], ['Meltwater', 'It carries flour, but doesn’t scratch like that'], ['Falling snow', 'Far too soft']], 'Like sandpaper: the grit does the work.'],
			['Three cirques cut into one peak. What do they leave?', 'A horn', [['A drumlin', 'That’s till or sediment'], ['A mesa', 'That’s from flat beds'], ['A kettle', 'That’s from buried ice']], 'Mount Assiniboine and the Matterhorn.'],
			['Why is Peyto Lake so blue-green?', 'Rock flour hangs in its water', [['Algae', 'They’d make it greener and murkier'], ['Copper', 'There’s hardly any'], ['It’s very salty', 'It’s fresh']], 'The fine powder scatters light.'],
			['What can ice do that a river can’t?', 'Dig a basin below its own outlet', [['Carry sand', 'Rivers do that all the time'], ['Cut a valley', 'Rivers cut most of the world’s'], ['Flow downhill', 'So does water']], 'That’s why glaciated valleys have deep lakes and fiords.'],
		]),
		bank('sheets', 'The last ice sheets', 'sheets', [
			['Which ice sheet covered Saskatchewan?', 'Laurentide', [['Cordilleran', 'That was in the western mountains'], ['Greenland', 'It’s still there, but it never reached here'], ['Fennoscandian', 'That was in Europe']], 'It spread from around Hudson Bay.'],
			['Which part of Saskatchewan came out of the ice first?', 'The southwest', [['The northeast', 'That was last'], ['The Athabasca Basin', 'Thousands of years later'], ['All at once', 'It took over 5,000 years']], 'The edge backed off to the northeast.'],
			['Why did meltwater pool along the ice?', 'The land sloped down toward it', [['It was too cold to flow', 'It flowed once it found a way out'], ['Moraines blocked every river', 'Some did, but ice was the main dam'], ['The sea backed up', 'Not on the Prairies']], 'The ice was a dam, and it had also pressed the land down.'],
			['What marked the final drainage of Lake Agassiz, about 8,200 years ago?', 'A sudden cold spell around the North Atlantic', [['A volcanic winter', 'It was meltwater, not ash'], ['The end of the dinosaurs', 'That was 66 million years ago'], ['A warm spell worldwide', 'It went the other way for a while']], 'Fresh water slowed the ocean’s currents.'],
		]),
		bank('outbursts', 'Spillways and megafloods', 'outbursts', [
			['Same lake, two ways out: a tunnel, or a breach at the edge. Which peaks higher?', 'The breach', [['The tunnel', 'It has to melt itself wider first'], ['They’re the same', 'They follow different curves'], ['Neither has a peak', 'Both rise and fall']], 'A breach cuts down fast, and lets go all at once.'],
			['What does a spillway look like?', 'A wide, flat-floored trench with a tiny stream', [['A V-shaped canyon with waterfalls', 'That’s a young mountain river'], ['A U-shaped valley with hanging sides', 'That’s from a glacier'], ['A ring-shaped ridge', 'That’s something else entirely']], 'It starts and ends at old lake beds.'],
			['Which lake’s flood cut much of the Souris Valley?', 'Glacial Lake Regina', [['Lake Diefenbaker', 'That’s a reservoir from 1967'], ['Lake Winnipeg', 'It’s what’s left of Lake Agassiz'], ['Lake Missoula', 'That one cut the Scabland, far to the west']], 'It ran southeast into North Dakota.'],
			['Ripples 5 m high, made of gravel, cross a dry valley. What do they mean?', 'A very deep, very fast flood', [['Wind', 'It can’t move gravel'], ['An old sea', 'Its ripples are centimetres high'], ['A glacier', 'It would leave till']], 'Bretz’s critics were won over by ones like these.'],
		]),
		bank('patterned', 'Patterned ground', 'patterned', [
			['What happens to stone circles on a slope?', 'They stretch into stripes', [['They get bigger', 'Not because of slope'], ['They vanish', 'They change shape'], ['They turn to dunes', 'That’s sand and wind']], 'Creep draws them out downhill.'],
			['Old ice-wedge shapes show in a wheat field in warm country. What do they mean?', 'It once had permafrost', [['Moles dug them', 'Not in a regular net'], ['They’re old field lines', 'Those are straight, and much bigger'], ['It has permafrost now', 'It’s too warm for that']], 'Sand filled the cracks as the ice melted.'],
			['Why does fine soil heave more than gravel?', 'It draws water to the freezing front', [['It’s lighter', 'Its weight isn’t the reason'], ['It’s warmer', 'It’s the same temperature'], ['Gravel melts', 'It doesn’t']], 'Ice lenses grow in silt.'],
			['What are solifluction lobes?', 'Tongues of soaked soil creeping over frozen ground', [['Ridges of wind-blown sand', 'Those are dunes'], ['Hills with ice inside', 'Those are pingos'], ['Piles of broken rock', 'That’s talus']], 'They move a few centimetres a year.'],
		]),
		bank('thaw', 'Thawing ground', 'thaw', [
			['Ground is 40% extra ice, and 3 m of it thaws. How much does it drop?', 'About 1.2 m', [['About 3 m', 'Only the extra ice is lost'], ['About 0.12 m', 'Check the decimal'], ['It rises', 'Melting ice leaves, so it drops']], '3 × 0.4 = 1.2.'],
			['What keeps a thaw slump growing?', 'Mud flows off and keeps the ice wall bare', [['Trees grow on it', 'That would help to stop it'], ['It freezes harder', 'It’s melting'], ['The river dries up', 'That wouldn’t feed it']], 'If the mud piles up and covers the ice, it stops.'],
			['Which ground is safest to build on if it thaws?', 'Bedrock or clean gravel with little ice', [['Silt with ice lenses', 'It drops and turns to soup'], ['Peat', 'It’s mostly ice and water'], ['Lake clay with ice', 'So is that']], 'It’s called thaw-stable.'],
			['Trees on flat tundra’s edge lean every which way. Why?', 'Ice in the ground below is melting unevenly', [['Strong wind', 'Then they’d lean one way'], ['Snow load', 'It bends tops, not whole trees at the roots'], ['Old age', 'Not in a whole patch at once']], 'It’s called a drunken forest.'],
		]),
		bank('karst', 'Karst and salt', 'sink', [
			['Which dissolves fastest in water?', 'Salt', [['Limestone', 'About 0.2 g in a litre, and only with acid'], ['Gypsum', 'About 2.4 g in a litre'], ['Quartz', 'Hardly at all']], 'About 360 g goes into a litre.'],
			['A stream runs into a hole in the ground and is gone. What’s the rock?', 'Limestone, most likely', [['Granite', 'It doesn’t dissolve into caves'], ['Shale', 'Water stays on top of it'], ['Basalt', 'It can have tubes, but this is rarer']], 'It’ll come out again at a spring.'],
			['What made Crater Lake in southeastern Saskatchewan?', 'Salt dissolved far below, and the ground dropped', [['A volcano', 'That’s Oregon’s Crater Lake'], ['A meteorite', 'It’s round, but there’s no shocked rock'], ['A glacier dug it', 'It’s too round and steep']], 'It went down twice.'],
			['Why is spilled fuel such a problem in karst?', 'It can reach a spring within hours, unfiltered', [['It burns the limestone', 'It doesn’t'], ['It stays on top', 'It goes straight down the cracks'], ['It turns to salt', 'It doesn’t']], 'Water runs through open pipes in the rock, not through sand.'],
		]),
		bank('faults', 'Faults in the land', 'faults', [
			['A creek is offset 90 m across a fault that’s moved for 6,000 years since. What’s the slip rate?', '15 mm a year', [['67 mm a year', 'Upside down. It’s distance ÷ time'], ['1.5 mm a year', 'Check the decimal'], ['150 mm a year', 'Check the decimal']], '90,000 mm ÷ 6,000 = 15.'],
			['Which mountain front is most likely active?', 'Straight, with triangular ends on its spurs', [['Ragged, with wide valley mouths', 'Erosion has had a long time there'], ['Buried in its own gravel', 'It’s been quiet for ages'], ['Rounded and forested', 'It could be, but nothing points to it']], 'The fault keeps trimming it.'],
			['How do you tell a fault scarp from a river terrace?', 'A scarp ignores the river, and cuts across everything', [['A scarp is always taller', 'Either can be any height'], ['Terraces are always curved', 'Many are straight'], ['You can’t', 'You can, by where it goes and with a trench']], 'A trench across it settles the matter.'],
			['Long, straight valleys with lakes in a row on the Shield are often what?', 'Old faults, worn out by water and ice', [['Fresh fault scarps', 'Those faults have been dead for over a billion years'], ['Volcanoes', 'They’re lines, not cones'], ['Canals', 'Not up there']], 'Broken rock wears fastest.'],
		]),
		bank('volcanoes', 'Volcanic landforms', 'volcanoes', [
			['Which kind of lava makes wide, gentle volcanoes?', 'Runny basalt', [['Sticky rhyolite', 'It piles up steeply, or explodes'], ['Ash', 'That isn’t lava, and it makes steep cones'], ['Mud', 'That’s from a lahar']], 'It can flow for tens of km.'],
			['A flat-topped B.C. volcano has pillow lava at its foot. How did it form?', 'Under an ice sheet', [['Under the deep sea', 'It’s on land, among glaciated mountains'], ['Its top was mined off', 'Nobody did that'], ['Rivers planed it', 'They’d leave gravel, not pillows']], 'It’s a tuya.'],
			['What’s left when a volcano’s cone wears away?', 'Its plug and dykes', [['A caldera', 'That’s from collapse, not wear'], ['A cirque', 'That’s from ice'], ['A pingo', 'That’s ice in tundra']], 'The rock that hardened in the pipe is tougher.'],
			['A long, flat ridge is capped by basalt with river gravel under it. What was it?', 'A valley that lava filled', [['A reef', 'Reefs don’t have river gravel under basalt'], ['An esker', 'Those are gravel all through'], ['A dune', 'It’s gravel and lava']], 'It’s called inverted relief.'],
		]),
		bank('craters', 'Impact craters', 'craters', [
			['Which is proof of an impact?', 'Shocked quartz', [['A round shape', 'Plenty of things are round'], ['A deep lake', 'So are glacial lakes'], ['Broken rock', 'Faults make that too']], 'So are shatter cones and bits of meteorite.'],
			['Why are craters round even when the object comes in at a slant?', 'The energy goes off like an explosion', [['It turns to fall straight', 'It doesn’t have time'], ['Rivers round them off', 'They’re round from the start'], ['Only straight ones last', 'Slanted ones last just as well']], 'Only very shallow hits make long ones.'],
			['Which Saskatchewan feature is an impact structure?', 'Carswell', [['Cypress Hills', 'Rivers and erosion made them'], ['Crater Lake', 'That’s salt collapse, despite the name'], ['Old Wives Lake', 'It’s a shallow salty lake']], '39 km across, in the Athabasca Basin.'],
			['Why does Canada have so many known craters?', 'The Shield is old, stable, and scraped clean', [['More objects land there', 'They fall all over'], ['Its air is thinner', 'It’s the same as anywhere'], ['They’re all young', 'Most are very old']], 'Old land has had time to collect them.'],
		]),
		bank('planets', 'Other worlds', 'planets', [
			['How do you tell the age of a surface on Mars from pictures?', 'Count its craters', [['Measure its colour', 'Dust changes that'], ['Count its dunes', 'They come and go'], ['Measure its temperature', 'That depends on sunlight']], 'More craters means older.'],
			['What flows in Titan’s rivers?', 'Liquid methane', [['Water', 'It’s frozen as hard as rock there'], ['Lava', 'Far too cold'], ['Nothing', 'It rains and flows today']], 'At about −180 °C.'],
			['Why does Earth have so few craters?', 'Plates, water and wind erase them', [['It has never been hit', 'It’s been hit as often as the Moon, or more'], ['Its air stops them all', 'It stops only small ones'], ['The sea catches them all', 'Its floor is hit too, but it’s young']], 'The Moon kept its record. We didn’t.'],
			['Two processes can make the same shape. What’s that called?', 'Equifinality', [['Isostasy', 'That’s floating crust'], ['Eustasy', 'That’s sea level'], ['Avulsion', 'That’s a river jumping']], 'So look for more than one clue.'],
		]),
		bank('remote', 'Photos, lidar and radar', 'air', [
			['Which sees the ground under forest?', 'Lidar', [['An ordinary photo', 'It shows treetops'], ['A thermal camera', 'It shows how warm the canopy is'], ['A weather radar', 'It looks for rain']], 'Some pulses get between the leaves.'],
			['Drumlins run northeast. Where should the pretend sun be to see them best?', 'Northwest or southeast', [['Northeast', 'That’s along them, so they vanish'], ['Straight above', 'Then nothing casts a shadow'], ['It doesn’t matter', 'It can hide them completely']], 'Light across a ridge shows it.'],
			['You want to see how a river bank looked in 1948. What do you use?', 'Old air photos', [['Lidar', 'It’s only been common since about 2000'], ['Satellite pictures', 'Civilian ones start in 1972'], ['Radar', 'Later still']], 'Canada has millions in the National Air Photo Library.'],
			['Which can measure a slope moving 5 mm a year?', 'Satellite radar', [['One air photo', 'It can’t show movement'], ['A paper map', 'Far too coarse'], ['A hillshade', 'It’s a picture of one moment']], 'It’s called InSAR.'],
		]),
		bank('grids', 'Elevation models', 'grids', [
			['You need to see a ridge 20 m wide. What size of square should you want?', '4 m or less', [['20 m', 'One square can’t show a shape'], ['30 m', 'It’d be averaged away'], ['100 m', 'Far too coarse']], 'At least 5 squares across it.'],
			['What do bigger squares do to slopes?', 'Make them look gentler', [['Make them look steeper', 'Averaging cuts off tops and fills in bottoms'], ['Nothing', 'It changes them a lot'], ['Turn them around', 'The direction mostly survives']], 'So never compare slopes from two different grids.'],
			['Your model has odd square blocks 6 m high in a town. What is it?', 'A surface model, with houses in it', [['An error', 'It’s showing what’s there'], ['A terrain model', 'That would have them removed'], ['A mine plan', 'They’re roofs']], 'Use the bare-earth version.'],
			['Which view is best for low ridges on nearly flat land?', 'Height above a smoothed surface', [['Plain heights in one colour', 'They hardly show'], ['A soil map', 'It has no heights'], ['Hillshade lit along the ridges', 'That hides them']], 'It takes out the broad slope and leaves the detail.'],
		]),
		{ id: 'change', name: 'Comparing surveys', lesson: 'change', make(random) {
			const [first, second] = anyOf(random, [[3, 4], [6, 8], [5, 12], [9, 12], [8, 15]]), error = Math.hypot(first, second), least = 1.96 * error;
			return { ask: `One survey is good to ${first} cm and the other to ${second} cm. How big does a change have to be before you’re 95% sure it’s real? (1.96 × √(a² + b²).)`, choices: numbers(random, least, [[error, 'That’s the combined error. Times 1.96.'], [first + second, 'Errors don’t simply add. Square them first.'], [1.96 * (first + second), 'Square them, add, then take the root.'], [Math.max(first, second), 'Both surveys count.'], [least / 4, 'It has to beat the errors.']], value => `${say(value)} cm`), worked: `√(${first}² + ${second}²) = ${say(error)} cm. Times 1.96 is ${say(least)} cm.` };
		} },
		bank('dates', 'Dating landforms', 'dates', [
			['Which method suits dune sand?', 'Luminescence', [['Radiocarbon', 'It needs something that lived'], ['Lichens', 'They need steady rock'], ['Tree rings', 'Only if trees are there, and only for centuries']], 'It tells when the sand was last in sunlight.'],
			['Which gives the exact year of a small landslide in 1890?', 'Tree rings', [['Radiocarbon', 'It’s good to decades at best'], ['Exposure dating', 'Too few atoms so soon'], ['Ash layers', 'Only if a volcano happened to erupt']], 'Trees that were tilted or scarred kept count.'],
			['Charcoal in river gravel is 5,000 years old. How old is the gravel?', '5,000 years or younger', [['Exactly 5,000', 'The charcoal could have been old when it washed in'], ['5,000 or older', 'It can’t be older than what’s in it'], ['You can’t say anything', 'You have a limit']], 'It’s a maximum age.'],
			['A white ash layer in a prairie slough dates to about 7,600 years ago. Whose is it?', 'Mount Mazama, now Crater Lake in Oregon', [['Mount St. Helens, 1980', 'That’s far younger'], ['Vesuvius', 'It never reached here'], ['Yellowstone', 'Its big eruptions were over 600,000 years ago']], 'It’s a time marker across western Canada.'],
		]),
		{ id: 'exposure', name: 'Exposure ages', lesson: 'exposure', make(random) {
			const rate = anyOf(random, [4, 5, 8, 10, 16]), years = anyOf(random, [2000, 5000, 11000, 14000, 18000]), atoms = rate * years;
			return { ask: `Quartz in a boulder holds ${whole(atoms)} atoms of beryllium-10 in each gram. At that height, ${rate} form each year. Ignoring decay and wear, how long has it been bare?`, choices: numbers(random, years, [[atoms / 4, rate === 4 ? '' : 'That’s with sea level’s rate. Use the rate where it sits.'], [years * 10, 'Check the zeros.'], [years / 10, 'Check the zeros.'], [atoms, 'Divide by how many form a year.'], [years * 2, 'Atoms ÷ atoms a year.'], [years / 2, 'Atoms ÷ atoms a year.']].filter(([, why]) => why), value => `${whole(value)} years`), worked: `${whole(atoms)} ÷ ${rate} = ${whole(years)} years. Half of it decays in 1.39 million years, so that hardly matters here.` };
		} },
		...Places.problems({
			saskland: ['Places in Saskatchewan', [
				['Deep Bay and Crater Lake are both round. What’s the difference?', 'One is an impact, and the other is salt collapse', [['Both are volcanoes', 'There are none there'], ['Both are kettles', 'Those come from buried ice'], ['One is a reservoir', 'Neither is']], 'Deep Bay is the impact.'],
				['Why do houses in Regina crack?', 'Lake clay swells and shrinks', [['Earthquakes', 'They’re rare and small'], ['Permafrost', 'There’s none that far south'], ['Karst', 'Salt lies far below, and isn’t the usual cause']], 'It’s the bed of Glacial Lake Regina.'],
				['What’s on top of the Cypress Hills?', 'Rounded river gravel from the Rockies', [['Granite', 'That’s far below and to the north'], ['Lava', 'There’s none'], ['Coral reefs', 'Those are deep underground']], 'It was once a valley floor.'],
				['Where did the Athabasca Dunes get their sand?', 'From Athabasca sandstone, through ice and meltwater', [['From the Sahara', 'Too far, and too coarse'], ['From the sea', 'It’s far from the coast'], ['From mines', 'They’re thousands of years old']], 'It’s nearly pure quartz.'],
			]],
			canland: ['Places in Canada', [
				['Niagara Falls has moved 11 km in about 12,000 years. How fast is that?', 'About 0.9 m a year', [['About 9 m a year', 'Check the decimal'], ['About 0.09 m a year', 'Check the decimal'], ['About 1.1 m a year', 'You divided the wrong way']], 'It’s slower now, since much of the water goes through power stations.'],
				['What’s inside a pingo?', 'Ice', [['Lava', 'It’s tundra'], ['Gravel only', 'Its core is ice'], ['Air', 'It’s solid']], 'There are about 1,350 near Tuktoyaktuk.'],
				['Why does Manicouagan show up as a ring?', 'Ice and water dug out a ring of broken rock', [['It’s a volcano’s rim', 'It’s an impact'], ['It was built that way', 'The dam only filled it'], ['A reef grew there', 'It’s Shield rock']], 'It was hit 214 million years ago.'],
				['How do the Hopewell Rocks get their narrow feet?', 'Tides and waves wear them at the bottom', [['Wind blows sand at them', 'It’s a wet coast'], ['They grew from the top', 'Rock doesn’t grow'], ['Rain runs down them', 'It wears them all over, not only the foot']], 'Fundy’s tides reach them twice a day.'],
			]],
			worldland: ['Places in the world', [
				['Why does the Grand Canyon have steps?', 'Hard beds make cliffs, and soft beds make slopes', [['Faults cut each one', 'They follow beds, not faults'], ['Each step is an old beach', 'They’re beds of rock'], ['The river moved sideways', 'That widens it, but the steps are from the rock']], 'You can read rock strength from the shape.'],
				['What broke, again and again, to flood the Scabland?', 'An ice dam', [['A volcano', 'It was ice'], ['A concrete dam', 'This was over 13,000 years ago'], ['A beach', 'It was far bigger than any beach']], 'It held back Glacial Lake Missoula.'],
				['Why does Uluru stand alone?', 'It has few cracks, so it outlasted the rock around it', [['It’s a pile of old dunes', 'Its beds are tipped on end, and hard as rock'], ['It was pushed up lately', 'The land around it was worn down'], ['It’s a volcano', 'It’s sedimentary']], 'Weathering follows weaknesses.'],
				['The Yellow River is named for what?', 'Loess in its water', [['Gold', 'It’s silt'], ['Yellow plants', 'It’s the mud'], ['Sulphur springs', 'It’s silt, all along the river']], 'It crosses the Loess Plateau.'],
			]],
			hazardland: ['Landslides and floods', [
				['Vajont’s dam didn’t break. So what killed people?', 'A wave thrown over it by a slide', [['The quake that followed', 'It was the water'], ['A fire', 'It was a flood'], ['Falling rock in the town', 'The rock fell in the reservoir']], 'It reached the towns below in minutes.'],
				['What’s the second danger after a slide blocks a river?', 'The dam breaks and floods the valley below', [['The river freezes', 'Not because of a slide'], ['The slide starts uphill again', 'It has nowhere to fall'], ['An earthquake follows', 'Slides don’t cause large ones']], 'On the Chilcotin in 2024, it took five days.'],
				['What did lidar show around Oso?', 'Many older slides like it, hidden by trees', [['Nothing at all', 'It showed a great deal'], ['A single, one-time slide', 'It was slide after slide'], ['A fault scarp only', 'It was slide after slide']], 'Bare-earth lidar is now used to look for them.'],
				['Why did Frank happen at night, after a warm spell?', 'Water in the cracks froze and pushed, most likely', [['Mines work only at night', 'They work all day too'], ['Limestone melts', 'It doesn’t'], ['A large quake struck', 'None was recorded']], 'The mountain was already close to failing.'],
			]],
		}),
		bank('uses', 'Practical uses', 'use', [
			['You need gravel for a road in the north. Where first?', 'An esker', [['A lake plain', 'It’s clay and silt'], ['A drumlin', 'It’s mostly till, with too much clay'], ['A peat plateau', 'It’s peat over ice']], 'It’s washed and sorted, and often a dry ridge to drive on.'],
			['Which is the best place for a drill camp?', 'A dry terrace, away from slopes and creeks', [['A fan at a gully’s mouth', 'Debris flows and floods use it'], ['The outside of a river bend', 'It’s wearing away'], ['Under a cliff, out of the wind', 'Rocks fall there']], 'Look up and upstream before you pick.'],
			['Which cover hides bedrock’s chemistry the most?', 'Thick lake clay', [['Thin till', 'It’s ground from rock close by'], ['Residual soil', 'It formed right there'], ['Bare outcrop', 'Nothing is hidden']], 'It settled from far away.'],
			['Where would you look for groundwater near a small creek?', 'Sand and gravel in an old outwash plain', [['A ridge of shale', 'It holds water, but won’t let it go'], ['Solid granite', 'Only in its cracks'], ['A drumlin of clay till', 'Too tight']], 'Water moves easily through clean gravel.'],
		]),
		bank('prospecting', 'Drift prospecting', 'prospecting', [
			['Ice flowed south. Where’s the source of ore boulders you’ve found?', 'North of them', [['South of them', 'That’s where the ice was going'], ['Right underneath, always', 'They’ve been moved'], ['East or west', 'Only if the ice changed direction']], 'Go up-ice.'],
			['Which should you sample to trace ore up-ice?', 'Till', [['Lake clay', 'Water sorted it, from far off'], ['Dune sand', 'Wind moved it'], ['Peat', 'It grew there, though it can hold metals from groundwater']], 'It’s crushed rock, carried by ice alone.'],
			['Gold grains in till are crisp and unbent. What does it mean?', 'The source is close', [['They’re fake', 'Shape tells distance'], ['They’ve come hundreds of km', 'They’d be bent and rounded'], ['They grew in the till', 'Very rarely']], 'Travel folds and rounds them.'],
			['Along a trail of high samples, values stop suddenly at one end. What’s there?', 'The source, at the up-ice end', [['The end of the ice sheet', 'It went far past'], ['The tail', 'That fades slowly'], ['A lab error', 'Check, but it’s the usual pattern']], 'That’s where to drill, just up-ice of the best values.'],
		]),
		bank('placers', 'Placers', 'placers', [
			['Why does gold collect on bedrock?', 'It works down each time a flood stirs the gravel', [['Bedrock attracts it', 'Weight is what does it'], ['It grows there', 'It’s washed in'], ['It floats down last', 'It doesn’t float']], 'Cracks across the flow catch the most.'],
			['Why is the Klondike so rich in placer gold?', 'Ice never reached it, so old gravel stayed', [['Ice brought the gold in', 'Ice would have scattered it'], ['It’s very warm', 'It’s in Yukon'], ['It’s by the sea', 'It’s far inland']], 'Its gravel was sorted for millions of years.'],
			['Which of these also forms placers?', 'Diamond', [['Salt', 'It dissolves'], ['Mica', 'It’s flaky, and floats off easily'], ['Clay', 'It stays in the water']], 'Heavy and tough minerals last. Tin, zircon and garnet do too.'],
			['What do you find most of in the bottom of a gold pan?', 'Dark, heavy sand', [['Clay', 'It washes out first'], ['Clean quartz', 'It’s lighter, so it goes over the edge'], ['Peat', 'It floats off']], 'Mostly magnetite, ilmenite and garnet.'],
		]),
		bank('hazards', 'Reading a site', 'hazards', [
			['What’s the difference between hazard and risk?', 'Risk counts who and what is in the way', [['They’re the same', 'They’re often mixed up'], ['Hazard is only for quakes', 'It’s for any danger'], ['Risk is only about money', 'It’s about people too']], 'A slide in empty country is a hazard with little risk.'],
			['A lot sits on a flat, tilted-back step partway down a valley side. What is it, likely?', 'An old slump block', [['A river terrace', 'Those slope gently to the river, and don’t tip back'], ['A safe bench', 'It’s moved before, and could again'], ['A lake bed', 'It’s on a slope']], 'Ask for a geotechnical report.'],
			['What’s the best first step before visiting a site?', 'Look at lidar and old air photos', [['Bring a drill', 'That comes much later'], ['Ask the seller only', 'They may not know, or say'], ['Look only at the house', 'The trouble usually starts upslope']], 'They show scars that trees hide.'],
			['Who often knows about floods older than any gauge?', 'People who’ve lived there for generations', [['Nobody', 'Indigenous histories often record them'], ['Only computers', 'They need records too'], ['Recent buyers', 'They’ve seen only a few seasons']], 'Ask, listen and give credit.'],
		]),
		bank('people', 'People and landforms', 'people', [
			['Which moves the most earth today?', 'People', [['Glaciers', 'Less than people do, by most counts'], ['Wind', 'Dust storms carry far less'], ['Volcanoes', 'Far less in most years']], 'Mines, roads, cities and ploughs.'],
			['Why are many deltas sinking below the sea?', 'Less mud arrives, and water is pumped out', [['The sea floor is spreading', 'That’s far from most deltas'], ['They’re melting', 'They’re mud and sand'], ['Tides are stronger', 'They haven’t changed much']], 'Dams upstream trap the mud.'],
			['Ground sinks after decades of pumping. Can it be undone?', 'Mostly not, since the clay has squeezed shut', [['Yes, within a day', 'It’s mostly permanent'], ['Yes, with rain', 'The clay can’t reopen'], ['It rises when pumping speeds up', 'The opposite']], 'Stopping the pumps can halt it.'],
			['What’s a good clue that a hill was made by people?', 'Straight edges, even slopes and access roads', [['It’s round', 'Lots of hills are'], ['It has grass', 'So do most'], ['It’s old', 'Mounds can be older than pyramids']], 'Check old photos and mine records.'],
		]),
		{ id: 'glossary', name: 'Terminology', lesson: 'glossary', make(random) { const one = anyOf(random, Facts.TERMS), near = Facts.TERMS.filter(other => other !== one && other.group === one.group), stop = text => /[.?!]$/.test(text) ? text : `${text}.`; return { ask: `${stop(one.means)} What’s that called?`, choices: words(random, one.name, mixed(random, near).map(other => [other.name, `That’s: ${small(stop(other.means))}`])), worked: stop(one.note) }; } },
	];

	return { KINDS, tree };
})();
