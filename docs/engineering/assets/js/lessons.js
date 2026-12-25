// The lessons, in order. Nothing here touches the page.
//   id, title, about     about is the line under its name in the list
//   parts                what's in it, top to bottom: { text }, { heading }, { list } or
//                        { explore, start }: something to play with, from explorers.js
//   check                a question at the end: ask, and choices as [text, isRight, why]
//   practice, tool       the kinds of problem, and the tool, that go with it
const Lessons = (function () {
	const PARTS = [
		{ title: 'How engineers think', lessons: [
			{ id: 'design', title: 'What engineers do', about: 'Good enough, on time, and safe', parts: [
				{ text: 'A scientist asks <b>how the world works</b>. An engineer asks <b>how to make something work in it</b>, with the money, time and materials there are.' },
				{ explore: 'design', start: { what: 'ask' } },
				{ text: 'There’s never a perfect answer. Lighter costs more. Cheaper wears out sooner. So the job is <b>trading one thing for another</b>, and being honest about what you gave up.' },
				{ heading: 'Three habits' },
				{ list: ['<b>Guess first.</b> Before any sum, say roughly what you expect. Then you’ll notice when it comes out a thousand times too big.', '<b>Write the units.</b> Every time.', '<b>Draw one piece on its own</b>, with every force on it. That’s a <b>free-body diagram</b>, and it’s the most useful drawing there is.'] },
				{ text: 'And ask what happens if you’re wrong. A bad guess about a shelf costs you some books.' },
			], check: { ask: 'What’s the first step in a design?', choices: [['Finding out what the problem really is', true, 'A perfect answer to the wrong question is no use.'], ['Choosing a material', false, 'You don’t know what it has to do yet.'], ['Doing the sums carefully', false, 'You need something to work out first.']] }, practice: ['think'] },
			{ id: 'safety', title: 'Room to be wrong', about: 'Safety factors, and what they’re for', parts: [
				{ text: 'You never know the load exactly, or the strength. So you make things stronger than they need to be. <b>Strength ÷ load</b> is the <b>safety factor</b>.' },
				{ explore: 'safety', start: { factor: 2, vary: 20 } },
				{ list: ['<b>About 1.5:</b> airplanes. Weight matters too much for more, so they test and inspect instead.', '<b>About 2:</b> steel buildings and bridges', '<b>3 or so:</b> soil under footings, since soil varies', '<b>5 or more:</b> slings and hooks', '<b>10 or more:</b> ropes and cables that carry people'] },
				{ text: 'It isn’t there to be used up. A sling with a factor of 5 isn’t “good for five times the load”. That room is for wear, jerks, poor steel and bad guesses.' },
				{ text: 'Codes now often split it in two. They raise the load a bit (more for snow, which varies, and less for the building’s own weight) and lower the strength a bit.' },
			], check: { ask: 'A hoist is rated for 1,000 kg, with a safety factor of 5. Can it lift 3,000 kg, just once?', choices: [['No. The rating is the limit', true, 'The rest is for wear, jerks and surprises you can’t see.'], ['Yes, it can take 5,000', false, 'It could when it was new, held still, in a lab.'], ['Yes, if you go slowly', false, 'You don’t know what it’s been through.']] }, practice: ['safety', 'factor'] },
		] },
		{ title: 'Holding things up', lessons: [
			{ id: 'balance', title: 'Everything balances', about: 'If it’s not moving, the forces cancel', parts: [
				{ text: 'If something’s sitting still, two things are true. <b>The pushes cancel out</b>: up equals down, and left equals right. And <b>the turning cancels out</b>, about any point you like.' },
				{ explore: 'balance', start: { at: 2, push: 30 } },
				{ text: 'Turning is <b>force × distance</b>. To find what one end carries, pretend you’re the other end, and balance the turning around you. That’s nearly all of statics.' },
				{ text: 'A kilogram weighs about <b>10 newtons</b>. So 1 kN is about 100 kg: one large person. A pickup truck is about 25 kN.' },
				{ heading: 'Kinds of load' },
				{ list: ['<b>Dead:</b> the thing’s own weight. Always there.', '<b>Live:</b> people, furniture, trucks. Comes and goes.', '<b>Snow and wind.</b> A flat roof in Regina can carry more snow than people.', '<b>Ground:</b> frost, swelling clay, earthquakes'] },
			], check: { ask: 'Two people carry a ladder, one at each end. A paint can hangs near one of them. Who carries more?', choices: [['The one near the can', true, 'The closer end takes the larger share.'], ['They share it evenly', false, 'Only if it hangs in the middle.'], ['The one farther away', false, 'Balance the turning: the near one does more.']] }, practice: ['support'], tool: 'beam' },
			{ id: 'beams', title: 'Beams', about: 'Why floor joists stand on edge', parts: [
				{ text: 'Push down on a beam, and it bends. The top gets squeezed, and the bottom gets stretched. In the middle, nothing much happens.' },
				{ explore: 'bend', start: { held: 'two', load: 'one', long: 4 } },
				{ text: 'How much bending there is depends on the load and the length. How well a beam <b>stands up to it</b> depends on its shape, and most of all on its <b>depth</b>.' },
				{ explore: 'shape', start: { kind: 'flat' } },
				{ list: ['Twice as <b>wide</b>: twice as stiff', 'Twice as <b>deep</b>: <b>eight times</b> as stiff', 'Twice as <b>long</b>: sags <b>eight times</b> as much'] },
				{ text: 'So steel goes where it works hardest: the top and bottom edges. That’s the <b>I-beam</b>. The same idea gives you corrugated cardboard, bicycle tubes and bird bones.' },
				{ text: 'Often a floor is strong enough, but still bounces. <b>Sag, not breaking, sets the size.</b> A common limit is the length divided by 360.' },
			], check: { ask: 'A shelf sags. You can double its thickness, or double its width. Which?', choices: [['Double the thickness', true, 'It’ll be eight times as stiff, against twice for width.'], ['Double the width', false, 'That only halves the sag.'], ['It doesn’t matter', false, 'They use the same wood, but the depth is cubed.']] }, practice: ['bend', 'deeper'], tool: 'beam' },
			{ id: 'trusses', title: 'Triangles', about: 'Bridges, cranes and roofs', parts: [
				{ text: 'Pin four sticks into a square, and it flops over. Pin three into a <b>triangle</b>, and it can’t move without breaking something.' },
				{ explore: 'truss', start: { load: 40 } },
				{ text: 'A <b>truss</b> is a beam with the useless parts taken out. Each bar only gets pushed or pulled along its length, and that’s what bars do best.' },
				{ heading: 'Arches and cables' },
				{ list: ['An <b>arch</b> is all squeezing, so it suits stone and concrete. It pushes outward, so its feet must be held.', 'A <b>cable</b> is all pulling, so it suits steel. The longest bridges hang from cables.', 'Turn a hanging chain upside down, and you get the best shape for an arch. Gaudí designed churches that way.'] },
				{ text: 'Concrete is feeble when it’s pulled, so steel bars go in where the pulling is: <b>along the bottom</b> of a beam, and along the top of a balcony. Put them on the wrong side, and they do nothing.' },
			], check: { ask: 'A balcony sticks out from a wall. Where should its steel bars go?', choices: [['Near the top', true, 'It droops, so the top is stretched. Concrete can’t take that.'], ['Near the bottom', false, 'That’s for a beam held at both ends.'], ['In the middle', false, 'Hardly anything happens there.']] }, practice: ['trusses'] },
			{ id: 'columns', title: 'Columns', about: 'Why a ruler bows when you push on it', parts: [
				{ text: 'Stand a thin ruler on end and press. It doesn’t get crushed. It <b>bows out sideways</b>, all at once. That’s <b>buckling</b>.' },
				{ explore: 'column', start: { long: 4, steel: 'steel' } },
				{ text: 'Leonhard Euler worked it out in 1757. The load it can take goes with <b>stiffness and shape</b>, over <b>length squared</b>. Strength isn’t in it at all.' },
				{ list: ['<b>Make it shorter</b>, or brace it halfway. That makes it four times as good.', '<b>Spread the material out:</b> a tube beats a solid rod of the same weight.', '<b>Hold the ends firmly</b> so they can’t turn. That can be four times as good, too.'] },
				{ text: 'It’s dangerous because it’s sudden. A beam sags and groans. A column looks fine, then it’s gone. Scaffolds and drill rods fail this way.' },
			], check: { ask: 'A tall, thin post is close to buckling. What helps most?', choices: [['A brace at its middle', true, 'Each half is half as long, so four times as strong.'], ['Stronger steel of the same size', false, 'All steel is about equally stiff, and it’s stiffness that counts.'], ['Paint', false, 'It’ll be a prettier failure.']] }, practice: ['column'], tool: 'column' },
		] },
		{ title: 'What it’s made of', lessons: [
			{ id: 'stress', title: 'Stress and stretch', about: 'What a material feels', parts: [
				{ text: 'A thick rope and a thin one feel the same pull differently. What matters is force <b>for each bit of area</b>. That’s <b>stress</b>, in megapascals: newtons on each square millimetre.' },
				{ text: 'Everything stretches when it’s pulled, even steel. How much, for its length, is <b>strain</b>.' },
				{ explore: 'stress', start: { what: 'steel', pull: 0.1 } },
				{ list: ['<b>Stiff:</b> it hardly moves. That’s how steep the straight part is.', '<b>Strong:</b> it takes a lot before it gives. That’s how high the line goes.', '<b>Tough:</b> it soaks up a lot before it breaks. That’s how much room is under the line.', '<b>Brittle:</b> it breaks with no bending, like glass'] },
				{ text: 'They aren’t the same thing. Glass is stiff and strong, but not tough. Rubber is tough, but not stiff.' },
				{ heading: 'Heat moves things too' },
				{ text: 'Steel grows 12 millionths of its length for each degree. A 100 m bridge, from −40 to +35 °C, moves <b>90 mm</b>. Leave a gap for it, or it’ll make one.' },
			], check: { ask: 'Strong steel and plain steel bars, the same size, carry the same light load. Which stretches more?', choices: [['Neither, they’re equally stiff', true, 'All steels have nearly the same stiffness. Strong steel only lets you go further before it gives.'], ['The plain one', false, 'It would give sooner, but it isn’t less stiff.'], ['The strong one', false, 'It’s no less stiff than plain.']] }, practice: ['stress', 'stretch'], tool: 'stress' },
			{ id: 'materials', title: 'Choosing a material', about: 'Steel, wood, concrete and the rest', parts: [
				{ explore: 'materials', start: { what: 'aluminum' } },
				{ text: 'Notice how <b>wood</b> does, for its weight. Trees have been solving this for 400 million years.' },
				{ heading: 'Ask' },
				{ list: ['<b>What would fail first?</b> Strength, sag, bowing, wear or rust? Choose for that one.', '<b>Does weight matter?</b> For a plane, terribly. For a dam, it’s welcome.', '<b>Where will it live?</b> Salt, sun, −40 °C, sour gas?', '<b>Can you get it, shape it and join it?</b>', '<b>What will it cost</b>, over its whole life? And what happens to it after?'] },
				{ text: 'Joints are usually the weak spot, not the middle of the bar. Wood fails at its nails, and steel at its welds and bolts. Spend your time there.' },
			], check: { ask: 'A long floor beam is strong enough but too bouncy. Will high-strength steel fix it?', choices: [['No, it’s no stiffer', true, 'You need a deeper beam, not stronger steel.'], ['Yes, it’s nearly three times as strong', false, 'Strength isn’t the trouble. Stiffness is.'], ['Yes, it’s heavier', false, 'It weighs the same.']] }, practice: ['materials'], tool: 'stress' },
			{ id: 'fatigue', title: 'Cracks, rust and cold', about: 'How good parts go bad', parts: [
				{ text: 'Most things that break weren’t overloaded. They were used, over and over.' },
				{ explore: 'crack', start: { share: 60 } },
				{ text: 'That’s <b>fatigue</b>. It starts at a scratch, a weld, a sharp corner or a rust pit, where stress <b>piles up</b>. A hole can triple the stress beside it. The crack creeps along until what’s left can’t hold. If you look at a broken shaft, you can often see the rings, like a beach.' },
				{ heading: 'Other slow killers' },
				{ list: ['<b>Rust</b> takes steel away, and pushes concrete apart from the inside', '<b>Two metals touching</b> in salty water: one gets eaten', '<b>Cold</b> makes some steels brittle. Below about −20 °C, ordinary ones can shatter.', '<b>Heat</b> softens steel. At 600 °C it’s lost half its strength. That’s why beams get fireproofing.', '<b>Creep:</b> a steady load slowly stretches hot metal, plastic, ice and salt. It’s why potash rooms close in.', '<b>Sour gas</b> makes hard steel crack. Pipe for it is softer on purpose.'] },
				{ text: 'So round the corners, smooth the welds, keep it dry, and <b>go and look at it</b>.' },
			], check: { ask: 'A drill rod has been used for years, never over its limit, and snaps. What’s most likely?', choices: [['Fatigue, from being flexed again and again', true, 'Each turn of a bent rod is one more cycle. They’re counted for that reason.'], ['Someone must have overloaded it', false, 'It can happen well under the limit.'], ['The steel got old', false, 'Steel sitting on a shelf doesn’t age like that.']] }, practice: ['fails'] },
		] },
		{ title: 'Making things go', lessons: [
			{ id: 'machines', title: 'Gears, levers and power', about: 'You never get something for nothing', parts: [
				{ text: 'A lever, a pulley, a ramp, a screw and a gear all do the same trick: they trade <b>distance for force</b>. Pull twice as far, and it’s half as hard.' },
				{ explore: 'gears', start: { first: 12, second: 36 } },
				{ text: '<b>Torque</b> is twist: force times how far out you push. <b>Power</b> is how fast work gets done: torque times speed. Gears change the torque and the speed, but <b>not the power</b>.' },
				{ list: ['A person working all day: about 75 W', 'A horse: 746 W, by definition', 'A car on the highway: about 15 to 20 kW', 'A drilling rig’s hoist: 750 kW or more', 'A wind turbine: 3,000 kW or more', 'A big coal or gas plant: 300,000 kW'] },
				{ text: 'Some always leaks away as heat. A good electric motor turns 95% of what it’s given into motion. A car engine manages about 30%.' },
			], check: { ask: 'Could a gearbox let a small motor lift a heavy load?', choices: [['Yes, but slowly', true, 'More force, less speed. The power is the same.'], ['Yes, and just as fast', false, 'That would be power from nowhere.'], ['No', false, 'That’s just what gearboxes are for.']] }, practice: ['gears', 'power'], tool: 'gears' },
			{ id: 'pipes', title: 'Pipes and pumps', about: 'Why one size up is worth it', parts: [
				{ text: 'Water sticks to the wall of a pipe, and drags on the water beside it. So pushing it along costs pressure.' },
				{ explore: 'pipe', start: { wide: 40, rate: 2 } },
				{ text: 'Twice the flow costs about <b>four times</b> the pressure. But half the width costs about <b>32 times</b>. So a slightly bigger pipe saves a great deal of pumping, for as long as it’s there.' },
				{ list: ['<b>Smooth flow (laminar):</b> slow, thick or narrow. Honey, and heavy oil.', '<b>Rough flow (turbulent):</b> nearly everything else. A number called <b>Reynolds</b> says which: under about 2,300 is smooth.', '<b>Water hammer:</b> shut a valve fast, and the moving water slams into it. It can burst a pipe.'] },
				{ text: 'A pump can <b>push</b> as hard as you like. But it can only <b>suck</b> water up about 10 m in theory, and 7 in practice, because it’s the air’s weight that does the lifting. That’s why deep wells have their pump at the bottom.' },
			], check: { ask: 'A farm’s water pressure is poor at the end of a long, thin line. What’s the best fix?', choices: [['A wider pipe', true, 'The loss falls with about the fifth power of width.'], ['A shorter tap', false, 'The loss is in the long pipe.'], ['Opening the tap more', false, 'More flow means more loss.']] }, practice: ['pipe'], tool: 'pipe' },
			{ id: 'power', title: 'Electricity that does work', about: 'Volts, amps, watts and wires', parts: [
				{ text: '<b>Watts = volts × amps.</b> Volts are the push, amps are the flow, and watts are what you get out of it. The <a href="/guides/physics/">Physics Guide</a> starts from the beginning.' },
				{ text: 'Wires resist, so they heat up. The heat goes with <b>amps squared</b>. So to send power a long way, use high volts and few amps.' },
				{ explore: 'volts', start: { volts: '25000' } },
				{ heading: 'Why the lines are AC' },
				{ text: 'A transformer can step volts up or down with no moving parts, but it needs current that swings back and forth. That’s <b>AC</b>. In Canada, it swings 60 times a second. Solar panels and batteries give <b>DC</b>, which runs one way.' },
				{ heading: 'Keeping people alive' },
				{ list: ['A <b>breaker</b> protects the wire, not you. It opens when there are too many amps.', 'A <b>GFCI</b> protects you. If a few thousandths of an amp go astray, it cuts off.', 'A <b>ground</b> gives a fault a better path than your body'] },
				{ text: 'As little as a tenth of an amp through the heart can kill. Wiring in your home is under a code, needs a permit, and is best left to an electrician.' },
			], check: { ask: 'Why does a long, thin extension cord get hot with a heater on it?', choices: [['Thin, long wire resists more, and heaters pull many amps', true, 'It can start a fire. Use a short, thick one, or better, none.'], ['The heater warms the air', false, 'It would be hot under a carpet in another room.'], ['Too many volts', false, 'The volts are the same as ever. It’s the amps.']] }, practice: ['wire'], tool: 'wire' },
			{ id: 'heat', title: 'Keeping warm', about: 'Insulation, drafts and −40', parts: [
				{ text: 'Heat always goes from hot to cold. You can’t stop it, only slow it down. It moves by <b>touch</b> (through a wall), by <b>moving air</b> (a draft), and by <b>glow</b> (the sun, or a stove).' },
				{ explore: 'heat', start: { rsi: 3.5, cold: -30 } },
				{ text: 'Insulation mostly works by <b>trapping air</b> so it can’t move. It’s measured as <b>RSI</b> in metric, or <b>R</b> in feet and degrees Fahrenheit. R is 5.68 times RSI.' },
				{ list: ['A single pane of glass: about R-1', 'A good triple window: about R-5 to R-8', 'An ordinary 2 × 6 wall: about R-20', 'A Prairie attic: R-50 to R-60'] },
				{ text: 'Layers <b>add up</b>. But heat finds the easy way: a stud, a gap, a window. A small hole in a well-insulated wall can lose more than the rest of it.' },
				{ text: 'Saskatchewan was early at this. The <b>Saskatchewan Conservation House</b>, built in Regina in 1977, was so tight and well insulated that it hardly needed heating. It helped to inspire Germany’s Passive House standard.' },
			], check: { ask: 'You double the insulation in a wall. What happens to the heat lost through it?', choices: [['It halves', true, 'And doubling again only saves half of what’s left.'], ['It stops', false, 'It never stops while it’s colder outside.'], ['It drops to a quarter', false, 'It goes down in step, not squared.']] }, practice: ['heat'], tool: 'heat' },
			{ id: 'control', title: 'Feedback', about: 'How machines steer themselves', parts: [
				{ text: 'Measure. Compare with what you want. Correct. Do it again. That’s a <b>feedback loop</b>, and it’s in thermostats, cruise control, autopilots, and you, when you stand on one foot.' },
				{ explore: 'control', start: { push: 0.4, late: 0 } },
				{ text: 'Too gentle, and it takes for ever. Too strong, with any <b>delay</b>, and it swings wildly. Everyone who’s used a hotel shower knows this.' },
				{ text: 'The usual fix is to look at three things. How far off am I now? How long have I been off? How fast is it changing? That’s a <b>PID controller</b>, and it runs most of the world’s factories.' },
				{ text: 'The same goes for steering a drill bit. Your gamma tool is 15 m behind, so big corrections make a wavy hole.' },
			], check: { ask: 'A system keeps swinging too high, then too low. What’s the first thing to try?', choices: [['Correct more gently', true, 'It’s overreacting to old news.'], ['Correct harder', false, 'That makes it swing more.'], ['Stop measuring', false, 'Then it can’t correct at all.']] }, practice: ['control'] },
		] },
		{ title: 'Ground, people and mistakes', lessons: [
			{ id: 'soil', title: 'What it stands on', about: 'Soil: the part you didn’t choose', parts: [
				{ text: 'Every building ends in dirt. You can order steel to a standard. You get the soil you’re given.' },
				{ explore: 'soil', start: { kind: 'stiff', wide: 0.5 } },
				{ list: ['<b>Sand</b> gets its strength from grains rubbing. It drains fast and settles at once.', '<b>Clay</b> sticks together. It drains slowly, and can settle for years. The Leaning Tower of Pisa sits on it.', '<b>Till</b>, pressed by a kilometre of ice, is one of the best things to build on.'] },
				{ heading: 'Water is nearly always the trouble' },
				{ text: 'Grains only grip if they’re <b>pressed together</b>. Water pressure in the gaps pushes them apart. So the strength that counts is the weight <b>less the water’s push</b>: <b>effective stress</b>. Karl Terzaghi built the whole science on that, in the 1920s.' },
				{ text: 'It explains quicksand, landslides after rain, and dams that fail from the inside. It’s also why draining a slope is often the cheapest way to save it.' },
				{ text: 'You’ll know this ground already. The <a href="/guides/glacial/">Glacial Guide</a> tells till from lake clay, and that can decide whether a house needs piles.' },
			], check: { ask: 'What’s the cheapest way to make a wet slope safer?', choices: [['Drain it', true, 'Lower water pressure lets the grains grip.'], ['Water it', false, 'That’s how it fails.'], ['Pile soil on the top', false, 'That adds to what’s pushing it down. At the bottom it would help.']] }, practice: ['soil'] },
			{ id: 'reliable', title: 'Chains and spares', about: 'What are the odds it works?', parts: [
				{ text: 'If ten things must all work, and each works 99% of the time, the lot works only 90% of the time.' },
				{ explore: 'reliable', start: { one: 95, count: 5 } },
				{ text: 'So there are two ways to make something reliable: <b>fewer parts</b>, or <b>spares</b>. Spares only help if they can fail <b>separately</b>. At Fukushima in 2011, there were plenty of backup generators, and most were in basements. One wave got them.' },
				{ heading: 'Fail the right way' },
				{ list: ['<b>Fail safe:</b> when it breaks, it stops safely. A train’s brakes come on if the air line is cut.', '<b>Give a warning:</b> bend before breaking', '<b>Weak on purpose:</b> a fuse, a shear pin, a crumple zone', '<b>Don’t let one part take down the rest</b>'] },
				{ text: 'Before you build, ask of every part: how could it fail, what would happen, and how would we know? It’s dull, and it saves lives.' },
			], check: { ask: 'A pump station has two pumps on one power line. What’s its weakest point?', choices: [['The power line', true, 'It stops both at once.'], ['The first pump', false, 'The second can take over.'], ['It has none, there’s a spare', false, 'There’s a spare pump, but not a spare line.']] }, practice: ['chain'] },
			{ id: 'failures', title: 'When it goes wrong', about: 'Six failures, and what they taught', parts: [
				{ explore: 'failures', start: { what: 'quebec' } },
				{ text: 'Look at what they have in common. It’s rarely that the sums were too hard. It’s a <b>change</b> nobody checked, a <b>warning</b> nobody passed on, or a kind of failure <b>nobody had thought of</b>.' },
				{ heading: 'The iron ring' },
				{ text: 'Since 1925, engineers trained in Canada have been given an <b>iron or steel ring</b> at a private ceremony, to wear on the little finger of the hand they write with. It drags on the paper as they work, to remind them who pays for mistakes. There’s a story that the first ones came from the Quebec Bridge. They didn’t, but it’s the right idea.' },
				{ heading: 'Who’s allowed' },
				{ text: 'In Canada, you can’t call yourself an engineer or do that work for the public without a <b>licence</b>. In Saskatchewan it comes from <b>APEGS</b>, the same body that licenses geoscientists. The first duty in its code of ethics is to the <b>safety of the public</b>. It comes before the client, and before your boss.' },
			], check: { ask: 'Your boss tells you to sign off on something you think is unsafe. What does your licence say?', choices: [['Don’t sign. The public comes first', true, 'Put it in writing, and get help from your association if you need it.'], ['Sign: he’s the boss', false, 'Your stamp is your own word, not his.'], ['Sign, but make a note for yourself', false, 'The note won’t hold up the roof.']] }, practice: ['failures'] },
		] },
	];
	const LIST = PARTS.flatMap(({ lessons }) => lessons);
	return { PARTS, LIST, find: id => LIST.find(lesson => lesson.id === id) };
})();
