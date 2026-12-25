// The lessons, in order. Nothing here touches the page.
//   id, title, about     about is the line under its name in the list
//   parts                what's in it, top to bottom: { text }, { heading }, { list } or
//                        { explore, start }: something to play with, from explorers.js
//   check                a question at the end: ask, and choices as [text, isRight, why]
//   practice, tool       the kinds of problem, and the tool, that go with it
const Lessons = (function () {
	const PARTS = [
		{ title: 'Landscape processes', lessons: [
			{ id: 'rise', title: 'Up and down', about: 'Land is a tug of war', parts: [
				{ text: '<b>Geomorphology</b> is why land looks the way it does. It comes down to a tug of war. Forces inside the Earth push land <b>up</b>. Rain, rivers, ice and wind wear it <b>down</b>.' },
				{ explore: 'rising', start: { rise: 4, stop: 20 } },
				{ text: 'So the height of a place tells you who’s winning. The Himalayas are high because they’re still being pushed. The Shield is low because nothing’s pushed it for a billion years.' },
				{ heading: 'Three steps' },
				{ list: ['<b>Weathering</b> breaks rock where it stands.', '<b>Erosion</b> carries the bits away.', '<b>Deposition</b> drops them somewhere else.'] },
				{ text: '<b>1 mm a year is 1 km in a million years.</b> That’s how slow things add up. But most of the work gets done on a few bad days: the big flood, the big storm, the one landslide.' },
			], check: { ask: 'Two ranges are equally tall. One stopped rising long ago, and one is still going up. Which wears down faster right now?', choices: [['The same, or close to it', true, 'Wear depends mostly on how high and steep it is, not on whether it’s rising.'], ['The one still rising', false, 'Rising doesn’t wear it. Being high and steep does, and they match.'], ['The old one', false, 'Being old doesn’t wear it any faster.']] }, practice: ['rate'] },
			{ id: 'weather', title: 'Rock falls apart', about: 'Cracking, rotting and soil', parts: [
				{ text: 'There are two ways to break rock. <b>Cracking</b> makes smaller bits of the same thing. <b>Rotting</b> turns it into something else.' },
				{ explore: 'climate', start: { heat: 2, rain: 400 } },
				{ list: ['<b>Frost:</b> water swells 9% when it freezes, and wedges cracks open.', '<b>Unloading:</b> rock from deep down swells once the weight’s gone, and peels in sheets.', '<b>Dissolving:</b> limestone, gypsum and salt go into water.', '<b>Turning to clay:</b> feldspar does this. Quartz doesn’t, so it’s left as sand.', '<b>Rusting:</b> anything with iron. Sulphide ore rusts into a red cap called <b>gossan</b>, which prospectors look for.'] },
				{ heading: 'Soil' },
				{ text: '<b>Soil</b> is rotted rock and dead plants. On the Prairies, grass built a black top layer over thousands of years. Below it is a paler layer where clay and lime collect, and then plain till or lake clay. A centimetre takes a century or more to make.' },
			], check: { ask: 'Why is beach sand mostly quartz?', choices: [['Quartz hardly rots, so it’s what’s left', true, 'Feldspar turned to clay and washed away.'], ['Quartz is the most common mineral', false, 'Feldspar is. It just doesn’t last.'], ['The sea makes quartz', false, 'It came from rock on land.']] }, practice: ['weather'] },
		] },
		{ title: 'Slopes', lessons: [
			{ id: 'slopes', title: 'How steep is it?', about: 'Degrees, percent, and what they feel like', parts: [
				{ text: 'A slope can be in <b>degrees</b> or <b>percent</b>. Percent is how far up for every 100 along. They aren’t the same: <b>45° is 100%</b>.' },
				{ explore: 'steep', start: { angle: 10 } },
				{ text: 'For gentle slopes, percent is a bit under twice the degrees. So 5° is about 9%.' },
				{ heading: 'Why piles look alike' },
				{ text: 'Pour out dry sand, and it slides until it rests at about <b>32 to 34°</b>. That’s its <b>angle of repose</b>. Broken rock piles a bit steeper, at 35 to 38°. Wet clay can hold itself upright for a while, then fail at 10° over the years.' },
			], check: { ask: 'A sign says 8% grade. How far do you drop in 1 km?', choices: [['80 m', true, '8 m for every 100.'], ['8 m', false, 'That’s in 100 m.'], ['141 m', false, 'That’s for 8 degrees.']] }, practice: ['percent'], tool: 'slope' },
			{ id: 'slides', title: 'Landslides', about: 'Five ways for a hill to come down', parts: [
				{ explore: 'falling', start: { kind: 'slump' } },
				{ text: 'Tell them apart by asking two things. <b>What shape is the break</b>, flat or curved? And <b>did it move as a block, or run like a liquid?</b>' },
				{ heading: 'Signs of trouble' },
				{ list: ['Cracks along the top of a slope, curving like a smile', 'Steps in the grass, or a bulge at the bottom', 'Trees tipped back into the hill', 'Doors that start to stick, or pipes that keep breaking', 'New wet spots or springs'] },
				{ text: 'In southern Saskatchewan the usual culprit is <b>Bearpaw shale</b>. It’s soft, swells when wet, and has old slip surfaces in it with almost no grip. Most of the Qu’Appelle and South Saskatchewan valley sides have slid at some time. <b>A slope that’s slid before is much easier to set off again.</b>' },
			], check: { ask: 'A hillside has a curved step at the top, and the trees on it lean back into the hill. What is it?', choices: [['A slump', true, 'The curved break tips the block backward.'], ['A fall', false, 'That leaves a pile of loose rock.'], ['Creep', false, 'That bends trunks slowly downhill, with no big step.']] }, practice: ['slidekind'] },
			{ id: 'safety', title: 'Why slopes let go', about: 'Grip, pull, and water', parts: [
				{ text: 'Gravity pulls a layer of ground down the slope. Friction and stickiness hold it. Divide one by the other and you get the <b>safety factor</b>. Above 1 it holds. Below 1 it goes.' },
				{ explore: 'holding', start: { soil: 'sand', angle: 22, wet: 0 } },
				{ text: '<b>Water is what does it.</b> Not by being slippery: it fills the gaps and pushes the grains apart, so they press together less. For sand, being full of water takes away about half its grip.' },
				{ heading: 'What people do that starts slides' },
				{ list: ['<b>Cut the bottom</b> of a slope for a road or yard. That’s what was holding it up.', '<b>Pile things on top.</b>', '<b>Add water,</b> from ditches, lawns, septic fields or leaking pipes.', '<b>Clear the trees.</b> Roots hold, and leaves drink.'] },
				{ text: 'So the usual fix is to <b>drain it</b>, and put weight at the foot.' },
			], check: { ask: 'After a wet week, a slope that’s stood for years slides. Why?', choices: [['Water pressure took some of its grip', true, 'The grains press together less.'], ['Water made it slippery, like soap', false, 'Mostly not. It’s the pressure in the gaps.'], ['It got steeper', false, 'Nothing changed its shape.']] }, practice: ['safety'], tool: 'stable' },
		] },
		{ title: 'Rivers', lessons: [
			{ id: 'basins', title: 'Streams and what feeds them', about: 'Basins, order and patterns', parts: [
				{ text: 'A <b>drainage basin</b> is all the land that sheds water to one river. The line between two is a <b>divide</b>. Rain on the north side of the Cypress Hills heads for Hudson Bay, and on the south side for the Gulf of Mexico.' },
				{ explore: 'joins', start: { order: 3 } },
				{ text: 'Parts of the Prairies drain to nowhere at all. Water runs into sloughs and salt lakes, and leaves only by drying up.' },
				{ heading: 'Patterns' },
				{ explore: 'patterns', start: { kind: 'rectangular' } },
				{ text: 'Streams find the weak spots. So their pattern is a free <b>map of what’s underneath</b>.' },
			], check: { ask: 'A third-order stream is joined by a first-order one. What’s it now?', choices: [['Third', true, 'Only two of the same order make it go up.'], ['Fourth', false, 'That takes another third-order stream.'], ['Second', false, 'It never goes down.']] }, practice: ['order', 'pattern'] },
			{ id: 'carry', title: 'What water can carry', about: 'Why sand moves first', parts: [
				{ text: 'Rivers move their load three ways: <b>dissolved</b>, <b>hanging</b> in the water (mud), and <b>rolling and bouncing</b> along the bed (sand and gravel).' },
				{ explore: 'current', start: { size: 4, speed: 4 } },
				{ text: 'Above the upper line, the water picks a grain up. Below the lower one, it drops it. In between, it can carry but not lift.' },
				{ text: '<b>Sand goes first.</b> Gravel is heavy, and mud sticks together. This is why mud stays muddy all the way to a lake, and why rivers sort their load so well.' },
				{ text: 'Heavy grains like gold act like much bigger grains of sand. They drop where water slows: <b>inside bends, behind boulders, and in cracks in the bed</b>.' },
			], check: { ask: 'Why does clay reach the middle of a lake, and gravel doesn’t?', choices: [['Clay barely settles, even in slow water', true, 'It can hang there for weeks.'], ['Clay is easier to pick up', false, 'It’s harder than sand. But once it’s up, it stays up.'], ['Gravel dissolves', false, 'It just drops where the river slows.']] }, practice: ['lift'], tool: 'grains' },
			{ id: 'rivers', title: 'The shapes of rivers', about: 'Loops, braids and deltas', parts: [
				{ explore: 'shapes', start: { kind: 'meandering' } },
				{ text: 'In a bend, water swings to the outside, cuts the bank and digs deep. On the inside it’s slow, and drops sand. So the bend grows. <b>Never build on the outside of a bend.</b>' },
				{ heading: 'What a river leaves' },
				{ list: ['<b>Floodplain:</b> the flat land it covers when it’s high. It’s part of the river.', '<b>Terrace:</b> an old floodplain, left as a step when the river cut down.', '<b>Fan:</b> a cone of gravel where a steep creek reaches flat ground.', '<b>Levee:</b> a low bank along the edge, from mud dropped first.'] },
				{ text: 'If a valley is far too big for its river, the river didn’t cut it. On the Prairies, a flood from a melting ice sheet did.' },
			], check: { ask: 'A river has many channels, splitting around bars of gravel. What does that suggest?', choices: [['It has more gravel than it can carry', true, 'So it keeps dropping it and going around.'], ['It’s very old', false, 'Age doesn’t decide it.'], ['It’s very deep', false, 'Braided rivers are wide and shallow.']] }, practice: ['river', 'bend'] },
			{ id: 'flow', title: 'How much water', about: 'Speed, amount and push', parts: [
				{ text: 'The amount of water is <b>width × depth × speed</b>, in cubic metres a second. In a pinch, time a stick over 10 m, and take about 85% of its speed, since the top goes fastest.' },
				{ text: 'How fast it goes depends on <b>depth, steepness and roughness</b>. That’s Manning’s formula.' },
				{ explore: 'flowing', start: { deep: 1, slope: 2, bed: 'clean' } },
				{ text: 'The <b>drag on the bed</b> is water’s weight × depth × slope. It’s what moves stones. For gravel, it takes a bit under <b>1 pascal for each millimetre</b>.' },
				{ text: 'It works backward too. Measure the biggest stones a flood left, and you can guess how deep it was, even if it was 12,000 years ago.' },
			], check: { ask: 'A river gets twice as deep in a flood. What happens to its push on the bed?', choices: [['It doubles', true, 'Drag is weight × depth × slope.'], ['It stays the same', false, 'More water on top means more drag.'], ['It halves', false, 'Other way.']] }, practice: ['amount', 'mover'], tool: 'river' },
			{ id: 'floods', title: 'Floods', about: 'What “1 in 100” means', parts: [
				{ text: 'A “1-in-100-year flood” is one with a <b>1% chance every year</b>. It doesn’t mean once a century, and it doesn’t mean you’re safe after one.' },
				{ explore: 'odds', start: { every: 100, years: 30 } },
				{ text: 'Over a 30-year mortgage, that’s about one chance in four.' },
				{ text: 'These numbers come from records that are often only 50 to 100 years long, so the rare ones are guesses. And if the climate or the land upstream changes, old records mislead.' },
				{ text: 'On the Prairies, the big ones usually come from <b>snow melting fast on frozen ground</b>, with nowhere to soak in. Heavy summer rain does the rest.' },
			], check: { ask: 'There was a 1-in-100-year flood last year. What’s the chance of another this year?', choices: [['1%', true, 'Same as every year. The river doesn’t remember.'], ['Close to zero', false, 'It isn’t on a schedule.'], ['Higher than 1%', false, 'Not from this alone.']] }, practice: ['flood'], tool: 'floods' },
		] },
		{ title: 'Wind and waves', lessons: [
			{ id: 'wind', title: 'Wind and dunes', about: 'Reading old winds from sand', parts: [
				{ text: 'Wind can only move <b>sand and dust</b>. Sand bounces along, close to the ground. Dust goes up and may cross an ocean. That’s why wind sorts so well.' },
				{ explore: 'dunes', start: { kind: 'barchan' } },
				{ text: 'Sand rolls up the gentle side of a dune and slides down the steep one, at about 33°. So the dune walks downwind. <b>The steep side faces away from the wind.</b>' },
				{ text: '<b>Barchan or parabolic?</b> They both look like a U, but point opposite ways. If plants are holding the arms, it’s parabolic, and the arms point into the wind.' },
				{ text: 'Most dunes on the Prairies are asleep under grass. Drought, overgrazing or tires can wake them. In the far north, the <b>Athabasca Sand Dunes</b> are still wide awake.' },
			], check: { ask: 'A grassed-over, U-shaped dune in the Great Sand Hills opens to the west. Where did the wind come from?', choices: [['The west', true, 'Its arms are held by plants, so they point into the wind.'], ['The east', false, 'That’s for a bare barchan.'], ['The north', false, 'The U would open north.']] }, practice: ['wind', 'dune'] },
			{ id: 'coasts', title: 'Waves and shores', about: 'How beaches move', parts: [
				{ text: 'In a wave, the water goes around in circles and ends up about where it started. Only the shape travels. Going down, the circles shrink, until at <b>half a wavelength</b> there’s nothing.' },
				{ explore: 'waves', start: { seconds: 8 } },
				{ text: 'When it’s shallower than that, the wave feels the bottom, slows, stands up and <b>breaks</b>. That’s at a depth of about 1.3 times its height.' },
				{ explore: 'shores', start: { kind: 'spit' } },
				{ text: 'Waves mostly come in at an angle, so <b>sand travels along the shore</b>. Build a wall sticking out, and sand piles up on one side while the beach past it starves.' },
				{ text: 'Big lakes work the same way. Lake Diefenbaker’s banks are being cut back because the reservoir put waves against soft slopes that had never met any.' },
			], check: { ask: 'A wall is built out from a beach, and sand piles up on its north side. Which way is sand moving?', choices: [['South', true, 'It came from the north, and got stopped.'], ['North', false, 'Then it would pile up on the south side.'], ['Straight out to sea', false, 'It’s being caught from the side.']] }, practice: ['wave', 'coast'], tool: 'waves' },
		] },
		{ title: 'Ice and cold', lessons: [
			{ id: 'ice', title: 'What ice leaves behind', about: 'The land most of Canada lives on', parts: [
				{ text: 'Ice sheets up to 3 km thick covered nearly all of Canada, and left only about 10,000 years ago in the north. Nearly every hill, lake and field on the Prairies is their doing.' },
				{ explore: 'left', start: { kind: 'drumlin' } },
				{ heading: 'Which way did it go?' },
				{ list: ['<b>Scratches</b> on bedrock show the line, but not which end.', '<b>Smooth side, broken side</b> on bedrock: it came from the smooth side.', '<b>Drumlins:</b> it came from the blunt, steep end.', '<b>Boulders</b> of a rock you know: it came from where that rock is.'] },
				{ text: 'If you’re looking for ore, this is how you follow bits in the till back to where they came from. The <a href="/guides/glacial/">Glacial Guide</a> covers till, gravel and lake clay, and how to tell them apart.' },
			], check: { ask: 'A bump of bare granite is smooth on its north side and broken on its south. Where did the ice come from?', choices: [['The north', true, 'It ground the side it climbed, and plucked the far side.'], ['The south', false, 'That’s the side it broke blocks off.'], ['You can’t tell', false, 'You can: the smooth side faced the ice.']] }, practice: ['iceform', 'iceway'] },
			{ id: 'frozen', title: 'Frozen ground', about: 'Permafrost, and what happens when it goes', parts: [
				{ text: '<b>Permafrost</b> is ground that stays below zero for at least two years. It’s under about 40% of Canada, including a bit of Saskatchewan’s far north.' },
				{ explore: 'frost', start: { mean: -5 } },
				{ text: 'The top thaws each summer, and the water can’t drain. So the tundra is boggy even where it hardly rains.' },
				{ list: ['<b>Ice wedges</b> make a net of ridges.', '<b>Pingos</b> are hills with ice inside.', '<b>Sorted circles and stripes</b> are stones, moved by freezing and thawing.', '<b>Lobes</b> are soaked ground, sliding slowly over the frozen part.'] },
				{ text: '<b>Take off the moss, and it thaws.</b> Ground that’s half ice then turns to soup, and slumps. Roads up north are built on thick gravel to keep it frozen.' },
				{ text: 'You don’t need permafrost for frost to matter. Silty ground <b>heaves</b> each winter, which is why roads get bumpy and stones come up in fields.' },
			], check: { ask: 'Why do people leave the moss on when they build on permafrost?', choices: [['It keeps the ground cold in summer', true, 'It’s insulation.'], ['It keeps the ground warm', false, 'You want it to stay frozen.'], ['It soaks up rain', false, 'It does, but that isn’t why.']] }, practice: ['frozen'] },
		] },
		{ title: 'Bedrock control', lessons: [
			{ id: 'sink', title: 'Rock that dissolves', about: 'Caves, sinkholes and salt', parts: [
				{ text: 'Limestone, gypsum and salt dissolve. Water widens the cracks until rivers run underground. This kind of land is called <b>karst</b>.' },
				{ explore: 'dissolve', start: { rock: 'lime' } },
				{ text: 'Signs of it: <b>round hollows, streams that vanish, big springs, and hardly any rivers on top</b>.' },
				{ text: 'Under Saskatchewan, it’s the <b>salt</b> that goes. The Prairie Evaporite is a kilometre or more down, but where water has reached it, everything above has sagged or dropped. Potash miners map those spots carefully, since that’s where water could get in.' },
			], check: { ask: 'Why are there so few streams on top of karst?', choices: [['The water goes down cracks and runs underground', true, 'It comes out again at springs.'], ['It never rains there', false, 'It needs rain to form.'], ['The rock soaks it up like a sponge', false, 'It goes through cracks and caves, not the rock itself.']] } },
			{ id: 'bench', title: 'Hard beds and soft beds', about: 'Mesas, cuestas and hogbacks', parts: [
				{ text: 'Soft rock wears away, and hard rock is left standing. So hills often show you <b>where the hard beds are, and which way they dip</b>.' },
				{ explore: 'beds', start: { dip: 10 } },
				{ text: 'Straight valleys and notches in ridges are worth a second look too. Broken rock wears fast, so <b>a fault often shows up as a valley</b>, a line of lakes, or a straight creek.' },
			], check: { ask: 'A long ridge slopes gently west and drops steeply on its east side. Which way do the beds dip?', choices: [['Gently west', true, 'The gentle side follows the bed.'], ['Steeply east', false, 'The steep side cuts across the beds.'], ['They’re flat', false, 'Then it would have a flat top.']] }, practice: ['bench'] },
		] },
		{ title: 'Interpreting landforms', lessons: [
			{ id: 'contours', title: 'Contour lines', about: 'Seeing hills on a flat map', parts: [
				{ text: 'Each contour line joins places at <b>one height</b>. Walk along one and you never go up or down. Close together is steep, and far apart is gentle.' },
				{ explore: 'lines', start: { kind: 'hill' } },
				{ text: '<b>In a valley, lines point upstream.</b> On a spur, they point down. They look alike, so check the numbers, or look for a creek.' },
				{ text: 'For a slope, count the lines you cross. Lines × the step between them is how far up. Divide by how far along.' },
				{ text: 'Scale, coordinates, compasses and making your own maps are in the <a href="/guides/maps/">Maps and GIS Guide</a>.' },
			], check: { ask: 'Lines are 10 m apart in height. You cross 5 of them in 250 m. How steep is it?', choices: [['20%', true, '50 m up over 250.'], ['2%', false, 'Each line is 10 m, not 1.'], ['5%', false, '5 × 10 is 50 m. Then divide by 250.']] }, practice: ['shape', 'mapslope'], tool: 'slope' },
			{ id: 'air', title: 'From the air', about: 'Photos, lidar and tricks of the light', parts: [
				{ list: ['<b>Air photos:</b> two overlapping ones give you 3D. Good ones go back to the 1940s, so you can see what’s changed.', '<b>Lidar:</b> a laser from a plane. It sees between leaves to the bare ground, to within about 10 cm.', '<b>Satellites:</b> free pictures, every few days. Their colours show wet, dry, plants and some minerals.', '<b>Radar:</b> works through cloud and at night, and can measure ground moving by millimetres.'] },
				{ text: 'Heights can be drawn as if the sun were shining across them. That’s called a <b>hillshade</b>. You choose where the sun is, and it matters.' },
				{ explore: 'sun', start: { kind: 'drumlins', light: 315 } },
				{ heading: 'What to look for' },
				{ list: ['<b>Shape and height</b> first, then what’s <b>around</b> it', '<b>Lines:</b> faults, dykes, ice flow. Then check it isn’t a fence or a pipeline', '<b>Colour and plants:</b> aspen on dry gravel, spruce on wet clay, bare patches on salty or metal-rich ground', '<b>Patterns that repeat:</b> dunes, drumlins, old shorelines'] },
				{ text: 'Free lidar and air photos for much of Canada are online, from the federal and provincial governments.' },
			], check: { ask: 'You see no drumlins in a hillshade, but you expected some. What should you do?', choices: [['Turn the light, and look again', true, 'Light along a ridge hides it.'], ['Decide there aren’t any', false, 'Not from one light direction.'], ['Make the light brighter', false, 'It’s the direction that matters.']] } },
			{ id: 'saskatchewan', title: 'Around Saskatchewan', about: 'It isn’t flat', parts: [
				{ explore: 'tour', start: { stop: 1 } },
				{ text: 'Put it together and there’s an order to it. The ice sheet scraped the north and dumped on the south. Its meltwater made <b>lakes</b> (now flat, rich farmland), then <b>spillways</b> as those lakes broke out, then left <b>sand</b> for the wind.' },
			], check: { ask: 'Why is the land around Regina so flat?', choices: [['It was the bottom of a lake', true, 'Glacial Lake Regina, held in by ice. Its clay is what makes gumbo.'], ['Ice ground it flat', false, 'Ice leaves bumps. Still water leaves flat.'], ['Rivers wore it flat', false, 'There’s hardly a river on it.']] }, practice: ['made'], tool: 'find' },
			{ id: 'use', title: 'What it’s good for', about: 'Finding gravel, water, ore and trouble', parts: [
				{ list: ['<b>Gravel and sand:</b> eskers, outwash, terraces, beaches', '<b>Water:</b> outwash, buried valleys, fans', '<b>A dry road or camp:</b> eskers, terraces, moraines', '<b>Ore:</b> follow ice flow back from bits in till, and gossans and straight valleys on bedrock', '<b>Placer gold:</b> inside bends, old terraces, and gravel on bedrock', '<b>Trouble:</b> old slumps, fans, the outside of bends, permafrost, sinkholes, floodplains'] },
				{ text: 'Before a field season, make a <b>terrain map</b>: go over the lidar and photos, mark what each shape is, and mark where you’d expect bare rock, thin till, and swamp. It tells you where soil samples will mean something, and where they won’t.' },
				{ text: '<b>Lake clay hides everything.</b> It came from far away in water, so a soil sample on it says nothing about the rock below. Till is the better bet.' },
			], check: { ask: 'You want soil samples that tell you about the bedrock below. Where do you take them?', choices: [['On thin till', true, 'It’s ground up from rock nearby, just up-ice.'], ['On thick lake clay', false, 'It settled out of water, from who knows where.'], ['On a dune', false, 'Wind sorted it and brought it in.']] } },
		] },
	];
	const LIST = PARTS.flatMap(({ lessons }) => lessons);
	return { PARTS, LIST, find: id => LIST.find(lesson => lesson.id === id) };
})();
