// The practice problems. Each kind makes a new one every time, with wrong answers that come from
// real mistakes, so a wrong pick can say what likely happened. Nothing here touches the page.
//   id, name, lesson    lesson is where it's taught (lessons.js)
//   make(random)        { ask, figure, choices: [{ text, right, why }], worked, after }
//                       figure and after are { sign }, { beds } and so on: what figures.js draws
const Practice = (function () {
	const { say, whole } = Draw, { anyOf, between, mixed, words, numbers, asked, which } = Problems, small = name => name[0].toLowerCase() + name.slice(1);
	const { SIGNS, BURROWS, ZONES, PLACES, SOURCES, LIMES } = Sediments, UP = { cross: 'The layers curve to meet the bottom gently, and are cut off sharply at the top', graded: 'It’s coarse at the bottom and fine at the top', cracks: 'The cracks narrow downward', loads: 'The mud squeezes up in points, and the sand bulges down', wave: 'The sharp crests point up', mats: 'The domes bulge up' };

	const TRAVEL = [
		['A sandstone has jagged grains of every size, with lots of pink feldspar. What does that say?', 'It hardly went anywhere, and was buried fast', [['It’s been on a beach for a long time', 'That would make it clean, round and even.'], ['It blew around a desert', 'Wind rounds grains and sorts them well.'], ['It’s from the deep sea', 'That’s usually fine, and well mixed.']], 'Feldspar breaks down, and corners wear off. Neither had time.'],
		['Which has probably travelled the longest?', 'Clean, round quartz, all one size', [['Pebbles of granite', 'Granite breaks down along the way.'], ['Jagged sand with mica and feldspar', 'Those don’t last long.'], ['A mix of mud, sand and stones', 'Nothing has sorted it yet.']], 'Only the toughest mineral is left, and it’s been washed again and again.'],
		['Granite is about a third quartz. Why is river sand below it over half quartz?', 'Its feldspar and mica turned to clay and washed on', [['Quartz grows in rivers', 'It only survives there.'], ['Quartz is heavier, so it stays', 'It’s about as heavy as feldspar.'], ['The granite must have changed', 'The same granite gives sand richer in quartz.']], 'The clay ends up as mud, farther down. One rock makes both.'],
		['When can round grains mislead you?', 'They were worn round before, in an older sandstone', [['When they’re quartz', 'Quartz can be well rounded by one long trip.'], ['When they’re small', 'Small grains are harder to round, so round ones say even more.'], ['When it’s cemented', 'Cement doesn’t change the grain inside.']], 'Sand gets used over and over. Look for traces of old cement on the grains.'],
		['Rock wears down much faster in a hot, wet place. What’s left behind?', 'Clay, with rusty iron and aluminium', [['Fresh feldspar', 'That goes first.'], ['Salt', 'Rain carries that off.'], ['Limestone', 'It dissolves in rain.']], 'Taken far enough, that’s laterite, and bauxite, which is aluminium ore.'],
	];
	const SHALES = [
		['A shale is black and smells of oil. What does that suggest?', 'There was no oxygen where it settled', [['It’s been burned', 'Heat alone doesn’t do that.'], ['It’s full of iron', 'Iron makes it red or green.'], ['It formed on land', 'It can, in swamps, but black shale is mostly from still sea water.']], 'Dead things didn’t rot, so their carbon stayed. That’s where oil comes from.'],
		['A mudstone is red, all the way through. What does that suggest?', 'There was air around when it formed', [['It’s from the deep sea', 'Deep red clay exists, but it’s rare in the rock record.'], ['It has copper in it', 'Copper stains green or blue.'], ['It’s been near magma', 'Baked mud can go red, but only close by.']], 'Iron rusts in air. Red beds are often from rivers and dry lakes.'],
		['A shale has swelling clay in it. What trouble does that make in a hole?', 'It swells and falls in when fresh water reaches it', [['It wears out the bit', 'It’s soft. Sandstone and chert do that.'], ['It loses mud into the rock', 'It’s far too tight for that.'], ['It gives off gas', 'Some shales do, but not because of the clay.']], 'Drillers use potassium salt or oil in the mud to stop it.'],
		['What’s the difference between shale and mudstone?', 'Shale splits into thin sheets', [['Shale is older', 'Age doesn’t come into it.'], ['Mudstone is coarser', 'Both are mud.'], ['Mudstone has fossils', 'Either can.']], 'The clay flakes lie flat in shale. Burrowing mixes them up, and then it breaks in chunks.'],
	];
	const CARBON = [
		['A dolomite has ghosts of shells and corals in it. How did that happen?', 'It was limestone, then magnesium swapped in', [['Dolomite shells', 'Hardly any animal makes them.'], ['It’s from deep water', 'Corals like it shallow.'], ['The shells fell in later', 'They’re part of the rock.']], 'Magnesium-rich water moved through it. That often leaves bigger holes, so it’s good for oil.'],
		['Limestone is common in shallow warm sea, but missing below about 4 to 5 km deep. Why?', 'It dissolves in cold, deep water', [['Nothing lives there', 'Plenty of shells sink down from above.'], ['It’s too dark to form', 'Shells fall from the sunlit water.'], ['It turns to salt', 'It can’t.']], 'Cold water under pressure holds more carbon dioxide, which makes it acid. The shells melt away like snow.'],
		['A limestone has lumps of glassy, very hard rock that scratches steel. What are they?', 'Chert', [['Dolomite', 'That’s softer than steel.'], ['Calcite veins', 'A knife scratches them.'], ['Salt', 'A fingernail nearly scratches it.']], 'Tiny skeletons of silica dissolved, and grew back as chert. It wears out drill bits quickly.'],
		['Limestone has tiny round grains, like fish eggs. What are they, and where from?', 'Ooids, from warm water with strong waves or tides', [['Fish eggs', 'It’s only a likeness.'], ['Worn-down shells', 'Those aren’t in rings. Ooids grow layer by layer as they roll.'], ['Volcanic ash', 'That doesn’t fizz.']], 'They need to be rolled around all the time, so there’s no mud between them.'],
		['How do you tell limestone from dolomite in the field?', 'Drip acid on it. Limestone fizzes right away', [['By colour', 'Both come in most colours.'], ['By weight', 'Dolomite is a little heavier, but not enough to feel.'], ['Lick it', 'That works for salt.']], 'Dolomite only fizzes well once it’s scratched to powder, or if the acid is warm.'],
	];
	const AFTER = [
		['A sandstone has quartz crystals grown onto its grains. When does most of that happen?', 'Deep, once it’s past about 80 °C', [['Right after it’s laid down', 'It’s far too cool then.'], ['When it’s back at the surface', 'That’s when rust and calcite change.'], ['While it’s blowing around', 'Grains only wear down then.']], 'That’s a few kilometres down. If oil gets in first, it can hold the cement off.'],
		['Two sands have 18% pores. One flows well and one hardly at all, and the bad one has hairy illite. Why?', 'The hairs clog the paths between pores', [['It has fewer pores', 'They’re the same.'], ['Its grains are bigger', 'Bigger grains flow better.'], ['Illite is heavy', 'Weight doesn’t matter here.']], 'How much room there is, and how easily things move, aren’t the same. Always ask for both.'],
		['Feldspar grains in a buried sand are full of holes. What did that?', 'Acid water, from nearby mud as it heated up', [['Worms', 'Not in a hard grain, kilometres down.'], ['The drill bit', 'That breaks grains. It doesn’t etch them.'], ['They were always like that', 'They’d have broken on the way.']], 'It opens new room, though the clay it makes often fills some of it back in.'],
		['A shale has much more pressure in its pores than water alone would give. Why?', 'It was buried faster than its water could get out', [['It’s hotter', 'That adds some, but it isn’t the main reason.'], ['It has salt in it', 'Salt doesn’t push.'], ['It’s old', 'Older usually means more time to leak.']], 'That’s overpressure. If a hole reaches it without heavy enough mud, the well can kick.'],
		['Limestone is cut by jagged, dark seams, like a graph. What are they?', 'Stylolites: some of it dissolved under pressure', [['Cracks', 'They look like it, but rock is missing, not moved apart.'], ['Burrows', 'Those are tubes.'], ['Mud cracks', 'Those are wedges, from the top.']], 'The dark line is what wouldn’t dissolve. They can block flow up and down.'],
	];

	// The ones that can be read from a drawing alone, whichever way it's turned
	const CLEAR = ['cross', 'trough', 'wind', 'climb', 'wave', 'scour', 'graded', 'loads', 'balls', 'flutes', 'convolute', 'dish', 'volcano', 'hooked', 'cracks', 'roots', 'burrowed', 'mats', 'geopetal', 'pillow', 'lava', 'spinifex'];
	const bank = (id, name, lesson, list) => ({ id, name, lesson, make: random => asked(random, list) });  // [question, right answer, [[wrong answer, why]], worked]

	const KINDS = [
		{ id: 'travel', name: 'Weathering and maturity', lesson: 'travel', make: random => asked(random, TRAVEL) },
		bank('chemical', 'Chemical weathering', 'chemical', [
			['Which elements does rain take out of feldspar first?', 'Calcium, sodium and potassium', [['Aluminum and iron', 'Those stay behind, in clay and rust'], ['Silicon and oxygen', 'Most of that stays, in clay'], ['Gold and silver', 'Feldspar has almost none']], 'What’s left is richer in aluminum, so the index rises.'],
			['A sediment has a CIA of 52. What does that suggest?', 'It hardly weathered: cold, dry or buried fast', [['It’s from a rainforest', 'That would be over 85'], ['It’s pure clay', 'That’s near 100'], ['It’s limestone', 'The index isn’t for limestone']], 'Fresh granite is about 50.'],
			['What does the deepest weathering in the tropics leave?', 'Bauxite, the ore of aluminum', [['Fresh sand', 'That’s from little weathering'], ['Rock salt', 'That’s from drying water'], ['Coal', 'That’s plants']], 'Everything else has washed away.'],
			['What’s the red, clay-rich zone beneath the Athabasca sandstone?', 'An old weathered land surface', [['A lava flow', 'It’s changed gneiss'], ['Glacial till', 'It’s far older than the ice age'], ['An ore body', 'Ore can sit in it, but it’s not ore']], 'Rain and rivers worked on it before the sand came.'],
		]),
		bank('paleosols', 'Ancient soils', 'paleosols', [
			['What’s the best single sign of an ancient soil?', 'Roots, tapering and branching down', [['Shells', 'Those mean water'], ['Ripples', 'Those mean moving water'], ['Salt crystals', 'Those mean drying, with or without soil']], 'Plants have to have grown right there.'],
			['White calcite lumps in a red paleosol mean what climate?', 'Dry, at least seasonally', [['Rainy all year', 'The lime would wash out'], ['Frozen', 'That leaves other marks'], ['Under the sea', 'Soils don’t form there']], 'It’s called caliche.'],
			['A grey clay with roots lies right under a coal seam. What was it?', 'The soil the swamp grew in', [['A volcanic ash', 'That has no roots in place'], ['A lake bottom', 'It would be layered'], ['A lava top', 'That would be baked and bubbly']], 'It’s called underclay.'],
			['Why are thick paleosols useful between drill holes?', 'They took a long time, so they mark a real break', [['They’re radioactive', 'Not specially'], ['They hold oil', 'They’re usually tight'], ['They’re always red', 'They come in many colours']], 'The land stood still for thousands of years.'],
		]),
		{ id: 'phi', name: 'Millimetres and phi', lesson: 'grains', make(random) {
			const value = between(random, -5, 6), size = Grains.size(value), write = mm => `${say(mm, 4)} mm`;
			return random() < 0.5 ? { ask: `A grain is phi ${say(value)}. How big is that?`, choices: numbers(random, size, [[Grains.size(-value), 'Other way around. Bigger phi means smaller.'], [size * 2, 'One step too big.'], [size / 2, 'One step too small.'], [Math.abs(value) || 3, 'Phi counts halvings. It isn’t millimetres.']], write), worked: `1 mm is phi 0, and each step up halves it. ${value === 0 ? 'So it’s 1 mm' : value > 0 ? `${value} halvings of 1 mm is ${say(size, 4)} mm` : `${-value} doublings of 1 mm is ${say(size, 4)} mm`}: ${small(Grains.named(size * 0.99).name)}.` }
				: { ask: `A grain is ${say(size, 4)} mm. What’s that in phi?`, choices: words(random, say(value), [[say(-value), 'Smaller grains have bigger numbers.'], [say(value + 1), 'One halving too many.'], [say(value - 1), 'One halving too few.'], [say(value + 2), 'Count the halvings from 1 mm.']]), worked: `Count how many times you halve 1 mm to get there${value < 0 ? '. Doubling counts as minus' : ''}: phi ${say(value)}.` };
		} },
		bank('rounding', 'Shape and rounding', 'rounding', [
			['What’s the difference between round and spherical?', 'Round is worn corners. Spherical is ball-shaped', [['None', 'A flat, worn disc is round but not spherical'], ['Round is for sand only', 'Both apply to any size'], ['Spherical means polished', 'That’s about the surface']], 'A brick is neither. A marble is both.'],
			['Which rounds sand fastest?', 'Wind', [['A deep river', 'Water cushions the grains'], ['A glacier', 'Ice breaks and scratches them'], ['Burial', 'Grains don’t move then']], 'In air, grains hit each other hard.'],
			['Why is silt never well rounded?', 'It’s too light to hit anything hard', [['It’s too young', 'Age doesn’t matter'], ['It’s made of clay', 'It’s mostly quartz'], ['It dissolves', 'It hardly does']], 'Water or air carries it past the others.'],
			['A flat-sided, scratched pebble suggests what?', 'Ice', [['A desert wind', 'That polishes and pits'], ['A beach', 'That makes smooth discs'], ['A volcano', 'That makes rough or bubbly pieces']], 'Glaciers drag stones along rock.'],
		]),
		bank('settling', 'Settling', 'settling', [
			['A silt grain is twice as wide as another. How much faster does it fall?', '4 times', [['2 times', 'The width counts twice over'], ['8 times', 'That’s its volume, but drag grows too'], ['The same', 'Larger ones always fall faster']], 'Stokes’ law goes with width squared.'],
			['Why does river mud clump when it meets the sea?', 'Salt lets clay flakes stick together', [['The sea is warm', 'It isn’t always'], ['Fish eat it', 'Some do, but that isn’t the main thing'], ['The mud freezes', 'It doesn’t']], 'The clumps sink far faster than single flakes.'],
			['A muddy flood slows down in a lake. What settles first?', 'The coarsest grains', [['The clay', 'That’s last'], ['Everything together', 'Only if it’s dumped at once'], ['The lightest', 'Those stay up longest']], 'That’s what makes a graded bed.'],
			['About how long would a clay flake take to fall 1 m in still water?', 'A few days', [['A few seconds', 'That’s coarse sand'], ['A few minutes', 'That’s fine sand or coarse silt'], ['A thousand years', 'Far too long']], 'About 30 cm a day.'],
		]),
		{ id: 'falling', name: 'Settling time', lesson: 'settling', make(random) {
			const [name, size] = anyOf(random, [['coarse sand, 1 mm across,', 1], ['fine sand, 0.2 mm across,', 0.2], ['silt, 0.02 mm across,', 0.02]]), deep = anyOf(random, [10, 20, 50, 100]), seconds = deep / Sums.settle(size), write = value => value < 90 ? `About ${say(value, 2)} seconds` : value < 7200 ? `About ${say(value / 60, 2)} minutes` : value < 172800 ? `About ${say(value / 3600, 2)} hours` : `About ${say(value / 86400, 2)} days`;
			const pace = { 1: '13 cm a second', 0.2: '2 cm a second', 0.02: 'a metre an hour' }[size];
			return { ask: `A grain of ${name} falls at about ${pace}. How long does it take to reach the bottom of ${deep} m of still water?`, choices: numbers(random, seconds, [[seconds * 10, 'Ten times too long. Check the units.'], [seconds / 10, 'Ten times too short. Check the units.'], [seconds * 60, 'That mixes up seconds and minutes, or minutes and hours.'], [seconds / 60, 'That mixes up seconds and minutes, or minutes and hours.']], write, 0.3), worked: `Depth divided by speed: ${deep} m at ${pace} is ${small(write(seconds))}.` };
		} },
		bank('entrain', 'Moving grains', 'entrain', [
			['Which takes the least current to start moving?', 'Fine sand', [['Clay that has settled', 'It sticks together'], ['Gravel', 'It’s heavy'], ['Boulders', 'Heavier still']], 'Smaller grains hide in still water by the bed, and stick.'],
			['Pebbles in a gravel lean to the north. Which way did the river flow?', 'South', [['North', 'They lean against the current'], ['East', 'The tilt gives the line of flow'], ['It wasn’t a river', 'Imbrication is a good sign of one']], 'They tilt down toward upstream.'],
			['How does silt mostly travel in a river?', 'Hung up in the water', [['Rolling on the bottom', 'That’s gravel and coarse sand'], ['Dissolved', 'It’s solid'], ['In the air', 'That’s dust']], 'It’s the suspended load, and gives rivers their colour.'],
			['Chips of mud sit at the base of a channel sand. What happened?', 'The flood tore up its own muddy bed', [['They came from far away', 'They’d fall apart'], ['They grew there', 'Those would be round, not chips'], ['Someone dropped them', 'Far too old']], 'They’re called rip-up clasts.'],
		]),
		bank('gravityflows', 'Sediment gravity flows', 'gravityflows', [
			['What holds up the grains in a turbidity current?', 'Swirling water', [['Stiff mud', 'That’s a debris flow'], ['Other grains hitting them', 'That’s a grain flow'], ['Gas bubbles', 'Not usually']], 'When it slows, they drop, largest first.'],
			['What did the 1929 cable breaks show?', 'How fast a turbidity current goes', [['How deep the sea is', 'That was known'], ['How old the sea floor is', 'Not from cables'], ['That cables rust', 'They snapped in order']], 'At least 60 km/h.'],
			['A bed of sandy mud holds stones at every level, with no grading. What was it?', 'A debris flow', [['A turbidite', 'That would be graded'], ['A river bar', 'That would be sorted'], ['A beach', 'That would be clean']], 'It moved and stopped as one mass.'],
			['What usually starts them?', 'Too much sediment on a slope, or an earthquake', [['Ordinary tides', 'They’re far too weak to move a whole slope'], ['Fish', 'Burrowing loosens mud, but doesn’t launch it'], ['Sunlight', 'It doesn’t reach']], 'Floods from rivers can do it too.'],
		]),
		{ id: 'flow', name: 'Bedforms and flow speed', lesson: 'flow', make(random) {
			const KIND = { still: ['Nothing moves', 'too slow to move it'], ripples: ['Ripples', 'enough to roll grains, but not to build dunes'], dunes: ['Dunes, making cross-beds', 'fast enough for dunes'], flat: ['Flat layers', 'so fast that dunes get planed off'], antidunes: ['Waves that build upstream', 'shallow and very fast'] };
			const grain = anyOf(random, [0.2, 0.25, 0.3, 0.4, 0.5]), speed = anyOf(random, [0.1, 0.35, 0.65, 0.7, 1.15, 1.8]), got = Grains.bed(grain, speed), order = Object.keys(KIND);
			if (!KIND[got]) return this.make(random);
			return { ask: `Shallow water flows over ${say(grain)} mm sand at ${say(speed)} m/s. What does the bed do?`, choices: words(random, KIND[got][0], mixed(random, order.filter(other => other !== got)).map(other => [KIND[other][0], order.indexOf(other) > order.indexOf(got) ? 'That needs faster water.' : 'It’s too fast for that.'])), worked: `At that speed it’s ${KIND[got][1]}. As water speeds up, sand goes: still, ripples, dunes, flat, then waves that build upstream.` };
		} },
		bank('crossbeds', 'Cross-bed sets', 'crossbeds', [
			['Average cross-set thickness is 30 cm. About how tall were the dunes?', '90 cm', [['30 cm', 'Their tops were cut off'], ['3 cm', 'Smaller than what’s left'], ['9 m', 'That’s nearer the river’s depth']], 'About three times the average set.'],
			['Why are cross-beds cut off at the top?', 'The next dune wore the top away', [['They dissolved', 'Not the reason'], ['The dune was flat on top', 'It had a crest'], ['They were stepped on', 'Feet leave dents, not flat cut-offs']], 'Only the base of each dune is kept.'],
			['Cross-beds dip at 34°. What does that suggest?', 'Wind-blown sand', [['Deep, slow water', 'Those rarely pass 30°'], ['Mud', 'It doesn’t make them'], ['Lava', 'It isn’t sand']], 'Dry sand holds a steeper slope than wet.'],
			['Scooped, bowl-shaped sets come from what?', 'Dunes with curved crests', [['Dunes with straight crests', 'Those make flat-based sets'], ['Raindrops', 'Those are tiny pits'], ['Burrows', 'Those are tubes']], 'It’s called trough cross-bedding.'],
		]),
		{ id: 'dunesize', name: 'Dune height from sets', lesson: 'crossbeds', make(random) {
			const thick = anyOf(random, [10, 20, 30, 40, 50, 80]), { tall } = Sums.dunes(thick / 100);
			return random() < 0.5 ? { ask: `Cross-bed sets average ${thick} cm thick. About how high were the dunes?`, choices: numbers(random, tall, [[thick / 100, 'That’s only what’s left. The top was cut off each time.'], [tall * 8, 'That’s nearer to how deep the water was.'], [thick / 290, 'Multiply. A set is thinner than its dune was.'], [tall * 3, 'That’s about three times too high.']], value => `${say(value, 2)} m`, 0.1), worked: `The dune was about 3 times its average set: ${thick} cm × 2.9 is ${say(tall, 2)} m.` }
				: { ask: `Dunes in a river were about ${say(tall, 2)} m high. About how deep was the water?`, choices: words(random, `${say(tall * 6, 2)} to ${say(tall * 10, 2)} m`, [[`${say(tall, 2)} to ${say(tall * 2, 2)} m`, 'Too shallow. The flow needs room above its dunes.'], [`${say(tall * 40, 2)} to ${say(tall * 60, 2)} m`, 'Too deep. In water like that they’d grow taller.'], [`${say(tall / 5, 2)} to ${say(tall / 2, 2)} m`, 'Then the dunes would stick out of the water.']]), worked: `Water is usually 6 to 10 times deeper than its dunes are high.` };
		} },
		{ id: 'sign', name: 'Sedimentary structures', lesson: 'marks', make(random) {
			const one = anyOf(random, SIGNS), wrong = mixed(random, SIGNS.filter(other => other !== one && !(['cross', 'herring'].includes(one.id) && ['cross', 'herring'].includes(other.id))));
			return random() < 0.6 ? { ask: one.id === 'flutes' ? 'You’re looking at the underside of a sandstone bed. What made these?' : 'What does this say?', figure: { sign: { kind: one.id, names: false } }, choices: words(random, one.means, wrong.map(({ means, look }) => [means, `Then you’d see: ${small(look)}.`])), worked: `${one.name}. ${one.look}. Where: ${small(one.where)}` }
				: { ask: `${one.means} What mark does that leave?`, choices: words(random, one.name, wrong.map(({ name, means }) => [name, means])), worked: `${one.name}: ${small(one.look)}.`, after: { sign: { kind: one.id } } };
		} },
		{ id: 'way', name: 'Current direction', lesson: 'marks', make(random) {
			const kind = anyOf(random, ['cross', 'current', 'flutes']), mirror = random() < 0.5, right = mirror ? 'To the left' : 'To the right', other = mirror ? 'To the right' : 'To the left', HOW = { cross: 'The layers slope down the way the current went.', current: 'The steep side of each ripple faces downstream.', flutes: 'The deep, blunt end of each scoop is upstream, and it fades out downstream.' };
			return { ask: kind === 'flutes' ? 'This is the underside of a bed. Which way did the flow go?' : 'Which way did the current go?', figure: { sign: { kind, names: false, mirror } }, choices: words(random, right, [[other, HOW[kind]], ['Back and forth', 'Then both sides would match, like wave ripples, or the slant would switch.'], ['You can’t tell', HOW[kind]]]), worked: `${right}. ${HOW[kind]}` };
		} },
		bank('storms', 'Wave and storm beds', 'storms', [
			['About how deep do waves stir the bottom?', 'Half the distance between crests', [['Their own height', 'Deeper than that'], ['Ten times their height', 'Not a good rule'], ['To any depth', 'They fade quickly']], 'Longer waves reach deeper.'],
			['What does hummocky cross-stratification record?', 'Storm waves on a shelf', [['A slow river', 'That makes ripples'], ['A salt lake', 'That makes evaporites'], ['A desert', 'That makes tall cross-beds']], 'Below ordinary waves, and above storm wave base.'],
			['Storm beds lie one on another with no mud between. What does that suggest?', 'Shallower water, where each storm removed the mud', [['Deeper water', 'More mud would be kept'], ['No storms', 'It’s all storm beds'], ['A lake in winter', 'Ice stops waves']], 'It’s called amalgamation.'],
			['Which part of a beach has thin, even, gently sloping layers?', 'The swash zone', [['The offshore', 'That’s mud'], ['The lagoon', 'That’s mud and plants'], ['The dunes behind', 'Those have steep cross-beds']], 'Each wave runs up and drains back.'],
		]),
		bank('tides', 'Tidal signs', 'tides', [
			['What leaves mud on the slanted layers of a tidal dune?', 'The pause when the tide turns', [['The strongest current', 'That moves sand'], ['A river flood', 'It might, but not twice a day'], ['Rain', 'It washes mud away']], 'It’s called slack water.'],
			['About how many tides fall between one spring tide and the next?', '28', [['2', 'That’s one day'], ['365', 'That’s days in a year'], ['7', 'That’s a few days']], 'Two a day, for about 14 days.'],
			['Where are the world’s highest tides?', 'The Bay of Fundy', [['Hudson Bay', 'Its tides are moderate'], ['The Mediterranean', 'It has almost none'], ['Lake Superior', 'Lakes have tiny ones']], 'Up to 16 m, at Burntcoat Head, Nova Scotia.'],
			['What can ancient tidal beds tell about the Moon?', 'It was closer, and days were shorter', [['It was made of salt', 'Salt would dissolve in the sea'], ['It had no effect', 'It drives the tides'], ['It was twice as heavy', 'Its mass hasn’t changed much']], 'Counting layers gives days in a month.'],
		]),
		bank('soft', 'Soft-sediment features', 'soft', [
			['What shows that folds are from before a rock hardened?', 'Only one bed is folded, and its top is cut off', [['Veins fill the folds', 'That’s later'], ['All beds are folded alike', 'That’s tectonic'], ['There’s cleavage', 'That needs heat and pressure']], 'The next bed came down flat on top.'],
			['Thin, saucer-shaped dark lines run through a sandstone. What made them?', 'Water escaping upward', [['Waves', 'Those make ripples'], ['Roots', 'Those branch'], ['Tides', 'Those make drapes']], 'They’re dish structures. The sand came down fast.'],
			['A sheet of sandstone cuts across shale. What is it?', 'A clastic dyke', [['A normal bed', 'It cuts across bedding'], ['An igneous dyke', 'Those aren’t made of sand'], ['A cross-bed', 'Far too large and steep']], 'Wet sand was squeezed into a crack.'],
			['Short, curved cracks in mudstone don’t join up. What are they likely?', 'Syneresis cracks, from under water', [['Mud cracks from drying', 'Those join into polygons'], ['Fault gouge', 'That’s crushed rock'], ['Burrows', 'Those are tubes']], 'Salty water shrank the mud. Don’t call it dry land.'],
		]),
		{ id: 'up', name: 'Way-up indicators', lesson: 'up', make(random) {
			const kind = anyOf(random, Object.keys(UP)), flip = random() < 0.5, one = SIGNS.find(({ id }) => id === kind);
			return { ask: 'This is drawn as you’d see it in a cliff. Is the bed the right way up?', figure: { sign: { kind, names: false, flip } }, choices: words(random, flip ? 'No, it’s upside down' : 'Yes, it’s the right way up', [[flip ? 'Yes, it’s the right way up' : 'No, it’s upside down', `Look again. The right way up: ${small(UP[kind])}.`], ['There’s no way to tell', `There is. The right way up: ${small(UP[kind])}.`]]), worked: `${one.name}. The right way up: ${small(UP[kind])}. Here it’s ${flip ? 'the other way, so the rock has been folded right over' : 'just like that'}.` };
		} },
		// ── Structures, how they form and which way was up ──
		{ id: 'structurename', name: 'Name the structure', lesson: 'identify', make(random) {
			const one = anyOf(random, Structures.LIST), [other, , theirs] = one.like, close = Structures.find(other), rest = mixed(random, Structures.LIST.filter(({ id, group }) => id !== one.id && id !== other && group !== one.group)).slice(0, 2);
			return { ask: 'What’s this called?', figure: { piece: { kind: one.id } }, choices: words(random, one.name, [[close.name, `That one: ${small(theirs)}.`], ...rest.map(({ name, look }) => [name, `That one: ${small(look)}.`])]), worked: `${one.name}. ${one.look}. ${one.means}` };
		} },
		{ id: 'howforms', name: 'How structures form', lesson: 'identify', make(random) {
			const one = anyOf(random, Structures.LIST), at = random() < 0.5 ? 0 : 2, others = one.steps.filter((_, i) => i !== at), far = anyOf(random, Structures.LIST.filter(({ group }) => group !== one.group)).steps[at];
			return { ask: `${one.name}: what happens ${at ? 'last' : 'first'}?`, choices: words(random, one.steps[at], [...others.map(step => [step, one.steps.indexOf(step) === 1 ? 'That’s the middle step.' : at ? 'That’s how it starts.' : 'That’s how it ends.']), [far, 'That’s for a different structure.']]), worked: `In order: ${one.steps.map(small).join('; then ')}.`, after: { formation: { kind: one.id } } };
		} },
		{ id: 'telling', name: 'Telling two apart', lesson: 'falsebeds', make(random) {
			const one = anyOf(random, Structures.LIST), [other, mine, theirs] = one.like, far = anyOf(random, Structures.LIST.filter(({ id, group }) => id !== other && group !== one.group));
			return { ask: `${one.name} or ${small(Structures.find(other).name)}? What would point to the first one?`, choices: words(random, mine, [[theirs, `That points to ${small(Structures.find(other).name)}.`], [far.look, `That’s ${small(far.name)}.`]]), worked: `${one.name}: ${small(mine)}. ${Structures.find(other).name}: ${small(theirs)}.`, after: { mixup: { kind: one.id } } };
		} },
		{ id: 'upright', name: 'Right way up, or not', lesson: 'trust', make(random) {
			const one = Structures.find(anyOf(random, CLEAR)), flip = random() < 0.5;
			return { ask: 'This is a cliff, as you’d see it. Is the bed the right way up?', figure: { piece: { kind: one.id, turn: flip ? 180 : 0 } }, choices: words(random, flip ? 'No, it’s overturned' : 'Yes, it’s the right way up', [[flip ? 'Yes, it’s the right way up' : 'No, it’s overturned', `Look again. The right way up: ${small(one.up)}`], ['There’s nothing here to tell by', `There is. The right way up: ${small(one.up)}`]]), worked: `${one.name}. ${one.up}`, after: { upright: { kind: one.id } } };
		} },
		{ id: 'onend', name: 'Beds standing on end', lesson: 'tilted', make(random) {
			const one = Structures.find(anyOf(random, CLEAR)), right = random() < 0.5, side = right ? 'To the right' : 'To the left', other = right ? 'To the left' : 'To the right';
			return { ask: 'These beds are vertical. Which way do they get younger?', figure: { piece: { kind: one.id, turn: right ? 90 : -90 } }, choices: words(random, side, [[other, `That’s toward the older side. The right way up: ${small(one.up)}`], ['Upward, as always', 'Only in flat beds that haven’t been turned over.']]), worked: `${one.name}. ${one.up} So turn it back in your head: the top was on the ${right ? 'right' : 'left'}.`, after: { upright: { kind: one.id } } };
		} },
		{ id: 'coreup', name: 'Younging from core', lesson: 'youngcore', make(random) {
			const one = Structures.find(anyOf(random, ['graded', 'scour', 'loads', 'geopetal', 'lava', 'spinifex', 'metagraded', 'dish', 'mats'])), flip = random() < 0.5;
			return { ask: 'The top of this piece is its up-hole end. Which way do the beds get younger?', figure: { corepiece: { kind: one.id, flip } }, choices: words(random, flip ? 'Down the hole' : 'Up the hole', [[flip ? 'Up the hole' : 'Down the hole', `Look again. ${one.up}`], ['It can’t be told without oriented core', 'Up or down the hole can. Only a compass direction needs orienting.']]), worked: `${one.name}. ${one.up}` };
		} },
		{ id: 'trust', name: 'Trusting a clue', lesson: 'trust', make(random) {
			const useless = random() < 0.5, one = anyOf(random, Structures.LIST.filter(({ trust }) => useless ? trust === 0 : trust === 3)), wrong = mixed(random, Structures.LIST.filter(({ trust }) => useless ? trust >= 2 : trust <= 1)).slice(0, 3);
			return { ask: useless ? 'Which of these can’t tell you which way was up?' : 'Which of these is the strongest clue to which way was up?', choices: words(random, one.name, wrong.map(({ name, up, limit, trust }) => [name, useless ? `It can: ${small(up)}` : trust ? `It’s weak. ${limit}` : `It says nothing. ${limit}`])), worked: `${one.name}. ${useless ? one.limit : one.up}`, after: { upright: { kind: one.id } } };
		} },
		{ id: 'overturned', name: 'Overturned by the numbers', lesson: 'tilted', make(random) {
			const [dips, away] = anyOf(random, [['west', 'east'], ['east', 'west'], ['north', 'south'], ['south', 'north']]), dip = anyOf(random, [35, 50, 65, 75, 85]), isOver = random() < 0.5;
			return { ask: `A bed dips ${dip}° to the ${dips}. Graded beds show it gets younger to the ${isOver ? away : dips}. What is it?`, choices: words(random, isOver ? 'Overturned' : 'The right way up', [[isOver ? 'The right way up' : 'Overturned', isOver ? `Then it would get younger to the ${dips}, the way it dips.` : `Then it would get younger to the ${away}, away from its dip.`], ['Vertical', `A dip of ${dip}° isn’t vertical.`]]), worked: 'The right way up, a bed gets younger the way it dips. Overturned, it’s the opposite.' };
		} },
		{ id: 'limb', name: 'Bedding against cleavage', lesson: 'cleavageup', make(random) {
			const [side, opposite] = anyOf(random, [['west', 'east'], ['east', 'west'], ['north', 'south'], ['south', 'north']]), kind = anyOf(random, ['over', 'steep', 'opposite']), cleavage = anyOf(random, [45, 50, 55, 60]), bed = kind === 'over' ? cleavage + anyOf(random, [15, 20, 25]) : cleavage - anyOf(random, [15, 20, 25]), isOver = kind === 'over';
			return { ask: `Bedding dips ${bed}° ${side}. Cleavage dips ${cleavage}° ${kind === 'opposite' ? opposite : side}. If the rock was folded once, what are the beds?`, choices: words(random, isOver ? 'Overturned' : 'The right way up', [[isOver ? 'The right way up' : 'Overturned', isOver ? 'Then cleavage would be the steeper one.' : kind === 'opposite' ? 'They dip opposite ways, which only happens on the right-way-up side.' : 'Then bedding would be the steeper one.'], ['At a fold hinge', 'There, bedding and cleavage are about square to each other, across the whole outcrop.']]), worked: isOver ? 'They dip the same way, and bedding is steeper: overturned.' : kind === 'opposite' ? 'They dip opposite ways: the right way up.' : 'They dip the same way, and cleavage is steeper: the right way up.' };
		} },
		{ id: 'younglog', name: 'Reading a younging log', lesson: 'youngmap', make(random) {
			const flips = between(random, 0, 3), count = flips + between(random, 4, 5), turns = mixed(random, Array.from({ length: count - 1 }, (_, i) => i + 1)).slice(0, flips); let way = random() < 0.6 ? 'up' : 'down', depth = between(random, 2, 9) * 10;
			const readings = Array.from({ length: count }, (_, i) => { if (turns.includes(i)) way = way === 'up' ? 'down' : 'up'; depth += between(random, 8, 40); return { depth, way, name: Structures.find(anyOf(random, ['graded', 'loads', 'scour', 'cross', 'flutes'])).name }; }), write = many => many === 0 ? 'None' : many === 1 ? 'One' : ['Two', 'Three', 'Four', 'Five'][many - 2];
			return { ask: 'Arrows point the way it gets younger. At least how many fold hinges or faults does this hole cross?', figure: { younglog: { readings } }, choices: words(random, write(flips), [flips + 1, flips + 2, flips - 1, flips - 2].filter(many => many >= 0).map(many => [write(many), many > flips ? 'Count only the places where the arrow changes.' : 'It changes more often than that.'])), worked: flips ? `The arrow changes ${flips === 1 ? 'once' : `${flips} times`}. Each change needs a hinge or a fault.` : 'The arrow never changes. There could still be faults, or folds the hole missed.', after: { younglog: { readings, runs: Structures.younging(readings.map(one => ({ ...one, weight: 3 }))).runs } } };
		} },
		{ id: 'climbangle', name: 'Angle of climb', lesson: 'ripples', make(random) {
			const along = anyOf(random, [10, 20, 40, 50]), up = along * anyOf(random, [0.1, 0.2, 0.3, 0.5]), angle = Math.atan(up / along) * 180 / Math.PI;
			return { ask: `Ripples move ${say(along)} cm an hour while the bed builds up ${say(up)} cm an hour. At what angle do they climb?`, choices: numbers(random, angle, [[90 - angle, 'Upside down. It’s how fast it builds up, divided by how fast it moves.'], [100 * up / along, 'That’s a percent slope, not degrees.'], [angle * 3, 'About three times too steep.'], [angle / 3, 'About three times too gentle.']], value => `${say(value, 2)}°`, 0.12), worked: `The slope is ${say(up)} ÷ ${say(along)} = ${say(up / along, 2)}. The angle with that tangent is ${say(angle, 2)}°. ${angle > 15 ? 'Steep enough to keep whole ripples.' : 'The upstream sides are worn away.'}`, after: { climbing: { rise: 10 * up / along } } };
		} },
		{ id: 'apparent', name: 'Apparent dip', lesson: 'blocks', make(random) {
			const real = anyOf(random, [20, 25, 30]), cut = anyOf(random, [30, 45, 60, 75]), radians = Math.PI / 180, got = Math.atan(Math.tan(real * radians) * Math.cos(cut * radians)) / radians;
			return { ask: `Cross-beds slope at ${real}°. You see them on a face cut ${cut}° from the way they slope. How steep do they look?`, choices: numbers(random, got, [[real, 'Only on a face straight along the slope.'], [Math.atan(Math.tan(real * radians) * Math.sin(cut * radians)) / radians, 'That uses the sine. The angle was measured from the slope, so use the cosine.'], [Math.min(80, real + cut / 3), 'It never looks steeper than it is.'], [got / 2.2, 'Too gentle.']], value => `${say(value, 2)}°`, 0.12), worked: `The tangent of ${real}°, times the cosine of ${cut}°, is ${say(Math.tan(got * radians), 2)}. That’s ${say(got, 2)}°. A face at 90° would show flat lines.`, after: { cutface: { angle: cut } } };
		} },
		bank('ripples', 'Ripples', 'ripples', [
			['What do steeply climbing ripples say about time?', 'The bed built up in hours', [['It took thousands of years', 'Then ripples would have been worn away over and over'], ['It was dry for a while', 'They form under water'], ['Nothing at all', 'The climb is a ratio of two speeds']], 'Sand was raining down as they moved.'],
			['Why can’t ripples tell you how deep the water was?', 'Their size hardly changes with depth', [['They only form in one depth', 'They form at any depth, even the deep sea'], ['They’re too small to measure', 'They’re easy to measure'], ['They’re always worn off', 'Many are kept whole']], 'Dunes do grow with depth. Ripples grow with grain size.'],
			['Which sand can’t make current ripples?', 'Coarse sand, over about 0.7 mm', [['Very fine sand', 'It does easily'], ['Medium sand', 'It does easily'], ['Any quartz sand', 'Most ripples are in quartz sand']], 'Coarse sand goes to a flat bed, then dunes.'],
			['Which surface in rippled rock slopes up, downstream?', 'The boundary between climbing sets', [['The slanted layers inside', 'They slope down, downstream'], ['The base of the bed', 'It’s about flat'], ['A mud drape', 'It follows the ripple’s shape']], 'The steeper it is, the faster sand was settling.'],
		]),
		bank('blocks', 'Structures in 3D', 'blocks', [
			['On which face do trough cross-beds look like bowls?', 'Across the flow', [['Along the flow', 'There, they’re slanted'], ['On top', 'There, they’re nested curves'], ['On every face', 'That’s nearer to hummocks']], 'You’re looking up or down the current.'],
			['Nested curves on a flat top of sandstone open to the north. Which way was the current?', 'North', [['South', 'They open downstream'], ['East or west', 'The rows run along the current'], ['It can’t say', 'It’s one of the best there is']], 'It’s called rib-and-furrow.'],
			['Which structure looks about the same on every face?', 'Hummocky beds', [['Tabular cross-beds', 'They’re slanted one way and flat the other'], ['Current ripples', 'They have a direction'], ['Point bar layers', 'They slope one way']], 'Waves came from all sides, with no steady direction.'],
			['Why look for a second face?', 'One face shows a slope that may be too gentle', [['The first is always wrong', 'It might be the true slope'], ['Rock differs on each side', 'It’s the same bed'], ['To find fossils', 'Handy, but not the reason']], 'It’s only the true slope along the flow.'],
		]),
		bank('windbeds', 'Wind-made layers', 'windbeds', [
			['What are pin-stripes in a sandstone?', 'Layers left by wind ripples', [['Mud drapes', 'Those are mud, from water'], ['Stylolites', 'Those are jagged, and in limestone'], ['Roots', 'Those branch']], 'Each is a fine line under slightly coarser sand.'],
			['Sand that avalanches down a dune leaves what?', 'Wedges a few centimetres thick', [['Flat clay layers', 'Clay blows away'], ['Pebble beds', 'Wind can’t move pebbles'], ['Cracks', 'Dry sand doesn’t crack']], 'It’s called grain flow, and it lets fluid through best.'],
			['Which would argue against a wind dune?', 'Mica flakes and mud chips in the cross-beds', [['Frosted grains', 'That’s for wind'], ['Very even sand', 'That’s for wind'], ['Sets 5 m thick', 'That’s common in dunes']], 'Mica and mud are blown right away.'],
			['How steep can the steep side of a dry dune be?', 'About 34°', [['About 10°', 'It’s much steeper'], ['About 60°', 'Dry sand would slide'], ['Straight up', 'Only damp sand does that, briefly']], 'It’s the angle dry sand rests at.'],
		]),
		bank('fastbeds', 'Fast, shallow water', 'fastbeds', [
			['What does parting lineation tell you?', 'The line of the flow, but not which end', [['How deep it was', 'Not directly'], ['Which way was up', 'Flat layers can’t'], ['How old it is', 'Not at all']], 'The streaks run along the current.'],
			['Which way do antidune layers slope?', 'Upstream', [['Downstream', 'That’s dunes'], ['Straight down', 'They’re very gentle'], ['Toward land', 'That isn’t what sets them']], 'Sand settles on the upstream side.'],
			['Low wedges of even sand, with dark bands of heavy minerals, suggest what?', 'A beach', [['A deep-sea fan', 'Its sand is graded, with mud'], ['A swamp', 'It’s mud and coal'], ['A reef', 'It’s limestone']], 'Swash sorts by weight as it drains.'],
			['Flat layers in fine sand and in mud: what’s the difference?', 'Sand means fast water, and mud means still water', [['There’s none', 'The grain size changes the meaning'], ['Mud means fast water', 'Mud can’t settle then'], ['Sand means wind', 'It can, but fast water is more common']], 'Always read the structure with its grain size.'],
		]),
		bank('channels', 'Channels and gravel', 'channels', [
			['Which way do flat pebbles lean in a river?', 'Down toward upstream', [['Down toward downstream', 'The current would flip them'], ['Toward the banks', 'Not usually'], ['Any way at all', 'A strong flow lines them up']], 'It’s called imbrication.'],
			['Point bar layers slope which way?', 'Across the river, toward its channel', [['Downstream', 'That’s the smaller cross-beds inside'], ['Upstream', 'That’s flat pebbles'], ['They’re flat', 'They slope at 5 to 15°']], 'The bar grows sideways as the bend moves.'],
			['What’s a lag?', 'The heaviest material, left on a scoured surface', [['Mud that settled late', 'That’s a drape'], ['A slow river', 'It’s a deposit'], ['A gap in the core', 'That’s lost core']], 'Gold and diamonds gather there too.'],
			['Mud chips fill the base of a sandstone. Where are they from?', 'Close by', [['Hundreds of kilometres away', 'They’d fall apart'], ['A volcano', 'They’re mudstone'], ['Below, long afterward', 'They came with the sand']], 'The flow tore up its own bed or bank.'],
		]),
		bank('waveripples', 'Wave ripples', 'waveripples', [
			['How do wave ripples look from above?', 'Long, straight crests that fork', [['Short crescents', 'Those are current ripples'], ['Polygons', 'Those are mud cracks'], ['Round pits', 'Those are raindrops or gas']], 'The fork is a very good sign.'],
			['Ripple crests run northwest. Which way did the shore run, roughly?', 'Northwest', [['Northeast', 'Waves bend until their crests line up with the shore'], ['North', 'About 45° off'], ['It can’t be guessed', 'It’s rough, but useful']], 'Waves turn to face the shore as it gets shallow.'],
			['Ripples lean a little one way, but have straight, forking crests. What made them?', 'Waves and a current together', [['Wind', 'Wind ripples are very low, with coarse crests'], ['A turbidity current', 'It has no back-and-forth'], ['Ice', 'It doesn’t make ripples']], 'They’re called combined-flow ripples.'],
			['Do wave ripples prove shallow water?', 'Only that waves reached the bottom', [['Yes, under 1 m', 'Storm waves can reach 100 m'], ['Yes, a beach', 'They’re on open shelves too'], ['No, they mean deep sea', 'Waves don’t reach there']], 'Look at what’s around them.'],
		]),
		bank('flaser', 'Sand and mud mixed', 'flaser', [
			['Rippled sand has wisps of mud in its troughs. What’s it called?', 'Flaser bedding', [['Lenticular bedding', 'That’s mostly mud'], ['Wavy bedding', 'That’s about half and half'], ['Massive bedding', 'That has no layers']], 'Mostly sand.'],
			['Going up, flaser changes to wavy, then lenticular. What does it mean?', 'Weaker currents, or less sand', [['Stronger currents', 'Then the mud would go'], ['It’s overturned', 'It can change either way'], ['It dried out', 'You’d want cracks for that']], 'On a tidal flat, that’s moving toward land.'],
			['What best shows that mixed sand and mud is tidal?', 'Paired drapes, with a thick-and-thin rhythm', [['Any mud at all', 'Rivers and storms leave mud too'], ['Ripples', 'They’re everywhere'], ['A dark colour', 'It only means carbon']], 'It takes two pauses a tide, and two weeks of tides.'],
			['Why do thin mud wisps matter in a reservoir?', 'They block flow up and down', [['They hold most of the oil', 'They hold almost none'], ['They make it radioactive', 'Only slightly'], ['They dissolve', 'Clay doesn’t']], 'It can still flow well sideways.'],
		]),
		bank('grading', 'Graded beds', 'grading', [
			['What’s the best way to find the base of a graded bed?', 'The sharp contact', [['The darkest part', 'That’s usually the muddy top'], ['The side facing down', 'It may be overturned'], ['The thickest part', 'Beds don’t have one']], 'Sand over mud is sudden. Sand into mud is gradual.'],
			['A 20 m succession gets coarser upward over many beds. Is it overturned?', 'Not from that', [['Yes, coarse is always the base', 'Only within one bed, and not always'], ['Yes, if it’s old', 'Age doesn’t matter'], ['It’s impossible', 'Deltas and beaches do it']], 'Coarsening-upward successions are normal. Look inside single beds.'],
			['What makes a bed coarser upward?', 'Grains jostling in a dense, moving layer', [['Slow settling in still water', 'That gives finer upward'], ['Burrowing', 'That mixes it'], ['Waves', 'They sort it, but don’t do that']], 'Small grains fall between large ones.'],
			['Only the largest grains get finer upward, with mud all through. What was the flow like?', 'Dense', [['Thin and clear', 'Then every size would grade'], ['Very slow', 'It wouldn’t carry pebbles'], ['Made of wind', 'Wind leaves no mud']], 'It’s called coarse-tail grading.'],
		]),
		bank('rhythmites', 'Varves and dropstones', 'rhythmites', [
			['When does the clay in a varve settle?', 'In winter, under ice', [['In spring floods', 'That’s silt and sand'], ['In summer', 'Water is too stirred'], ['All at once, each century', 'It’s every year']], 'Nothing stirs the water, so even clay comes down.'],
			['How do you tell a dropstone from a stone that rolled in?', 'Layers are dented beneath it', [['It’s larger', 'Either can be any size'], ['It’s round', 'Either can be'], ['It’s white', 'Colour says nothing']], 'It fell from above, onto soft mud.'],
			['What’s the general word for a repeated pair of layers?', 'Rhythmite', [['Varve', 'Only if each is one year'], ['Turbidite', 'Only if a turbidity current made it'], ['Seismite', 'That’s from an earthquake']], 'Use it until you can show what made them.'],
			['Which has dropstones about 2.3 billion years old?', 'The Gowganda Formation, Ontario', [['The Bakken Formation', 'It’s about 360 million years old'], ['The Bearpaw Formation', 'It’s about 75 million years old'], ['Regina clay', 'It’s about 12,000 years old']], 'Ice came near sea level then.'],
		]),
		bank('solemarks', 'Sole marks', 'solemarks', [
			['Which gives a line, but not which end was downstream?', 'A groove', [['A flute', 'Its blunt end is upstream'], ['A prod mark', 'Its deep end is downstream'], ['Chevrons', 'They close downstream']], 'Look for chevrons beside it.'],
			['Sole marks are seen on which surface?', 'The bottom of the bed above', [['The top of the sandstone', 'That has ripples and tracks'], ['Inside the bed', 'They’re on its base'], ['A fault', 'That has slickenlines']], 'They’re casts of marks in the mud.'],
			['How is a prod mark different from a flute?', 'Its deep end is downstream', [['It’s round', 'It’s long'], ['It’s dug by swirling water', 'That’s the flute'], ['It’s on top of the bed', 'Both are on the base']], 'Something hit the mud and lifted off.'],
			['Flutes point west, and grooves below run north to south. What might it mean?', 'The front of the flow went a different way from what followed', [['One of them is wrong', 'Both can be right'], ['The bed is overturned', 'That wouldn’t turn one and not the other'], ['The wind changed', 'It’s under deep water']], 'It’s common in turbidites.'],
		]),
		bank('loads', 'Loads and flames', 'loads', [
			['Which way do flame structures point?', 'Up, into the sand', [['Down, into the mud', 'The sand sags down'], ['Upstream', 'If anything, they lean downstream'], ['Any way', 'Gravity sets it']], 'Mud was squeezed between sinking lobes.'],
			['Why does sand sink into fresh mud?', 'It’s denser, and the mud is weak', [['It’s warmer', 'Heat has nothing to do with it'], ['The mud pulls it', 'Gravity pulls it'], ['It dissolves the mud', 'Sand can’t dissolve mud']], 'Mud can be three-quarters water at first.'],
			['Mud layers beneath a bulge are bent, not cut. What is it?', 'A load cast', [['A flute cast', 'That cuts them'], ['A channel', 'That cuts them'], ['A groove', 'That cuts them, and is straight']], 'Pushed down, not dug out.'],
			['Sandstone blobs in mudstone have layers that curl up at the edges. What are they?', 'Ball-and-pillow', [['Concretions', 'Layers run straight through those'], ['Pillow lava', 'That’s basalt with dark rims'], ['Dropstones', 'Those are foreign stones']], 'The sand sank and broke apart.'],
		]),
		bank('waterescape', 'Water escape', 'waterescape', [
			['What do dish structures say about a sandstone?', 'It was dumped very fast', [['It built up slowly', 'Then water would leave quietly'], ['It was on land', 'They’re mostly from deep water'], ['It was burrowed', 'Burrows would destroy them']], 'Water was trapped, then escaped through it.'],
			['Which one shows that sand reached the surface?', 'A sand volcano', [['A sandstone sill', 'It stays underground'], ['A load cast', 'That sinks'], ['A stylolite', 'That’s dissolving']], 'It builds a cone on the old sea floor or land.'],
			['What do you need to call a bed a seismite?', 'The same layer over a wide area, where earthquakes happen', [['One folded bed', 'Quick burial can do that'], ['Any sandstone dyke', 'Pressure alone can do it'], ['A fault nearby', 'It helps, but isn’t enough']], 'Quick loading makes the same structures.'],
			['Can a sandstone dyke show which way was up?', 'No. Sand can be forced any way', [['Yes, they always go up', 'Many go down or sideways'], ['Yes, they always go down', 'Many go up'], ['Only in limestone', 'It makes no difference']], 'Never use one alone.'],
		]),
		bank('slumps', 'Slump or tectonic', 'slumps', [
			['Which points to a tectonic fold, not a slump?', 'Cleavage along the fold’s axis', [['A cut-off top', 'That’s a slump'], ['Flat beds right above', 'That’s a slump'], ['Burrows that cross the fold', 'So it was soft and on the sea floor']], 'Cleavage needs heat and pressure.'],
			['Should you take way-up from a bed inside a slump?', 'No. It may have been turned over as it slid', [['Yes, it’s as good as any', 'Some of those beds are upside down'], ['Yes, if it’s graded', 'The bed itself may be flipped'], ['Only in core', 'Core makes it harder']], 'Use the flat beds above and below.'],
			['In overturned cross-beds, what’s upside down?', 'Only the tops of the layers', [['The whole bed', 'It’s the right way up'], ['The beds above', 'They’re not affected'], ['Nothing', 'The tops are bent right over']], 'The current dragged them while they were soft.'],
			['Which way do slump folds usually lean?', 'Downhill', [['Uphill', 'The top moves faster, downhill'], ['North', 'The compass has nothing to do with it'], ['Toward the current', 'It’s the slope that counts']], 'Measure many. Any one can differ.'],
		]),
		bank('exposed', 'Exposed surfaces', 'exposed', [
			['Which is no evidence of drying?', 'Syneresis cracks', [['Polygonal mud cracks', 'They’re good evidence'], ['Roots', 'Plants grew there'], ['Raindrop prints', 'Rain fell on it']], 'They form under water, as salt changes.'],
			['Where does the filling of a mud crack come from?', 'The bed above', [['The bed below', 'That would be a dyke'], ['The mud itself', 'The mud shrank away'], ['A vein of quartz', 'It’s sediment']], 'So it’s joined to the sand above.'],
			['Square, stepped bumps are on the base of a red siltstone. What were they?', 'Salt crystals', [['Raindrops', 'Those are round'], ['Footprints', 'Those have toes, and a trackway'], ['Garnets', 'Those are many-sided, and red']], 'The salt dissolved, and sediment filled the space.'],
			['Metres-deep wedges of sand cut Prairie gravel. What likely made them?', 'Ice wedges, in frozen ground', [['Mud cracks', 'Gravel doesn’t shrink like mud'], ['Faults', 'Nothing has moved up or down'], ['Tree roots', 'Those branch and taper']], 'The ground was frozen all year, near the ice sheet.'],
		]),
		bank('mats', 'Mats and stromatolites', 'mats', [
			['What builds a stromatolite?', 'Microbes that trap grains and grow toward light', [['Corals', 'Those have skeletons'], ['Water escaping', 'That makes dishes'], ['Waves alone', 'They make ripples']], 'Layer after layer.'],
			['Which way do stromatolite columns branch?', 'Upward', [['Downward', 'That’s roots'], ['Sideways only', 'They follow the light'], ['They never do', 'Many of them do']], 'Good for way-up in old limestone.'],
			['Sandstone has a surface like elephant skin. What might it be?', 'Wrinkles from a microbial mat', [['Mud cracks', 'Sand doesn’t crack like that'], ['Raindrops', 'Those are pits'], ['Fault polish', 'That’s smooth, with lines']], 'Common in Precambrian sandstone.'],
			['What are oncoids?', 'Lumpy, layered balls that rolled', [['Fixed domes', 'Those are stromatolites'], ['Fish eggs', 'They’re larger, and lime'], ['Volcanic bombs', 'They’re limestone']], 'Microbes coated them as they turned.'],
		]),
		bank('falsebeds', 'Bedding, or not', 'falsebeds', [
			['What makes a layer bedding?', 'A change in grains, minerals or fossils', [['A change in colour alone', 'That can be rust'], ['Any crack', 'That could be a joint'], ['Any parallel lines', 'Cleavage has those']], 'Bedding is what the rock is made of.'],
			['Core breaks into thin, even coins in one stretch. Why?', 'Stress let go as it was drilled', [['It’s thin bedding', 'Check: the breaks can cross bedding'], ['It was dropped', 'That breaks it unevenly'], ['It’s burrowed', 'That makes tubes']], 'It’s called discing. It says something about the stress down there.'],
			['A “mud drape” in core is soft, and carries on around the outside. What is it?', 'Drilling mud', [['A tidal drape', 'It wouldn’t wrap the core'], ['Ash', 'It wouldn’t wrap the core either'], ['A fault', 'Gouge is inside the rock']], 'Scrape and wash it before you log it.'],
			['Layers bend down at the edges of soft core. Why?', 'The core barrel dragged them', [['Loading', 'It wouldn’t follow the core’s edge'], ['A fold', 'It wouldn’t match the core so well'], ['Tides', 'They can’t bend beds']], 'It’s the same all the way around.'],
		]),
		bank('corestructures', 'Structures in core', 'corestructures', [
			['Which can core seldom settle by itself?', 'Hummocky or beach layers', [['Stylolites', 'They’re clear in core'], ['Graded beds', 'They show well'], ['Mud chips', 'They’re easy to see']], 'Both are low-angle layers. You need width, or the beds around.'],
			['What should you write first?', 'What you see', [['The environment', 'That comes after'], ['The formation’s name', 'It helps, but doesn’t describe the rock'], ['How old it is', 'Core rarely shows it']], '“Low-angle laminae”, then “possible HCS”.'],
			['Where are structures easiest to see?', 'On a cut, wet face', [['On the dry outside', 'It’s scratched and smeared'], ['On the broken ends', 'Good for bedding planes only'], ['In the box photo', 'It’s a help, but small']], 'Turn it to the face with the steepest slope.'],
			['A hole is drilled at 60° through flat beds. How does bedding look in the core?', 'Tilted', [['Square to the core', 'Only in a vertical hole'], ['Along the core', 'Only if the hole runs along the beds'], ['Folded', 'Nothing has folded it']], 'So work out the true dip before you call it cross-bedding.'],
		]),
		bank('shellbeds', 'Shells and holes', 'shellbeds', [
			['A shell has mud in one half and crystals in the other. Which side was down?', 'The mud side', [['The crystal side', 'Crystals filled what was left'], ['Neither', 'Mud settles down'], ['Whichever is thicker', 'It’s what it is that counts, not how thick']], 'It’s called a geopetal structure.'],
			['The level lines in reef shells are tilted 20° from the bedding. Why?', 'The bed was laid down on a 20° slope', [['The shells rolled', 'Then each would differ'], ['The mud was sticky', 'It would still settle about level'], ['It’s an error', 'They all agree']], 'It’s how old reef slopes are measured.'],
			['How do most curved shells lie after a strong current?', 'Hollow side down', [['Hollow side up', 'The current flips those'], ['On edge', 'They’d fall over'], ['Evenly mixed', 'That’s after burrowing']], 'It’s the steadier way. Count at least 20.'],
			['In lava, what works the same way as a part-filled shell?', 'A bubble with flat bands of agate at its base', [['A chilled rim', 'That’s about cooling'], ['A crack', 'It has no floor'], ['A pillow', 'It’s the shape that counts there']], 'The bands were level.'],
		]),
		bank('youngcore', 'Younging down a hole', 'youngcore', [
			['What’s the first thing to check about a way-up clue in core?', 'That the piece is the right way around in its box', [['Its colour', 'It won’t change way-up'], ['Its weight', 'It says nothing'], ['The hole’s name', 'Good practice, but not this']], 'Fit it to the pieces on both sides.'],
			['What do you need to say “younger up the hole”?', 'Only a clear clue in the core', [['Oriented core', 'That’s for compass directions'], ['A vertical hole', 'Any hole will do'], ['A date', 'It’s about direction, not age']], 'That’s why it’s so useful.'],
			['A log reads up, up, down, down. What’s between?', 'A fold hinge or a fault', [['A thicker bed', 'That wouldn’t flip it'], ['Lost core', 'It hides things, but doesn’t flip them'], ['Nothing', 'Something turned the beds over']], 'If beds repeat in reverse, it’s a fold.'],
			['You’re half sure of one arrow. What should you do?', 'Log it with a question mark', [['Leave it out, and say nothing', 'It may help later, if it’s marked'], ['Make it match the last one', 'Then it isn’t evidence'], ['Log it as certain', 'It could invent a fold']], 'Write how sure you are, every time.'],
		]),
		bank('pillows', 'Pillow lava', 'pillows', [
			['What does the tail of a pillow point to?', 'Down, between two older pillows', [['Up', 'Tops are rounded'], ['The way the lava flowed', 'It sagged, it didn’t point'], ['The volcano', 'It says nothing about that']], 'It was still soft.'],
			['How many pillows should you look at?', 'Ten or more', [['One good one', 'Some are oddly shaped'], ['Two', 'They could both mislead'], ['None. They don’t work', 'They’re the main clue in greenstone belts']], 'Take what most of them say.'],
			['Which pillows are least useful?', 'Ones stretched five times longer than wide', [['Large ones on two others', 'Those are the best'], ['Ones with dark rims', 'Rims help you see the shape'], ['Ones with quartz-filled shelves', 'Those were level']], 'Shape has been changed too much.'],
			['Flat, quartz-filled spaces inside pillows show what?', 'What was level when the lava drained', [['The current’s direction', 'They formed inside'], ['A later fault', 'They’re in every pillow'], ['Where gold is', 'Not by themselves']], 'Lava dropped in steps, and left shelves.'],
		]),
		bank('lavaflows', 'Flow tops and bases', 'lavaflows', [
			['Where are bubbles thickest in a flow?', 'Near the top', [['In the middle', 'It’s mostly solid'], ['Only at the base', 'There’s just a thin zone there'], ['Evenly all through', 'Gas rises']], 'They rose, and were trapped under the crust.'],
			['How do you tell a sill from a flow?', 'A sill bakes the rock on both sides', [['A sill is always thicker', 'Both vary'], ['A sill has more bubbles', 'It usually has fewer'], ['A flow has crystals', 'Both can have them']], 'And its top isn’t broken or weathered.'],
			['Thin upright pipes of bubbles are at one edge of a basalt. Which edge?', 'The base', [['The top', 'Bubbles there are round and crowded'], ['Either', 'Pipes form at the base'], ['A dyke’s edge', 'They need wet ground beneath']], 'Steam from wet ground pushed up into it.'],
			['In an ash-flow tuff, where are the largest pieces of pumice?', 'Near the top', [['At the base', 'That’s where dense pieces are'], ['In the middle', 'They float up'], ['Anywhere', 'They’re sorted by weight']], 'Pumice floats, even in moving ash.'],
		]),
		bank('igneousup', 'Komatiite and layering', 'igneousup', [
			['Which way do spinifex blades get coarser?', 'Downward, away from the chilled top', [['Upward', 'The top cooled fastest, so it’s finest'], ['Sideways', 'Cooling came from above'], ['They’re all one size', 'They change a lot']], 'So fine is up, inside the spinifex.'],
			['Where in a komatiite flow is nickel sulphide?', 'At the base', [['In the spinifex', 'That’s the top'], ['In the chilled top', 'It would sink'], ['Outside the flow', 'It’s usually on the floor of it']], 'It’s dense, and sank. So way-up tells you which side to drill.'],
			['Why are layers in an intrusion a weak clue?', 'They can form on walls and roofs too', [['They’re too thin', 'Some are metres thick'], ['They’re always overturned', 'Mostly they’re not'], ['They only form in lava', 'They form in chambers']], 'Back them up with chemistry.'],
			['Going up a layered intrusion, what usually happens to magnesium?', 'It falls', [['It rises', 'Olivine uses it up first'], ['Nothing', 'It’s one of the best guides'], ['It vanishes at the base', 'It’s highest there']], 'Chromium and nickel fall as well.'],
		]),
		bank('metaup', 'Way-up in schist', 'metaup', [
			['In a metamorphosed graded bed, where do garnets grow?', 'In the old muddy top', [['In the sandy base', 'It has too little aluminum'], ['Evenly', 'They follow the chemistry'], ['Only at faults', 'It’s the mud that matters']], 'So the coarse-looking side is the top.'],
			['Which contact is still the base of a bed in schist?', 'The sharp one', [['The gradual one', 'That’s inside the bed'], ['The one with garnets below', 'It’s sharp, but say why: mud below, sand above'], ['Neither', 'The sharp one often survives']], 'Sudden change from mica-rich to quartz-rich.'],
			['Can you take way-up from gneissic banding?', 'No', [['Yes, dark is down', 'Banding forms by heat and shearing'], ['Yes, thick is down', 'Thickness says nothing'], ['Only if it’s flat', 'It’s not bedding at all']], 'It isn’t made by gravity.'],
			['At which grade do most pillows, cross-beds and grading still show?', 'Greenschist', [['Granulite', 'Nearly everything is gone'], ['Only unmetamorphosed rock', 'They last far longer'], ['When it melts', 'Nothing survives that']], 'About 300 to 500 °C.'],
		]),
		bank('strained', 'Clues in strained rock', 'strained', [
			['Cross-beds in flattened rock dip at only 8°. What were they?', 'Probably steeper', [['Always 8°', 'Flattening lowers the angle'], ['Beach layers', 'Check the strain first'], ['Overturned', 'The angle can’t say that']], 'Don’t use the angle.'],
			['What survives flattening best?', 'Where one layer cuts another', [['The angle of a slope', 'It changes'], ['The roundness of a pebble', 'It changes'], ['The shape of a pillow', 'It changes']], 'A cut stays a cut.'],
			['Where in a fold is the original shape often best kept?', 'In the hinge', [['On the steepest limb', 'It’s often the most stretched'], ['In the shear zone', 'It’s the worst'], ['Nowhere', 'There’s usually somewhere']], 'Also in the middle of thick sandstones.'],
			['Shear along bedding has turned cross-beds over. Which can you still use?', 'Which side is cut off', [['The current direction', 'It could be backward'], ['The slope', 'It’s been changed'], ['The dune height', 'Thickness has changed too']], 'So way-up holds, and paleocurrents don’t.'],
		]),
		bank('cleavageup', 'Using cleavage', 'cleavageup', [
			['Cleavage runs roughly along what?', 'The axial plane of the folds', [['Bedding', 'Only on very tight limbs'], ['The river’s flow', 'It formed long after'], ['The land surface', 'It has nothing to do with it']], 'So it shows which side of the fold you’re on.'],
			['Cleavage says right way up, and graded beds say overturned. What’s likely?', 'The beds were turned over before this cleavage formed', [['The graded beds are wrong', 'Check them, but don’t assume it'], ['Cleavage is always right', 'It only knows about its own fold'], ['Nothing can be said', 'It’s an important clue']], 'It means at least two events.'],
			['Cleavage is square to bedding. Where are you?', 'At a fold hinge', [['On an overturned limb', 'They’d be at a small angle'], ['In a sill', 'It has no bedding'], ['On a fault', 'It might be anything there']], 'On limbs, the angle is smaller.'],
			['Why compare the two only within one kind of rock?', 'Cleavage bends where it crosses into another', [['Bedding changes direction', 'It carries straight on'], ['Sandstone has no bedding', 'It has plenty'], ['It’s a rule of mapping', 'There’s a reason for it']], 'It’s called refraction.'],
		]),
		bank('youngmap', 'Folds from arrows', 'youngmap', [
			['Arrows on both sides point toward each other. What’s between?', 'A syncline', [['An anticline', 'Then they’d point apart'], ['A sill', 'It wouldn’t flip them'], ['An unconformity', 'It wouldn’t flip them']], 'The youngest is in the middle.'],
			['Beds repeat in the same order, and arrows never flip. What’s likely?', 'A thrust fault', [['A tight fold', 'Then order and arrows would reverse'], ['A slump', 'It’s local'], ['Nothing', 'Repeats need a reason']], 'The same slice is stacked twice.'],
			['A copper-zinc lens formed on the sea floor, in beds younging east. Where’s its feeder zone?', 'West of it', [['East of it', 'That’s what covered it later'], ['Above it, up in the air', 'Up is east here'], ['It has none', 'Most have one']], 'Fluids came from beneath, the older side.'],
			['Beds in the middle of an upward-closing fold are the youngest. What does that mean?', 'The pile was upside down before it folded', [['It’s an ordinary anticline', 'The oldest would be in the middle'], ['The dates are wrong', 'It does happen'], ['It’s a slump', 'It can be tens of kilometres across']], 'It faces downward.'],
		]),
		{ id: 'burrow', name: 'Trace fossils', lesson: 'burrows', make(random) {
			const one = anyOf(random, BURROWS), wrong = mixed(random, BURROWS.filter(other => other !== one));
			return random() < 0.6 ? { ask: 'What’s this burrow called?', figure: { burrow: { kind: one.id, names: false } }, choices: words(random, one.name, wrong.map(({ name, look }) => [name, `That one: ${small(look)}.`])), worked: `${one.name}. ${one.made}. Usual place: ${small(ZONES[one.zone].where)}.` }
				: { ask: `A core is full of ${one.name}: ${small(one.look)}. Where was it most likely laid down?`, figure: { burrow: { kind: one.id } }, choices: words(random, ZONES[one.zone].where, Object.values(ZONES).filter(({ name }) => name !== ZONES[one.zone].name).map(({ where, what }) => [where, `There you’d expect: ${small(what)}.`])), worked: `${ZONES[one.zone].what}. One burrow is only a hint, so look at the whole mix.` };
		} },
		bank('bioturbation', 'Burrow intensity', 'bioturbation', [
			['A mudstone’s bedding is completely destroyed by burrows. What grade is that?', '6', [['0', 'That’s none'], ['2', 'That’s a few'], ['3', 'Half or less']], 'Slow deposition and plenty of oxygen.'],
			['Few kinds of burrow, all small, but many of them. What was the water like?', 'Brackish, or stressed in some way', [['Normal, open sea', 'Many kinds, many sizes'], ['A desert', 'Hardly any'], ['Very deep', 'Those are complex grazing patterns']], 'Few animals can stand it, but those that can do well.'],
			['What does the Glossifungites group mark?', 'A firm surface, exposed by erosion', [['A soft, soupy sea floor', 'Walls would collapse'], ['A lava flow', 'They can’t dig in it'], ['A coal swamp', 'Different traces']], 'Something had cut down to stiff mud.'],
			['What do ichnofacies mostly follow?', 'Energy and food', [['Depth alone', 'It’s a rough link only'], ['Age', 'They repeat through time'], ['Latitude', 'Traces repeat at every latitude']], 'That’s why shallow quiet water can look deep.'],
		]),
		bank('currents', 'Paleocurrents', 'currents', [
			['Two readings are 350° and 10°. What’s the average direction?', '0°', [['180°', 'That’s adding and halving. It points backward'], ['170°', 'That’s not between them'], ['90°', 'Nor is that']], 'Average them as arrows, not numbers.'],
			['A rose diagram has two petals, pointing opposite ways. What does that suggest?', 'Tides', [['A braided river', 'One tight petal'], ['A glacier', 'Not usually measured that way'], ['A volcano', 'Lava doesn’t leave two-way currents']], 'The flow went in and out.'],
			['Beds dip at 40°. What must you do with cross-bed readings?', 'Turn the beds back to flat first', [['Ignore them', 'They’re still useful'], ['Add 40 to each', 'It isn’t that simple'], ['Nothing', 'Over about 10°, it matters']], 'The Structure Guide has a tool for that.'],
			['About how many readings give a trustworthy average?', '20 or more', [['1', 'One dune says little'], ['3', 'Still few'], ['1,000', 'Nice, but not needed']], 'Spread them through the outcrop.'],
		]),
		{ id: 'average', name: 'Average direction', lesson: 'currents', make(random) {
			const middle = anyOf(random, [0, 10, 350, 90, 200, 275]), offs = anyOf(random, [[-20, -10, 10, 20], [-30, -10, 10, 30], [-40, -20, 20, 40]]), list = offs.map(off => (middle + off + 360) % 360), plain = list.reduce((a, b) => a + b, 0) / 4, write = value => `${whole(value)}°`, wrong = [[write((middle + 180) % 360), 'That’s exactly backward.'], [write((middle + 90) % 360), 'None of them point that way.'], [write((middle + 45) % 360), 'That’s off to one side of them all.']];
			if (Math.abs(plain - middle) > 1) wrong.unshift([write(plain), 'Adding and dividing doesn’t work across north: 350 and 10 average to 0, not 180.']);
			const seen = new Set([write(middle)]);
			return { ask: `Four cross-beds point ${list.map(at => `${at}°`).join(', ')}. What’s the average direction?`, figure: { rose: { petals: Sums.petals(list, 20) } }, choices: words(random, write(middle), wrong.filter(([text]) => !seen.has(text) && seen.add(text)).slice(0, 3)), worked: `They’re evenly spread around ${middle}°. Treat each one as an arrow, and add the arrows.` };
		} },
		{ id: 'sand', name: 'Naming sandstone', lesson: 'sand', make(random) {
			const [q, f, r] = anyOf(random, [[98, 1, 1], [85, 12, 3], [84, 3, 13], [55, 40, 5], [50, 32, 18], [45, 17, 38], [40, 6, 54], [96, 2, 2], [60, 35, 5], [30, 8, 62]]), right = Sediments.sand(q, f, r), all = Object.entries(Sediments.SANDS), NEED = { 'Quartz arenite': 'at least 95% quartz', Subarkose: '75 to 95% quartz, and more feldspar than rock fragments', Sublitharenite: '75 to 95% quartz, and more rock fragments than feldspar', Arkose: 'under 75% quartz, and over three-quarters of the rest feldspar', 'Lithic arkose': 'under 75% quartz, and half to three-quarters of the rest feldspar', 'Feldspathic litharenite': 'under 75% quartz, and a quarter to a half of the rest feldspar', Litharenite: 'under 75% quartz, and over three-quarters of the rest rock fragments' };
			return { ask: `A sandstone’s grains are ${q}% quartz, ${f}% feldspar and ${r}% rock fragments. What is it?`, figure: { triangle: { quartz: q, feldspar: f, rock: r } }, choices: words(random, right, mixed(random, all.filter(([name]) => name !== right)).map(([name]) => [name, `That needs ${NEED[name]}.`])), worked: `${right}: ${NEED[right]}. ${Sediments.SANDS[right]}` };
		} },
		{ id: 'source', name: 'Provenance', lesson: 'source', make(random) {
			const one = anyOf(random, SOURCES), [q, f, r] = one.mix, wrong = mixed(random, SOURCES.filter(other => other !== one)).map(({ name, clue }) => [name, `There you’d expect: ${small(clue)}.`]);
			return random() < 0.5 ? { ask: `A sandstone is about ${q}% quartz, ${f}% feldspar and ${r}% rock fragments. What was it worn from?`, figure: { triangle: { quartz: q, feldspar: f, rock: r } }, choices: words(random, one.name, wrong), worked: `${one.clue}. ${one.why}`, after: { triangle: { quartz: q, feldspar: f, rock: r, sources: true } } } : { ask: `${one.clue}. What was this sand worn from?`, choices: words(random, one.name, wrong), worked: one.why };
		} },
		bank('zircons', 'Detrital zircon ages', 'zircons', [
			['The youngest zircons in a sandstone are 1.0 billion years old. What do you know?', 'The sand is 1.0 billion or younger', [['It’s exactly 1.0 billion', 'Only if they were brand new'], ['It’s older than that', 'Impossible'], ['Nothing at all', 'It sets a firm limit']], 'It’s called the maximum depositional age.'],
			['Why not trust only the one youngest grain?', 'It may have lost lead, and look too young', [['It’s too small', 'Size isn’t it'], ['Zircon can’t be dated', 'It’s the best there is'], ['It fell in later', 'It’s inside the rock']], 'Use a group of three or more that agree.'],
			['A sandstone in Saskatchewan has many grains of 1.85 billion years. Where from?', 'The Trans-Hudson mountains', [['The Rockies', 'Far younger'], ['The Moon', 'Its zircons never reached Saskatchewan’s rivers'], ['The Grenville', 'That’s about 1.0 to 1.1 billion']], 'They crossed the Shield here.'],
			['Why does zircon last so long?', 'It’s hard, and hardly dissolves', [['It’s soft and bends', 'It’s 7.5 on the hardness scale'], ['It floats', 'It’s heavy'], ['It’s always buried', 'It survives rivers too']], 'It can go through many rivers and mountain belts.'],
		]),
		{ id: 'maximum', name: 'Maximum depositional age', lesson: 'zircons', make(random) {
			const base = anyOf(random, [95, 430, 1080, 1820]), list = [[base, 0.8], [base * 1.004, 0.9], [base * 1.008, 0.8]], lone = Math.round(base * 0.93), older = Math.round(base * 1.4 + 200), write = value => `${say(value, 4)} million years`, show = (at, error) => `${whole(at)} ± ${error}`;
			const right = Math.round(base * 1.004), error = Math.max(2, Math.round(base * 0.008));
			return { ask: `A sandstone’s youngest zircons are ${show(lone, error)}, ${list.map(([at]) => show(at, error)).join(', ')}, then many near ${whole(older)} million years. What’s the safest limit on its age?`, choices: words(random, `No older than about ${write(right)}`, [[`Exactly ${write(right)}`, 'It’s only a limit. The sand could be much younger than its zircons.'], [`No older than ${write(older)}`, 'There are younger grains in it, so it’s younger than that.'], [`No younger than ${write(right)}`, 'Other way around. The grains were there before the sand was laid down.']]), worked: `Three that agree are safer than the single one at ${whole(lone)}, which could have lost lead or be a stray. If more like it turn up, use them.` };
		} },
		bank('gravels', 'Conglomerate', 'gravels', [
			['Stones float in a muddy matrix, not touching. What does that suggest?', 'A mud flow, or ice', [['A clean river', 'Its stones touch'], ['A beach', 'The mud would be gone'], ['A dune', 'Wind can’t move stones']], 'It’s called matrix-supported.'],
			['A conglomerate is all quartz pebbles. What does it say?', 'Everything softer was worn away', [['It’s beside a volcano', 'You’d see lava'], ['It never moved', 'They’re well travelled'], ['It’s a reef', 'Reefs are limestone, not quartz pebbles']], 'It’s mature, or came from an older conglomerate.'],
			['Where did the cobbles on top of the Cypress Hills come from?', 'Rivers from the Rockies and Montana', [['Glaciers from the north', 'The very top stood above most of the ice'], ['The sea', 'They’re river gravel'], ['A volcano', 'They’re quartzite']], '45 to 15 million years ago.'],
			['How could Elliot Lake’s river gravels hold uraninite?', 'There was no oxygen in the air to dissolve it', [['The rivers were frozen', 'They flowed'], ['It’s not uraninite', 'It’s been checked: worn grains of uraninite'], ['It was added last century', 'It’s in the rock']], 'Over 2.3 billion years ago.'],
		]),
		{ id: 'mud', name: 'Mudstone and shale', lesson: 'mud', make: random => asked(random, SHALES) },
		bank('clays', 'Clay minerals', 'clays', [
			['Which clay swells in water?', 'Smectite', [['Kaolinite', 'It doesn’t'], ['Illite', 'It doesn’t'], ['Chlorite', 'It doesn’t']], 'Water gets between its sheets.'],
			['Which clay raises the gamma log most?', 'Illite', [['Kaolinite', 'It has no potassium'], ['Pure chlorite', 'Almost none'], ['Pure quartz', 'Not a clay']], 'It holds potassium.'],
			['What does smectite turn into with heat?', 'Illite', [['Quartz', 'Some silica is given off, but no'], ['Kaolinite', 'That forms near the surface'], ['Salt', 'That’s an evaporite, not something clay turns into']], 'From about 60 to 120 °C, giving off water.'],
			['Which clay can keep a sandstone’s pores open?', 'Chlorite, coating the grains', [['Illite, as hairs', 'Those block flow'], ['Smectite, filling pores', 'That blocks it'], ['None can', 'Coats stop quartz cement']], 'Quartz can’t grow on a coated grain.'],
		]),
		bank('placers', 'Placers', 'placers', [
			['Why is gold found with coarse gravel?', 'Both drop where the current slackens', [['Gold grows on gravel', 'It doesn’t'], ['Gravel attracts it', 'It doesn’t'], ['Gold floats', 'It sinks fast']], 'A small heavy grain settles like a large light one.'],
			['What are black beach sands often mined for?', 'Titanium and zirconium', [['Potash', 'That dissolves'], ['Uranium alone', 'Some monazite has thorium'], ['Coal', 'It floats off']], 'Ilmenite, rutile and zircon.'],
			['A sandstone’s only heavy minerals are zircon, tourmaline and rutile. What does it say?', 'It’s been through a lot', [['It’s fresh from a volcano', 'You’d see pyroxene'], ['It’s from a reef', 'Reefs are lime, with few heavy minerals'], ['It’s radioactive', 'Zircon has a trace of uranium, but that’s not the point']], 'Everything less tough is gone.'],
			['Where in stream gravel is gold usually richest?', 'At the bottom, on bedrock', [['On top', 'It works down'], ['Halfway', 'Not usually'], ['In the grass beside it', 'Gold is dropped by water, in the channel']], 'Shaking lets it sink through.'],
		]),
		bank('ash', 'Volcanic ash beds', 'ash', [
			['What does ash become in sea water?', 'Smectite clay: bentonite', [['Limestone', 'Lime comes from shells and algae, not glass'], ['Coal', 'Coal comes from plants'], ['Salt', 'Salt comes from drying sea water']], 'Glass isn’t stable, and takes up water.'],
			['Why is an ash bed so useful?', 'It marks one moment, everywhere', [['It’s strong', 'It’s weak'], ['It’s full of fossils', 'Usually not'], ['It’s thick', 'Often centimetres']], 'It also holds crystals that can be dated.'],
			['How do you know bentonite in the field?', 'Pale, waxy, and it swells when wet', [['Black and shiny', 'That’s coal'], ['It fizzes', 'That’s lime'], ['It scratches steel', 'It’s soft']], 'It forms a popcorn-like crust on outcrops.'],
			['Where did the Prairies’ Cretaceous ash come from?', 'Volcanoes to the west', [['Saskatchewan’s own volcanoes', 'Kimberlites made very little'], ['Iceland', 'It didn’t exist'], ['The Moon', 'Zircon there is far older, and none has fallen here']], 'Montana, Idaho and British Columbia.'],
		]),
		{ id: 'lime', name: 'Naming limestone', lesson: 'lime', make(random) {
			const one = anyOf(random, LIMES), wrong = mixed(random, LIMES.filter(other => other !== one));
			return random() < 0.6 ? { ask: 'What’s this limestone called?', figure: { lime: { kind: one.id, names: false } }, choices: words(random, one.name, wrong.map(({ name, look }) => [name, `That one: ${small(look)}.`])), worked: `${one.name}. ${one.look}. It means: ${small(one.means)}.` }
				: { ask: `Which limestone says this? ${one.means}.`, choices: words(random, one.name, wrong.map(({ name, look, means }) => [name, `${look}. ${means}.`])), worked: `${one.look}.`, after: { lime: { kind: one.id } } };
		} },
		bank('limegrains', 'Limestone grains', 'limegrains', [
			['Small round grains with rings, in clean cement. What was the water like?', 'Warm, shallow and always moving', [['Deep and still', 'There’d be mud'], ['Fresh and cold', 'Ooids need warm, limy water'], ['There was none', 'They roll in water']], 'They’re ooids.'],
			['What does “biomicrite” mean?', 'Shells in lime mud', [['Ooids in clear cement', 'That’s oosparite'], ['Dolomite with holes', 'That would be called a dolostone'], ['A living reef', 'That’s boundstone']], 'Folk’s name: bio- for shells, micrite for mud.'],
			['Little discs with a hole in the middle are pieces of what?', 'Crinoids', [['Corals', 'Those have many small walls'], ['Clams', 'Those are curved plates'], ['Ooids', 'Those have rings, not holes']], 'They stacked up like beads to make a stem.'],
			['What separates a packstone from a grainstone?', 'Mud between the grains', [['Colour', 'Both can be any colour'], ['Age', 'Both occur at every age'], ['Size of grains', 'Both can be coarse or fine']], 'No mud means moving water.'],
		]),
		bank('factory', 'Carbonate settings', 'factory', [
			['What most limits where limestone grows?', 'Light, warmth and clean water', [['Wind', 'It matters a little'], ['Iron', 'Most shell builders need very little'], ['Depth of the crust', 'They grow on thick and thin crust alike']], 'Its makers live in the sunlit top.'],
			['What is a carbonate ramp?', 'A gentle slope with no reef rim', [['A cliff', 'That’s a rimmed edge'], ['A river delta', 'That’s sand and mud'], ['A salt pan', 'That’s evaporites']], 'Most of Saskatchewan’s Mississippian limestone is from one.'],
			['Why is there no lime on the deepest sea floor?', 'It dissolves before it gets buried', [['Nothing lives above it', 'Plenty does'], ['It’s too warm', 'It’s cold'], ['It floats', 'Shells are denser than water']], 'Below about 4.5 km now.'],
			['A healthy reef can grow faster than most sea level rises. So what drowns one?', 'Mud, cold or too much nutrient', [['Too much sunlight', 'It needs it'], ['Too many fish', 'They help'], ['Its own weight', 'Reefs sink slowly, and can keep up']], 'Then sea level wins.'],
		]),
		bank('reefs', 'Reefs', 'reefs', [
			['Which part of a reef has no bedding?', 'The core', [['The lagoon', 'That’s bedded mud'], ['The fore-reef', 'That’s sloping beds'], ['The deep sea floor beyond', 'That’s bedded']], 'It grew as one mass.'],
			['What built the great Devonian reefs of Alberta?', 'Stromatoporoids and corals', [['Modern corals', 'They came long after the Devonian'], ['Clams called rudists', 'Those are Cretaceous'], ['Whales', 'Whale bones never build reefs']], 'Stromatoporoids were sponges with stony layers.'],
			['Which living reefs off B.C. were thought long extinct?', 'Glass sponge reefs', [['Archaeocyaths', 'Really extinct'], ['Rudist reefs', 'Really extinct'], ['Stromatolite reefs', 'Those are in Australia']], 'Found in 1987.'],
			['What fills around the Winnipegosis mounds?', 'Salt', [['Coal', 'There were no large swamps there yet'], ['Lava', 'There were no volcanoes nearby'], ['Sandstone', 'Little sand reached that sea']], 'The sea dried up around them.'],
		]),
		{ id: 'carbon', name: 'Dolomite and chert', lesson: 'dolomite', make: random => asked(random, CARBON) },
		{ id: 'drying', name: 'Evaporite order', lesson: 'salt', make(random) {
			const all = Grains.DRYING, i = between(random, 0, 3), one = all[i];
			return random() < 0.6 ? { ask: `Sea water dries up until ${one.from}% of it is left. What starts to drop out?`, choices: words(random, one.name, all.filter(other => other !== one).map(({ name, from }) => [name, `That starts at about ${from}%.`])), worked: `The hardest to dissolve goes first: ${all.map(({ name, from }) => `${small(name)} at ${from}%`).join(', ')}.`, after: { drying: { left: Math.max(1, one.from - 3) } } }
				: asked(random, [
					['A core goes from dolomite up into anhydrite, then salt, then potash. What happened?', 'The sea got saltier and saltier', [['The sea got deeper and fresher', 'Then it would go the other way.'], ['A river flooded it', 'That would bring mud, and stop the salt.'], ['The rock was heated', 'Heat doesn’t put minerals in this order.']], 'More dried up than came in. Each one needs saltier water than the last.'],
					['Prairie salt is up to 200 m thick. Why couldn’t one full, deep sea have dried up to make it?', 'A sea 1,000 m deep only leaves about 13 m of salt', [['Salt doesn’t form from sea water', 'It’s the main thing that does.'], ['It was too cold', 'It was near the equator.'], ['Seas can’t dry up', 'The Mediterranean nearly did, about 6 million years ago.']], 'New sea water kept coming in, for a long time, while water kept drying off.'],
					['Why is potash much rarer than salt?', 'The sea has to nearly dry out, and most times fresh sea water came back first', [['There’s no potassium in the sea', 'There’s some, about a thirtieth as much as sodium.'], ['It sinks into the rock', 'It stays in the last of the brine.'], ['Animals ate it', 'Little can live in brine that salty.']], 'And it dissolves so easily that any fresh water takes it away again.'],
				]);
		} },
		{ id: 'refill', name: 'Evaporite thickness', lesson: 'salt', make(random) {
			const metres = anyOf(random, [20, 40, 65, 130, 200]), refills = Grains.refills(metres);
			return { ask: `A salt bed is ${metres} m thick. A sea 1,000 m deep leaves about 13 m of salt when it dries up. How many seas’ worth is that?`, choices: numbers(random, refills, [[metres * 13, 'Divide. Don’t multiply.'], [refills * 2, 'Thickness ÷ 13.'], [refills / 2.2, 'Thickness ÷ 13.'], [metres, 'Each one leaves about 13 m, not 1.']], value => `About ${say(value, 2)}`), worked: `${metres} ÷ 13.3 is about ${say(refills, 2)}. So sea water kept on coming in while it was drying up.` };
		} },
		bank('sabkha', 'Evaporite textures', 'sabkha', [
			['White lumps packed together like chicken wire are what?', 'Anhydrite that grew in mud', [['Pebbles', 'They have no worn edges'], ['Shells', 'No structure'], ['Hail', 'Hail melts, and never gets buried in mud']], 'A coastal salt flat.'],
			['Cloudy V-shaped bands in salt show what?', 'It grew in shallow brine, and hasn’t changed since', [['It was squeezed', 'That destroys them'], ['It’s fake', 'It’s common in real salt beds'], ['It fell as snow', 'Salt crystals that sink from the surface have other shapes']], 'They’re chevrons. They point up.'],
			['What happens to gypsum when it’s buried?', 'It loses water and becomes anhydrite', [['It becomes coal', 'Coal has to start as plants'], ['It melts', 'It doesn’t'], ['It turns to quartz', 'It has no silica in it']], 'Below about a kilometre. It can go back near the surface, and swell.'],
			['What seals the oil in the Mississippian of southeast Saskatchewan?', 'Anhydrite', [['Loose sand', 'Oil would leak through'], ['Gravel', 'Gravel is full of open spaces'], ['Water', 'It doesn’t seal']], 'It capped each cycle as the sea dried.'],
		]),
		bank('silica', 'Chert', 'silica', [
			['What is most chert made from?', 'Skeletons of tiny living things', [['Broken glass', 'Not usually'], ['Molten rock', 'Molten rock cools to glass or crystals, not chert'], ['Salt', 'Salt is a different mineral, and dissolves']], 'Diatoms, radiolarians and sponges.'],
			['What can chert do that limestone can’t?', 'Scratch steel', [['Fizz', 'That’s limestone'], ['Dissolve in rain', 'That’s limestone'], ['Bend', 'Neither can']], 'It’s quartz.'],
			['What did the Gunflint chert prove in 1954?', 'Microbes lived 1.9 billion years ago', [['Dinosaurs lived in Ontario', 'They lived over a billion years later, and not there'], ['Chert is young', 'This chert is 1.88 billion years old'], ['Guns are ancient', 'The name is from gunflints. That proves nothing about life']], 'Fossils of single cells were seen in it.'],
			['Thin, even beds of chert with shale between. Where from?', 'The deep sea floor', [['A river', 'Rivers leave sand and gravel'], ['A desert', 'Deserts leave dunes and salt'], ['A coal swamp', 'Swamps leave peat, mud and clay']], 'Below where lime dissolves, only silica is left.'],
		]),
		bank('iron', 'Iron and phosphate', 'iron', [
			['When did most banded iron formation form?', '2.7 to 1.8 billion years ago', [['66 million years ago', 'That’s the end of the dinosaurs, far too late'], ['In the ice age', 'That’s within the last 3 million years'], ['Last century', 'It takes far longer than that to turn to rock']], 'The sea was losing its dissolved iron.'],
			['What had to be missing for iron to stay dissolved in the sea?', 'Oxygen', [['Salt', 'There was plenty'], ['Water', 'There were deep oceans then'], ['Sunlight', 'Early microbes had plenty of it']], 'With oxygen, it rusts and sinks.'],
			['Where is most of Canada’s iron ore mined?', 'The Labrador Trough', [['The Prairies', 'Their bedrock is too young and too shallow'], ['Vancouver Island', 'A little, once'], ['Prince Edward Island', 'It’s all young red sandstone']], 'Labrador and Quebec.'],
			['A bed of bones, teeth and brown pellets raises the gamma log. What is it?', 'Phosphorite', [['Coal', 'That’s low'], ['Pure salt', 'That’s low'], ['Chert', 'That’s low']], 'It takes up uranium from sea water.'],
		]),
		{ id: 'coal', name: 'Coal and other rocks', lesson: 'odd', make: random => asked(random, [
			['Which is the right order, as buried swamp heats up?', 'Peat, lignite, bituminous, anthracite', [['Lignite, peat, anthracite, bituminous', 'Peat’s first. It’s the swamp itself.'], ['Anthracite, bituminous, lignite, peat', 'That’s backward.'], ['Peat, anthracite, lignite, bituminous', 'Anthracite’s last. It’s the hottest.']], 'It loses water, then gas, so there’s more carbon each time. Estevan’s coal is lignite.'],
			['What has to be true for a thick coal bed to form?', 'The ground sank about as fast as the peat piled up', [['It was hot and dry', 'Swamps need water.'], ['The sea covered it early', 'That would drown the plants.'], ['Rivers brought lots of sand', 'That makes sandstone, not coal.']], 'Too slow, and it rots. Too fast, and it drowns.'],
			['Banded iron formation is nearly all older than 1.8 billion years. Why?', 'The sea was full of dissolved iron until oxygen used it up', [['Iron came from meteorites then', 'It came from hot springs on the sea floor.'], ['Newer ones wore away', 'Rocks just as old and much older are still here.'], ['There were more iron-eating animals', 'There weren’t any animals.']], 'Microbes made oxygen, and the iron rusted out. It’s where most of the world’s steel comes from.'],
			['A bed is full of bones, teeth and brown pellets, and the gamma log jumps. What is it?', 'Phosphate rock', [['Coal', 'That’s low on the gamma log, and black.'], ['Potash', 'That’s salty, with no bones.'], ['Chert', 'That’s clean and hard.']], 'Phosphate holds a little uranium. It builds up where hardly any mud is settling.'],
			['A conglomerate’s stones are all jagged. What’s it called, and what does it say?', 'Breccia. It hardly moved', [['Tillite. Ice left it', 'That has every size, down to mud, and some scratched stones.'], ['Conglomerate. A long river trip', 'That would have rounded them.'], ['Turbidite. A turbidity current', 'That’s mostly sand, and graded.']], 'It can also be from a fault or a collapsed cave. Look at what the stones are.'],
		]) },
		bank('coalrank', 'Coal rank', 'coalrank', [
			['Which is the lowest rank of coal?', 'Lignite', [['Anthracite', 'That’s the highest'], ['Bituminous', 'It’s been hotter than lignite'], ['Semi-anthracite', 'It’s close to anthracite']], 'Peat comes before it, but isn’t coal yet.'],
			['What sets coal’s rank?', 'The hottest it has been', [['Its age', 'Only through heat'], ['Its thickness', 'A thin seam can be any rank'], ['Its colour', 'That follows rank']], 'Measured by how much light vitrinite reflects.'],
			['What’s likely in coal with sea beds right on top?', 'More sulphur', [['More gold', 'Coal picks up very little gold'], ['More water', 'That’s rank'], ['More sand', 'Not specially']], 'Sea water brings sulphate.'],
			['About how much peat makes 1 m of bituminous coal?', '10 m', [['1 m', 'It squeezes a lot'], ['1 km', 'Far too much'], ['10 cm', 'The wrong way']], 'Water, gas and space are lost.'],
		]),
		bank('facies', 'Facies and Walther', 'facies', [
			['Mud passes up into sand, then coal, with no breaks. What was on the map, side by side?', 'Offshore mud, a beach or delta front, then a swamp', [['Three deserts', 'Coal needs a wet swamp'], ['One place that never changed', 'It clearly did'], ['Coal under the sea', 'It was on land']], 'That’s Walther’s law.'],
			['When does Walther’s law not apply?', 'Across an unconformity', [['In sandstone', 'The law works in sandstone as well as anything'], ['In old rock', 'It holds for beds of any age'], ['In Canada', 'It holds everywhere']], 'Something is missing, so they weren’t neighbours.'],
			['What is a facies?', 'Rock with a look that says how it formed', [['A fossil’s face', 'It comes from a Latin word for look, but isn’t about fossils'], ['A kind of fault', 'Faults have their own names'], ['A map colour', 'Colours on a map mark formations']], 'Describe first, interpret second.'],
			['A core coarsens upward. What’s the simplest reading?', 'Something built out into water', [['A channel filled', 'That fines upward'], ['The sea rose steadily', 'That fines upward'], ['Nothing changed', 'The grain size did']], 'A beach or a delta.'],
		]),
		{ id: 'place', name: 'Depositional environment', lesson: 'land', make(random) {
			const one = anyOf(random, PLACES);
			return { ask: 'These beds are from one hole, oldest at the bottom. Where were they laid down?', figure: { beds: { beds: one.beds } }, choices: words(random, one.name, mixed(random, PLACES.filter(other => other !== one && !(['delta', 'shore'].includes(one.id) && ['delta', 'shore'].includes(other.id)))).map(({ name, clue }) => [name, `There you’d expect: ${small(clue)}`])), worked: `${one.clue} ${one.why}`, after: { coast: { picked: one.id } } };
		} },
		bank('rivers', 'River styles', 'rivers', [
			['Which river leaves the most mud?', 'Meandering', [['Braided', 'Hardly any'], ['A mountain torrent', 'Hardly any'], ['All the same', 'They differ a lot']], 'Its floodplain catches it.'],
			['Low-angle slanting beds, metres thick, run across the flow. What are they?', 'A point bar growing sideways', [['A desert dune', 'Its slanted layers would be steeper'], ['A beach', 'Those slope toward the sea'], ['A fault', 'A fault cuts and moves beds']], 'It’s on the inside of a bend.'],
			['Why were rivers before about 420 million years ago nearly all braided?', 'No plants held the banks', [['There was no water', 'There was'], ['There were no mountains', 'There were'], ['Gravity was stronger', 'It’s been the same all along']], 'Roots hold mud and sand.'],
			['Thin rippled sands sit in floodplain mud beside a channel. What are they?', 'Levees and crevasse splays', [['Reefs', 'Reefs are limestone, in the sea'], ['Turbidites only', 'Unlikely on land'], ['Glacial till', 'Till has every size, with no ripples']], 'The river spilled over or broke its bank.'],
		]),
		bank('lakes', 'Lakes', 'lakes', [
			['One varve is how much time?', 'One year', [['One day', 'That’s a tidal bundle'], ['One century', 'A varve holds one winter only'], ['One hour', 'Mud settles for months to make the dark half']], 'Pale summer silt and dark winter clay.'],
			['A pebble bends the fine layers beneath it. How did it get there?', 'It fell from floating ice', [['A river rolled it', 'It would have cut the layers'], ['It grew there', 'It’s a foreign stone'], ['A fish', 'Fish don’t carry stones and drop them']], 'It’s a dropstone.'],
			['What is the flat land around Regina?', 'The floor of a glacial lake', [['A lava plain', 'There’s no lava near Regina'], ['A beach', 'Beaches leave sand, not thick clay'], ['A desert', 'There are no dune deposits there']], 'Its clay swells and shrinks.'],
			['What do Saskatchewan’s salty lakes lack?', 'An outlet', [['Water', 'They have some'], ['Mud', 'They have plenty'], ['Birds', 'They have thousands']], 'What flows in can only evaporate.'],
		]),
		bank('deserts', 'Wind deposits', 'deserts', [
			['What is loess?', 'Wind-blown silt', [['River gravel', 'Water drops gravel, and wind can’t lift it'], ['Beach sand', 'Beach sand is too coarse to fly far'], ['Lake clay', 'Lake clay settles through still water']], 'It settles in blankets far from its source.'],
			['Which dune shape do plants make?', 'Parabolic', [['Star', 'That’s many winds'], ['Crescent', 'That’s little sand, no plants'], ['Straight ridges', 'That’s plenty of sand']], 'Its arms are held and trail behind. The Great Sand Hills have them.'],
			['Which feature is the best sign of wind?', 'Cross-bed sets many metres thick', [['Flutes', 'Those are water'], ['Graded beds', 'Those are water'], ['Mud drapes', 'Those are tides']], 'Few water dunes are that tall.'],
			['How much of today’s deserts is sand dunes?', 'About a fifth', [['Nearly all', 'Most is rock and gravel'], ['None', 'Some deserts have huge dune fields'], ['About nine-tenths', 'Far too much']], 'The rest is rock, gravel, fans and salt pans.'],
		]),
		bank('glacial', 'Glacial rocks', 'glacial', [
			['What does “diamicton” mean?', 'A sediment with every size, whatever made it', [['A diamond deposit', 'The word isn’t related to diamonds'], ['Till, always', 'It may not be'], ['Clean sand', 'The opposite']], 'Use it until you’re sure that ice did it.'],
			['Which best proves that ice was there?', 'Scratched stones on a scratched floor', [['Large boulders', 'Floods move those'], ['Grey colour', 'Many things are grey'], ['Cold weather today', 'Glaciers may have melted long ago']], 'Look for several signs.'],
			['How old is Ontario’s Gowganda glacial rock?', 'About 2.3 billion years', [['About 12,000 years', 'That’s the last ice'], ['About 300 million years', 'That’s another ice age'], ['About 66 million years', 'Warm then']], 'One of the oldest ice ages known.'],
			['Till with sea shells in it was likely laid down where?', 'Beneath ice at the edge of the sea', [['In a desert', 'Deserts have no sea shells, and no ice'], ['In a volcano', 'Volcanoes leave ash and lava'], ['In a river far inland', 'No sea shells there']], 'Or as ice melted over the sea floor.'],
		]),
		{ id: 'shape', name: 'Sand body shape', lesson: 'coast', make(random) {
			const list = PLACES.filter(({ id }) => ['fan', 'river', 'delta', 'shore', 'deep', 'reef', 'tidal'].includes(id)), one = anyOf(random, list);
			return { ask: `Your hole hits a ${one.id === 'reef' ? 'reef' : 'sand'} from this: ${small(one.name)}. On a map, what shape would you expect?`, choices: words(random, one.shape, mixed(random, list.filter(other => other !== one)).map(({ shape, name }) => [shape, `That’s for this: ${small(name)}.`])), worked: `${one.shape}. ${one.why} The shape tells you where to put the next hole.`, after: { coast: { picked: one.id } } };
		} },
		bank('deltas', 'Deltas', 'deltas', [
			['A delta shaped like a bird’s foot is ruled by what?', 'The river', [['Waves', 'Those smooth it'], ['Tides', 'Those make long bars'], ['Wind', 'Wind makes dunes, not branching channels']], 'It builds out faster than the sea can rework it.'],
			['Which has fewer burrows, a delta front or a beach?', 'A delta front', [['A beach', 'It’s well burrowed below the swash'], ['Both the same', 'They differ'], ['Neither has any', 'Both have at least some']], 'Mud and fresh water arrive too fast.'],
			['What happens to a delta when dams stop its sediment?', 'It sinks and shrinks', [['It grows', 'It needs supply'], ['Nothing', 'It’s always settling'], ['It turns to rock', 'That takes burial']], 'The Nile and Mississippi both show it.'],
			['Which is Canada’s largest delta?', 'The Mackenzie', [['The Fraser', 'Much smaller'], ['The Red', 'It’s a small delta in a lake'], ['The Bow', 'It hasn’t got one']], 'Over 13,000 km², and frozen.'],
		]),
		bank('estuaries', 'Estuaries', 'estuaries', [
			['Where in an estuary is it muddiest?', 'The middle', [['The mouth', 'Waves and tides keep sand'], ['The head', 'The river brings sand'], ['It’s all the same', 'Mud and sand sort themselves by energy']], 'Both river and sea are weak there.'],
			['What makes an incised valley?', 'A river cutting down as sea level falls', [['A glacier always', 'Those make fjords'], ['A meteorite', 'A crater is round, not a long valley'], ['Wind', 'Wind can’t cut deep valleys in rock']], 'Then the sea rises and fills it.'],
			['Small burrows of only two kinds fill a mudstone in a valley. What was the water?', 'Brackish', [['Ordinary sea', 'More kinds'], ['Pure fresh river', 'Fewer marks of that sort'], ['Ice', 'There’d be few animals under ice']], 'A mix of river and sea.'],
			['What does the McMurray Formation hold?', 'Bitumen in old tidal channel sand', [['Potash', 'Potash is far below, in the Devonian'], ['Coal only', 'There’s a little coal, but that’s not what it’s known for'], ['Gold', 'There’s no gold deposit in it']], 'It’s in northeast Alberta.'],
		]),
		bank('turbidites', 'Turbidites', 'turbidites', [
			['What’s at the base of a complete Bouma sequence?', 'Graded or massive sand', [['Mud', 'That’s the top'], ['Ripples', 'Those are part C, higher up'], ['Coal', 'Coal forms in swamps, never in a turbidite']], 'A, then flat laminae, ripples, silt, mud.'],
			['Only ripples, silt and mud are present. Where on the fan?', 'Far from the source', [['In the channel', 'That has thick sand'], ['On land', 'Turbidity currents run under water'], ['At the shoreline', 'Waves would have reworked it']], 'The fast part had already dropped its sand.'],
			['What is the largest submarine fan made from?', 'The Himalayas', [['The Alps', 'They feed smaller fans in the Mediterranean'], ['The Rockies', 'They drain to other seas'], ['Australia', 'It’s flat, dry and far away']], 'The Bengal Fan, 3,000 km long.'],
			['Why do turbidite beds help in greenstone belts?', 'Grading shows which way is up', [['They hold diamonds', 'Diamonds come from kimberlite'], ['They’re never folded', 'Greenstone belts are nearly always folded'], ['They’re young', 'They’re very old']], 'Coarse at the base, fine at the top.'],
		]),
		{ id: 'squash', name: 'Compaction', lesson: 'burial', make(random) {
			const thick = anyOf(random, [10, 20, 50, 100]), [before, after] = anyOf(random, [[60, 20], [70, 25], [60, 10], [50, 20], [40, 20]]), right = thick * (100 - before) / (100 - after);
			return { ask: `${thick} m of ${before > 45 ? 'mud' : 'sand'} is ${before}% pores. Buried, it’s compacted to ${after}%. How thick is it now?`, choices: numbers(random, right, [[thick * after / before, 'That’s only how the pores changed. The grains stay the same.'], [thick * (100 - (before - after)) / 100, 'Work from the grains. They don’t shrink.'], [thick * (100 - before) / 100, 'That’s the grains with no pores at all.'], [thick * (100 - after) / 100, 'Divide by that, once you know how thick the grains are.']], value => `${say(value)} m`, 0.05), worked: `The grains don’t change: ${thick} × ${(100 - before) / 100} = ${say(thick * (100 - before) / 100)} m of solid. That’s now ${100 - after}% of the bed, so ${say(thick * (100 - before) / 100)} ÷ ${(100 - after) / 100} = ${say(right)} m.` };
		} },
		{ id: 'after', name: 'Diagenesis', lesson: 'cement', make: random => asked(random, AFTER) },
		bank('porosity', 'Pore types', 'porosity', [
			['Grain size halves, and sorting stays the same. What happens to permeability?', 'It falls to about a quarter', [['It doubles', 'Finer is slower'], ['It stays the same', 'That’s porosity'], ['It falls by a tenth', 'More than that']], 'It goes with grain size squared.'],
			['Which pores are least use to an oil well?', 'Dissolved shells that don’t touch', [['Gaps between clean sand grains', 'Those connect'], ['Cracks', 'Those connect well'], ['Gaps between dolomite crystals', 'Usually connected']], 'Room isn’t the same as flow.'],
			['What sets a sand’s porosity most, before burial?', 'Sorting', [['Grain size', 'Fine and coarse sand can be equal'], ['Colour', 'Colour doesn’t change how it flows'], ['Age', 'Not before burial']], 'Small grains fill the gaps between large.'],
			['Porosity is 20%, but permeability is under 1 millidarcy. What would you suspect?', 'Clay in the pores, or unconnected holes', [['Coarse grains', 'Those flow well'], ['Too much oil', 'That isn’t it'], ['A broken ruler', 'Check, but clay’s likelier']], 'Look at it under a microscope.'],
		]),
		bank('limechange', 'Limestone changes', 'limechange', [
			['What is a stylolite?', 'A seam where rock dissolved under pressure', [['An old crack filled with quartz', 'That’s a vein'], ['A fossil', 'Fossils have regular shapes and structure'], ['A burrow', 'Burrows are tubes, filled with sediment']], 'The dark line is what couldn’t dissolve.'],
			['Shell-shaped holes in limestone usually came from what?', 'Fresh water dissolving aragonite', [['Drilling', 'Drill marks are straight and smooth'], ['Bullets', 'Bullet holes would be on the outcrop only'], ['Gas bubbles', 'Not in limestone']], 'It often means the sea had fallen.'],
			['Curved, pearly dolomite crystals suggest what?', 'Hot fluid', [['Ice', 'Ice cracks rock, but doesn’t grow dolomite'], ['Rain', 'Rain is cool and fresh'], ['Living corals', 'Corals build with aragonite']], 'Often with lead and zinc.'],
			['What did a 2023 study find makes dolomite grow?', 'Repeated rinsing of its surface', [['Freezing', 'Cold slows it down even more'], ['Darkness', 'Light has nothing to do with it'], ['Gold', 'Gold plays no part']], 'It clears away misplaced atoms.'],
		]),
		bank('maturity', 'Burial heat', 'maturity', [
			['At what reflectance does oil start to form?', 'About 0.6%', [['About 0.1%', 'That’s barely warmed peat'], ['About 3%', 'That’s dry gas, past'], ['About 10%', 'Beyond coal']], 'By 1.3% it’s mostly gas.'],
			['A shale at 800 m looks as if it had been at 100 °C. What happened?', 'About 2 km or more was eroded off the top', [['It’s still 100 °C', 'At 800 m it’s about 30'], ['It was hit by lightning', 'Lightning only fuses a small spot at the surface'], ['It’s made of coal', 'Not needed']], 'These records keep the highest temperature.'],
			['What do conodonts do as they’re heated?', 'Darken from amber to black', [['Melt', 'They keep their shape'], ['Grow', 'They’re fossils, so they don’t grow'], ['Turn green', 'They go from amber to brown to black']], 'They’re tiny teeth, and a handy thermometer.'],
			['Why isn’t most of Saskatchewan’s Bakken oil made there?', 'It wasn’t buried hot enough', [['It has no carbon', 'It has a lot'], ['It’s too old', 'It isn’t that'], ['It’s too deep', 'Not deep enough']], 'It was made in North Dakota, and moved up the slope.'],
		]),
		{ id: 'window', name: 'Oil and gas windows', lesson: 'maturity', make(random) {
			const rise = anyOf(random, [25, 30, 40]), km = anyOf(random, [1, 2, 3, 4, 5]), heat = 10 + rise * km, value = Sums.shine(heat), right = heat < 65 ? 'Too cool for either' : heat < 150 ? 'Oil' : 'Gas';
			if (Math.min(...[90, 150].map(edge => Math.abs(heat - edge))) < 11 || (heat >= 65 && heat < 90)) return this.make(random);
			return { ask: `A black shale is as deep as it’s ever been: ${km} km. It warms by ${rise} °C a kilometre, from 10 °C at the top. What would it be making?`, choices: words(random, right, [['Too cool for either', 'It’s hot enough to have started.'], ['Oil', heat < 65 ? 'It needs about 90 °C.' : 'It’s past that. Heat has cracked it to gas.'], ['Gas', 'It isn’t hot enough yet. Most gas needs about 150 °C.'], ['Neither: it’s metamorphic', 'That starts near 200 °C or more.']].filter(([name]) => name !== right)), worked: `10 + ${rise} × ${km} is ${heat} °C. Oil forms from about 90 to 150 °C over millions of years, then gas. Reflectance would be near ${say(value, 2)}%.` };
		} },
		bank('concretions', 'Concretions', 'concretions', [
			['Fossils inside a concretion are round, and flat outside. Why?', 'It hardened before the mud was squeezed', [['They’re different animals', 'Often the same'], ['Someone polished them', 'They’re round because they weren’t flattened'], ['The inside ones are younger', 'They’re the same bed and the same age']], 'It protected them.'],
			['A layer is 6 cm thick inside a concretion and 2 cm outside. How much has the mud thinned?', 'To a third', [['To a half', '6 to 2 is a third'], ['Not at all', 'It clearly has'], ['To a tenth', 'That would leave 0.6 cm']], '2 ÷ 6.'],
			['What do pyrite lumps in black shale say?', 'There was no oxygen in the mud', [['There was gold', 'Not usually'], ['It was a desert', 'Pyrite would rust away in dry air'], ['It was heated by magma', 'Not needed']], 'Bacteria made sulphide.'],
			['Which concretions did a rover find a match for on Mars?', 'Iron-rich balls', [['Ammonite nodules', 'There’s no sign of ammonites on Mars'], ['Coal balls', 'Those need coal swamps'], ['Salt lumps', 'Not those']], 'They show that groundwater moved there.'],
		]),
		bank('basins', 'Basin types', 'basins', [
			['Which basin does Alberta sit in?', 'Foreland', [['Rift', 'That was much earlier'], ['Forearc', 'That’s Nanaimo'], ['Pull-apart', 'That needs a bend in a sideways fault']], 'The Rockies’ weight bent the plate.'],
			['Which basin lies under southern Saskatchewan?', 'The Williston', [['The Sydney', 'That’s Nova Scotia'], ['The Sverdrup', 'That’s the Arctic'], ['The Los Angeles', 'It’s a deep pull-apart basin in California']], 'Slow sinking in the middle of a continent.'],
			['What fills a new rift first?', 'Fans, rivers and lakes', [['Deep-sea mud', 'Later, if an ocean opens'], ['Reefs', 'Reefs need clear sea, which comes later'], ['Glacial till only', 'Only if there happened to be ice']], 'It’s on land, and faulted.'],
			['Where is a foreland basin deepest?', 'Next to the mountains', [['Far from them', 'It thins that way'], ['In the middle always', 'Not this kind'], ['Nowhere', 'It’s a wedge']], 'That’s where the load is.'],
		]),
		bank('subsidence', 'Subsidence', 'subsidence', [
			['What does backstripping remove?', 'The effect of the sediment’s own weight and squeezing', [['The rock itself', 'Only on paper'], ['All the fossils', 'They’re left out of the sum'], ['The faults', 'Faults stay where they are']], 'What’s left is how the plate moved.'],
			['A curve is steep at first, then flattens. What made that basin?', 'Stretching, then cooling', [['Mountains loading it', 'That steepens'], ['Ice', 'Too quick'], ['Nothing', 'Something did']], 'Rifts and passive margins look like that.'],
			['Why can 1 km of water be replaced by about 2 km of rock?', 'Rock is heavier, so the crust sinks more', [['Rock expands', 'Rock hardly changes size when it’s loaded'], ['Water is thrown out', 'It isn’t about that'], ['It can’t', 'Basins hold several km of rock where water was shallow']], 'It’s isostasy.'],
			['A burial curve goes flat for 100 million years. What does that mean?', 'Nothing was kept in that time', [['It sank steadily', 'Then it would slope'], ['The Earth stopped', 'The Earth’s rotation never stopped'], ['The well was dry', 'No relation']], 'There may have been erosion too.'],
		]),
		bank('rates', 'Sedimentation rates', 'rates', [
			['Why do rates look slower over longer times?', 'Longer spans include more gaps', [['The Earth slowed down', 'Its spin hardly changed enough to matter'], ['Old rock is lighter', 'Old rock is usually denser'], ['Clocks were different', 'The dating methods don’t use clocks']], 'It’s called the Sadler effect.'],
			['Which builds up slowest?', 'Deep-sea clay', [['A reef', 'Metres in 1,000 years'], ['A delta front', 'Very fast'], ['Shelf mud', 'Much faster']], 'About 1 mm in 1,000 years.'],
			['What dates mud from the last 150 years?', 'Lead-210', [['Uranium-lead', 'For old rock'], ['Potassium-argon', 'For old rock'], ['Tree rings', 'Not in mud']], 'It halves every 22 years.'],
			['Where is most of the time in a cliff of sandstone?', 'On the surfaces between beds', [['In the sand', 'That took hours'], ['In the cement', 'Some, much later'], ['Nowhere', 'It’s somewhere']], 'Beds are events. Gaps are waiting.'],
		]),
		{ id: 'pace', name: 'Working out a rate', lesson: 'rates', make(random) {
			const metres = anyOf(random, [30, 100, 250, 600, 1500]), years = anyOf(random, [0.5, 2, 5, 10, 40]), right = metres / years, write = value => `${say(value, 2)} m in a million years`;
			return { ask: `${whole(metres)} m of shale took ${say(years)} million years. What was its average rate?`, choices: numbers(random, right, [[years / metres, 'Upside down. It’s thickness divided by time.'], [metres * years, 'Divide. Don’t multiply.'], [right * 10, 'Ten times too fast.'], [right / 10, 'Ten times too slow.']], write, 0.05), worked: `${whole(metres)} ÷ ${say(years)} is ${say(right, 2)} m in a million years, or ${say(right / 1000, 2)} mm a year. Before it was compacted, it was thicker, so the true rate was higher.` };
		} },
		bank('climate', 'Climate in sediment', 'climate', [
			['Which rock is the best sign of a dry climate?', 'Rock salt', [['Coal', 'That needs rain'], ['Bauxite', 'That needs rain'], ['Tillite', 'That’s cold']], 'More water dried up than came in.'],
			['What do Milankovitch cycles come from?', 'Slow changes in the Earth’s orbit and tilt', [['Sunspots', 'Those take 11 years'], ['Earthquakes', 'Those come at random, not in cycles'], ['The tides', 'Twice a day']], 'About 20,000 to 405,000 years.'],
			['What grew on Axel Heiberg Island 45 to 50 million years ago?', 'Redwood forest', [['Coral reefs', 'It was mild, but too far north for reefs'], ['Cactus', 'It was wet, not dry'], ['Nothing', 'It was green']], 'The Arctic was mild then.'],
			['A sudden drop in carbon-13 in sea beds suggests what?', 'A burst of old carbon reached the air and sea', [['A new ice age', 'Not by itself'], ['A meteorite always', 'Not needed'], ['More salt', 'Salt doesn’t change carbon isotopes']], 'The PETM, 56 million years ago, is the best example.'],
		]),
		// Canada and the world: half are about a place, from places.js, and half are these
		...Places.problems({
			saskbeds: ['Saskatchewan’s beds', [
				['Which came last in the Prairie Evaporite?', 'Potash', [['Dolomite', 'It comes before salt, near the bottom'], ['Anhydrite', 'It comes out before salt does'], ['Ordinary salt', 'Before potash']], 'It’s the easiest to dissolve.'],
				['What kind of place was the Mannville?', 'Rivers, bays and coast', [['A deep ocean', 'Its muds and sands are shallow and brackish'], ['A desert', 'It has coal, so it was wet'], ['An ice sheet', 'Ice came 100 million years later']], 'As the Cretaceous sea came in.'],
				['Which way did most Athabasca rivers flow?', 'West to northwest', [['South', 'The land rose that way, so water ran elsewhere'], ['Straight down', 'Rivers run along the slope of the land'], ['East', 'The mountains were there']], 'Away from the Trans-Hudson mountains.'],
				['Why did the Cypress Hills stay high?', 'A cap of hard gravel protected them', [['They’re volcanic', 'They’re gravel on shale and sandstone'], ['They’re still rising', 'The land around went down instead'], ['Glaciers built them', 'They stood above most of the ice']], 'The land around wore down.'],
			]],
			canbeds: ['Canada’s beds', [
				['What stands upright in Joggins’ cliffs?', 'Fossil trees', [['Dinosaurs', 'Too early'], ['Volcanoes', 'There are none in those cliffs'], ['Totem poles', 'Not in the rock']], 'Buried where they grew, 310 million years ago.'],
				['How were Mistaken Point’s creatures kept?', 'Volcanic ash buried them', [['They were frozen', 'Freezing wouldn’t last 565 million years'], ['They were in amber', 'Amber is tree resin, and there were no trees'], ['They turned to salt', 'Salt would have dissolved them away']], '565 million years ago.'],
				['What’s under the hard cap at Niagara?', 'Soft shale', [['Sand dunes', 'The cliff is dolostone and shale'], ['Salt', 'Not there'], ['Ice', 'There’s no ice in the cliff but in winter']], 'Water digs it out, and the cap falls.'],
				['What preserved the Burgess Shale’s soft bodies?', 'Quick burial in mud where nothing rotted', [['Lava', 'It would burn them'], ['Slow burial', 'They’d have rotted'], ['Ice', 'Ice doesn’t last half a billion years']], 'At the foot of an underwater cliff.'],
			]],
			modernbeds: ['Modern examples', [
				['Where would you go to see ooids forming?', 'The Bahamas', [['Hudson Bay', 'Ooids need water over about 20 °C'], ['Lake Winnipeg', 'Fresh and cold'], ['The Fraser Delta', 'Too muddy']], 'Warm, clear, shallow and stirred.'],
				['What makes the Athabasca Sand Dunes possible?', 'Loose sand and wind', [['A hot desert climate', 'It’s in the boreal forest'], ['The sea', 'It’s a lake'], ['A volcano', 'There are no volcanoes near it']], 'Glaciers left the sand.'],
				['Which modern coast is the model for nodular anhydrite?', 'Abu Dhabi', [['Newfoundland', 'Too cold and wet'], ['B.C.', 'Its coast is wet and cool'], ['Norway', 'Its coast is wet and cold']], 'Dry, hot, flat and salty.'],
				['What did the South Saskatchewan River teach?', 'How sandy braided rivers build their bars', [['How reefs grow', 'It’s a cold, muddy river'], ['How salt forms', 'Its water is fresh'], ['How glaciers flow', 'There’s been no glacier there for over 10,000 years']], 'Its bars were trenched and mapped near Outlook.'],
			]],
			worldbeds: ['Famous beds', [
				['What’s missing at Siccar Point?', 'The time between two sets of beds', [['The sandstone', 'It’s there'], ['The sea', 'It’s right there'], ['The fossils', 'Not the point']], 'About 65 million years.'],
				['What is the White Cliffs’ chalk made of?', 'Plankton skeletons', [['Sand', 'Sand grains would be gritty'], ['Salt', 'Salt would dissolve in the rain'], ['Ash', 'Ash would hold glass and clay']], 'Each is a few thousandths of a millimetre.'],
				['Which place held Archaeopteryx?', 'Solnhofen', [['The Grand Canyon', 'Its rocks are far older'], ['Joggins', 'Its rocks are twice as old'], ['Dover', 'Its chalk is younger, and full of plankton']], 'A still, salty lagoon.'],
				['Where did about a third of all mined gold come from?', 'The Witwatersrand', [['The Klondike', 'It made a few hundred tonnes'], ['California', 'It made far less than the Rand'], ['Siccar Point', 'There’s no gold in that sandstone']], 'Old river gravels in South Africa.'],
			]],
			structureplaces: ['Places for structures', [
				['Where does river sandstone lie on an old soil and pillow lava?', 'Flin Flon and Creighton', [['Pyke Hill', 'That’s all lava'], ['Navajo Sandstone', 'That’s desert sand'], ['Gaspé', 'Those are deep-sea beds']], 'Pillows below, and cross-beds above.'],
				['Where would you go for spinifex?', 'Pyke Hill, Ontario', [['Roche Percée', 'It’s sandstone'], ['Christchurch', 'That’s for sand volcanoes'], ['Gowganda', 'That’s glacial']], 'Komatiite, 2.7 billion years old.'],
				['What came out of the ground at Christchurch in 2010 and 2011?', 'Sand and water', [['Lava', 'It was an earthquake, not an eruption'], ['Oil', 'It was wet sand'], ['Salt', 'It was wet sand']], 'Shaking turned buried sand to liquid.'],
				['Near Yellowknife, why does grading seem to turn around toward the granite?', 'Large crystals grow in the muddy tops', [['The beds flip there', 'They don’t'], ['The sand melted', 'It didn’t get that hot'], ['The river changed', 'They’re deep-water beds']], 'Heat from the granite did it.'],
			]],
			eventbeds: ['Event beds', [
				['What metal gave away the end-Cretaceous impact?', 'Iridium', [['Iron', 'It’s everywhere'], ['Gold', 'Not first'], ['Lead', 'It’s not specially high there']], 'Rare in the crust, common in asteroids.'],
				['A sheet of beach sand lies over buried forest soil on Vancouver Island. What left it?', 'A tsunami', [['A river', 'It’s from the seaward side'], ['A dune', 'Not a single thin sheet'], ['A glacier', 'Too young']], 'After the Cascadia earthquake of 1700.'],
				['What carved the Channeled Scablands?', 'Floods from a burst glacial lake', [['Wind', 'Wind can’t move boulders or cut waterfalls'], ['Slow rivers', 'Far too weak'], ['Lava', 'It made the rock, not the channels']], 'Glacial Lake Missoula.'],
				['What refilled the Mediterranean after it mostly dried?', 'A flood through Gibraltar', [['Rain', 'Not enough'], ['Melting snow', 'Not enough'], ['The Nile', 'Not enough']], 'About 5.33 million years ago.'],
			]],
		}),
		bank('cuttings', 'Cuttings and logs', 'cuttings', [
			['A gamma curve drifts from high to low going up. What shape is that?', 'A funnel: coarsening upward', [['A bell', 'That’s low to high going up'], ['A block', 'That’s even'], ['A mirror', 'Not a term']], 'A beach or a delta, often.'],
			['What does glauconite in cuttings tell you?', 'It was marine', [['It was a river', 'It forms in the sea'], ['It was a desert', 'Glauconite only grows on the sea floor'], ['It was a glacier', 'It needs a slow, quiet sea floor']], 'A slow, shallow sea floor.'],
			['A chip fizzes only when it’s scratched. What is it?', 'Dolomite', [['Limestone', 'That fizzes at once'], ['Quartz', 'Quartz never fizzes'], ['Anhydrite', 'It doesn’t react with cold acid']], 'The powder reacts faster.'],
			['Why can’t a gamma log alone prove a beach?', 'Other things have the same shape', [['It’s always wrong', 'It’s useful'], ['Beaches have no gamma', 'Sand reads low, but it reads'], ['It only works in salt', 'It works in any rock with clay in it']], 'Use it with chips, neighbours and maps.'],
		]),
		bank('thinsection', 'Thin sections', 'thinsection', [
			['What is blue in most sandstone thin sections?', 'Dyed glue in the pores', [['Quartz', 'Quartz is clear in plain light'], ['Feldspar', 'Feldspar looks cloudy or striped'], ['Oil', 'Oil is brown, or washed out']], 'It makes the holes easy to see.'],
			['Pores, cement and matrix between grains add to 24%. Fresh sand is about 40%. What did most damage?', 'Compaction', [['Cement', 'There’d be more room between grains'], ['Weathering', 'Weathering opens space rather than closing it'], ['Nothing', 'It lost 16%']], 'Grains were pushed together.'],
			['Clay coats a grain, and quartz cement lies over it. Which came first?', 'The clay', [['The quartz', 'It’s on top'], ['Both together', 'One covers the other'], ['You can’t tell', 'You can tell by what covers what']], 'What’s covered is older.'],
			['A soft shale grain has been squashed between quartz grains. What might it be mistaken for?', 'Matrix', [['A fossil', 'Fossils have their own structure'], ['A pore', 'It’s solid'], ['Cement', 'Less likely']], 'It’s called pseudomatrix.'],
		]),
		{ id: 'folk', name: 'Sandstone or wacke', lesson: 'thinsection', make(random) {
			const [quartz, feldspar, rock, matrix] = anyOf(random, [[210, 15, 15, 10], [120, 90, 10, 8], [90, 20, 90, 70], [150, 30, 20, 80], [230, 5, 3, 6], [100, 80, 20, 70]]), got = Sums.counted({ quartz, feldspar, rock, matrix }), clean = Sediments.sand(got.quartz, got.feldspar, got.rock), kind = got.feldspar >= got.rock ? 'Feldspathic wacke' : 'Lithic wacke', right = got.isWacke ? kind : clean, wrong = [[got.isWacke ? clean : kind, got.isWacke ? 'Without the mud it would be. But clay matrix is over 15%.' : 'A wacke needs over 15% clay matrix.'], ...Object.keys(Sediments.SANDS).filter(name => name !== clean).slice(0, 5).map(name => [name, `Work out the shares again: quartz is ${say(got.quartz, 2)}% of the grains.`])];
			return { ask: `A point count found ${quartz} quartz, ${feldspar} feldspar, ${rock} rock fragments and ${matrix} clay matrix. What’s the rock?`, choices: words(random, right, wrong.slice(0, 3)), worked: `Leave out the matrix to get the shares: ${say(got.quartz, 2)}% quartz, ${say(got.feldspar, 2)}% feldspar, ${say(got.rock, 2)}% rock fragments. The matrix is ${say(100 * matrix / (quartz + feldspar + rock + matrix), 2)}% of grains and matrix.` };
		} },
		bank('uraniumbeds', 'Uranium in sandstone', 'uraniumbeds', [
			['Uranium dissolves best in what kind of water?', 'Oxygen-rich', [['Water full of rotting plants', 'That drops it'], ['Ice', 'Ice is too cold to dissolve much'], ['Pure oil', 'Uranium barely dissolves in oil']], 'It drops out where oxygen runs out.'],
			['Why does graphite matter under the Athabasca?', 'It marks old faults, and helps uranium drop out', [['It’s radioactive', 'Graphite is pure carbon'], ['It’s an ore of uranium', 'Its formula has no uranium'], ['It’s magnetic', 'Graphite isn’t magnetic']], 'It’s also an electrical conductor, so surveys find it.'],
			['How is roll-front uranium usually mined?', 'Dissolved out through wells', [['By dredging', 'Dredging is for loose gravel under water'], ['By open pit always', 'Sometimes, not usually'], ['It isn’t', 'It’s nearly half of world supply']], 'Kazakhstan does it that way.'],
			['What change in the sandstone can point to ore below?', 'Bleaching, and illite, chlorite or dravite', [['More shells', 'There are none'], ['More coal', 'There’s none'], ['Larger pebbles', 'Pebbles say how strong the river was']], 'Fluids left them on the way through.'],
		]),
		bank('industrial', 'Sediment as a resource', 'industrial', [
			['What’s the most mined solid on Earth, by weight?', 'Sand and gravel', [['Gold', 'Only a few thousand tonnes a year'], ['Coal', 'About 8 to 9 billion tonnes a year'], ['Iron ore', 'About 2.5 billion tonnes a year']], 'About 50 billion tonnes a year.'],
			['Which rock makes cement?', 'Limestone, heated with clay', [['Granite', 'Granite has far too little lime'], ['Salt', 'Salt would weaken it'], ['Coal alone', 'It’s fuel']], 'It gives off carbon dioxide twice: from the rock, and from the fuel.'],
			['About how much of the world’s potash comes from Saskatchewan?', 'A third', [['A hundredth', 'Its share is many times that'], ['Nearly all', 'Russia and Belarus make a lot'], ['None', 'It’s a leader']], 'All from the Prairie Evaporite.'],
			['What did Claybank, Saskatchewan, make from Whitemud clay?', 'Heat-resistant bricks', [['Glass', 'Glass needs pure silica sand'], ['Drywall', 'That’s gypsum'], ['Fertilizer', 'That’s potash']], 'They lined locomotives, ships and launch pads.'],
		]),
		bank('glossary', 'Terminology', 'glossary', [
			['What’s the difference between matrix and cement?', 'Matrix came in with the grains. Cement grew later', [['None', 'They’re different'], ['Matrix is always white', 'It can be any colour'], ['Cement is only in buildings', 'Rocks have it too']], 'One is sediment, the other crystals.'],
			['“Eolian” means made by what?', 'Wind', [['Water', 'That’s fluvial or marine'], ['Ice', 'That’s glacial'], ['Fire', 'Volcanic rocks are called igneous or pyroclastic']], 'After Aeolus, keeper of the winds.'],
			['What is a hardground?', 'A sea floor that hardened while still exposed', [['A parking lot', 'Hardground is rock on the sea floor'], ['Any sandstone', 'Most sandstone hardened after burial'], ['Frozen soil', 'That’s permafrost']], 'Animals bored into it. It marks a pause.'],
			['“Authigenic” clay did what?', 'Grew in the rock', [['Washed in', 'That’s detrital'], ['Fell from space', 'It formed inside the pores'], ['Was painted on', 'It’s a natural mineral']], 'Its crystals have sharp, fragile shapes.'],
		]),
	];
	return { KINDS, find: id => KINDS.find(kind => kind.id === id) };
})();
