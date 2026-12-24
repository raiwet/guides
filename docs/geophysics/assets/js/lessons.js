// The lessons, in order. Nothing here touches the page.
//   id, title, about     about is the line under its name in the list
//   parts                what's in it, top to bottom: { text }, { heading }, { list } or
//                        { explore, start }: something to play with, from explorers.js
//   check                a question at the end: ask, and choices as [text, isRight, why]
//   practice, tool       the kinds of problem, and the tool, that go with it
const Lessons = (function () {
	const PARTS = [
		{ title: 'The idea', lessons: [
			{ id: 'contrast', title: 'What geophysics really sees', about: 'Not gold. Differences', parts: [
				{ text: 'No instrument sees gold, or uranium, or copper from the surface. Each one measures something simple about rock: how heavy it is, how magnetic, how well it conducts, how fast sound goes through it. <b>It only works if your target is different from what\u2019s around it.</b>' },
				{ explore: 'contrast', start: { what: 'magnetic' } },
				{ text: 'So the first question is never \u201cwhich survey?\u201d It\u2019s <b>\u201cwhat\u2019s different about the thing I want?\u201d</b> Sometimes the answer is \u201cnothing\u201d, and you look for its neighbour instead: the fault, the altered rock, or the layer it sits in.' },
				{ text: 'An <b>anomaly</b> is a reading that isn\u2019t what you\u2019d expect from ordinary ground. It\u2019s a question, not an answer.' },
			], check: { ask: 'You want zinc ore in limestone. It isn\u2019t magnetic and doesn\u2019t conduct. What\u2019s different about it?', choices: [['It\u2019s heavier', true, 'Zinc sulphide is about 4, against 2.7 for limestone. So: gravity.'], ['Nothing', false, 'Check the density.'], ['It\u2019s radioactive', false, 'It isn\u2019t.'], ['It\u2019s wetter', false, 'Not usually.']] }, practice: ['differs', 'method'], tool: 'rocks' },
			{ id: 'depth', title: 'Deeper means wider', about: 'Reading how deep it is from the shape', parts: [
				{ text: 'Stand near a campfire and you know just where it is. From far off, it\u2019s a faint glow. Gravity and magnetics work the same way: <b>the deeper the body, the lower and wider the bump</b>.' },
				{ explore: 'buried', start: { depth: 100, radius: 30 } },
				{ text: 'That\u2019s useful, because the width gives you the depth. Go out from the peak until the reading drops to half. Call that distance the <b>half-width</b>.' },
				{ list: ['<b>Gravity, round body:</b> depth to the middle is about 1.3 \u00d7 the half-width.', '<b>Gravity, long flat pipe:</b> 1 \u00d7 the half-width.', '<b>Magnetics, round body near the pole:</b> 2 \u00d7 the half-width.'] },
				{ text: 'It\u2019s the depth to the <b>middle</b>, not the top. And it\u2019s the deepest it could be: a wide, shallow body makes a wide bump too.' },
				{ heading: 'Many answers, one curve' },
				{ explore: 'same', start: { which: 'small' } },
				{ text: 'This never goes away, however good the instrument or the software. A computer model is <b>one of the answers that fit</b>. Ask what was assumed, and which other answers would fit as well.' },
			], check: { ask: 'Two gravity bumps are the same height. One is twice as wide. What can you say?', choices: [['The wide one is probably deeper, and holds more extra mass', true, 'To reach as high from deeper down, it needs more.'], ['The wide one is shallower', false, 'Shallow things make sharp bumps.'], ['They\u2019re the same thing', false, 'Width carries the depth.']] }, practice: ['halfwidth'], tool: 'body' },
		] },
		{ title: 'Surveys for hard rock', lessons: [
			{ id: 'gravity', title: 'Gravity', about: 'Weighing the ground', parts: [
				{ text: 'Heavy rock pulls a tiny bit harder. The whole Earth pulls at about 980,000 <b>milligals</b> (mGal). An orebody might add 0.1 to 1. A good meter reads to about 0.005.' },
				{ text: 'The trouble is that everything else changes it too, by far more. So the readings get corrected:' },
				{ list: ['<b>Height:</b> 0.3 mGal for every metre up. That\u2019s why each station is surveyed to a few centimetres.', '<b>The slab of rock</b> between you and sea level.', '<b>Hills and valleys</b> nearby.', '<b>Latitude, tides,</b> and the meter\u2019s own drift.'] },
				{ text: 'What\u2019s left is the <b>Bouguer anomaly</b>. Take away the broad, smooth part that comes from deep rock, and you have the <b>residual</b>: the part to look at.' },
				{ text: 'The best use of it is as a <b>second opinion</b>. Graphite and massive sulphide both light up electromagnetics, but only the sulphide is heavy. Watch out for overburden, though: 10 m more or less of till changes gravity by about 0.3 mGal, which is as much as an orebody.' },
			], check: { ask: 'An electromagnetic conductor has no gravity high at all. What\u2019s the likely cause?', choices: [['Graphite', true, 'It conducts, but it isn\u2019t heavy.'], ['Massive sulphide', false, 'That would be heavy, unless it\u2019s thin or deep.'], ['Iron formation', false, 'That\u2019s heavy too.']] }, practice: ['halfwidth', 'pair'], tool: 'body' },
			{ id: 'magnetics', title: 'Magnetics', about: 'The cheapest map you can buy', parts: [
				{ text: 'The Earth\u2019s field is about 57,000 <b>nanoteslas</b> (nT) in Saskatchewan. It magnetizes any rock with magnetite or pyrrhotite in it, and that rock adds a little field of its own, from a few nT to thousands.' },
				{ text: 'The catch is that the field comes in at an angle, so the high isn\u2019t always on top of the rock.' },
				{ explore: 'magnet', start: { tilt: 75 } },
				{ text: 'You can have it <b>reduced to the pole</b>, which is a calculation that moves the highs over the rocks. Up here the shift is small, but it still matters when you\u2019re aiming a drill at something narrow.' },
				{ heading: 'Two surprises' },
				{ list: ['<b>Rock can remember an old field.</b> It\u2019s called remanence. A deep low with no high beside it may be magnetic rock that froze when the field pointed the other way. Plenty of kimberlites do this.', '<b>Fluid can wipe it out.</b> Alteration turns magnetite into pyrite or hematite. So a quiet stripe through magnetic basalt can be the best target on the map.'] },
			], check: { ask: 'In Saskatchewan, where\u2019s a magnetic body, compared with its high?', choices: [['Right under it, or slightly north', true, 'The field is steep here, so the high sits only a little to the south of the body.'], ['Far to the south', false, 'The shift is small this far north, and it\u2019s the high that moves south.'], ['Under the low', false, 'That\u2019s near the equator.']] }, practice: ['halfwidth', 'differs'], tool: 'body' },
			{ id: 'maps', title: 'Reading a magnetic map', about: 'It\u2019s a geology map with the cover off', parts: [
				{ text: 'You don\u2019t need numbers for this. Look for <b>shapes</b>. Stripes are layers. Quiet patches are often sediments or granite. Round spots are intrusions or pipes.' },
				{ explore: 'map', start: { cover: 0, sharp: '' } },
				{ heading: 'Finding faults' },
				{ list: ['<b>Stripes that stop, bend or shift</b> along one line.', '<b>A thin quiet line,</b> where fluid ate the magnetite.', '<b>A change in texture</b> from one side to the other.'] },
				{ text: 'Gold likes places where a fault bends, splits or crosses a stripe. Mark those first.' },
				{ text: 'Always ask for the <b>line spacing</b>. If the plane flew every 200 m, nothing narrower than that is properly mapped, whatever the colours suggest. A 100 m kimberlite can sit between two lines. And look for things people built: a pipeline makes a perfect string of beads.' },
				{ text: 'Do the stripes yourself, by hand, before you look at anyone\u2019s interpretation. It\u2019s the fastest way to learn, and you\u2019ll see things they didn\u2019t.' },
			], check: { ask: 'The map goes smooth and blurry toward the southwest. What\u2019s the likeliest reason?', choices: [['The cover gets thicker', true, 'In Saskatchewan, that\u2019s the sedimentary rock thickening over the Shield.'], ['The rocks get simpler', false, 'You can\u2019t tell. The detail is hidden, not gone.'], ['The rocks get more magnetic', false, 'That makes it stronger, not smoother.']] }, practice: ['differs', 'method'], tool: 'choose' },
			{ id: 'ip', title: 'Resistivity and IP', about: 'Finding specks that don\u2019t touch', parts: [
				{ text: 'Push electricity into the ground through two stakes, and measure the voltage between two others. That gives you <b>resistivity</b>: how hard it is for current to get through. Dry, fresh rock is high. Clay, salty water, graphite and sulphide are low.' },
				{ text: 'Then switch it off. If there are specks of sulphide, the voltage fades slowly instead of stopping dead, because each speck stored a little charge. That\u2019s <b>induced polarization</b>, or IP, and how much it holds is <b>chargeability</b>.' },
				{ explore: 'charged', start: { at: 'sulphide' } },
				{ text: 'Read the two together. Either one alone will fool you.' },
				{ list: ['<b>How deep it sees</b> depends on how far apart the stakes are: roughly a fifth of the whole spread.', '<b>The \u201cpseudosection\u201d isn\u2019t a cross-section.</b> It\u2019s a way of stacking numbers. A small shallow body draws a pair of legs going down. Use the inverted section, and check it against a drill hole.', '<b>IP can\u2019t tell sulphides apart.</b> The strongest response in a porphyry is the barren pyrite around it.'] },
			], check: { ask: 'High chargeability and very low resistivity, along a long, thin line. What should you rule out first?', choices: [['Graphite', true, 'It does both, and it runs for kilometres in layers.'], ['Quartz', false, 'That\u2019s high resistivity, and holds no charge.'], ['Clay', false, 'Low resistivity, but it hardly charges.']] }, practice: ['pair', 'method'], tool: 'choose' },
			{ id: 'em', title: 'Electromagnetics', about: 'Making the ground ring', parts: [
				{ text: 'Send a pulse through a loop of wire, then shut it off. Anything underground that conducts gets a swirl of current in it, and that makes its own field, which fades away. <b>Good conductors ring for longer.</b> No wires touch the ground, so it can be flown.' },
				{ explore: 'ringing', start: { at: -0.6 } },
				{ text: 'So the <b>late times</b> matter most. Clay and swamp are loud early and gone late. A conductor that\u2019s still there at 10 milliseconds is worth a look.' },
				{ heading: 'In the Athabasca' },
				{ text: 'EM can\u2019t see uranium. It sees graphite in the faults of the basement, through hundreds of metres of sandstone that hardly conducts at all. That gives you the line to drill along. To choose the spot on the line, look for low resistivity in the sandstone above, where fluid turned it to clay.' },
				{ list: ['<b>Things that conduct but aren\u2019t ore:</b> graphite, clay, salty water, power lines, pipelines and fences.', '<b>Ore that doesn\u2019t conduct:</b> zinc without iron, gold, and specks that don\u2019t touch.', '<b>Drill holes help.</b> A survey down a hole that missed can tell you which side the conductor is on.'] },
			], check: { ask: 'Two conductors. One is strong early and gone by 1 ms. The other is weak, but still there at 10 ms. Which is more like solid sulphide?', choices: [['The one that lasts', true, 'Long ringing means it conducts very well.'], ['The strong early one', false, 'That\u2019s what clay on top does.'], ['Neither', false, 'Lasting to 10 ms is just what you hope for.']] }, practice: ['pair', 'method'], tool: 'choose' },
			{ id: 'radiometrics', title: 'Radiometrics', about: 'Three numbers from the top 30 cm', parts: [
				{ text: 'Potassium, uranium and thorium give off gamma rays, each with its own energy. A spectrometer sorts them. But soil stops them quickly: <b>nearly everything you read comes from the top 30 cm</b>.' },
				{ explore: 'counts', start: { rock: 'granite' } },
				{ text: 'The trick is to compare them. Rocks that are rich in one are usually rich in all three. <b>So when only one is up, something moved it.</b> Look at potassium over thorium for alteration, and uranium over thorium for uranium.' },
				{ list: ['<b>eU and eTh</b> have an e for \u201cequivalent\u201d. They\u2019re worked out from what uranium and thorium turn into, so they can be wrong if water has carried some of it away.', '<b>Radon</b> builds up on still mornings and after rain, and looks like uranium.', '<b>Glacial cover</b> means you\u2019re mapping till. A boulder train shows up well, but its source is up-ice.'] },
			], check: { ask: 'Potassium is double what\u2019s around it. Thorium is the same as around it. What do you make of it?', choices: [['Potassium was added: possible alteration', true, 'A different rock type would change thorium too.'], ['It\u2019s just granite', false, 'Granite would raise thorium as well.'], ['It\u2019s a swamp', false, 'That lowers all three.']] }, practice: ['ratios'], tool: 'choose' },
		] },
		{ title: 'Seismic', lessons: [
			{ id: 'seismic', title: 'Echoes from layers', about: 'How to read those wiggly sections', parts: [
				{ text: 'Thump the ground, and listen. Sound bounces back wherever the rock changes. What counts is <b>density times velocity</b>. The bigger the change, the louder the echo.' },
				{ explore: 'echoes', start: { what: 'limestone' } },
				{ text: 'Echoes are timed, not measured. The section goes down in <b>two-way time</b>: down and back, in milliseconds. To get metres, you need the velocity: <b>depth = velocity \u00d7 time / 2</b>. At 3 km/s, 1,000 ms is 1,500 m.' },
				{ list: ['<b>Velocity changes sideways,</b> so a flat layer can look bent. A lump of fast salt or limestone makes everything under it look pulled up.', '<b>Thin beds blur together.</b> The thinnest you can see is about a quarter of a wavelength: 25 m at 4 km/s and 40 Hz.', '<b>Multiples:</b> sound that bounced twice shows up as a false layer, at double the time.', '<b>Steep things don\u2019t show up.</b> Faults appear as breaks in flat layers, not as lines.'] },
				{ text: 'To tie it to real rock, someone makes a <b>synthetic</b>: what the trace should look like, from the density and sonic logs of a nearby well. Ask to see it. If it doesn\u2019t match, the names on the layers are guesses.' },
				{ heading: 'For potash' },
				{ text: 'It\u2019s flat and strong: just what seismic is good at. The thing to find is a <b>collapse</b>, where the salt dissolved and the layers above sagged into the hole. They can bring in water, so mines stay well away from them.' },
			], check: { ask: 'An echo comes back at 800 ms, through rock averaging 3 km/s. How deep is it?', choices: [['1,200 m', true, '3 m each millisecond, times 800, halved for the round trip.'], ['2,400 m', false, 'Halve it: the sound went down and back.'], ['267 m', false, 'Multiply by the velocity, don\u2019t divide.']] }, practice: ['echo', 'bounce'], tool: 'seismic' },
		] },
		{ title: 'At the well', lessons: [
			{ id: 'logs', title: 'What each log says', about: 'Name the rock from its curves', parts: [
				{ text: 'After a hole is drilled, tools go down it on a cable and read the rock as they come up. Each curve is one simple measurement. Together, they name the rock.' },
				{ list: ['<b>Gamma:</b> natural radioactivity. High in shale, low in clean sand and carbonate.', '<b>Density:</b> how heavy the rock is, holes and all.', '<b>Neutron:</b> how much hydrogen there is. That mostly means water, in holes or in clay.', '<b>Resistivity:</b> high for tight rock, oil or gas. Low for salty water.', '<b>Sonic:</b> how long sound takes. Slow means soft, or full of holes.'] },
				{ explore: 'wellbore', start: { bed: 1 } },
				{ heading: 'A quick order that works' },
				{ list: ['<b>Gamma first:</b> split shale from everything else.', '<b>Then the density and neutron pair,</b> in the clean parts. On top of each other: limestone. Neutron to the left: dolomite. Neutron to the right: sandstone.', '<b>Crossed over a lot:</b> gas. It has little hydrogen and weighs next to nothing.', '<b>Resistivity last.</b> High with holes means oil, gas or fresh water. High without holes only means tight.'] },
				{ text: 'That\u2019s with the neutron on a <b>limestone scale</b>, as in these drawings. Check the top of the log: on a sandstone scale, everything shifts.' },
			], check: { ask: 'Gamma is low. Neutron and density cross over by a lot, and resistivity is high. What is it?', choices: [['Sandstone with gas', true, 'Low hydrogen and low density at once: that\u2019s gas.'], ['Shale', false, 'Gamma would be high, and neutron would be to the left.'], ['Tight limestone', false, 'The two curves would sit together.'], ['Sandstone with salty water', false, 'Resistivity would be low.']] }, practice: ['rock', 'fluid'], tool: 'logs' },
			{ id: 'potash', title: 'Logs in salt and potash', about: 'What potash looks like in a Saskatchewan well', parts: [
				{ text: 'Potash is the one good thing that lights up a gamma log. Potassium is a little radioactive, and sylvite is half potassium, so <b>pure sylvite reads about 500</b>, where shale reads about 100.' },
				{ explore: 'potash', start: { bed: 3 } },
				{ text: 'Shale and carnallite are high on gamma as well. So check the others:' },
				{ list: ['<b>Sylvite:</b> density about 1.86, neutron about zero.', '<b>Carnallite:</b> density about 1.57, neutron very high, because water is built into the crystal.', '<b>Shale:</b> density about 2.5, neutron high.', '<b>Halite:</b> gamma low, density 2.03, neutron about zero.'] },
				{ text: 'Real beds are a mix with halite, so they read partway. Once the gamma log is calibrated against core, <b>it can be turned into a grade</b>, and it\u2019s used that way where there\u2019s no core.' },
				{ text: 'Look at the <b>caliper</b>, too. Salt dissolves in fresh mud, and where the hole washed out, the density tool reads mud instead of rock.' },
			], check: { ask: 'A bed in the salt has gamma 180, density 1.9, and neutron near 60. What\u2019s in it?', choices: [['Carnallite', true, 'Only carnallite is this light and has this much hydrogen.'], ['Sylvite', false, 'It has no water in it, so neutron would be near zero.'], ['Shale', false, 'It\u2019s much heavier: about 2.5.']] }, practice: ['rock'], tool: 'logs' },
			{ id: 'porosity', title: 'Holes, and what\u2019s in them', about: 'Porosity, and water against oil', parts: [
				{ text: '<b>Porosity</b> is the part of the rock that\u2019s holes. If you know how heavy the solid rock is, the density log gives it to you, since any missing weight must be holes.' },
				{ explore: 'porosity', start: { density: 2.35, rock: 'sandstone' } },
				{ text: 'You have to know the rock first, so look at the cuttings. When you aren\u2019t sure, average the density and neutron porosity: the errors mostly cancel. With gas, use the root of the average square instead.' },
				{ heading: 'Water, or something better?' },
				{ text: 'Salty water conducts. Oil and gas don\u2019t. So a rock full of holes with <b>high resistivity</b> has something other than salty water in it. Archie\u2019s rule puts a number on that.' },
				{ explore: 'water', start: { resist: 1, holes: 20 } },
				{ text: 'It leans on the <b>resistivity of the water</b>, which you need from a water sample or a zone you know is wet. Get that wrong and the rest is wrong. It also fails in shaly rock, because clay conducts by itself.' },
				{ text: 'The simplest check of all: find a wet zone in the same rock, and compare. <b>If yours reads four times higher with the same porosity, about half the holes are full of something else.</b>' },
			], check: { ask: 'A clean limestone reads 2.71 on the density log. What\u2019s its porosity?', choices: [['About zero', true, 'That\u2019s the weight of solid limestone.'], ['About 27%', false, 'Compare it with solid limestone, 2.71.'], ['You can\u2019t tell', false, 'You know the rock and its weight, so you can.']] }, practice: ['porosity', 'fluid', 'clay'], tool: 'logs' },
			{ id: 'lag', title: 'Lag, and tying it all together', about: 'Which depth did that chip come from?', parts: [
				{ text: 'Cuttings don\u2019t show up the moment they\u2019re cut. They ride the mud up the outside of the pipe, and that takes a while: the <b>lag</b>. By the time a chip lands on the shaker, the bit has moved on.' },
				{ explore: 'lag', start: { minutes: 6, pump: 2 } },
				{ text: '<b>Lag = the volume around the pipe / the pump rate.</b> The volume grows as you drill, so keep redoing it. Count it in pump strokes, not minutes, and it won\u2019t matter when the pump speeds up or stops.' },
				{ heading: 'Check it' },
				{ list: ['<b>Washouts</b> make the hole bigger, so real lag is longer than the sum. Send down a tracer, such as rice or paint, and time it.', '<b>Use drilling breaks.</b> When the bit suddenly speeds up, that\u2019s a change of rock. The new rock should arrive one lag later.', '<b>Cavings lie.</b> Big, splintery pieces fell in from higher up. Look for the small, fresh ones.'] },
				{ heading: 'Tying to logs' },
				{ text: 'When the logs come, match your tops to them. <b>Drillers\u2019 depth and log depth hardly ever agree</b>, since pipe and cable both stretch. Shift by whatever lines up a clear marker, like the top of the salt, and write down that you did. Say which depth you\u2019re using, every time.' },
			], check: { ask: 'The hole holds 40 m\u00b3 around the pipe, and the pump runs 2 m\u00b3 a minute. You\u2019re drilling 30 m an hour. How far behind the bit are your cuttings?', choices: [['10 m', true, '40 / 2 is 20 minutes: a third of an hour, at 30 m an hour.'], ['20 m', false, 'That\u2019s the minutes. Turn it into metres with the drilling rate.'], ['40 m', false, 'That\u2019s the volume.'], ['They aren\u2019t', false, 'They take 20 minutes to come up.']] }, practice: ['lag'], tool: 'lag' },
		] },
		{ title: 'Putting it to use', lessons: [
			{ id: 'choose', title: 'Choosing a survey', about: 'What to fly, what to walk, and what to skip', parts: [
				{ text: 'Money goes further when each survey answers a question the last one raised. The usual order: <b>fly the cheap ones over everything, then walk the expensive ones over the best spots</b>.' },
				{ explore: 'choose', start: { target: 'vms', cover: 40 } },
				{ heading: 'Before you sign' },
				{ list: ['<b>What\u2019s different about the target?</b> If you can, measure some core first. A hand-held meter takes a minute.', '<b>How big and how deep?</b> Lines should be closer together than the target is wide, so that two or more cross it.', '<b>Which way do the lines go?</b> Across the layers, not along them.', '<b>What will be in the way?</b> Clay, lakes, power lines, thick till.', '<b>What result would change your mind?</b> If none would, don\u2019t do the survey.'] },
				{ text: 'Then use more than one. <b>Two surveys that fail in different ways are worth far more than two that fail the same way.</b> EM with gravity splits sulphide from graphite. Magnetics with IP splits magnetite from pyrite.' },
				{ text: 'Keep the raw data and the contractor\u2019s report, not just the coloured map. Someone will want to redo it in ten years with better software.' },
			], check: { ask: 'Your target is 150 m wide. Which line spacing makes sense?', choices: [['50 to 75 m', true, 'So at least two lines cross it.'], ['200 m', false, 'It could fall right between two lines.'], ['500 m', false, 'You\u2019d probably miss it.'], ['5 m', false, 'It would work, but cost many times more than it needs to.']] }, practice: ['method', 'pair'], tool: 'choose' },
		] },
	];
	const LIST = PARTS.flatMap(({ lessons }) => lessons);
	return { PARTS, LIST, find: id => LIST.find(lesson => lesson.id === id) };
})();
