// The practice problems. Each kind makes a new one every time, with wrong answers that come from
// real mistakes, so a wrong pick can say what likely happened. Nothing here touches the page.
//   id, name, lesson    lesson is where it's taught (lessons.js)
//   make(random)        { ask, figure, choices: [{ text, right, why }], worked, after }
//                       figure and after are { slide }, { contours } and so on: what figures.js draws
const Practice = (function () {
	const { say, whole } = Draw, { anyOf, between, mixed, words, numbers } = Problems, unit = name => value => `${say(value)} ${name}`;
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

	const KINDS = [
		{ id: 'rate', name: 'How long would it take?', lesson: 'rise', make(random) {
			const [what, speed] = anyOf(random, [['A mountain range wears down', 0.1], ['Old, flat Shield wears down', 0.004], ['A range rises', 2], ['A river cuts down', 0.3], ['Soil washes off a ploughed field', 0.5]]), metres = anyOf(random, [1, 10, 100, 500]), years = metres * 1000 / speed, write = value => value >= 1e6 ? `${say(value / 1e6)} million years` : `${whole(Number(value.toPrecision(3)))} years`;
			return { ask: `${what} at ${speed} mm a year. How long does it take to do ${metres} m?`, choices: numbers(random, years, [[years / 1000, 'You took mm for metres. There are 1,000 mm in a metre.'], [years * 10, 'Ten times too long. Turn the metres into mm, then divide.'], [years / 10, 'Ten times too short. Turn the metres into mm, then divide.'], [metres * 1000 * speed, 'Divide by the speed. Don’t multiply.']], write), worked: `${metres} m is ${whole(metres * 1000)} mm. Divide by ${speed}: ${write(years)}. Handy: 1 mm a year is 1 km in a million years.` };
		} },
		{ id: 'weather', name: 'What’s breaking it?', lesson: 'weather', make(random) {
			const one = anyOf(random, WEATHER);
			return { ask: `${one[0]}. What’s breaking it down the most?`, choices: words(random, one[1], others(random, WEATHER, one).map(([where, name]) => [name, `Think of that for something else: ${small(where)}.`])), worked: `${one[1]}. ${one[2]}` };
		} },
		{ id: 'percent', name: 'Degrees and percent', lesson: 'slopes', make(random) {
			if (random() < 0.5) { const angle = anyOf(random, [5, 10, 15, 20, 30, 35, 45]), right = Land.percent(angle); return { ask: `A slope is ${angle}°. What’s that in percent?`, choices: numbers(random, right, [[angle, 'Percent isn’t degrees. 45° is 100%.'], [Land.sin(angle) * 100, 'You used sin. Percent is up ÷ along, so it’s tan.'], [angle / 90 * 100, 'Percent isn’t out of 90. A 45° slope is 100%.'], [right * 2, 'tan(angle) × 100.'], [right / 2, 'tan(angle) × 100.']], value => `${whole(value)}%`), worked: `tan ${angle}° × 100 = ${whole(right)}%.`, after: { ramp: { angle } } }; }
			const share = anyOf(random, [5, 8, 12, 25, 50, 100]), right = Land.degrees(share);
			return { ask: `A slope goes up ${share} m for every 100 m along. How many degrees is that?`, choices: numbers(random, right, [[share, 'That’s the percent.'], [share * 0.9, 'It isn’t out of 90. 100% is 45°.'], [right * 2, 'Take tan⁻¹ of up ÷ along.'], [right / 2, 'Take tan⁻¹ of up ÷ along.']], value => `${say(value)}°`), worked: `tan⁻¹(${share} ÷ 100) = ${say(right)}°.`, after: { ramp: { angle: right } } };
		} },
		{ id: 'slidekind', name: 'What kind of landslide?', lesson: 'slides', make(random) {
			const one = anyOf(random, SLIDES);
			return { ask: 'How is this coming down?', figure: { slide: { kind: one[0], names: false } }, choices: words(random, one[1], from(random, SLIDES, one)), worked: one[2] };
		} },
		{ id: 'safety', name: 'Will it hold?', lesson: 'safety', make(random) {
			const holds = anyOf(random, [30, 32, 35]), angle = anyOf(random, [15, 18, 20, 24, 26]), wet = random() < 0.5, heavy = 19.62, safe = Land.safety({ angle, deep: 3, holds, sticks: 0, heavy, wet: wet ? 1 : 0 }), dry = Land.tan(holds) / Land.tan(angle), write = value => `${value.toFixed(2)}: it ${value >= 1 ? 'holds' : 'slides'}`;
			return { ask: `Sand with a friction angle of ${holds}° lies on a ${angle}° slope. ${wet ? 'After heavy rain it’s full of water, and weighs twice as much as water does.' : 'It’s dry.'} What’s its safety factor?`, choices: numbers(random, safe, [[wet ? dry : dry / 2, wet ? 'That’s for dry sand. The water takes half of its grip away.' : 'That’s if it were full of water.'], [1 / safe, 'Upside down. It’s what holds it ÷ what pulls it.'], [holds / angle * (wet ? 0.5 : 1), 'Use tan of each angle, not the angles.'], [safe * 1.4, 'Too high. tan(friction) ÷ tan(slope), then halve it if it’s full of water.'], [safe * 0.7, 'Too low. tan(friction) ÷ tan(slope), then halve it if it’s full of water.']], write, 0.04), worked: `tan ${holds}° ÷ tan ${angle}° = ${dry.toFixed(2)}.${wet ? ` Water carries half of the weight, so halve it: ${safe.toFixed(2)}.` : ''} ${safe >= 1 ? 'Above 1, so it holds.' : 'Below 1, so it slides.'}${safe >= 1 && safe < 1.3 ? ' Only just. Engineers want about 1.5.' : ''}` };
		} },
		{ id: 'order', name: 'What order is it?', lesson: 'basins', make(random) {
			const order = between(random, 2, 4), lines = tree(random, order), many = lines.filter(line => line.order === 1).length;
			return { ask: 'What order is the stream at the bottom?', figure: { network: { lines, names: false } }, choices: words(random, String(order), [[String(many === order ? many + 2 : many), 'That’s how many small streams there are.'], [String(order + 1), 'It only goes up where two of the same order meet.'], [String(order - 1), 'Start with 1 at every tip, and go down.'], [String(order + 2), 'It only goes up where two of the same order meet.']].filter(([text]) => Number(text) > 0)), worked: `Every tip is 1. Where two of the same order meet, it goes up by one. Where a smaller one joins, nothing changes. That gives ${order}.`, after: { network: { lines } } };
		} },
		{ id: 'pattern', name: 'What do the streams say?', lesson: 'basins', make(random) {
			const one = anyOf(random, PATTERNS), SAYS = { dendritic: 'The ground is the same all over', trellis: 'The beds are folded or tilted', radial: 'It’s a volcano or a dome', parallel: 'It’s one long, even slope', rectangular: 'The rock has two sets of cracks', deranged: 'Ice left here recently' };
			return { ask: 'What does this pattern of streams tell you?', figure: { pattern: { kind: one[0] } }, choices: words(random, SAYS[one[0]], others(random, PATTERNS, one).map(([id]) => [SAYS[id], { dendritic: 'Then they’d branch like a tree.', trellis: 'Then long streams would run side by side in the soft beds, with short ones joining square on.', radial: 'Then they’d run out from the middle.', parallel: 'Then they’d all run side by side.', rectangular: 'Then they’d turn sharp corners.', deranged: 'Then there’d be lakes everywhere, and streams going nowhere.' }[id]])), worked: { dendritic: 'Like a tree. Nothing steers the streams, so the ground is much the same all over.', trellis: 'Streams follow the soft beds, and cut through the hard ones where they can.', radial: 'Water runs off a high point in every direction.', parallel: 'Every stream takes the same straight way down.', rectangular: 'Water follows cracks, and they cross at about right angles.', deranged: 'There hasn’t been time to sort it out. Most of the Shield looks like this.' }[one[0]] };
		} },
		{ id: 'lift', name: 'Lift, carry or drop?', lesson: 'carry', make(random) {
			let grain, speed; do { grain = anyOf(random, GRAINS); speed = anyOf(random, [0.02, 0.05, 0.1, 0.3, 0.5, 1, 1.5, 2.5]); } while (Math.abs(Math.log(speed / Land.lifts(grain[0]))) < 0.25 || Math.abs(Math.log(speed / Land.drops(grain[0]))) < 0.25);
			const fate = Land.fate(grain[0], speed), NAMES = { lifts: 'It gets picked up', carries: 'If it’s already moving, it keeps going', drops: 'It settles' };
			return { ask: `${grain[1]} (${say(grain[0])} mm) is in water going ${speed} m/s. What happens to it?`, choices: words(random, NAMES[fate], others(random, Object.keys(NAMES), fate).map(id => [NAMES[id], id === 'lifts' ? `It would take about ${say(Land.lifts(grain[0]), 2)} m/s to pick it up.` : id === 'drops' ? grain[0] < 0.02 ? 'Mud this fine needs almost still water.' : `It only drops below about ${say(Land.drops(grain[0]), 2)} m/s.` : fate === 'lifts' ? 'It’s fast enough to pick it up from the bed too.' : 'It’s too slow even for that.'])), worked: grain[0] < 0.05 ? `Fine mud sticks together, so it takes about ${say(Land.lifts(grain[0]), 2)} m/s to pick up. Once it’s up, it stays up in almost any current.` : `It takes about ${say(Land.lifts(grain[0]), 2)} m/s to pick it up, and it drops below about ${say(Land.drops(grain[0]), 2)}.` };
		} },
		{ id: 'river', name: 'What kind of river?', lesson: 'rivers', make(random) {
			const one = anyOf(random, RIVERS);
			return { ask: 'What kind of river is this?', figure: { channel: { kind: one[0] } }, choices: words(random, one[1], from(random, RIVERS, one)), worked: { meandering: 'It swings in loops: a cut bank outside, a sandy point bar inside. That’s for gentle slopes and banks of mud.', braided: 'Lots of gravel, a steep slope, and flow that goes up and down, like below a glacier.', straight: 'Rare. Usually it’s following a fault, or people dug it.', delta: 'The channels split and don’t join up again, because the water has reached a lake or the sea.' }[one[0]] };
		} },
		{ id: 'bend', name: 'Around the bend', lesson: 'rivers', make(random) {
			const [ask, right, wrong, worked] = anyOf(random, [
				['You’re buying a cabin on a bend in a river. Which side is losing ground?', 'The outside of the bend', [['The inside of the bend', 'That side is gaining sand.'], ['Both the same', 'Water swings to the outside.'], ['Neither', 'Bends always move.']], 'Water swings to the outside, runs faster there and cuts the bank. The inside gets a sandy beach.'],
				['You want to find sand beside a winding river. Where do you look?', 'The inside of a bend', [['The outside of a bend', 'That’s the cut bank. It’s steep and wearing away.'], ['The deepest part', 'Fast water sweeps it clean.'], ['Right in the straight part', 'It’s spread thin there. Slow water on the inside piles it up.']], 'It slows down on the inside, and drops its sand there. That’s a point bar.'],
				['Where in a bend is the water deepest?', 'Near the outside bank', [['Near the inside bank', 'It’s shallow there, over the sand.'], ['In the middle', 'It’s off to the outside, where the water’s fastest.'], ['The same all over', 'A bend is lopsided.']], 'The fastest water digs the deepest, and it’s on the outside.'],
				['A river cuts through the neck of a loop in a flood. What’s left behind?', 'An oxbow lake', [['A delta', 'That’s at the end of a river.'], ['A terrace', 'That’s an old floodplain, left high.'], ['A kettle', 'That’s from a buried block of ice.']], 'The old loop gets cut off, and slowly fills with mud.'],
			]);
			return { ask, choices: words(random, right, wrong), worked, after: { channel: { kind: 'meandering' } } };
		} },
		{ id: 'amount', name: 'How much water?', lesson: 'flow', make(random) {
			const wide = between(random, 4, 60, 2), deep = anyOf(random, [0.5, 1, 1.5, 2, 3]), speed = anyOf(random, [0.3, 0.5, 0.8, 1.2, 2]), right = wide * deep * speed;
			return { ask: `A river is ${wide} m wide and ${deep} m deep on average, going ${speed} m/s. How much water passes each second?`, choices: numbers(random, right, [[wide * deep, 'That’s only its area. Times the speed.'], [wide * speed, 'You left out the depth.'], [wide * deep / speed, 'Multiply by the speed. Don’t divide.'], [right * 10, 'Check the decimal.'], [right / 2, 'Width × depth × speed.'], [right * 1.5, 'Width × depth × speed.']], unit('m³')), worked: `${wide} × ${deep} × ${speed} = ${say(right)} m³ a second. A cubic metre is a tonne.` };
		} },
		{ id: 'mover', name: 'What can it move?', lesson: 'flow', make(random) {
			const deep = anyOf(random, [0.5, 1, 2, 3]), slope = anyOf(random, [0.0005, 0.001, 0.002, 0.005, 0.01]), drag = 9810 * deep * slope;
			return { ask: `A wide river is ${deep} m deep, and drops ${say(slope * 1000)} m in each km. How hard does it drag on its bed, and about how big a stone can that move? (Water: 9,810 N/m³.)`, choices: numbers(random, drag, [[drag * 10, 'Check the slope: metres down ÷ metres along.'], [drag / 10, 'Check the slope: metres down ÷ metres along.'], [9810 * slope, deep === 1 ? '' : 'You left out the depth.'], [drag / 9.81 * 0.3, 'It’s 9,810 × depth × slope.'], [drag * 3, 'It’s 9,810 × depth × slope.']].filter(([, why]) => why), value => `${say(value)} Pa, about ${say(Land.carries(value), 2)} mm`), worked: `9,810 × ${deep} × ${say(slope)} = ${say(drag)} Pa. A handy rule for gravel is a bit under 1 Pa for each mm, so it can move stones of about ${say(Land.carries(drag), 2)} mm.` };
		} },
		{ id: 'flood', name: 'Flood probability', lesson: 'floods', make(random) {
			const every = anyOf(random, [10, 20, 50, 100, 200]), years = anyOf(random, [5, 10, 25, 30, 50]), right = Land.flood(every, years) * 100;
			return { ask: `What’s the chance of at least one “1-in-${every}-year” flood over ${years} years?`, choices: numbers(random, right, [[Math.min(100, years / every * 100), years / every > 0.25 ? 'You can’t just add them up. Work out the chance of none, then take it from 100%.' : ''], [100 / every, 'That’s for one year.'], [100 - right, 'That’s the chance of none.'], [right / 2, 'Work out the chance of none: (1 − 1/T) to the power of the years.'], [Math.min(99, right * 1.5), 'Work out the chance of none: (1 − 1/T) to the power of the years.']].filter(([, why]) => why), value => `${say(value, 2)}%`), worked: `The chance of none is (1 − 1/${every}) to the power of ${years}, or ${say(100 - right, 2)}%. So the chance of at least one is ${say(right, 2)}%.` };
		} },
		{ id: 'wind', name: 'Which way did it blow?', lesson: 'wind', make(random) {
			const kind = anyOf(random, ['barchan', 'parabolic']), wind = anyOf(random, [1, -1]), side = wind > 0 ? 'left' : 'right', other = wind > 0 ? 'right' : 'left';
			return { ask: `These dunes are seen from above${kind === 'parabolic' ? ', with grass holding their arms' : ', in a bare desert'}. Where does the wind come from?`, figure: { dune: { kind, wind, names: false } }, choices: words(random, `The ${side}`, mixed(random, [[`The ${other}`, kind === 'barchan' ? 'A barchan’s horns point the way the wind blows, so it comes from the other side.' : 'With plants, the arms get left behind, so they point into the wind.'], ['The top', 'The dunes would open up or down the page.'], ['Every direction', 'Then they’d be stars.']])), worked: kind === 'barchan' ? 'The thin horns move fastest, so they point downwind. The steep side is between them.' : 'Plants hold the arms back while the middle moves on, so the arms point into the wind.', after: { dune: { kind, wind } } };
		} },
		{ id: 'dune', name: 'What kind of dune?', lesson: 'wind', make(random) {
			const one = anyOf(random, DUNES);
			return { ask: 'What kind of dune is this, from above?', figure: { dune: { kind: one[0] } }, choices: words(random, one[1], from(random, DUNES, one)), worked: one[2] };
		} },
		{ id: 'wave', name: 'Waves', lesson: 'coasts', make(random) {
			const seconds = between(random, 4, 14), { long, touches } = Land.wave(seconds), isDeep = random() < 0.5;
			return isDeep ? { ask: `Waves go by every ${seconds} s, out in deep water. They’re ${say(long)} m apart. How deep does the water have to be before they stop touching the bottom?`, choices: numbers(random, touches, [[long, 'They reach down only half as far as they’re long.'], [long / 4, 'It’s half, not a quarter.'], [long * 2, 'It’s half of the length, not double.'], [seconds, 'That’s their timing, in seconds.']], unit('m')), worked: `Half of the length: ${say(touches)} m. In shallower water, they feel the bottom, slow down, and start moving sand.` }
				: { ask: `Waves go by every ${seconds} s, out in deep water. How far apart are they? The length is about 1.56 × seconds².`, choices: numbers(random, long, [[1.56 * seconds, 'You forgot to square the seconds.'], [seconds ** 2, 'Times 1.56.'], [long * 2, '1.56 × seconds × seconds.'], [long / 2, 'That’s how deep they reach.']], unit('m')), worked: `1.56 × ${seconds}² = ${say(long)} m. Slow, long waves come from far-off storms.` };
		} },
		{ id: 'coast', name: 'What kind of shore?', lesson: 'coasts', make(random) {
			const one = anyOf(random, COASTS);
			return { ask: 'Which of these is it?', figure: { coast: { kind: one[0], names: false } }, choices: words(random, one[1], from(random, COASTS, one)), worked: one[2], after: { coast: { kind: one[0] } } };
		} },
		{ id: 'iceform', name: 'What did the ice leave?', lesson: 'ice', make(random) {
			const one = anyOf(random, ICE);
			return { ask: one.id === 'esker' ? 'This is seen from above. What is it?' : 'This is seen from the side. What is it?', figure: { ice: { kind: one.id, names: false } }, choices: words(random, one.name, others(random, ICE, one).map(({ name, what }) => [name, `That’s ${small(what)}`])), worked: `${one.name}. ${one.made}` };
		} },
		{ id: 'iceway', name: 'Which way did ice go?', lesson: 'ice', make(random) {
			const kind = anyOf(random, ['drumlin', 'sheepback']), flow = anyOf(random, [1, -1]), side = flow > 0 ? 'right' : 'left', other = flow > 0 ? 'left' : 'right';
			return { ask: `This is ${kind === 'drumlin' ? 'a drumlin, a hill of till' : 'a bump of bare bedrock'}, from the side. Which way was the ice going?`, figure: { ice: { kind, flow, names: false } }, choices: words(random, `To the ${side}`, mixed(random, [[`To the ${other}`, kind === 'drumlin' ? 'A drumlin’s steep, blunt end faces the ice, and its tail trails away.' : 'Ice grinds the side it climbs smooth, and breaks blocks off the far side.'], ['Toward you', 'Its shape is stretched from side to side.'], ['Straight down', 'Ice presses down, but it’s the sliding that shapes things.']])), worked: kind === 'drumlin' ? 'The steep end faces where the ice came from.' : 'The smooth side faces where the ice came from. It’s the opposite of a drumlin, so check if it’s rock or till first.', after: { ice: { kind, flow } } };
		} },
		{ id: 'frozen', name: 'Frozen ground', lesson: 'frozen', make(random) { const [ask, right, wrong, worked] = anyOf(random, FROZEN); return { ask, choices: words(random, right, wrong), worked }; } },
		{ id: 'bench', name: 'Hard and soft beds', lesson: 'bench', make(random) {
			const [dip, name] = anyOf(random, [[0, 'Mesa'], [anyOf(random, [8, 12, 20]), 'Cuesta'], [anyOf(random, [50, 60, 75]), 'Hogback']]);
			return { ask: `A hard bed between soft ones ${dip ? `dips ${dip}°` : 'lies flat'}. After it’s worn for a long time, what hill does it make?`, choices: words(random, name, mixed(random, [['Mesa', 'That needs the hard bed to lie flat.'], ['Cuesta', 'That needs a gentle dip, under about 30°.'], ['Hogback', 'That needs a steep dip.'], ['Drumlin', 'Ice makes those, out of till.']].filter(([other]) => other !== name))), worked: { Mesa: 'A flat, hard cap makes a flat top.', Cuesta: 'Gentle on one side, along the bed, and steep on the other.', Hogback: 'Steep on both sides, like the back of a pig.' }[name], after: { bench: { dip } } };
		} },
		{ id: 'shape', name: 'Read the contours', lesson: 'contours', make(random) {
			const one = anyOf(random, SHAPES);
			return { ask: 'What shape is this ground?', figure: { contours: { kind: one[0], cut: false } }, choices: words(random, one[1], from(random, SHAPES, one)), worked: one[2], after: { contours: { kind: one[0] } } };
		} },
		{ id: 'mapslope', name: 'Slope from a map', lesson: 'contours', make(random) {
			const step = anyOf(random, [5, 10, 20]), lines = between(random, 2, 8), along = anyOf(random, [100, 200, 250, 400, 500]), up = step * lines, right = up / along * 100;
			return { ask: `The lines on a map are ${step} m apart in height. Going ${along} m across the ground, you climb ${lines} of them. How steep is it?`, choices: numbers(random, right, [[lines / along * 100, 'Each line is more than 1 m. Times the step.'], [along / up, 'Upside down. It’s up ÷ along.'], [right * 2, 'Up ÷ along × 100.'], [right / 2, 'Up ÷ along × 100.'], [up, up === right ? '' : 'That’s how many metres you went up.']].filter(([, why]) => why), value => `${say(value)}%`), worked: `${lines} × ${step} = ${up} m up, over ${along} m. That’s ${say(right)}%, or ${say(Land.degrees(right))}°.` };
		} },
		{ id: 'made', name: 'What made it?', lesson: 'saskatchewan', make(random) {
			const one = anyOf(random, MADE), WHERE = { spillway: 'the Qu’Appelle Valley, 2 km wide with a small river in it', lakeplain: 'the dead-flat clay around Regina', parabolic: 'the U-shaped dunes of the Great Sand Hills', hummocks: 'the lumpy hills and sloughs of the Missouri Coteau', esker: 'the winding gravel ridges up north', delta: 'the wetlands around Cumberland House', badlands: 'the striped, bare hills of the Big Muddy', slump: 'the bumpy, stepped sides of the Qu’Appelle Valley', drumlin: 'the swarms of egg-shaped hills near Reindeer Lake', sinkhole: 'the round hole of Crater Lake, in the southeast', cuesta: 'the Manitoba Escarpment, steep on the east and gentle on the west', oxbow: 'the horseshoe lakes by the Souris River' };
			return { ask: `What made ${WHERE[one.id]}?`, choices: words(random, one.made, others(random, MADE, one).map(({ name, made }) => [made, `That makes ${/^[aeiou]/i.test(name) ? 'an' : 'a'} ${small(name)}.`.replace('a badlands', 'badlands').replace('a hummocky', 'hummocky')])), worked: `It’s ${one.id === 'badlands' || one.id === 'hummocks' ? '' : /^[aeiou]/i.test(one.name) ? 'an ' : 'a '}${small(one.name)}. ${one.spot}` };
		} },
	];

	return { KINDS, tree };
})();
