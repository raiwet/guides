// The practice problems. Each kind makes a new one every time, with wrong answers that come from
// real mistakes, so a wrong pick can say what likely happened. Nothing here touches the page.
//   id, name, lesson    lesson is where it's taught (lessons.js)
//   make(random)        { ask, figure, choices: [{ text, right, why }], worked, after }
//                       figure and after are { facies }, { close } and so on: what figures.js draws
const Practice = (function () {
	const { say, whole } = Draw, { anyOf, between, mixed, words, numbers, asked, which } = Problems, small = name => name[0].toLowerCase() + name.slice(1);
	const { FROM, become, ZONES, TEXTURES, PLACES } = Metamorphic;

	const CAUSES = [
		['What’s the difference between melting and metamorphism?', 'In metamorphism the rock stays solid', [['Metamorphism needs no heat', 'It nearly always does.'], ['Metamorphism only happens at the surface', 'At the surface, rock weathers. This is deep down.'], ['Nothing. They’re the same', 'If it melts, what freezes is igneous.']], 'Atoms still move, very slowly, through a solid. Water helps them along.'],
		['Shale is heated from 200 to 600 °C. What leaves it?', 'Water', [['Quartz', 'It stays, and its crystals get bigger.'], ['Aluminium', 'It stays put. That’s why it makes garnet and kyanite.'], ['Nothing', 'Most reactions on the way up give off water or carbon dioxide.']], 'Clay and mica hold water in their crystals. Each step up drives some off. That water can carry gold.'],
		['A rock got to 650 °C, then cooled for millions of years. Why does it still have its hot minerals?', 'The water had already left, so little could change', [['Minerals never change back', 'They do, if water gets in.'], ['It cooled too fast', 'Millions of years isn’t fast.'], ['Cold minerals don’t exist', 'They do: chlorite and white mica.']], 'Where water does get back in, along faults, you see chlorite growing over garnet.'],
		['Why does limestone keep its name of marble at any temperature, when shale changes name five times?', 'It’s one mineral, with little to react with', [['It never gets hot', 'It gets as hot as whatever’s beside it.'], ['Calcite turns to quartz', 'It can’t.'], ['It melts first', 'It doesn’t melt easily.']], 'With sand or clay in it, new minerals do grow: tremolite, then diopside.'],
		['What does squeezing from one side do that squeezing from all sides doesn’t?', 'It lines up flat minerals', [['It makes it hotter', 'Heat comes from depth and magma.'], ['It makes rock lighter', 'Squeezing makes it denser.'], ['It melts it', 'Pressure usually stops melting.']], 'That’s why hornfels, baked with no squeezing, has no layers.'],
	];
	const BAKED = [
		['Rock beside a granite is tough and fine, with dark spots and no layers. What is it?', 'Hornfels', [['Slate', 'That splits flat.'], ['Schist', 'That sparkles and splits.'], ['Mylonite', 'That’s streaky, from a fault.']], 'It was baked, not squeezed.'],
		['Where granite touches limestone, there’s a band of garnet, green pyroxene and copper minerals. What is it?', 'Skarn', [['Marble', 'That’s nearly all calcite.'], ['Gneiss', 'That’s banded, and it covers a wide area.'], ['Greenstone', 'That was basalt.']], 'Hot water from the magma swapped atoms with the limestone. Skarn has tungsten, copper, gold and iron.'],
		['Which bakes a wider rim?', 'A big granite, in wet shale', [['A thin dyke, in dry sandstone', 'It cools in days, and sand hardly changes.'], ['A lava flow', 'It loses its temperature to the air.'], ['A thin dyke, in shale', 'Shale shows it well, but there’s little heat.']], 'More heat, for longer, and a rock that shows it.'],
		['A contact zone has andalusite. What does that say about depth?', 'It was shallow, under about 15 km', [['It was very deep', 'Then you’d see kyanite.'], ['Nothing. Andalusite forms anywhere', 'It only forms at low pressure.'], ['It was at the surface', 'It needs a few hundred degrees, so there was some rock over it.']], 'It’s the low-pressure one of the three.'],
		['How do you tell baked rock from rock changed under mountains?', 'Baked rock fades out within metres to a few km of the magma', [['Baked rock is always black', 'It comes in many colours.'], ['Baked rock has more mica layers', 'It usually has none.'], ['You need an age', 'Often you can just follow it on a map.']], 'Mountain-belt rock covers thousands of square kilometres, and it’s nearly always lined up.'],
	];
	const SHEAR = [
		['A deep fault zone has very fine, streaky rock with a few round eyes of feldspar. What is it?', 'Mylonite', [['Fault breccia', 'That’s jagged fragments, from a shallow fault.'], ['Hornfels', 'That has no streaks.'], ['Slate', 'That’s changed mud, over a wide area.']], 'Quartz flows, very slowly, past about 300 °C. Feldspar is tougher, so it’s left as eyes.'],
		['Why are shear zones good places to look for gold?', 'They let hot water through, again and again', [['Faults make gold', 'They only carry the water that carries it.'], ['Gold is magnetic there', 'Gold isn’t magnetic.'], ['They’re always at the surface', 'Most of the gold ones formed 5 to 15 km down.']], 'As they slip, they open and seal, like a valve. Each time, more quartz and gold drop out.'],
		['In a shear zone, thin layers curve into the zone and get flatter toward its middle. What does that show?', 'Which way it slid', [['How old it is', 'You’d need a mineral to date.'], ['How hot it got', 'The minerals say that.'], ['Nothing', 'It’s one of the best clues there is.']], 'The Structure Guide has more. Tails on the eyes show it too.'],
		['A slab of glassy black rock fills cracks along a fault. What is it, likely?', 'Rock that melted in an earthquake', [['Obsidian', 'That comes from a volcano.'], ['Coal', 'That’s light, and it’s in beds.'], ['Slate', 'That isn’t glassy.']], 'It’s called pseudotachylite. Fast slip can melt rock in a second.'],
	];
	const PATHS = [
		['A garnet has kyanite trapped in it, but the rock around it has sillimanite. What happened?', 'It was deeper first, then came up while still hot', [['It was shallow first, then went deeper', 'Then andalusite or sillimanite would be inside.'], ['It never moved', 'The two need different pressures or temperatures.'], ['It cooled, then was buried', 'Sillimanite is the hot one, and it came last.']], 'What’s trapped inside came first. It’s like a photo from earlier in the trip.'],
		['Why do rocks under mountains usually reach their greatest heat after their greatest depth?', 'Burial is fast, and warming up is slow', [['It gets hotter near the surface', 'It gets cooler.'], ['Friction heats them on the way up', 'A little, at most.'], ['They don’t. Both come at once', 'Heat needs tens of millions of years to catch up.']], 'So they keep on heating as they start to rise. On a map of temperature and pressure, it makes a loop.'],
		['Chlorite is growing in cracks across a garnet. What does it say?', 'The rock got wet as it cooled', [['It was getting hotter', 'Garnet takes over from chlorite then.'], ['The garnet came later', 'Then the garnet would cut the chlorite.'], ['It was always there', 'It fills the cracks, so it’s younger.']], 'It’s called retrograde. It often marks a fault, and sometimes ore.'],
		['Eclogite with a rim of hornblende is found in the mountains. What’s the story?', 'It went very deep, then came up and took on water', [['It formed near the surface', 'It takes over 45 km of depth.'], ['It was baked by magma', 'That gives low-pressure minerals.'], ['It’s from space', 'It’s old sea floor.']], 'Rock that deep often sinks for good, so finding any means something brought it back fast.'],
	];

	const bank = (id, name, lesson, list) => ({ id, name, lesson, make: random => asked(random, list) });  // [question, right answer, [[wrong answer, why]], worked]

	const KINDS = [
		{ id: 'cause', name: 'Causes of metamorphism', lesson: 'what', make: random => asked(random, CAUSES) },
		bank('kinds', 'Types of metamorphism', 'kinds', [
			['Which type of metamorphism covers whole mountain belts?', 'Regional', [['Contact', 'That’s a rim around magma'], ['Impact', 'That’s around a crater'], ['Burial', 'That’s in quiet, deep basins']], 'It takes thick, squeezed crust and millions of years.'],
			['A wide area of basalt is full of chlorite and albite, but isn’t foliated at all. What did it?', 'Hot seawater, on the sea floor', [['Continental collision', 'That would foliate it'], ['A meteorite', 'That leaves shocked minerals'], ['A dyke', 'That changes only a narrow rim']], 'Ocean-floor metamorphism changes rock without squeezing it.'],
			['Which clue best separates contact from regional metamorphism?', 'How far it extends from magma', [['How old the rock is', 'Both can be any age'], ['Its colour', 'Both come in many colours'], ['Whether it has quartz', 'Both kinds can have it']], 'Contact rims fade out within metres to a few km.'],
			['Which type makes grains smaller instead of larger?', 'Fault metamorphism', [['Contact', 'Heat makes them larger'], ['Regional', 'Most grow larger'], ['Burial', 'Hardly any change']], 'Slip grinds them up, or strain rebuilds them finer.'],
		]),
		{ id: 'depth', name: 'Depth and temperature', lesson: 'depth', make(random) {
			const each = anyOf(random, [10, 20, 25, 30, 40]), km = anyOf(random, [5, 8, 10, 12, 15, 20, 24]), heat = 10 + each * km;
			if (random() < 0.4) { const right = Heating.pressure(km); return { ask: `Rock is ${km} km down. About what pressure is it under?`, choices: numbers(random, right, [[km, 'Each kilobar is about 3.6 km, not 1.'], [km * 3.64, 'Divide. Don’t multiply.'], [right * 2, 'Divide by 3.6.'], [right / 2, 'Divide by 3.6.']], value => `About ${say(value, 2)} kilobars`), worked: `${km} ÷ 3.6 is about ${say(right, 2)} kilobars. That’s ${whole(right * 987 / 100) * 100} times the air’s pressure.` }; }
			if (heat > 720) return this.make(random);
			return random() < 0.5 ? { ask: `It gets ${each} °C hotter with each km down, and it’s 10 °C at the surface. How hot is it at ${km} km?`, choices: numbers(random, heat, [[each * km, 'Add the 10 you started with.'], [10 + each * km / 3.64, 'That used kilobars. Use km.'], [10 + 25 * km, 'That’s for 25 °C each km.'], [heat * 2, 'Rate × depth, plus 10.']], value => `${whole(value)} °C`, 0.012), worked: `${each} × ${km} = ${each * km}, plus 10 is ${heat} °C.` }
				: { ask: `Minerals say a rock got to ${heat} °C. If it was ${each} °C hotter with each km, how deep was it?`, choices: numbers(random, km, [[heat / each, 'Take off the 10 at the surface first.'], [km / 3.64, 'That’s the pressure in kilobars.'], [heat / 25, 'That’s for 25 °C each km.'], [km * 2, '(Temperature − 10) ÷ rate.']], value => `${say(value)} km`, 0.015), worked: `(${heat} − 10) ÷ ${each} = ${km} km. The rate is the weak part, so geologists look for a mineral that gives the pressure as well.` };
		} },
		bank('stress', 'Pressure and stress', 'stress', [
			['What does directed stress do that confining pressure can’t?', 'Line up flat minerals', [['Make denser minerals stable', 'Confining pressure does that'], ['Hold up mountains by itself', 'Rock floats on the mantle'], ['Heat the rock', 'Neither does much of that']], 'It’s stronger from one side, so flakes turn and grow across it.'],
			['A diver is squeezed equally from all sides. Which kind of pressure is that like?', 'Confining pressure', [['Directed stress', 'That’s stronger from one side'], ['Shear', 'That slides one part past another'], ['Tension', 'That pulls apart']], 'Deep rock feels the same, from the weight above.'],
			['Why do geologists turn pressure into depth by using weight alone?', 'Hot rock can’t hold much extra push', [['Directed stress doesn’t exist', 'It does, but it’s small'], ['Depth is always known', 'It’s what they’re trying to find'], ['Water holds up the rock', 'It’s far too light to']], 'Extra push is usually under 1 kilobar, against 5 or 10 from weight.'],
			['Which mineral would directed stress line up most clearly?', 'Mica', [['Garnet', 'It’s round, so there’s no line-up to see'], ['Calcite', 'Its grains are usually even'], ['Quartz', 'It can stretch, but it’s far harder to see']], 'Flat flakes show it best.'],
		]),
		bank('reactions', 'Metamorphic reactions', 'reactions', [
			['Muscovite and quartz turn into sillimanite, K-feldspar and water. What happened?', 'It got hotter', [['It got colder', 'Then it would run the other way'], ['It got wetter', 'Water came out, not in'], ['It got less rusty', 'No iron is involved']], 'Reactions that give off water run as rock heats.'],
			['Calcite and quartz turn to wollastonite. What leaves?', 'Carbon dioxide', [['Water', 'Neither mineral has any'], ['Oxygen', 'It stays in the minerals'], ['Sulphur', 'There’s none in them']], 'CaCO₃ + SiO₂ gives CaSiO₃ + CO₂.'],
			['Which kind of reaction is best for finding pressure?', 'One where the new minerals take up much less room', [['One that gives off water', 'Those are better for heat'], ['One that takes minutes', 'Speed doesn’t matter'], ['One that makes mica', 'That says little by itself']], 'Pressure favours whatever takes up less room.'],
			['A rock has both what goes into a reaction and what comes out. What does it say?', 'It stopped right at the line', [['It melted', 'Nothing says so'], ['It’s two rocks', 'One rock can hold both'], ['It’s from two different ages', 'Not by itself']], 'Caught partway, so its temperature and pressure lie along that line.'],
		]),
		bank('waters', 'Water in metamorphism', 'waters', [
			['Which gives off the most water, for its weight, when fully heated?', 'Serpentinite', [['Granite', 'It has only a little, in mica'], ['Quartzite', 'It has almost none'], ['Pure marble', 'It gives off no water']], 'Serpentine is about 13% water.'],
			['Why does dry rock hardly change, even when hot?', 'Atoms can’t move easily without a film of water', [['It has no atoms free', 'It does, but they can’t travel'], ['It’s too young', 'Age doesn’t matter'], ['It’s too light', 'Weight doesn’t matter']], 'Water along grain edges speeds things up thousands of times.'],
			['What are quartz veins in schist, usually?', 'The paths of water that left', [['Frozen magma', 'That would have feldspar too'], ['Old sand beds', 'Those would follow the bedding'], ['Fossil roots', 'They’re kilometres too deep']], 'Silica dissolved in hot water, and dropped as it cooled.'],
			['What gas does marble give off as new minerals grow?', 'Carbon dioxide', [['Helium', 'Only a trace, from uranium'], ['Oxygen', 'It stays put'], ['Nitrogen', 'Hardly any is there']], 'It comes from the carbonate.'],
		]),
		{ id: 'released', name: 'How much water', lesson: 'waters', make(random) {
			const [name, from, to] = anyOf(random, [['Greenstone with 3.5% water turns to amphibolite with 1.5%', 3.5, 1.5], ['Slate with 4.5% water turns to schist with 2.5%', 4.5, 2.5], ['Serpentinite with 13% water turns to olivine rock with none', 13, 0], ['Shale with 6% water turns to gneiss with 1%', 6, 1]]), mass = anyOf(random, [10, 50, 100, 200]), right = mass * (from - to) / 100;
			return { ask: `${name}. How much water does ${mass} million tonnes of it give off?`, choices: numbers(random, right, [[mass * from / 100, 'That’s all it held at the start. Take off what it kept.'], [mass * (from - to), 'A percentage is out of 100.'], [right / 10, 'Ten times too little.'], [mass * (from + to) / 100, 'Subtract. Don’t add.']], value => `${say(value, 3)} million tonnes`, 0.03), worked: `It lost ${say(from - to)}% of its weight: ${mass} × ${say((from - to) / 100, 3)} is ${say(right, 3)} million tonnes.` };
		} },
		bank('growth', 'How crystals grow', 'growth', [
			['A schist has a few garnets as big as marbles. What does that suggest?', 'Few managed to start', [['Garnet grows fastest in cold rock', 'It needs heat'], ['There was no aluminum', 'Then there’d be no garnet'], ['They’re pebbles', 'Pebbles aren’t neat crystals']], 'Starting is hard for garnet, so each one gets more to eat.'],
			['What’s a porphyroblast?', 'A large crystal that grew in solid rock', [['A large crystal in lava', 'That’s a phenocryst'], ['A broken grain in a fault', 'That’s a porphyroclast'], ['A hole left by gas', 'That’s a vesicle']], '“Blast” means it grew there.'],
			['Why is the dark cross in andalusite there?', 'Graphite was swept into the corners as it grew', [['It cracked', 'Cracks aren’t so regular'], ['Two crystals grew together', 'That’s staurolite’s cross'], ['It’s a fossil', 'It only looks like a pattern of life']], 'It’s called chiastolite.'],
			['Why does a pale ring often surround a garnet?', 'It used up the iron and aluminum nearby', [['It got hotter there', 'Rock that close is all one temperature'], ['The garnet gave off light', 'It didn’t'], ['Weathering bleached it', 'It’s there in fresh core too']], 'Biotite is missing, because garnet took its iron.'],
		]),
		bank('rates', 'How long it takes', 'rates', [
			['Which is fastest?', 'Shock from an impact', [['Contact metamorphism beside a dyke', 'That takes days to years'], ['Metamorphism in a mountain belt', 'That takes millions of years'], ['Burial in a basin', 'That’s among the slowest']], 'The shock passes in a fraction of a second.'],
			['A dyke twice as wide takes about how much longer to cool?', 'Four times', [['Twice', 'Heat slows down as it spreads'], ['Half', 'Wider ones hold more heat'], ['The same time', 'Size matters a lot']], 'Time goes up with the square of the distance.'],
			['About how long does a mountain belt stay hot?', 'Tens of millions of years', [['A few days', 'That’s a thin dyke'], ['A few hundred years', 'Rock conducts heat too slowly'], ['Forever', 'It cools as it rises']], 'Thick crust heats slowly and cools slowly.'],
			['Why does heat move so slowly through the crust?', 'Rock is a poor conductor', [['Rock reflects heat', 'Hardly any'], ['There’s no heat below', 'There’s plenty'], ['Water blocks it', 'Moving water carries it faster']], 'Where hot water moves, heat goes much farther.'],
		]),
		{ id: 'texture', name: 'Textures', lesson: 'texture', make(random) {
			const one = anyOf(random, TEXTURES), wrong = mixed(random, TEXTURES.filter(other => other !== one && !(['slate', 'mylonite'].includes(one.id) && ['slate', 'mylonite'].includes(other.id)) && !(['schist', 'garnets'].includes(one.id) && ['schist', 'garnets'].includes(other.id))));
			return random() < 0.65 ? { ask: 'What rock is this, up close?', figure: { close: { kind: one.id, names: false } }, choices: words(random, one.name, wrong.map(({ name, look }) => [name, `That one: ${small(look)}.`])), worked: `${one.name}. ${one.look}. ${one.means}` } : { ask: `${one.look}. What does it say about the rock?`, choices: words(random, one.means, wrong.map(({ name, means }) => [means, `That’s ${small(name)}.`])), worked: `${one.name}. The word for the texture: ${small(one.word)}.`, after: { close: { kind: one.id } } };
		} },
		bank('cleavage', 'Cleavage and foliation', 'cleavage', [
			['What does S₁ mean on a map?', 'The first foliation', [['Bedding', 'That’s S₀'], ['The first sample', 'It’s a structure'], ['A shear zone', 'Those are drawn separately']], 'S₂ is the next, and so on.'],
			['How do you know that crenulation cleavage came second?', 'It folds an older foliation', [['It’s darker', 'Colour doesn’t say'], ['It’s flatter', 'That doesn’t say either'], ['It’s always vertical', 'It can be at any angle']], 'There had to be something there to fold.'],
			['Which way does slaty cleavage face?', 'Across the strongest push', [['Along the strongest push', 'Flakes turn away from that'], ['Straight up, always', 'It depends on the push'], ['Along bedding, always', 'It often crosses it']], 'Flakes rotate and grow until they face it.'],
			['What are the dark seams in a spaced cleavage?', 'Clay and carbon, left when quartz dissolved', [['New veins', 'Veins are usually pale'], ['Old worm tubes', 'They’re far too regular'], ['Melt', 'It’s much too cool']], 'Minerals dissolve where they’re squeezed the most.'],
		]),
		bank('lineation', 'Lineation', 'lineation', [
			['Stretched pebbles all point the same way. What does it show?', 'The direction the rock was pulled out', [['The current that laid them down', 'That gives a weaker pattern'], ['Which way is north', 'It doesn’t'], ['The slope of the land', 'It formed deep down']], 'A stretching lineation.'],
			['Bedding meets cleavage in faint lines on a slate. What are they parallel to?', 'The fold’s hinge', [['The slope', 'That’s from today'], ['The direction of slip', 'That’s stretching, in a shear zone'], ['Nothing in particular', 'It’s very useful']], 'An intersection lineation gives the plunge of the fold.'],
			['A stiff layer is pulled into sausage shapes. What are they called?', 'Boudins', [['Pillows', 'Those are lava'], ['Augen', 'Those are single grains'], ['Varves', 'Those are lake layers']], 'French for sausages.'],
			['A rock has a strong line but no flat fabric. What’s it called?', 'An L-tectonite', [['An S-tectonite', 'That’s only planes'], ['A hornfels', 'That has neither'], ['A slate', 'That’s all planes']], 'It splits like a bundle of pencils.'],
		]),
		bank('timing', 'Before, during or after', 'timing', [
			['Foliation bends around a garnet. When did the garnet grow?', 'Before the last squeezing', [['After it', 'Then the foliation would run straight through'], ['Long after, in a vein', 'It’s in the rock itself'], ['It can’t be told', 'This is one of the clearer cases']], 'The garnet was already there, and hard.'],
			['A garnet has curved lines inside that join the foliation outside. When did it grow?', 'During the shearing', [['Before anything happened', 'There’d be no lines to trap'], ['After everything stopped', 'Then they’d be straight'], ['In magma', 'Garnet in magma has no foliation inside']], 'It turned, or the fabric did, as it grew.'],
			['Randomly pointing mica flakes cut across a foliation. What do they show?', 'Heat outlasted the squeezing', [['The rock was never squeezed', 'The foliation says it was'], ['They’re older than the foliation', 'They cut it, so they’re younger'], ['It was weathered', 'That makes clay']], 'They grew with nothing to line them up.'],
			['Why look at more than one crystal before deciding?', 'The cut of the slice can mislead', [['Each has a different chemistry', 'That isn’t the problem'], ['Garnets are rare', 'One schist can have hundreds'], ['They dissolve in time', 'They don’t in thin section']], 'A slice near a crystal’s edge looks different from one through its middle.'],
		]),
		bank('recrystal', 'Recrystallization', 'recrystal', [
			['At what angle do settled grains meet?', 'About 120°', [['About 90°', 'That isn’t stable for three grains'], ['About 60°', 'Six would have to meet'], ['Any angle', 'Only at first']], 'Three edges, pulling equally.'],
			['Why is clean marble coarser than graphitic marble?', 'Graphite pins the grain edges', [['Graphite cools the rock', 'It doesn’t'], ['Clean marble is older', 'Age isn’t the reason'], ['Graphite melts first', 'It’s one of the last things to']], 'Specks stop the edges from moving.'],
			['Quartz is in long, wavy ribbons. What was happening near the end?', 'Shearing', [['Quiet heating', 'Then it would be even-grained'], ['Weathering', 'That doesn’t bend quartz'], ['Crystals growing in a cave', 'That makes points']], 'Strain was building faster than the grains could settle.'],
			['What makes grains grow in a hot rock, with no reaction?', 'Less edge means less energy', [['Gravity', 'It’s far too weak'], ['Light', 'There’s none down there'], ['Pressure from one side', 'That tends to make them finer']], 'The same reason small bubbles vanish in foam.'],
		]),
		bank('relicts', 'Original features', 'relicts', [
			['Which feature lasts to the highest grade?', 'Pebbles', [['Ripples', 'They’re small, and go early'], ['Fossil leaves', 'They go early'], ['Mud cracks', 'They’re easily lost']], 'Large shapes, made of different rock, are the last to go.'],
			['In staurolite schist, why can graded beds look upside down?', 'The muddy tops grew the largest crystals', [['The beds were turned over', 'Maybe, but this happens anyway'], ['Sand grains grew', 'Mud changes far more'], ['Gravity sorted the garnets', 'They grew in place']], 'Coarse mica and garnet now mark what was the finest mud.'],
			['Pillows are best preserved in which part of a greenstone belt?', 'Lenses that shear went around', [['The main shear zone', 'They’re smeared out there'], ['The hottest gneiss', 'They’re mostly lost there'], ['Young dykes', 'Those were never pillows']], 'Strain gathers in narrow zones.'],
			['“Metabasalt” means what?', 'A metamorphic rock that was basalt', [['Basalt that’s about to melt', '“Meta” means changed'], ['Half basalt, half sediment', 'It’s all basalt'], ['Fresh basalt', 'Then there’s no “meta”']], 'It names the original, with “meta” in front.'],
		]),
		bank('naming', 'Naming metamorphic rocks', 'naming', [
			['A schist has 30% biotite, 15% garnet and 5% kyanite. What’s its name?', 'Kyanite–garnet–biotite schist', [['Biotite–garnet–kyanite schist', 'That puts them backward'], ['Biotite granite', 'It’s a schist'], ['Kyanite hornfels', 'Hornfels isn’t foliated']], 'The most common goes last, next to the rock name.'],
			['What does “orthogneiss” say?', 'It was igneous', [['It was sedimentary', 'That’s paragneiss'], ['It has orthoclase', 'It may, but that isn’t what it means'], ['It has right-angled bands', '“Ortho” isn’t about angles here']], 'Often granite.'],
			['An even-grained rock with no foliation isn’t near any magma. What’s a safe name?', 'Granofels', [['Hornfels', 'That says it was baked'], ['Schist', 'That’s foliated'], ['Slate', 'That splits']], 'It says only what you can see.'],
			['Why keep “what it was” in its own column?', 'It’s an interpretation, and may change', [['It’s never known', 'Often it is'], ['It’s against the rules to say', 'It’s encouraged'], ['It isn’t useful', 'It’s often the most useful part']], 'What you saw stays true, even if the idea changes.'],
		]),
		{ id: 'become', name: 'From protolith to rock', lesson: 'from', make(random) {
			const rock = anyOf(random, FROM.filter(({ id }) => id !== 'coal')), heat = anyOf(random, [330, 400, 460, 560, 600, 680, 760]), { name, made, look } = become(rock.id, heat), others = [...new Set([...FROM.map(({ id }) => become(id, heat).name), ...rock.steps.map(([, other]) => other)])].filter(other => other !== name);
			if (name === rock.name) return this.make(random);
			const from = other => { const home = FROM.find(({ steps }) => steps.some(([, one]) => one === other)); return home === rock || rock.steps.some(([, one]) => one === other) ? `${rock.name} is that at ${heat < rock.steps.find(([, one]) => one === other)[0] ? 'less' : (rock.steps.findIndex(([, one]) => one === other) < rock.steps.findIndex(([, one]) => one === name) ? 'less' : 'more')} heat.` : `That starts out as ${small(home.name)}.`; };
			return { ask: `${rock.name} is heated to about ${heat} °C, under mountains. What does it become?`, choices: words(random, name, mixed(random, others).map(other => [other, from(other)])), worked: `${name}: ${made}. ${look}.` };
		} },
		{ id: 'was', name: 'Identifying the protolith', lesson: 'from', make: random => asked(random, [
			['A black and white rock is mostly hornblende and plagioclase. What was it?', 'Basalt or gabbro', [['Sandstone', 'That’s nearly all quartz, so it becomes quartzite.'], ['Shale', 'That grows mica and garnet.'], ['Limestone', 'That becomes marble.']], 'Amphibolite. It has the iron, magnesium and calcium of basalt.'],
			['A schist is full of mica, garnet and kyanite. What was it?', 'Mud', [['Basalt', 'That has too much calcium, and too little potassium.'], ['Granite', 'It has too little spare aluminium for kyanite.'], ['Quartz sandstone', 'There’s nothing in it to make mica.']], 'Kyanite needs spare aluminium, and clay has it.'],
			['A glassy white rock breaks right through its grains, and scratches steel. What was it?', 'Quartz sandstone', [['Limestone', 'Marble fizzes, and a knife scratches it.'], ['Mud', 'That gives slate or schist.'], ['Peridotite', 'That’s green.']], 'Quartzite. In sandstone, it breaks around the grains.'],
			['A soft, green, slippery rock moves a compass needle. What was it?', 'Peridotite or komatiite', [['Mud', 'Slate can be green, but it isn’t slippery like this.'], ['Limestone', 'It has no iron for magnetite.'], ['Sandstone', 'It’s hard, and not magnetic.']], 'Serpentinite. Water turned olivine to serpentine, and the spare iron made magnetite.'],
			['A grey schist marks your fingers and conducts electricity. What was it?', 'Black mud, rich in organic matter', [['Coal ash', 'That has no carbon left.'], ['Basalt', 'There’s no carbon in it.'], ['Pure limestone', 'Its carbon is locked in calcite.']], 'The carbon became graphite. Electrical surveys find it, and in the Athabasca it leads to uranium.'],
			['A gneiss has flattened pebbles in it. What was it?', 'Conglomerate', [['Granite', 'It has no pebbles.'], ['Basalt', 'Pillows can look like this, but they’re much bigger and dark.'], ['Shale', 'Too fine.']], 'How flat they are shows how much it was squeezed.'],
		]) },
		{ id: 'colour', name: 'Metamorphosed basalt', lesson: 'basalt', make(random) {
			const list = Heating.FACIES.filter(({ id }) => ['greenschist', 'amphibolite', 'blueschist', 'eclogite', 'granulite'].includes(id)), COLOURS = { greenschist: 'Green, soft, with chlorite', amphibolite: 'Black and white, with hornblende', blueschist: 'Blue-grey, with needles', eclogite: 'Bright green, with red garnets', granulite: 'Dark and dry, with pyroxene and no hornblende' }, one = anyOf(random, list);
			return { ask: `This was basalt once. ${COLOURS[one.id]}. What does it say?`, choices: words(random, `${one.name} facies: ${small(one.from)}`, mixed(random, list.filter(other => other !== one)).map(other => [`${other.name} facies: ${small(other.from)}`, `There it would be ${small(COLOURS[other.id])}.`])), worked: `${one.looks}. Found: ${small(one.where)}.` };
		} },
		bank('ultramafic', 'Ultramafic rocks', 'ultramafic', [
			['What turns peridotite into serpentinite?', 'Water, below about 500 °C', [['Great heat', 'Heat turns it back'], ['Oxygen in the air', 'It happens deep down'], ['Sunlight', 'It doesn’t reach']], 'Olivine and pyroxene take the water in.'],
			['Peridotite turns to serpentinite. What happens to its density?', 'It drops', [['It rises', 'Water makes it lighter'], ['It stays the same', 'It swells a lot'], ['It doubles', 'No common change does that']], 'From about 3.3 to 2.6, so it swells.'],
			['Bright green mica, magnesite and quartz sit along a fault. What is it?', 'Listwanite', [['Eclogite', 'That has garnet'], ['Skarn', 'That was limestone'], ['Blueschist', 'That’s blue-grey']], 'Ultramafic rock soaked in carbon dioxide. Check it for gold.'],
			['Which gas comes off as olivine turns to serpentine?', 'Hydrogen', [['Chlorine', 'There’s hardly any'], ['Oxygen', 'Iron takes it up'], ['Neon', 'It doesn’t take part in reactions']], 'Iron takes oxygen from water, and hydrogen is left.'],
		]),
		bank('marble', 'Marble and calc-silicates', 'marble', [
			['What does pure limestone grow when heated?', 'Only larger calcite', [['Garnet', 'It needs aluminum and silica'], ['Quartz', 'There’s no silica'], ['Kyanite', 'There’s no aluminum']], 'There’s nothing else for it to react with.'],
			['Which order fits dolomite with quartz, from cooler to hotter?', 'Tremolite, diopside, forsterite', [['Forsterite, diopside, tremolite', 'That’s backward'], ['Diopside, tremolite, talc', 'That’s backward'], ['Kyanite, garnet, biotite', 'Those need clay']], 'Talc can come before tremolite.'],
			['What’s needed for wollastonite?', 'Calcite and quartz, with heat', [['Salt and mud', 'Wrong ingredients'], ['Basalt and water', 'That makes chlorite'], ['Dolomite alone', 'It has no silica']], 'It also helps if water flushes away the carbon dioxide.'],
			['A calc-silicate layer is far from any granite. What was it likely?', 'A limy, sandy or muddy bed', [['A skarn', 'That needs magma’s fluid'], ['A lava flow', 'It would have far less calcium'], ['A coal seam', 'That’s carbon']], 'Regional heat can do it with no magma.'],
		]),
		bank('greygneiss', 'Origin of grey gneiss', 'greygneiss', [
			['Which is the best test for whether a grey gneiss was granite or sandstone?', 'Dating many of its zircons', [['Its colour', 'Both are grey'], ['Its weight', 'Both are about the same'], ['Its hardness', 'Both are hard']], 'One age suggests igneous. Many suggest sandstone.'],
			['A grey gneiss has layers of marble and quartzite in it. What was it?', 'Sedimentary', [['Granite', 'It wouldn’t hold beds of marble'], ['Peridotite', 'That’s green'], ['Lava only', 'Lava doesn’t make marble']], 'Paragneiss. Its neighbours give it away.'],
			['Neat stripes in a gneiss trace back to dykes that cross each other. What made the stripes?', 'Shearing', [['Bedding', 'Dykes aren’t beds'], ['Lake layers', 'It wasn’t a lake'], ['Weathering', 'It goes right through']], 'Strain turns crossing things parallel.'],
			['What does TTG stand for?', 'Tonalite, trondhjemite, granodiorite', [['Talc, tremolite, garnet', 'Those are minerals'], ['Trans-Tasman gneiss', 'No such name'], ['Top, trough, gravel', 'That’s sediment']], 'The usual grey gneiss of the oldest continents.'],
		]),
		bank('ironrocks', 'Metamorphosed iron', 'ironrocks', [
			['Brown needles of grunerite in iron formation suggest which facies?', 'Amphibolite', [['Zeolite', 'Far too cool'], ['Blueschist', 'That’s a deep, cool one'], ['Prehnite–pumpellyite', 'It’s too cool for grunerite']], 'It takes about 450 to 500 °C or more.'],
			['How does metamorphism help an iron mine?', 'Magnetite grains get larger', [['It adds iron', 'The amount hardly changes'], ['It makes it lighter', 'It doesn’t'], ['It turns iron to gold', 'Nothing does']], 'Coarser grains take less grinding to free.'],
			['Where in folded iron formation would you look first for gold?', 'The hinges', [['The thinnest limbs', 'Less opens up there'], ['The glacial till above', 'Follow it back, but that isn’t the source'], ['Any granite nearby', 'It’s in the iron-rich beds']], 'Stiff beds crack where they bend.'],
			['What happens to sulphur in gold-bearing water that meets magnetite?', 'It joins the iron, and gold drops out', [['It evaporates', 'It’s kilometres down'], ['It turns to salt', 'There’s no such change'], ['It makes the water hotter', 'It doesn’t']], 'Gold was held by that sulphur.'],
		]),
		bank('alteredrocks', 'Metamorphosed alteration', 'alteredrocks', [
			['Coarse cordierite and anthophyllite in a belt of old lava suggest what?', 'Sea-floor alteration, later heated', [['Ordinary basalt', 'That gives hornblende'], ['Sandstone', 'That gives quartzite'], ['Fresh komatiite', 'That gives serpentine and tremolite']], 'Magnesium was added and calcium taken away.'],
			['Which mineral in glacial till points to metamorphosed zinc ore?', 'Gahnite', [['Olivine', 'That points to other rocks'], ['Halite', 'It dissolves'], ['Gypsum', 'It’s soft and dissolves']], 'It’s zinc spinel: tough, heavy and easy to pick out.'],
			['A volcanic rock has almost no sodium and lots of kyanite. What happened first?', 'Hot or acid water washed the sodium out', [['It was baked dry', 'Heat doesn’t remove sodium'], ['It was mixed with salt', 'That adds sodium'], ['It was struck by a meteorite', 'That doesn’t either']], 'Aluminum stayed behind, so kyanite could grow.'],
			['Why are garnet-rich zones at Snow Lake worth following?', 'They were pipes under massive sulphide', [['Garnet is the ore', 'The metals are copper, zinc and gold'], ['Garnet holds gold', 'Hardly any'], ['They mark a fault', 'They mark old hot water']], 'The pipe leads up to the ore, unless it’s been turned over.'],
		]),
		bank('protochem', 'Origin from chemistry', 'protochem', [
			['A schist has 19% Al₂O₃, more potassium than sodium, and little calcium. What was it?', 'Mud', [['Basalt', 'That has far more calcium'], ['Quartz sandstone', 'That has little aluminum'], ['Limestone', 'That’s mostly calcium']], 'Weathering took the calcium and sodium, and left clay.'],
			['Which pair of elements hardly moves in hot water?', 'Titanium and zirconium', [['Sodium and potassium', 'Both move easily'], ['Calcium and rubidium', 'Both move'], ['Copper and zinc', 'They’re what the water carries']], 'So their ratio still says what a rock was.'],
			['An amphibolite has 50% silica, 11% calcium and 7% magnesium oxide. What was it?', 'Basalt', [['Granite', 'That’s over 70% silica'], ['Mud', 'That has little calcium'], ['Rhyolite', 'That’s over 70% too']], 'A close match for ordinary basalt.'],
			['Why can the chemistry of granulite mislead?', 'Melt may have left, taking some elements with it', [['Heat destroys elements', 'No heat in the Earth can'], ['It’s always contaminated', 'Not always'], ['It has no elements left', 'It has plenty']], 'What’s left isn’t what it started as.'],
		]),
		{ id: 'clay', name: 'Was it mud?', lesson: 'protochem', make(random) {
			const [name, id, set] = anyOf(random, [['mudstone', 'mud', [62, 19, 6.5, 2.4, 1.1, 1.2, 3.8]], ['basalt', 'basalt', [49.5, 14.5, 11, 7.6, 11, 2.3, 0.3]], ['granite', 'granite', [72.5, 14, 2, 0.5, 1.4, 3.6, 4.7]], ['komatiite', 'peridotite', [45, 5, 11, 27, 5.5, 0.4, 0.1]], ['altered lava', 'altered', [58, 15, 12.5, 9, 0.4, 0.6, 1]]]), jitter = value => Number((value * (0.97 + random() * 0.06)).toFixed(1)), values = set.map(jitter), WHY = { mudstone: 'That has far more aluminum than calcium and sodium can use, and more potassium than sodium.', basalt: 'That has about 50% silica, with plenty of calcium and magnesium.', granite: 'That has over 65% silica, and little iron.', komatiite: 'That has over 18% magnesium oxide.', 'altered lava': 'That has lost nearly all of its calcium and sodium, but kept its iron and magnesium.' };
			return { ask: `A schist has SiO₂ ${values[0]}%, Al₂O₃ ${values[1]}, FeO ${values[2]}, MgO ${values[3]}, CaO ${values[4]}, Na₂O ${values[5]} and K₂O ${values[6]}. What was it, most likely?`, choices: words(random, name[0].toUpperCase() + name.slice(1), mixed(random, Object.entries(WHY).filter(([other]) => other !== name)).slice(0, 3).map(([other, why]) => [other[0].toUpperCase() + other.slice(1), why])), worked: WHY[name].replace(/^That has/, 'It has') };
		} },
		{ id: 'zone', name: 'Order of index minerals', lesson: 'zones', make(random) {
			const isMost = random() < 0.6, picks = mixed(random, ZONES).slice(0, 4).sort((a, b) => (a.from - b.from) * (isMost ? -1 : 1));
			return { ask: `Four schists, all from mud, each have one of these. Which one got the ${isMost ? 'hottest' : 'least hot'}?`, choices: words(random, picks[0].name, picks.slice(1).map(({ name, from }) => [name, `It first grows at about ${from} °C.`])), worked: `${picks[0].name} first grows at about ${picks[0].from} °C. The order is ${ZONES.map(({ name }) => small(name)).join(', ')}.`, after: { zones: { picked: picks[0].id } } };
		} },
		{ id: 'grade', name: 'Grade from minerals', lesson: 'zones', make(random) {
			const i = between(random, 1, 5), one = ZONES[i], next = ZONES[i + 1], heat = next ? `${one.from} to ${next.from} °C` : `over ${one.from} °C`, list = ZONES.slice(0, i + 1).filter(({ id }) => !['chlorite', 'staurolite', 'kyanite'].includes(id) || id === one.id).map(({ name }) => small(name));
			return { ask: `A schist made from mud has ${list.length > 1 ? `${list.slice(0, -1).join(', ')} and ${list.at(-1)}` : `${list[0]}, but no garnet`}. About how hot did it get?`, choices: words(random, heat[0].toUpperCase() + heat.slice(1), mixed(random, ZONES.filter(other => other !== one)).map(other => { const j = ZONES.indexOf(other), after = ZONES[j + 1], label = after ? `${other.from} to ${after.from} °C` : `Over ${other.from} °C`; return [label, j < i ? `Too cool. ${one.name} needs about ${one.from} °C.` : `That would grow ${small(other.name)}.`]; })), worked: `Go by the hottest one, ${small(one.name)}. It starts at about ${one.from} °C${next ? `, and ${small(next.name)} would show up at about ${next.from}` : ''}.` };
		} },
		bank('isograds', 'Mapping isograds', 'isograds', [
			['What do you need to draw an isograd?', 'Outcrops with the mineral, and others of the same rock without it', [['Only outcrops with it', 'You’d have no line'], ['A drill rig', 'A hand lens does it'], ['The age of the rock', 'That isn’t needed']], 'The line goes between them.'],
			['Isograds are upside down, with the hottest on top. Where is that famous?', 'The Himalaya', [['The Prairies', 'They’re flat and unmetamorphosed'], ['Iceland', 'It’s young lava'], ['The Sahara', 'Mostly sediment']], 'A hot slab slid out over cooler rock.'],
			['You go from biotite schist to sillimanite schist in 10 m, with nothing between. What’s likely?', 'A fault', [['A slow, steady change', 'That takes kilometres'], ['A change in the weather', 'Weather can’t remove whole zones'], ['A mineral you haven’t named', 'Whole zones are missing']], 'Rock that was once far apart is now side by side.'],
			['Chlorite covers old garnets in a schist. Which grade do you map?', 'Garnet', [['Chlorite', 'That came later'], ['None', 'There’s good evidence'], ['Sillimanite', 'There’s none here']], 'Map the peak, and note what came after.'],
		]),
		{ id: 'facies', name: 'Metamorphic facies', lesson: 'facies', make(random) {
			const [heat, squeeze] = anyOf(random, [[180, 2], [260, 3], [380, 3], [420, 5], [600, 5], [640, 7], [820, 8], [780, 5], [350, 10], [450, 11], [650, 15], [720, 16], [600, 1], [560, 1.2]]), right = Heating.facies(heat, squeeze), wrong = mixed(random, Heating.FACIES.filter(({ id }) => !['burial', 'cold', right.id].includes(id)));
			return random() < 0.5 ? { ask: `A rock got to ${heat} °C at ${say(squeeze)} kilobars, about ${whole(Heating.depth(squeeze))} km down. Which facies is that?`, figure: { facies: { heat, squeeze, names: false } }, choices: words(random, right.name, wrong.map(({ name, from }) => [name, `That’s for ${small(from)}.`])), worked: `${right.name}: ${small(right.from)}. ${right.looks}.`, after: { facies: { heat, squeeze } } }
				: { ask: `An old basalt looks like this. ${right.looks}. Which facies?`, choices: words(random, right.name, wrong.map(({ name, looks }) => [name, `There you’d expect: ${small(looks)}.`])), worked: `${right.name}: ${small(right.from)}. Found: ${small(right.where)}.`, after: { facies: { heat, squeeze } } };
		} },
		{ id: 'aluminium', name: 'Aluminum silicates', lesson: 'three', make(random) {
			const [heat, squeeze] = anyOf(random, [[400, 1], [450, 2], [550, 2], [600, 1.2], [450, 5], [550, 7], [600, 8], [650, 9], [600, 4], [700, 5], [650, 3.5], [750, 3]]), right = Heating.aluminium(heat, squeeze), WHY = { Andalusite: 'That’s the shallow one, for low pressure.', Kyanite: 'That’s the deep one, for high pressure.', Sillimanite: 'That’s the hot one.' };
			return random() < 0.7 ? { ask: `Mud got to ${heat} °C at ${say(squeeze)} kilobars. Which one grows?`, figure: { aluminium: { heat, squeeze, names: false } }, choices: words(random, right, [...Object.entries(WHY).filter(([name]) => name !== right), ['All three at once', 'Only where they meet, at about 500 °C and 3.8 kilobars.']]), worked: `${right}. ${WHY[right].replace('That’s', 'It’s')} They have the same chemistry, Al₂SiO₅, packed in different ways.`, after: { aluminium: { heat, squeeze } } }
				: asked(random, [
					['Blue blades of kyanite are in a schist. What do they say?', 'It was deep for its temperature', [['It was near the surface', 'That’s andalusite.'], ['It was very hot', 'That’s sillimanite.'], ['It melted', 'Kyanite is a solid that grew in a solid.']], 'Kyanite is the tightest packed, so pressure favours it.'],
					['One belt of schist has andalusite, then sillimanite. Another has kyanite, then sillimanite. How do they differ?', 'The first was shallower, with more heat for its depth', [['The first was colder', 'Both got to sillimanite.'], ['The first was made from basalt', 'Neither was. These need aluminium from mud.'], ['They don’t', 'Which one comes first is the clue.']], 'The first is usual above sinking sea floor, where magma brings the heat. The second is under thick mountains.'],
				]);
		} },
		bank('series', 'Barrovian and Buchan', 'series', [
			['Kyanite, then sillimanite. Which series is that?', 'Barrovian', [['Buchan', 'That starts with andalusite'], ['Contact only', 'Kyanite is rare there'], ['Sea floor', 'That’s basalt']], 'Medium pressure, under thick mountains.'],
			['Andalusite and cordierite are common. What was the pressure?', 'Low', [['Very high', 'Neither could exist'], ['High', 'You’d see kyanite'], ['It can’t be told', 'These two are good guides']], 'Under about 4 kilobars.'],
			['What’s usually behind Buchan metamorphism?', 'Extra heat, from magma or thinned crust', [['A sinking plate', 'That’s the cold kind'], ['A meteorite', 'That leaves shocked quartz, not andalusite'], ['Deep burial alone', 'That gives Barrow’s kind']], 'It’s hot for how deep it is.'],
			['Two belts reached 650 °C. One has kyanite and one had andalusite. What differed?', 'Depth', [['Heat', 'Both reached 650'], ['Age', 'That doesn’t decide it'], ['Colour', 'That’s a result, if anything']], 'The kyanite one was deeper.'],
		]),
		bank('lowgrade', 'The lowest grades', 'lowgrade', [
			['Which would you use to find the temperature of a rock at 200 °C?', 'Vitrinite, illite or conodonts', [['Garnet and biotite', 'Neither has grown yet'], ['Sillimanite', 'That needs over 500'], ['Zircon rims', 'Those need far more']], 'They change when nothing else does.'],
			['Conodonts go from amber to black. What changed?', 'Their organic matter turned to carbon', [['They got wet', 'They formed in the sea'], ['They rusted', 'They have little iron'], ['They got older', 'Heat does it, not age']], 'It’s used as a colour scale from 1 to about 5, then on to white and clear.'],
			['Prehnite and pumpellyite fill the bubbles in an old lava. About how hot did it get?', '200 to 320 °C', [['600 °C', 'That would be amphibolite'], ['1,000 °C', 'It would melt'], ['50 °C', 'They need more']], 'Just cooler than greenschist.'],
			['What does the Kübler index measure?', 'How well ordered illite is', [['How magnetic a rock is', 'That’s susceptibility'], ['How hard slate is', 'It’s about clay'], ['How old mica is', 'It has no clock']], 'X-ray peaks get sharper as illite heats.'],
		]),
		bank('granulites', 'Granulites', 'granulites', [
			['What’s missing from most granulite?', 'Mica', [['Feldspar', 'It’s one of the main minerals'], ['Quartz', 'It’s common'], ['Garnet', 'It’s common']], 'It broke down, and its water left with the melt.'],
			['Why can granulite last billions of years at the base of a continent?', 'It’s dry, so nothing much reacts', [['It’s kept cold', 'It’s warm down there'], ['It’s protected by salt', 'There’s none'], ['It’s young', 'It’s often very old']], 'Dry rock is also strong.'],
			['Bronze-brown orthopyroxene in a rock with granite’s chemistry. What is it?', 'Charnockite', [['Eclogite', 'That has omphacite and garnet'], ['Slate', 'Far cooler'], ['Skarn', 'That was limestone']], 'A dry, hot relative of granite.'],
			['Why does old lower crust make so little heat?', 'Uranium, thorium and potassium left with the melt', [['It’s too deep', 'Depth doesn’t stop decay'], ['It’s frozen', 'It’s hundreds of degrees'], ['It has no atoms that decay', 'It has a few']], 'They moved up into granite.'],
		]),
		bank('subducted', 'Blueschist and eclogite', 'subducted', [
			['What makes blueschist blue?', 'Glaucophane', [['Kyanite', 'It’s blue, but in other rocks'], ['Copper', 'There’s hardly any'], ['Quartz', 'It’s clear or grey']], 'A sodium-rich amphibole that needs high pressure.'],
			['What happens to a sinking plate as it turns to eclogite?', 'It gets denser, and pulls harder', [['It floats back up', 'It gets heavier'], ['It turns to granite', 'It has the wrong chemistry'], ['It stops', 'It speeds up, if anything']], 'It goes from about 3.0 to over 3.4 g/cm³.'],
			['Blueschist warms up on its way back. What does it turn into?', 'Greenschist or amphibolite', [['Eclogite', 'That needs more pressure'], ['Slate', 'That was mud'], ['Limestone', 'Basalt has far too little calcium']], 'So blueschist only lasts if it stays cool.'],
			['Where does the water from a sinking plate end up?', 'In the mantle, which then melts under volcanoes', [['In the core', 'It’s far deeper'], ['In the sea, straight away', 'It goes much deeper first'], ['Nowhere, it’s destroyed', 'It’s released']], 'Wet mantle melts at a lower temperature.'],
		]),
		bank('ultrahigh', 'Ultrahigh pressure', 'ultrahigh', [
			['Coesite is found inside garnet. How deep did the rock go?', 'Over 90 km', [['About 5 km', 'Ordinary quartz is stable there'], ['About 20 km', 'Still ordinary quartz'], ['2,900 km', 'That’s the core']], 'It takes about 27 kilobars.'],
			['Why do cracks spread out from coesite inside garnet?', 'It swelled as it turned back to quartz', [['It exploded', 'It’s slow'], ['Garnet shrinks when cold', 'By far too little to crack it'], ['Water froze in it', 'It’s too deep and hot']], 'Quartz takes up about 10% more room.'],
			['What do tiny diamonds in a gneiss say?', 'It was over 120 km down', [['It’s a kimberlite', 'It’s old crust'], ['It was made of coal', 'Coal doesn’t make them'], ['It’s from space', 'Its other minerals say crust']], 'Kokchetav is the famous example.'],
			['How else can coesite form near the surface?', 'In a meteorite impact', [['In a hot spring', 'That makes opal'], ['In a river', 'Rivers have no pressure to speak of'], ['In a coal fire', 'It has no pressure']], 'So look at everything else in the rock as well.'],
		]),
		bank('pseudosections', 'Mineral assemblages', 'pseudosections', [
			['Why are three index minerals together better than one?', 'All of them must be stable at once', [['They add their heats', 'That isn’t how it works'], ['They’re prettier', 'That doesn’t help'], ['Each gives an age', 'None of them does']], 'The shared range is much smaller.'],
			['What’s a pseudosection drawn for?', 'One rock’s chemistry', [['Every rock at once', 'Each needs its own'], ['A map of the ground', 'It’s temperature and pressure'], ['A single mineral', 'It shows all of them']], 'It says what that rock would hold, at each temperature and pressure.'],
			['Chlorite fills cracks in a garnet–sillimanite gneiss. Is it part of the peak assemblage?', 'No, it came later', [['Yes, it’s in the rock', 'Being there isn’t enough'], ['Yes, chlorite is always first', 'Not when it fills cracks'], ['It can’t be told', 'Its place tells you']], 'Only minerals that grew together count.'],
			['Kyanite and andalusite are in the same schist. What’s the most careful reading?', 'One may be left over from another time', [['They’re both at the peak, for certain', 'They share only a line'], ['It’s been misnamed', 'Check, but it happens'], ['It’s an igneous rock', 'They grow from mud, not magma']], 'They’re slow to change, so old ones linger.'],
		]),
		{ id: 'suits', name: 'What suits them all', lesson: 'pseudosections', make(random) {
			const [names, heat, wrong] = anyOf(random, [[['Garnet', 'Biotite', 'Staurolite'], '530 to 660 °C', 'Staurolite only grows in a narrow range.'], [['Sillimanite', 'Garnet', 'Streaks of melt'], 'Over 640 °C', 'Melt needs at least about 640 °C.'], [['Chlorite', 'Biotite'], '420 to 560 °C', 'Biotite starts at about 420, and chlorite is gone by about 560.'], [['Chlorite', 'Chloritoid'], '300 to 560 °C', 'Both are gone once staurolite takes over.']]), all = ['530 to 660 °C', 'Over 640 °C', '420 to 560 °C', '300 to 560 °C', 'Under 200 °C'], fix = { 'Under 200 °C': 'Far too cool. That’s still sedimentary rock.' };
			const { heat: box, squeeze } = Sums.together('mud', names);
			return { ask: `A mica schist has ${names.map(small).join(', ').replace(/, ([^,]*)$/, ' and $1')}, grown together. Which range suits them all?`, choices: words(random, heat, mixed(random, all.filter(other => other !== heat)).slice(0, 3).map(other => [other, fix[other] ?? `Check each one’s range. ${wrong}`])), worked: `${wrong} Take the highest start and the lowest end of the group.`, after: { facies: { zone: { heat: box, squeeze }, names: false } } };
		} },
		{ id: 'garnet', name: 'Garnet zoning', lesson: 'garnet', make: random => asked(random, [
			['A garnet’s middle has lots of manganese, and its rim has more magnesium. What does it say?', 'It grew as the rock got hotter', [['It grew as the rock cooled', 'Then magnesium would drop toward the rim.'], ['It’s two garnets', 'It’s one, that changed as it grew.'], ['It was weathered', 'That doesn’t make neat rings.']], 'The first garnet grabs the manganese. A higher temperature lets it take more magnesium.'],
			['A very hot gneiss has garnets with no rings at all. Why?', 'Past about 700 °C, atoms move around inside and even it out', [['They grew all at once', 'Possible, but heat explains it better.'], ['They have no iron', 'Most are mainly iron.'], ['They fell in', 'They grew there.']], 'So the best records are in garnets that never got too hot.'],
			['Garnet and biotite swap iron and magnesium as temperature changes. What does that let you do?', 'Work out how hot it was', [['Work out how old it is', 'You need radioactive atoms for that.'], ['Tell which way was up', 'It says nothing about that.'], ['Find gold', 'Not by itself.']], 'As it gets hotter, garnet holds more magnesium next to the same biotite.'],
			['The lines of mica inside a garnet are curved like an S. What happened?', 'It turned, or the rock flowed around it, as it grew', [['It cracked', 'Cracks are sharp.'], ['It melted', 'Garnet would have lost its lines.'], ['It’s a fossil', 'It only looks like one.']], 'It shows the rock was being sheared while the garnet grew.'],
		]) },
		bank('thermometers', 'Geothermometers', 'thermometers', [
			['Biotite gets redder as grade goes up. Why?', 'It takes in more titanium', [['It rusts', 'It’s fresh inside'], ['It takes in gold', 'Hardly any'], ['It loses its iron', 'Not usually']], 'Its titanium can be turned into a temperature.'],
			['What do you need for the zirconium-in-rutile thermometer?', 'Zircon and quartz in the rock', [['Calcite', 'It isn’t part of it'], ['Coal', 'It isn’t in rocks that hot'], ['Olivine', 'It doesn’t live with quartz']], 'They make sure there was enough zirconium and silica to go around.'],
			['Why does graphite record the highest temperature?', 'Its order only ever gets better', [['It melts at that temperature', 'It doesn’t melt in the crust'], ['It’s radioactive', 'Its carbon is far too old'], ['It’s black', 'That isn’t why']], 'It doesn’t go back as it cools.'],
			['Two thermometers give 620 and 640 °C. What should you report?', 'About 630, give or take 25 to 50', [['Exactly 630.0', 'That’s far too exact'], ['Only the higher', 'Both fit within error'], ['Nothing, since they disagree', 'That’s good agreement']], 'Each is only good to 25 to 50 °C.'],
		]),
		bank('barometers', 'Geobarometers', 'barometers', [
			['What moves from plagioclase into garnet as pressure rises?', 'Calcium', [['Potassium', 'Garnet has almost none'], ['Sodium', 'It stays in plagioclase'], ['Water', 'Neither has any']], 'Garnet packs it into less room.'],
			['What does GASP need, besides garnet and plagioclase?', 'Quartz, and kyanite or sillimanite', [['Calcite and dolomite', 'Those are for marble'], ['Olivine', 'It isn’t found with quartz here'], ['Magnetite', 'It isn’t part of the reaction']], 'The S and P are silica and plagioclase, the A is an aluminosilicate.'],
			['A pressure is given as 6 ± 1.5 kilobars. About what depth range is that?', '16 to 27 km', [['6 km exactly', 'Each kilobar is 3.6 km'], ['60 to 75 km', 'That’s far too deep'], ['1 to 2 km', 'Far too shallow']], '4.5 to 7.5 kilobars, times 3.6.'],
			['Why work out the temperature before the pressure?', 'The barometer’s answer depends on it', [['It’s the law', 'It’s only good practice'], ['Pressure can’t be measured', 'It can, this way'], ['Heat is always the same', 'It varies a lot']], '50 °C wrong shifts it about 1 kilobar.'],
		]),
		{ id: 'deeper', name: 'Pressure from calcium', lesson: 'barometers', make(random) {
			const isGarnet = random() < 0.5, [low, high] = anyOf(random, [[5, 12], [4, 10], [8, 18]]), [less, more] = anyOf(random, [[20, 40], [25, 50]]), names = random() < 0.5;
			return isGarnet ? { ask: `Two schists reached 600 °C, with the same plagioclase. Garnet in A is ${names ? low : high}% calcium, and in B ${names ? high : low}%. Which was deeper?`, choices: words(random, names ? 'B' : 'A', [[names ? 'A' : 'B', 'Less calcium in garnet means less pressure.'], ['The same', 'The plagioclase is the same, but the garnets aren’t.'], ['It can’t be told', 'With the same temperature and feldspar, the garnet decides.']]), worked: `Pressure pushes calcium out of plagioclase and into garnet. About ${say(Sums.barometer(600, high / 100, 0.3), 2)} kilobars against ${say(Sums.barometer(600, low / 100, 0.3), 2)}, if the plagioclase is 30% anorthite.` }
				: { ask: `Two schists reached 600 °C, with the same garnet. Plagioclase in A is ${names ? less : more}% anorthite, and in B ${names ? more : less}%. Which was deeper?`, choices: words(random, names ? 'A' : 'B', [[names ? 'B' : 'A', 'It kept more calcium in its plagioclase, so pressure was lower.'], ['The same', 'The garnet is the same, but the plagioclase isn’t.'], ['It can’t be told', 'With the same temperature and garnet, the plagioclase decides.']]), worked: 'The deeper one has given up more of its calcium to garnet, so less is left in the plagioclase.' };
		} },
		{ id: 'path', name: 'Pressure–temperature path', lesson: 'path', make: random => asked(random, PATHS) },
		bank('dating', 'Dating metamorphism', 'dating', [
			['Which mineral is best for dating the heating of mudstone?', 'Monazite', [['Quartz', 'It has no useful clock'], ['Calcite', 'It can be done, but rarely for this'], ['Gypsum', 'It’s gone long before slate']], 'It grows in mud at about 450 to 550 °C and up.'],
			['A zircon has an old core and a young rim. What’s the rim?', 'New growth during heating or melting', [['Dirt', 'It’s zircon'], ['A second grain stuck on', 'It grew there'], ['Damage from the lab', 'It’s clear in pictures']], 'So it can date the metamorphism.'],
			['A monazite sits inside a garnet. What does its age say?', 'The garnet is that age or younger', [['The garnet is older', 'It couldn’t close around something not yet there'], ['Nothing', 'It’s very useful'], ['The rock was laid down then', 'Not directly']], 'It was there when the garnet grew around it.'],
			['Which dates tell you about cooling, not the peak?', 'Argon in mica', [['Uranium–lead in zircon', 'It hardly leaks'], ['Lutetium–hafnium in garnet', 'That’s about growth'], ['Rhenium–osmium in molybdenite', 'That’s about ore']], 'Mica only holds argon once it’s cool.'],
		]),
		bank('closing', 'Closure temperature', 'closing', [
			['Which closes at the lowest temperature?', 'Helium in apatite', [['Argon in hornblende', 'About 500 °C'], ['Argon in biotite', 'About 300 °C'], ['Lead in zircon', 'Over 900 °C']], 'About 70 °C, only 2 or 3 km down.'],
			['A schist’s hornblende and biotite give the same age. What does that say?', 'It cooled very quickly', [['It never got hot', 'Then hornblende wouldn’t be there'], ['It cooled very slowly', 'Then they’d differ'], ['One is wrong', 'It’s quite possible']], 'It passed through both temperatures at nearly the same time.'],
			['What does slower cooling do to the closure temperature?', 'Lowers it', [['Raises it', 'More time means more leaks'], ['Nothing', 'It matters'], ['Turns it to zero', 'Not nearly']], 'There’s more time to leak, so it has to get cooler to hold.'],
			['Which crystal starts its clock first, as a rock cools?', 'The larger one', [['The smaller one', 'It leaks more easily'], ['Both at once', 'Size matters'], ['Neither', 'They both will']], 'It’s a longer way out for the gas.'],
		]),
		{ id: 'clocks', name: 'Cooling between two ages', lesson: 'closing', make(random) {
			const [one, two] = anyOf(random, [[['Hornblende', 500], ['biotite', 300]], [['Hornblende', 500], ['muscovite', 420]], [['Muscovite', 420], ['biotite', 300]], [['Biotite', 300], ['apatite', 70]]]), gap = anyOf(random, [5, 10, 20, 40, 50]), late = anyOf(random, [20, 50, 400, 1000, 1750]), right = (one[1] - two[1]) / gap;
			return { ask: `${one[0]} closed at about ${one[1]} °C, ${whole(late + gap)} million years ago, and ${two[0]} at about ${two[1]} °C, ${whole(late)} million years ago. How fast did it cool?`, choices: numbers(random, right, [[gap / (one[1] - two[1]), 'Upside down. It’s degrees divided by time.'], [one[1] / gap, 'Use the difference between the two temperatures.'], [right * 10, 'Ten times too fast.'], [right / 10, 'Ten times too slow.']], value => `${say(value, 2)} °C in a million years`, 0.05), worked: `${one[1] - two[1]} °C over ${gap} million years is ${say(right, 2)} °C in each million.` };
		} },
		bank('exhumation', 'Exhumation', 'exhumation', [
			['How do deep rocks reach the surface under old shields?', 'Rivers wore the top off, and the crust rose', [['They were blasted up', 'Not over whole regions'], ['Magma carried them', 'Only small pieces'], ['Ice dug down to them', 'It took off only the last bit']], 'It takes tens to hundreds of millions of years.'],
			['What does fast exhumation help to preserve?', 'High-pressure minerals', [['Fossils', 'Those rocks have none left'], ['Salt', 'It isn’t there'], ['Rust', 'That’s at the surface']], 'There’s no time for them to change back.'],
			['Hot gneiss lies just under a gently sloping fault, with cool rock above. What brought it up?', 'Stretching', [['Only rain', 'It doesn’t explain the fault'], ['A volcano', 'That brings lava'], ['An impact', 'That’s sudden and round']], 'The fault slid the top off sideways.'],
			['Erosion at 1 mm a year removes how much in a million years?', '1 km', [['1 m', 'That’s a thousand years'], ['100 km', 'That’s far too much'], ['10 cm', 'That’s a hundred years']], 'A million mm is 1,000 m.'],
		]),
		{ id: 'rising', name: 'Time to the surface', lesson: 'exhumation', make(random) {
			const km = anyOf(random, [10, 15, 20, 30]), rate = anyOf(random, [0.2, 0.5, 1, 2, 5]), right = km / rate;
			return { ask: `Rock is ${km} km down, and rises ${say(rate)} mm a year. How long until it’s at the surface?`, choices: numbers(random, right, [[km * rate, 'Divide the distance by the speed.'], [right / 10, 'Ten times too short. 1 km is a million mm.'], [right * 10, 'Ten times too long. 1 km is a million mm.'], [rate / km, 'Upside down.']], value => `${say(value, 2)} million years`, 0.03), worked: `1 mm a year is 1 km in a million years. So ${km} ÷ ${say(rate)} is ${say(right, 2)} million years.` };
		} },
		{ id: 'place', name: 'Tectonic settings', lesson: 'places', make(random) {
			const one = anyOf(random, PLACES), wrong = mixed(random, PLACES.filter(other => other !== one));
			return random() < 0.5 ? { ask: `A belt has these, from least to most changed: ${small(one.makes)}. Where was it?`, choices: words(random, one.name, wrong.map(({ name, makes }) => [name, `There you’d expect: ${small(makes)}.`])), worked: `${one.why} That’s about ${one.each} °C for each km.`, after: { belt: { picked: one.id } } } : { ask: 'The dashed line shows how a place warms going down. Where is it?', figure: { facies: { each: one.each } }, choices: words(random, one.name, wrong.map(({ name, each }) => [name, `There it’s about ${each} °C for each km, so the line would be ${each > one.each ? 'flatter' : 'steeper'}.`])), worked: `About ${one.each} °C for each km. ${one.why} It passes through: ${small(one.makes)}.`, after: { belt: { picked: one.id } } };
		} },
		bank('collision', 'Continental collision', 'collision', [
			['How thick can crust get where continents collide?', 'About 70 km', [['About 7 km', 'That’s sea floor'], ['About 700 km', 'That’s well into the mantle'], ['About 2 km', 'Even the ocean’s crust is thicker']], 'Double the usual 35 or so.'],
			['Which comes first in a collision, usually?', 'Deepest burial, then the greatest heat', [['Greatest heat, then burial', 'Heat lags behind'], ['Both at the same moment', 'Heat is slow'], ['Neither, it’s all melting', 'Only some melts']], 'Rock is a poor conductor.'],
			['What granite forms when thick mud melts in a collision?', 'One with muscovite, and often garnet', [['One full of olivine', 'That’s mantle rock'], ['Black basalt', 'That’s from the mantle'], ['Anorthosite', 'That’s nearly all plagioclase']], 'Called S-type.'],
			['What’s a modern example of what Trans-Hudson was?', 'The Himalaya', [['Iceland', 'That’s a ridge and hot spot'], ['Hawaii', 'That’s a hot spot'], ['The Prairies', 'They’re stable']], 'Two continents, with an ocean gone between them.'],
		]),
		bank('seafloor', 'Sea-floor metamorphism', 'seafloor', [
			['What does seawater add to hot basalt?', 'Sodium and magnesium', [['Gold and diamonds', 'Hardly any, and none'], ['Carbon only', 'Some, but not only that'], ['Nothing', 'It changes it a lot']], 'And it takes out calcium, copper and zinc.'],
			['Why isn’t most ocean-floor greenstone foliated?', 'Nothing was squeezing it', [['It’s too hard', 'It’s fairly soft'], ['It’s too young', 'Young rock can be foliated'], ['It has no flat minerals', 'It’s full of chlorite']], 'It only sat in hot water.'],
			['What’s a slice of old sea floor on land called?', 'An ophiolite', [['A stalactite', 'That’s in a cave'], ['A batholith', 'That’s granite'], ['A turbidite', 'That’s a bed']], 'From pillows, down through dykes and gabbro, to mantle.'],
			['Where did the copper in sea-floor sulphide come from?', 'Basalt below, stripped by hot water', [['Rivers', 'Not out there'], ['Meteorites', 'They bring far too little'], ['Fish', 'They hold hardly any copper']], 'The stripped rock is yellow-green epidote and quartz.'],
		]),
		bank('paired', 'Paired metamorphic belts', 'paired', [
			['Which rock belongs in the belt nearest the trench?', 'Blueschist', [['Andalusite hornfels', 'That’s near the volcanoes'], ['Granite', 'That’s in the arc'], ['Cordierite gneiss', 'That’s hot and shallow']], 'Cold and deep.'],
			['What does a pair of belts tell you?', 'Which way the plate sank', [['How old the Earth is', 'That comes from meteorites'], ['Which way was up', 'Beds and pillows show that'], ['How much gold there is', 'Not directly']], 'From the trench side toward the volcano side.'],
			['In which country was the idea of paired belts worked out?', 'Japan', [['Scotland', 'That’s Barrow’s zones'], ['Finland', 'That’s facies'], ['Norway', 'That’s eclogite and coesite']], 'By Akiho Miyashiro, in 1961.'],
			['Why can’t the two belts always be taken at face value?', 'Faults can slide them together from far apart', [['They change places by erosion', 'That can’t do it'], ['They’re always the same rock', 'They’re very different'], ['They’re only on maps, not real', 'They’re real']], 'It’s happened in Japan itself.'],
		]),
		bank('domes', 'Gneiss domes', 'domes', [
			['What lies between hot gneiss and cool cover in a core complex?', 'A detachment fault', [['A coal seam', 'Coal doesn’t cut kilometres out of the crust'], ['A lava lake', 'Nothing there was liquid lava'], ['An unconformity', 'It’s a fault, with mylonite']], 'It dips gently, and kilometres of rock are missing across it.'],
			['Which BC rocks came up this way?', 'The Shuswap and Valhalla complexes', [['The Burgess Shale', 'That’s sediment'], ['The Fraser Delta', 'That’s modern sand'], ['Mount Robson’s limestone', 'That’s sediment']], 'About 60 to 50 million years ago.'],
			['What makes thick, hot crust collapse sideways?', 'It’s weak, and gravity spreads it', [['The Moon', 'It’s far too weak'], ['Ice', 'It’s only on top'], ['Magnetism', 'It can’t move rock']], 'Like a pile of soft dough.'],
			['Mylonite is cut by breccia on the same fault. What was happening?', 'The rock was cooling as it rose', [['It was getting hotter', 'Then breccia would come first'], ['It was sinking', 'Breccia would come first then, too'], ['Two faults met by chance', 'It’s common on one fault']], 'It flowed when deep, then broke when shallow.'],
		]),
		bank('archean', 'The early Earth', 'archean', [
			['Which rock is missing from the Archean?', 'Blueschist', [['Basalt', 'There’s a great deal'], ['Granite', 'There’s plenty'], ['Iron formation', 'It’s common']], 'The Earth may have been too hot.'],
			['Which lava is common in the Archean, and nearly absent since?', 'Komatiite', [['Basalt', 'It’s common at all times'], ['Andesite', 'Still erupting'], ['Rhyolite', 'Still erupting']], 'It needs mantle hot enough to melt a lot.'],
			['What surrounds most greenstone belts?', 'Grey, granite-like gneiss', [['Limestone', 'Rare that early'], ['Coal', 'There were no land plants'], ['Salt', 'Rare that early']], 'TTG: the first lasting continents.'],
			['Why do some 2.7-billion-year-old lavas still look fresh?', 'They never got past low grade', [['They’re really young', 'They’ve been dated'], ['They were kept in ice', 'The rocks are far older than any ice'], ['They’re made of quartz', 'They’re basalt']], 'Parts of the Abitibi stayed under about 350 °C.'],
		]),
		{ id: 'baked', name: 'Contact metamorphism', lesson: 'baked', make: random => asked(random, BAKED) },
		{ id: 'rim', name: 'Temperature near magma', lesson: 'baked', make(random) {
			const magma = between(random, 700, 1100, 50), rock = between(random, 100, 300, 50), wide = anyOf(random, [10, 100, 1000]), away = wide / 2, right = Heat.peak({ wide, magma, rock, away }).heat;
			return { ask: `A sheet of magma ${whole(wide)} m wide is ${whole(magma)} °C, in rock at ${rock} °C. About how hot does rock get ${whole(away)} m from its edge?`, choices: numbers(random, right, [[(magma + rock) / 2, 'That’s right at the edge. It’s less farther out.'], [magma, 'Not even the edge gets that hot.'], [rock + (right - rock) / 4, 'Warmer than that. Half its width isn’t far.'], [(magma + (magma + rock) / 2) / 2, 'The edge only gets halfway to the magma’s heat.']], value => `About ${whole(value / 10) * 10} °C`, 0.06), worked: `The edge gets to halfway, ${whole((magma + rock) / 2)} °C. At half its width away, rock gets about a quarter of the way: ${whole(right / 10) * 10} °C, after about ${Heat.write(Heat.peak({ wide, magma, rock, away }).years)}.` };
		} },
		bank('skarns', 'Skarn', 'skarns', [
			['Which comes first in a skarn?', 'Garnet and pyroxene', [['Epidote and chlorite', 'Those come in as it cools'], ['Gold and copper', 'Mostly later'], ['Clay', 'That’s last, or from weather']], 'Dry and hot first, wet and metal-rich after.'],
			['What metal are Canada’s largest skarns known for?', 'Tungsten', [['Aluminum', 'That’s from bauxite'], ['Lithium', 'That’s pegmatite and brine'], ['Potassium', 'That’s potash']], 'Cantung and Mactung.'],
			['Skarn inside the granite is called what?', 'Endoskarn', [['Exoskarn', 'That’s in the limestone'], ['Hornfels', 'That’s baked mud'], ['Greisen', 'That’s mica and quartz in granite']], '“Endo” means inside.'],
			['You hit coarse marble, with thin seams of pyroxene. Where are you?', 'Near the outer edge of a skarn', [['In its centre', 'That’s mostly garnet'], ['In fresh granite', 'It’s marble'], ['On the sea floor', 'There’s no coarse marble there']], 'Pyroxene goes farther out than garnet.'],
		]),
		{ id: 'shear', name: 'Fault rocks', lesson: 'shear', make: random => asked(random, SHEAR) },
		bank('flowing', 'Breaking and flowing', 'flowing', [
			['Which mineral flows at the lowest temperature?', 'Calcite', [['Garnet', 'It’s one of the last'], ['Feldspar', 'It needs 450 or more'], ['Quartz', 'It needs about 300']], 'At about 200 °C.'],
			['About how deep does continental rock change from breaking to flowing?', '10 to 15 km', [['100 m', 'That’s far too shallow'], ['100 km', 'That’s in the mantle'], ['1 km', 'Still cold and brittle']], 'Where it’s about 300 °C, for quartz.'],
			['Feldspar and quartz are both in smooth ribbons. About how hot was it?', 'Over 500 °C', [['About 100 °C', 'Both would break'], ['About 250 °C', 'Both would break'], ['It can’t be told', 'This is a good guide']], 'Feldspar only flows when it’s hotter than about 450 to 500.'],
			['Where do most earthquakes on land begin?', 'Above the depth where rock starts to flow', [['Deep in flowing rock', 'It creeps instead'], ['At the very surface', 'Too weak to store much'], ['In the core', 'The outer core is liquid']], 'Rock has to be cold enough to snap.'],
		]),
		bank('shock', 'Shock metamorphism', 'shock', [
			['What can you see in an outcrop, without a microscope, that proves an impact?', 'Shatter cones', [['Round pebbles', 'Rivers make those'], ['Red rock', 'That’s iron'], ['Columns', 'Lava makes those']], 'Nested, branching cones.'],
			['What’s suevite?', 'Breccia with pieces of glass from an impact', [['A lake deposit', 'Lake mud has no fresh glass in it'], ['A kind of marble', 'Marble has no glass in it'], ['Volcanic ash', 'It was once taken for that']], 'The church at Nördlingen is built of it.'],
			['Why can’t a volcano make shocked quartz?', 'It isn’t sudden or strong enough', [['It’s too hot', 'Heat isn’t the point'], ['It has no quartz', 'Many do, and none of it is shocked'], ['It’s too wet', 'Water isn’t what stops it']], 'It takes over about 50 to 100 kilobars, in an instant.'],
			['Why does Canada have so many known craters?', 'Its old, stable Shield keeps them', [['It’s hit more often', 'Hits are spread evenly'], ['They’re dug by glaciers', 'Ice wears them down'], ['They’re volcanoes', 'Their rock shows shock']], 'Young or active crust loses them.'],
		]),
		{ id: 'melt', name: 'Partial melting', lesson: 'melt', make: random => asked(random, [
			['Pale granite streaks run all through a dark gneiss, with darker edges on each streak. What happened?', 'It partly melted, right there', [['Granite was injected from far away', 'Possible, but the dark edges are what melt left behind.'], ['It’s weathering', 'It goes right through the rock.'], ['Quartz veins', 'They’re quartz and feldspar together, so they were melt.']], 'Migmatite. The pale part melted, and the dark part is what wouldn’t.'],
			['Wet mud starts to melt at about 650 °C. Dry basalt needs over 1,000. What makes the difference?', 'Water, and what it’s made of', [['Colour', 'Colour doesn’t matter.'], ['Age', 'Neither does age.'], ['Mud is softer', 'Hardness doesn’t matter here.']], 'Quartz, feldspar and water together melt at the lowest temperature of any common rock.'],
			['A granulite has no mica at all, and very little uranium or potassium. Why?', 'It melted a bit, and the melt left with them', [['It never had any', 'It did. It was often mud once.'], ['Rain washed them out', 'It was over 25 km down.'], ['The mica fell out', 'Minerals don’t fall out.']], 'What’s left is dry and tough, so it can sit hot at the bottom of a continent for billions of years.'],
			['Why do uranium-rich pegmatites turn up in the gneiss below the Athabasca Basin?', 'The mud partly melted, and uranium went with the melt', [['The sandstone leaked into them', 'They’re older than the sandstone.'], ['They came from the core', 'They came from close by.'], ['Uranium goes into garnet', 'Hardly any fits in garnet.']], 'They’re thought to be one source of the uranium in the deposits above.'],
		]) },
		bank('watermelt', 'Melting by mica breakdown', 'watermelt', [
			['Where does the water come from when deep, dry rock melts?', 'Mica', [['Rain', 'It can’t get there'], ['Quartz', 'It has almost none'], ['Garnet', 'It has none']], 'It’s locked in the crystal until it breaks down.'],
			['Which makes the most melt?', 'Biotite breaking down', [['Muscovite breaking down', 'Usually under 10%'], ['Quartz alone', 'It melts far hotter'], ['Garnet growing', 'That’s a leftover']], '20 to 50%, but it takes over 760 °C.'],
			['What’s the pale part of a migmatite called?', 'Leucosome', [['Melanosome', 'That’s the dark part'], ['Paleosome', 'That’s what didn’t change'], ['Phenocryst', 'That’s in lava']], 'It froze from melt.'],
			['What new mineral often grows as biotite melts?', 'Garnet', [['Calcite', 'There’s no carbonate'], ['Chlorite', 'That’s far cooler'], ['Clay', 'Far cooler']], 'It takes the iron and aluminum that don’t fit in the melt.'],
		]),
		bank('metasomatism', 'Metasomatism', 'metasomatism', [
			['What makes it metasomatism, and not just metamorphism?', 'Fluid changed the rock’s chemistry', [['It got hotter', 'That’s any metamorphism'], ['It’s foliated', 'That’s squeezing'], ['It’s old', 'Age doesn’t matter']], 'Something besides water was added or taken.'],
			['Rock turned to brick-red albite along a fault. What was added?', 'Sodium', [['Potassium', 'That makes pink K-feldspar or mica'], ['Carbon', 'That makes carbonate'], ['Chlorine', 'It’s in the fluid, not the rock']], 'As at Beaverlodge, with uranium.'],
			['To see what was gained and lost, what do you compare against?', 'An element that didn’t move', [['The most common element', 'It may have moved'], ['Gold', 'It moves in hot water'], ['Water', 'It moves first']], 'Titanium or aluminum are the usual choices.'],
			['Black needles of tourmaline line a vein. What did the fluid carry?', 'Boron', [['Iodine', 'Tourmaline has none'], ['Phosphorus', 'That makes apatite'], ['Lead', 'That makes galena']], 'Tourmaline is the main home for it.'],
		]),
		// Canada and the world: half are about a place, from places.js, and half are these
		...Places.problems({
			saskbelts: ['Saskatchewan’s Shield', [
				['How much of Saskatchewan has Shield at or near the surface?', 'About a third', [['All of it', 'The south is under sediment'], ['None', 'The north is Shield'], ['Two-thirds', 'That’s the part under sediment']], 'The rest is under younger sediment.'],
				['The Kisseynew was about 750 °C at only 20 km or so. How does that compare with ordinary crust?', 'Hotter than usual', [['Cooler than usual', 'That depth is usually about 500 to 600'], ['Normal', 'It’s well above it'], ['Impossible', 'The minerals show it']], 'Where the heat came from is still argued over.'],
				['Around Flin Flon, basalt reached about 450 °C. What does it look like?', 'Green, with pillows still showing', [['Red and green eclogite', 'Far deeper'], ['Black glass', 'Glass turns to other minerals long before that'], ['Banded gneiss', 'Far hotter']], 'Greenschist facies.'],
				['What does the graphite in the Wollaston gneiss come from?', 'Organic matter in old mud', [['Meteorites', 'They bring far too little'], ['Pencils', 'The graphite goes into pencils, not out'], ['Magma', 'Rarely, not here']], 'Heat turned it to graphite, about 1.8 billion years ago.'],
			]],
			canbelts: ['Canada’s belts of rock', [
				['How old are the deep rocks of the Grenville, roughly, by when they were heated?', '1 billion years', [['4 billion', 'That’s Acasta'], ['50 million', 'That’s Valhalla'], ['10,000', 'That’s the ice age']], 'About 1.1 to 1 billion.'],
				['Which way do Canada’s mountain belts generally get younger?', 'Outward from the Shield’s middle', [['Toward the middle', 'The oldest are there'], ['North to south only', 'Not quite'], ['There’s no pattern', 'There’s a clear one']], 'The continent grew at its edges.'],
				['Where is the world’s oldest rock found, as far as is known?', 'Canada', [['Hawaii', 'Very young'], ['Iceland', 'Very young'], ['The Himalaya', 'Mostly far younger']], 'In northern Quebec and the N.W.T.'],
				['Why do builders test slate around Halifax?', 'It can drain acid when broken', [['It’s radioactive enough to be deadly', 'That isn’t the worry'], ['It melts', 'It’s solid at any weather'], ['It’s full of oil', 'It’s been far too hot for oil']], 'Its pyrite and pyrrhotite react with air and water.'],
			]],
			worldbelts: ['World belts', [
				['Who mapped mineral zones in Scotland in the 1890s?', 'George Barrow', [['Pentti Eskola', 'He came up with facies, in Finland'], ['Akiho Miyashiro', 'Paired belts, in Japan'], ['James Hutton', 'A century earlier']], 'His zones carry his name.'],
				['What was Pentti Eskola’s idea?', 'Metamorphic facies', [['Plate tectonics', 'That came later'], ['Radiocarbon dating', 'That was Willard Libby, in the 1940s'], ['The ice age', 'That was Agassiz']], 'From rocks in Finland, about 1915 to 1920.'],
				['Why does schist get hotter toward New Zealand’s Alpine Fault?', 'The deepest rock comes up beside it', [['A volcano is there', 'There isn’t one'], ['The Sun is stronger', 'Sunlight doesn’t make garnet'], ['The fault burns it', 'Friction adds only a little']], 'Fast uplift and heavy rain lay the crust on its side.'],
				['What did coesite in the Alps prove?', 'Continental crust can sink over 90 km', [['The Alps are a crater', 'They aren’t'], ['The Alps are young lava', 'They’re folded old crust'], ['Quartz can float', 'It sinks in water and stays in rock']], 'And come back up again.'],
			]],
			eventbelts: ['Events and discoveries', [
				['What found in 1960 showed the Ries was an impact crater?', 'Coesite', [['Gold', 'It proves nothing about an impact'], ['A meteorite the size of a house', 'It was destroyed'], ['Dinosaur bones', 'They can’t prove an impact']], 'It needs pressures no volcano has.'],
				['What’s the largest impact structure still visible?', 'Vredefort', [['Carswell', '39 km wide'], ['Ries', 'About 24 km'], ['Manicouagan', 'About 85 to 100 km']], 'In South Africa, just over 2 billion years old.'],
				['When did Canada ban asbestos?', '2018', [['1918', 'Mining was growing then'], ['1959', 'Far too early'], ['It never did', 'The rules came in that October']], 'Its last mines stopped in 2011.'],
				['Two dams failed in 1928 and 1959. What did they have in common?', 'Foliated metamorphic rock under one side', [['Both were hit by earthquakes', 'Neither was'], ['Both were made of earth', 'Both were concrete'], ['Both stood on limestone', 'Neither did']], 'Schist at St. Francis, and gneiss at Malpasset.'],
			]],
		}),
		bank('corelog', 'Logging metamorphic core', 'corelog', [
			['You see no garnet in a schist. What should you write?', '“No garnet seen”', [['Nothing', 'Later readers can’t tell if you looked'], ['“Low grade”', 'That’s an interpretation'], ['“Garnet, trace”', 'You didn’t see any']], 'An absence is data, if you looked.'],
			['How should bleached, clay-rich gneiss be logged?', 'Gneiss, with alteration recorded beside it', [['As a new rock unit', 'The rock is the same'], ['As sandstone', 'The gneiss is still there'], ['As lost core', 'It’s right there']], 'It keeps the rock and the alteration apart.'],
			['Grey smears on your finger from a foliation surface. What is it, likely?', 'Graphite', [['Quartz', 'It doesn’t mark'], ['Pyrite', 'It doesn’t smear'], ['Epidote', 'It’s green and hard']], 'It conducts, and it’s worth recording exactly where.'],
			['What should you measure every few metres in foliated core?', 'The foliation’s angle to the core', [['The core’s colour with a meter', 'Helpful, but not this'], ['The air temperature', 'It says nothing about the rock'], ['Its smell', 'That says little here']], 'Changes in it show folds and faults.'],
		]),
		bank('thinsections', 'Under the microscope', 'thinsections', [
			['Which mineral stays black in crossed light, however you turn it?', 'Garnet', [['Biotite', 'It shows bright colours'], ['Quartz', 'It goes grey and dark in turn'], ['Calcite', 'Very bright']], 'Its atoms are arranged the same way in every direction.'],
			['Green flakes cut across the foliation and edge the garnets. What are they?', 'Later chlorite', [['Part of the peak', 'Their place says otherwise'], ['Fresh hornblende', 'It’s stubby, not flaky'], ['Epidote', 'It isn’t flaky']], 'Water came back in as it cooled.'],
			['How should a thin section of schist be cut?', 'Across the foliation, along the lineation', [['Along the foliation', 'You’d see only flakes, face on'], ['Any way', 'It matters a lot'], ['Only across the lineation', 'You’d miss the sense of slip']], 'It shows how the fabric meets the crystals.'],
			['Six-sided patches of chlorite in a schist were what?', 'Garnets', [['Fossils', 'Not at this grade'], ['Gas bubbles', 'None in schist'], ['Pebbles', 'Not six-sided']], 'A pseudomorph keeps the shape.'],
		]),
		bank('goldbelts', 'Metamorphism and gold', 'goldbelts', [
			['In the usual idea, what carries gold in greenstone belts?', 'Sulphur in hot water', [['Oxygen in air', 'It’s kilometres down'], ['Lava', 'Not in this idea'], ['Rivers', 'That’s placers']], 'The water came from rock being heated below.'],
			['Which change in greenstone lets go of the most fluid?', 'Greenschist to amphibolite', [['Zeolite to prehnite', 'Only a little'], ['Amphibolite to granulite', 'Less, and into melt'], ['None of them', 'This one does']], 'Chlorite, epidote and carbonate break down.'],
			['Most orogenic gold is in rock of which facies?', 'Greenschist', [['Eclogite', 'Far too deep'], ['Zeolite', 'Too cool and shallow'], ['Granulite', 'A few, but not most']], 'Cool enough to crack, close above the source.'],
			['What drops gold out of the fluid beside a vein?', 'Sulphur leaves it, for iron in the wall', [['Gravity', 'It’s dissolved, not floating'], ['The gold freezes', 'It isn’t liquid gold'], ['Magnetism', 'Gold isn’t magnetic']], 'That’s why pyrite in the wall rock is a good sign.'],
		]),
		bank('metadeposits', 'Metamorphosed ore', 'metadeposits', [
			['What does metamorphism usually do to sulphide grains?', 'Makes them coarser', [['Destroys them', 'Most survive, and grow'], ['Turns them to gold', 'No heat in the Earth can do that'], ['Makes them finer', 'Only in shear']], 'Coarser grains are easier to mill.'],
			['Where does soft sulphide gather when a lens is folded?', 'In the hinges', [['On the limbs', 'It’s thinned there'], ['At the surface', 'Folding doesn’t know where the surface will be'], ['In the footwall granite', 'Sulphide stays in its own layer, mostly']], 'So drill down the plunge.'],
			['Thompson’s nickel is found in schist, away from its host. How?', 'It was squeezed out while hot and soft', [['It grew from seawater', 'It began as magma’s sulphide'], ['Glaciers moved it', 'It’s in bedrock'], ['It’s a placer', 'It’s in solid rock, not gravel']], 'Sulphides flow long before silicates do.'],
			['Which ore can partly melt during high-grade metamorphism?', 'Galena-rich', [['Chromite', 'It melts far hotter'], ['Magnetite', 'Also far hotter'], ['Hematite', 'It melts far hotter too']], 'Lead, arsenic and antimony lower the melting point.'],
		]),
		bank('useful', 'Useful minerals and stone', 'useful', [
			['A quick test for marble against quartzite?', 'A drop of vinegar or a knife', [['Its colour', 'Both can be white'], ['A magnet', 'Neither is magnetic'], ['Its weight', 'Too close']], 'Marble dulls and scratches. Quartzite does neither.'],
			['What makes graphite flakes larger?', 'Higher grade', [['Weathering', 'That breaks them'], ['Cooling', 'Growth stops as it cools'], ['More water', 'Heat matters more']], 'Large flakes sell for more.'],
			['What are nephrite and jadeite both sold as?', 'Jade', [['Marble', 'It’s much softer than jade'], ['Ruby', 'That’s corundum'], ['Slate', 'It’s dull and splits']], 'Two different minerals. BC’s is nephrite.'],
			['Which metamorphic mineral is used in water-jet cutters?', 'Garnet', [['Talc', 'The softest there is'], ['Graphite', 'Also very soft'], ['Calcite', 'It’s softer than a knife']], 'It’s hard, heavy and sharp-edged.'],
		]),
		bank('hazards', 'Foliation and safety', 'hazards', [
			['A tunnel runs along the foliation of a graphite schist. Why is that worse than across it?', 'Slabs can peel off along its length', [['It’s darker', 'Not the problem'], ['It’s hotter', 'Direction doesn’t change the heat'], ['It’s longer', 'Not the problem']], 'Crossing it holds the layers together.'],
			['You see silky white fibres in a serpentinite core. What first?', 'Don’t cut or break it, and tell your supervisor', [['Saw it to see better', 'That puts fibres in the air'], ['Blow the dust off', 'Worst thing to do'], ['Take a piece home', 'That puts others at risk']], 'It may be asbestos. Keep it wet, and bag it.'],
			['Which coating on foliation slides most easily?', 'Graphite or talc', [['Quartz', 'It’s rough'], ['Garnet', 'Also rough'], ['Calcite', 'Stronger than those']], 'They’re what pencils and baby powder were made of.'],
			['What did foliation have to do with Malpasset?', 'It formed one side of the wedge that moved', [['It had none', 'It was gneiss'], ['It melted', 'It was cold, solid rock'], ['It hid gold', 'That has nothing to do with it']], 'A fault formed the other, and water pressure lifted it.'],
		]),
		bank('glossary', 'Metamorphic terms', 'glossary', [
			['What does “retrograde” mean?', 'Changing again as it cools', [['Getting hotter', 'That’s prograde'], ['Going down', 'That’s burial'], ['Melting', 'That’s anatexis']], 'It needs water to get back in.'],
			['What’s a pseudomorph?', 'One mineral in the shape of another', [['A fake mineral', 'It’s real'], ['A twinned crystal', 'That’s two of the same'], ['A zoned crystal', 'That’s rings']], 'Chlorite in the shape of a garnet, for one.'],
			['“Barrovian” means what?', 'Medium pressure, with kyanite', [['High pressure, with glaucophane', 'That’s blueschist'], ['No pressure at all', 'That’s hornfels, nearly'], ['Impact', 'That’s called shock metamorphism']], 'After George Barrow.'],
			['What’s restite?', 'Solid left after melt has gone', [['The melt itself', 'That’s leucosome once frozen'], ['A resting fault', 'It’s a kind of rock, not a fault'], ['Fresh lava', 'It never melted at all']], 'Dark, and rich in garnet, biotite and iron oxides.'],
		]),
	];
	return { KINDS, find: id => KINDS.find(kind => kind.id === id) };
})();
