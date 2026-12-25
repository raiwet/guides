// The facts: materials, and failures. Nothing here touches the page.
const Things = (function () {
	// strong: MPa where it gives or breaks. stiff GPa. weight kg/m³. stretch: % before it breaks. swell: millionths of its length per °C
	const make = (id, name, strong, stiff, weight, stretch, swell, words) => ({ id, name, strong, stiff, weight, stretch, swell, words });
	const MATERIALS = [
		make('steel', 'Steel', 250, 200, 7850, 25, 12, 'Strong, stiff, cheap, and it bends before it breaks. It rusts, and goes soft in a fire.'),
		make('hard', 'High-strength steel', 700, 200, 7850, 14, 12, 'Nearly three times as strong as plain steel, but <b>no stiffer</b>. So it doesn’t help if the trouble is sagging.'),
		make('aluminum', 'Aluminum', 275, 69, 2700, 12, 23, 'A third the weight and a third the stiffness of steel. It doesn’t rust, but it does get tired.'),
		make('titanium', 'Titanium', 880, 114, 4430, 14, 9, 'As strong as good steel at just over half the weight. It’s expensive, and hard to work.'),
		make('wood', 'Wood, along the grain', 40, 11, 500, 1, 5, 'Very good for its weight. Much weaker across the grain, and it changes with damp.'),
		make('concrete', 'Concrete, squeezed', 30, 27, 2400, 0.3, 10, 'Good squeezed, and hopeless pulled: about a tenth as strong. That’s why there’s steel in it.'),
		make('plastic', 'Plastic pipe (PVC)', 50, 3, 1400, 40, 55, 'Light, cheap, and doesn’t rot. Soft in heat, brittle in deep cold.'),
		make('carbon', 'Carbon fibre', 1200, 135, 1600, 1.2, 1, 'Wonderful for its weight, along the fibres. It gives no warning when it goes.'),
	];
	const FAILURES = [
		{ id: 'quebec', name: 'Quebec Bridge', year: 1907, killed: 75, what: 'It fell while being built, and killed 75 workers. Many were Mohawk ironworkers from Kahnawà:ke.', why: 'It weighed more than the design allowed for. Bent plates were seen days before, and word came too late.', lesson: 'Redo the sums when the plan changes. Stop work when something’s bending.' },
		{ id: 'tacoma', name: 'Tacoma Narrows', year: 1940, killed: 0, what: 'A suspension bridge twisted itself apart in a 65 km/h wind, four months after it opened.', why: 'The deck was thin and solid-sided. The wind fed its twisting, a bit more with each swing.', lesson: 'Loads can change over time, and shape matters as much as strength.' },
		{ id: 'hyatt', name: 'Hyatt Regency', year: 1981, killed: 114, what: 'Two walkways fell on a crowded dance in a Kansas City hotel.', why: 'One long rod was swapped for two short ones, because it was easier to build. That doubled the load on one connection. Nobody redid the sum.', lesson: 'A small change on site can be a big change in the forces.' },
		{ id: 'challenger', name: 'Challenger', year: 1986, killed: 7, what: 'The space shuttle broke up 73 seconds after launch.', why: 'Rubber seals went stiff in the cold. Engineers had warned about it the night before, and were overruled.', lesson: 'Speak up, and make it easy for others to.' },
		{ id: 'mars', name: 'Mars Climate Orbiter', year: 1999, killed: 0, what: 'A spacecraft worth over $100 million was lost at Mars.', why: 'One team’s program used pounds, and another’s took them for newtons.', lesson: 'Always write the units.' },
		{ id: 'algo', name: 'Algo Centre Mall', year: 2012, killed: 2, what: 'A mall’s roof parking fell in, at Elliot Lake, Ontario.', why: 'It had leaked salty water for 30 years, and rust ate a connection. An engineer had called it sound weeks before.', lesson: 'Things age. Look, and be honest about what you see.' },
	];
	return { MATERIALS, FAILURES, material: id => MATERIALS.find(one => one.id === id) };
})();
