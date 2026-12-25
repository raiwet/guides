// The lessons, in order. Nothing here touches the page.
//   id, title, about     about is the line under its name in the list
//   parts                what's in it, top to bottom: { text }, { heading }, { list } or
//                        { explore, start }: something to play with, from explorers.js
//   check                a question at the end: ask, and choices as [text, isRight, why]
//   practice, tool       the kinds of problem, and the tool, that go with it
const Lessons = (function () {
	const PARTS = [
		{ title: 'Motion', lessons: [
			{ id: 'speed', title: 'Speed and acceleration', about: 'How fast, and how fast that’s changing', parts: [
				{ text: '<b>Speed</b> is how far you go in a second. <b>Acceleration</b> is how much your speed changes in a second. If you go from 0 to 20 m/s in 5 s, you gained 4 m/s each second, which is written 4 m/s².' },
				{ explore: 'going', start: { start: 5, push: 1 } },
				{ text: 'On the first graph, the <b>steepness is the speed</b>. On the second, the steepness is the acceleration, and the area under the line is how far you’ve gone.' },
				{ heading: 'The three formulas' },
				{ text: 'When the acceleration is steady, these cover everything. u is the speed at the start, v at the end, a is acceleration, t is time and s is distance.' },
				{ list: ['<b>v = u + at</b>', '<b>s = ut + ½at²</b>', '<b>v² = u² + 2as</b>, for when you don’t know the time'] },
				{ text: 'Slowing down is just acceleration with a minus. And look at the square in the last one: <b>twice the speed takes four times the distance to stop</b>.' },
			], check: { ask: 'A truck stops in 20 m from 40 km/h. How far does it need from 80 km/h, braking as hard?', choices: [['80 m', true, 'Twice the speed, so four times the distance.'], ['40 m', false, 'It goes with the square of the speed.'], ['60 m', false, 'Square the 2.']] }, practice: ['accelerate', 'stopping'], tool: 'motion' },
			{ id: 'falling', title: 'Falling and throwing', about: 'Down doesn’t care about across', parts: [
				{ text: 'Without air, <b>everything falls at the same rate</b>, heavy or light. It gains 9.81 m/s every second. That number is called g.' },
				{ text: 'So after 1 s you’re going about 10 m/s, and you’ve dropped 5 m. After 2 s it’s 20 m/s and 20 m. After 3 s it’s 30 m/s and 45 m.' },
				{ explore: 'throwing', start: { angle: 30, speed: 20 } },
				{ text: 'The trick to a throw is that <b>across and down are separate</b>. Across stays steady. Up and down is just falling. A bullet fired level and one dropped from the same height hit the ground together.' },
				{ text: 'Real air changes this. Light, fast or fluffy things fall well short. A dropped rock doesn’t much notice until it’s going fast.' },
			], check: { ask: 'You drop a rock down a shaft and hear it land after 3 s. About how deep is it?', choices: [['About 45 m', true, '½ × 10 × 3². A little less, since the sound takes time to come back up.'], ['About 30 m', false, 'That’s its speed at the end, in m/s.'], ['About 90 m', false, 'You forgot the half.']] }, practice: ['fall', 'throw'], tool: 'throw' },
		] },
		{ title: 'Forces', lessons: [
			{ id: 'force', title: 'Force and mass', about: 'Newton’s three laws, in plain words', parts: [
				{ text: 'A <b>force</b> is a push or a pull, in newtons (N). One newton is about the weight of a small apple.' },
				{ list: ['<b>First:</b> with no force left over, things keep doing what they were doing. Moving things don’t need a push to keep moving. They need one to stop.', '<b>Second: F = ma.</b> What’s left over speeds it up. More mass, less effect.', '<b>Third:</b> push on something, and it pushes back just as hard. That’s why a rifle kicks.'] },
				{ explore: 'pushing', start: { push: 200, mass: 50 } },
				{ heading: 'Mass isn’t weight' },
				{ text: '<b>Mass</b> is how much stuff there is, in kilograms. <b>Weight</b> is how hard the Earth pulls on it, in newtons: mass × 9.81. On the Moon your mass is the same, and your weight is a sixth.' },
				{ text: 'To solve any force problem, draw the thing by itself, with an arrow for everything touching it, and one for gravity. Then add them up in each direction.' },
			], check: { ask: 'A car cruises at a steady 100 km/h. What’s the total force on it?', choices: [['Zero', true, 'The engine’s push exactly matches the drag. Steady means nothing’s left over.'], ['Forward', false, 'Then it would be speeding up.'], ['Backward', false, 'Then it would be slowing down.']] }, practice: ['force', 'weight'], tool: 'motion' },
			{ id: 'friction', title: 'Friction and slopes', about: 'Why piles of sand all look alike', parts: [
				{ text: '<b>Friction</b> pushes back against sliding. It only gets as big as it needs to, up to a limit: <b>the friction coefficient × how hard the surfaces press together</b>. Rubber on dry road is about 0.8. Steel on ice is about 0.03.' },
				{ text: 'On a slope, weight splits into two parts. One pulls it <b>down the slope</b> (weight × sin), and one presses it <b>into the slope</b> (weight × cos). Steeper means more pull and less grip, both at once.' },
				{ explore: 'sliding', start: { angle: 25, grip: 0.6 } },
				{ text: 'Mass cancels out. The angle where it lets go is <b>tan⁻¹ of the friction coefficient</b>, for a pebble or a boulder. For loose sand it’s about 34°. That’s the <b>angle of repose</b>, and it’s why every pile of it has the same slope.' },
				{ text: '<b>Water makes slopes fail,</b> and not by being slippery. Its pressure in the cracks holds the rock up a little, so the surfaces press together less, and friction drops.' },
			], check: { ask: 'A 10 t boulder sits still on a slope. Would a 1 t boulder of the same rock sit there too?', choices: [['Yes', true, 'It has a tenth of the pull, and a tenth of the grip.'], ['No, it would slide', false, 'It has less grip, but less pull too.'], ['Only if it’s flatter', false, 'Weight cancels out, so the shape and the area don’t matter much either.']] }, practice: ['slide'], tool: 'slope' },
			{ id: 'turning', title: 'Levers and turning', about: 'Give me a long enough bar', parts: [
				{ text: 'How well a push turns something depends on <b>how hard and how far out</b>. Multiply them, and you have the <b>torque</b>, in newton-metres.' },
				{ explore: 'lever', start: { left: 60, armLeft: 1, right: 30, armRight: 1.5 } },
				{ text: 'If the two sides match, it balances. So a small push a long way out can lift a big weight close in. <b>But it isn’t free:</b> you push ten times as far as the weight moves.' },
				{ text: 'Pulleys, gears, jacks and hydraulics all make the same trade. You get more force for less distance, and the work stays the same.' },
				{ text: 'Things tip when their <b>centre of mass</b> goes past the edge of their base. That’s why a loader carries its bucket low.' },
			], check: { ask: 'You push 200 N at the end of a 0.5 m wrench. You add a pipe to make it 1.5 m. What torque do you get now?', choices: [['300 N·m', true, '200 × 1.5: three times what you had.'], ['100 N·m', false, 'That’s without the pipe.'], ['133 N·m', false, 'Multiply by the length, don’t divide.']] }, practice: ['lever'], tool: 'slope' },
		] },
		{ title: 'Energy', lessons: [
			{ id: 'energy', title: 'Energy and power', about: 'It never goes away. It only changes', parts: [
				{ text: '<b>Energy</b> is the ability to do something, in joules (J). It can be in speed, height, heat, chemicals or a stretched spring. <b>It’s never made or destroyed</b>, only passed around.' },
				{ explore: 'coaster', start: { at: 0.6, rough: '' } },
				{ list: ['<b>Height:</b> mass × 9.81 × metres up', '<b>Speed:</b> ½ × mass × speed²', '<b>Work:</b> force × distance. That’s how energy gets passed on.'] },
				{ text: 'This is often the easy way in. You don’t need to know the shape of the hill, only its height. And mass cancels, so everything rolls to the bottom at the same speed.' },
				{ heading: 'Power is how fast' },
				{ text: '<b>Power</b> is energy each second, in watts (W). A kilowatt-hour is <b>energy</b>, not power: 1,000 W for an hour, or 3.6 million joules. You can keep up about 100 W all day. A tablespoon of diesel holds as much as an hour and a half of that.' },
			], check: { ask: 'A car’s speed doubles. What happens to its energy of motion?', choices: [['It’s 4 times as much', true, 'Speed is squared. That’s why fast crashes are so much worse.'], ['It doubles', false, 'Speed is squared.'], ['It stays the same', false, 'The engine burned fuel to do that.']] }, practice: ['energy', 'power'], tool: 'motion' },
			{ id: 'momentum', title: 'Momentum', about: 'What happens when things hit', parts: [
				{ text: '<b>Momentum</b> is mass × speed, with a direction. When things collide, <b>the total momentum is the same before and after</b>, always, however messy it gets.' },
				{ explore: 'crash', start: { one: 6, two: 2, how: '' } },
				{ text: 'Energy is always kept too, but not always as motion. When things crumple or stick, some becomes heat. So for a crash, <b>trust momentum first</b>.' },
				{ text: 'To stop something, you take its momentum away: <b>force × time</b>. More time means less force. That’s all that airbags, hard hats and bent knees do.' },
			], check: { ask: 'You fall and land on a mat instead of concrete. Why does it hurt less?', choices: [['You stop over a longer time, so the force is smaller', true, 'The momentum to lose is the same either way.'], ['You hit it more slowly', false, 'You fell just as far, so you’re going just as fast.'], ['The mat takes away your weight', false, 'Your weight doesn’t change.']] }, practice: ['momentum'] },
		] },
		{ title: 'Fluids and heat', lessons: [
			{ id: 'pressure', title: 'Pressure', about: 'Why a deep hole pushes back', parts: [
				{ text: '<b>Pressure</b> is force spread over an area, in pascals (Pa): one newton on a square metre. That’s tiny, so people use kPa or MPa. The air around you is at about 101 kPa.' },
				{ text: 'In a fluid, pressure comes from the weight of what’s above. So it depends on <b>depth and density, and nothing else</b>. Not the width, and not the shape.' },
				{ explore: 'deep', start: { depth: 1000, fluid: 'water' } },
				{ text: 'The formula is <b>density × 9.81 × depth</b>. For fresh water that’s 9.81 kPa a metre, so each 10 m adds about one atmosphere.' },
				{ list: ['<b>Rock is about 2.5 times as dense,</b> so its own weight adds about 25 kPa a metre.', '<b>Drilling mud</b> is weighted so that its pressure is above the fluid in the rock, but below what would crack it.', '<b>Hydraulics:</b> push on a small piston, and the same pressure on a big one makes a bigger force.'] },
			], check: { ask: 'Two shafts are flooded to the same depth. One is ten times as wide. Which has more pressure at the bottom?', choices: [['They’re the same', true, 'More water, but spread over more floor.'], ['The wide one', false, 'More weight, but over more area. They cancel.'], ['The narrow one', false, 'The area cancels out.']] }, practice: ['pressure'], tool: 'fluid' },
			{ id: 'floating', title: 'Floating', about: 'Archimedes, and why ice sits so low', parts: [
				{ text: 'Pressure is higher at the bottom of a thing than at the top, so a fluid always pushes up. The push equals <b>the weight of the fluid it shoved aside</b>.' },
				{ explore: 'float', start: { thing: 'ice', fluid: 'water' } },
				{ text: 'So compare densities. Lighter than the fluid, it floats. Heavier, it sinks. And for something floating, <b>its density over the fluid’s is the share that’s under</b>.' },
				{ list: ['<b>Density of a rock:</b> weigh it dry, then hanging in water. Dry / (dry − wet) is its specific gravity.', '<b>A steel ship floats</b> because most of it is air.', '<b>Continents do it too.</b> Light crust floats on denser mantle, so high mountains have deep roots.', '<b>Salt domes</b> rise because salt is lighter than the rock pressing on it.'] },
			], check: { ask: 'A rock weighs 270 g dry, and 170 g hanging in water. What’s its density?', choices: [['2.7 g/cm³', true, '270 / (270 − 170).'], ['1.6 g/cm³', false, 'Divide by how much it lost, not by its weight in water.'], ['0.63 g/cm³', false, 'That’s upside down, and it would float.']] }, practice: ['float'], tool: 'fluid' },
			{ id: 'heat', title: 'Heat and temperature', about: 'They aren’t the same thing', parts: [
				{ text: '<b>Temperature</b> is how fast the atoms are jiggling. <b>Heat</b> is energy moving from hot to cold. A spark is far hotter than a bath, but the bath holds far more heat.' },
				{ explore: 'heating', start: { heat: 200 } },
				{ text: 'While it melts or boils, the temperature <b>stands still</b>. The heat is pulling things apart instead of speeding them up. You get it all back when they freeze, which is why steam burns are so bad.' },
				{ list: ['<b>To warm something:</b> mass × specific heat × degrees. Water’s is 4.18 kJ, about five times that of rock. That’s why lakes keep the weather mild.', '<b>Conduction:</b> heat passes along through a thing.', '<b>Convection:</b> the hot stuff itself moves. The mantle does this, slowly.', '<b>Radiation:</b> it travels as light, even through empty space.'] },
				{ text: 'Heat only goes from hot to cold by itself. To send it the other way, like a fridge does, you have to do work.' },
			], check: { ask: 'A pot of water is at a full boil. You turn the burner up. What happens to the water’s temperature?', choices: [['It stays the same', true, 'It only boils away faster.'], ['It goes up', false, 'The extra heat goes into making steam.'], ['It goes down', false, 'You’re adding heat.']] }, practice: ['heat'] },
		] },
		{ title: 'Waves and light', lessons: [
			{ id: 'waves', title: 'Waves', about: 'Energy that travels, while the stuff stays put', parts: [
				{ text: 'In a wave, the <b>pattern moves but the stuff doesn’t</b>. A duck bobs up and down as ripples go by. <b>Frequency</b> is how many crests pass each second (Hz). <b>Wavelength</b> is the distance between them.' },
				{ explore: 'wave', start: { often: 300, where: 'air' } },
				{ text: '<b>Speed = frequency × wavelength.</b> The stuff it’s in sets the speed. The source sets the frequency. The wavelength is whatever’s left.' },
				{ heading: 'When two meet' },
				{ explore: 'adding', start: { late: 90 } },
				{ list: ['<b>To see something small,</b> you need waves about its size or shorter. That’s why seismic blurs thin beds.', '<b>Pitch rises</b> as a siren comes toward you, and drops as it leaves. That’s the Doppler effect.', '<b>Resonance:</b> push a swing in time with it, and small pushes add up.', '<b>P waves</b> squeeze along the way they’re going, like sound. <b>S waves</b> shake sideways, and can’t get through a liquid.'] },
			], check: { ask: 'A sound goes from air into water, where it’s four times faster. What happens to its wavelength?', choices: [['It gets about four times longer', true, 'The frequency can’t change, so the wavelength has to.'], ['It gets shorter', false, 'Speed = frequency × wavelength, and the speed went up.'], ['It stays the same', false, 'It’s the frequency that stays the same.']] }, practice: ['wave'], tool: 'waves' },
			{ id: 'light', title: 'Light', about: 'Bending, bouncing and getting trapped', parts: [
				{ text: 'Light goes 300,000 km a second in empty space, and slower in anything else. How much slower is the <b>refractive index</b>. In water it’s 1.33, so light goes 1.33 times slower there.' },
				{ text: 'When it slows down at an angle, one side slows first, and it <b>turns</b>. It’s like a truck with one wheel in the mud.' },
				{ explore: 'bending', start: { angle: 40, from: 'air', to: 'water' } },
				{ text: 'The rule is <b>n₁ × sin(angle in) = n₂ × sin(angle out)</b>, with angles from the dashed line. That’s Snell’s law. Seismic waves follow the same rule between layers of rock.' },
				{ text: 'Violet bends slightly more than red, so a prism or a raindrop spreads white light out. In some minerals, light splits into two that bend differently. That’s why you see double through clear calcite.' },
				{ heading: 'Light is more than what you see' },
				{ explore: 'colours', start: { size: -6.3 } },
				{ text: 'Light also comes in lumps, called <b>photons</b>. Shorter waves have bigger lumps. A dim blue lamp can do what a blazing red one can’t, because each lump is big enough. That discovery started quantum physics.' },
				{ text: 'Spread a star’s light out, and it tells you what it’s made of, how hot it is and how fast it’s moving. That’s in the <a href="/guides/astronomy/">Astronomy Guide</a>.' },
			], check: { ask: 'A fish looks closer to the surface than it is. Why?', choices: [['Its light bends away as it leaves the water', true, 'Your eye follows the ray straight back, to a shallower spot.'], ['Water magnifies things', false, 'It’s the bending at the surface that does it.'], ['Light goes faster in water', false, 'It goes slower.']] }, practice: ['refract', 'photon'], tool: 'waves' },
		] },
		{ title: 'Electricity and atoms', lessons: [
			{ id: 'circuits', title: 'Electricity', about: 'Volts, amps and ohms', parts: [
				{ text: 'Think of water in a pipe. <b>Volts</b> are the pressure pushing it. <b>Amps</b> are how much flows. <b>Ohms</b> are how hard it is to get through. And it has to be a loop: with no way back, nothing flows.' },
				{ text: '<b>V = I × R</b> (I is amps), and <b>power = V × I</b>. Those two cover most of what you’ll ever need.' },
				{ explore: 'wiring', start: { volts: 12, one: 4, two: 8, how: '' } },
				{ list: ['<b>In a row (series):</b> the same amps go through each. Add the ohms.', '<b>Side by side (parallel):</b> each gets the full volts. Together they’re less than the smallest one.', '<b>Your house is wired side by side,</b> so one light can go out alone. Plug in too much, though, and the amps add up until the breaker trips.', '<b>Long wires waste power</b> as amps² × ohms. That’s why power lines use high volts and few amps.'] },
				{ text: '<b>It’s amps through your body that hurt you,</b> and volts that push them. Wet skin has much less resistance than dry. As little as 0.05 A across the chest can stop a heart.' },
			], check: { ask: 'A 1,500 W heater runs on 120 V. How many amps does it draw?', choices: [['12.5 A', true, 'Power / volts. On a 15 A breaker, there’s not much room for anything else.'], ['0.08 A', false, 'Upside down. Power / volts.'], ['180,000 A', false, 'Divide. Power is volts × amps.']] }, practice: ['ohm', 'resistors'], tool: 'circuit' },
			{ id: 'magnets', title: 'Magnets and generators', about: 'Where wall power comes from', parts: [
				{ text: 'Electricity and magnetism are two sides of one thing. <b>Moving charge makes a magnetic field</b>, which is how an electromagnet works. And <b>a changing magnetic field pushes charge</b>, which is how a generator works.' },
				{ explore: 'spinning', start: { turns: 1 } },
				{ text: 'The word that matters is <b>changing</b>. A magnet sitting still in a coil does nothing. Move it, and you get a voltage. Faster, stronger or more loops all give more.' },
				{ list: ['<b>A motor is a generator run backwards.</b> Put power in, and it turns.', '<b>Nearly all power stations</b> are something spinning a coil: steam, water or wind.', '<b>A transformer</b> is two coils with a changing field between them. Twice the loops, twice the volts, half the amps.', '<b>Electromagnetic surveys</b> do it to an orebody. A changing field from a loop makes currents swirl in anything that conducts.'] },
			], check: { ask: 'A strong magnet sits still inside a coil of wire. What voltage do you get?', choices: [['None', true, 'Only a changing field makes one.'], ['A steady one', false, 'It has to be moving, or changing.'], ['It depends how strong it is', false, 'Strength only matters once something moves.']] }, practice: ['transformer'], tool: 'circuit' },
			{ id: 'decay', title: 'Radioactivity', about: 'Clocks inside rocks', parts: [
				{ text: 'Some atoms are unstable, and break up all by themselves. Nobody can say when any one will go. But in any <b>half-life</b>, half of them will.' },
				{ explore: 'halving', start: { halves: 1, what: 'carbon' } },
				{ list: ['<b>Alpha:</b> a heavy lump of two protons and two neutrons. Paper stops it. It’s only a danger if you breathe it in or eat it.', '<b>Beta:</b> a fast electron. A few millimetres of metal stops it.', '<b>Gamma:</b> very short light. It takes centimetres of lead, or metres of water.'] },
				{ text: 'Heat, pressure and chemistry don’t change it. That makes it a clock: <b>measure how much is left, and you know how long it’s been</b>. Carbon-14 dates things up to about 50,000 years old. For rocks, uranium in zircon goes back billions.' },
				{ text: 'A short half-life means fierce but brief. A long one means weak but lasting. Uranium-238 takes 4.5 billion years to halve, so a lump of it is only mildly active.' },
				{ text: 'When atoms split or join, a little mass disappears and comes out as energy: <b>E = mc²</b>. One gram is worth as much as burning about 2,000 tonnes of gasoline.' },
			], check: { ask: 'A bone has a quarter of its carbon-14 left. How old is it?', choices: [['About 11,400 years', true, 'Two half-lives of 5,700 years.'], ['About 5,700 years', false, 'That would leave half.'], ['About 22,800 years', false, 'That’s four half-lives, which leaves a sixteenth.']] }, practice: ['halflife'], tool: 'decay' },
		] },
	];
	const LIST = PARTS.flatMap(({ lessons }) => lessons);
	return { PARTS, LIST, find: id => LIST.find(lesson => lesson.id === id) };
})();
