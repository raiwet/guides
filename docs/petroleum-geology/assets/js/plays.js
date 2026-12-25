// The facts: traps, what logs read, where Saskatchewan's oil is, and what has to be filed. Nothing here touches the page.
const Plays = (function () {
	const TRAPS = {
		fold: ['Arch', 'an arch (anticline)', 'Beds bent into an arch. Oil floats to the top of it. <b>The oldest and simplest idea</b>, and most of the world’s giant fields.'],
		fault: ['Fault', 'a fault', 'A break has slid shale up against the end of the sand. It works only if the break itself doesn’t leak.'],
		pinch: ['Pinch-out', 'a pinch-out', 'The sand thins to nothing as you go up. There’s no bend at all, so seismic can miss it. The <b>Viking</b> has traps like this.'],
		reef: ['Reef', 'a reef', 'An old reef full of holes, buried in shale. <b>Leduc No. 1</b>, which started Alberta’s oil boom in 1947, hit one.'],
		gap: ['Unconformity', 'an unconformity', 'Tilted beds were worn off flat, then covered by something tight. This is how the oil at <b>Weyburn, Steelman and Midale</b> is held, under the Watrous red beds.'],
		salt: ['Salt', 'a salt dome', 'Salt is light and soft, so it pushes up and drags the beds with it. Oil collects against its sides. Common in the Gulf of Mexico.'],
	};

	// What logs read. neutron % on a limestone scale
	const LOGS = {
		shale: { name: 'Shale', rock: 'mud', gamma: 115, resist: 4, density: 2.5, neutron: 32, thick: 12, why: '<b>High gamma.</b> Clay holds potassium and thorium. The neutron reads high because clay has water in it, and it isn’t a reservoir.' },
		wet: { name: 'Sand, water', rock: 'sand', gamma: 30, resist: 0.8, density: 2.32, neutron: 16, thick: 11, why: 'Low gamma, so it’s clean. <b>Low resistivity</b>, because salty water conducts.' },
		oil: { name: 'Sand, oil', rock: 'sand', gamma: 30, resist: 40, density: 2.31, neutron: 15, thick: 9, why: 'The same sand, but <b>resistivity jumps</b>. Oil doesn’t conduct. Nothing else changes much.' },
		gas: { name: 'Sand, gas', rock: 'sand', gamma: 30, resist: 60, density: 2.15, neutron: 7, thick: 8, why: 'High resistivity, and the density and neutron <b>swing far apart</b>. Gas is light, and has little hydrogen for the neutron to see.' },
		tight: { name: 'Tight limestone', rock: 'lime', gamma: 15, resist: 700, density: 2.7, neutron: 1, thick: 10, why: 'Very high resistivity, but <b>no holes</b>: density 2.70 is solid limestone. High resistivity alone isn’t oil.' },
	};

	const HOME = { year: 2025, made: 25.2, heavy: 51.6, wells: 1119 };  // million m³, %, oil and gas wells drilled
	// Saskatchewan's oil, by where it is
	const FIELDS = [
		{ id: 'heavy', name: 'Lloydminster', rock: 'Mannville sands', where: 'West, near Alberta', oil: 'Heavy, about 11 to 18° API', trap: 'River and shore sands', how: 'Cold, with its sand, or with steam. Lately, wells with many legs', note: 'Shallow, soft sand, and oil as thick as molasses. It’s over half of what the province makes.' },
		{ id: 'viking', name: 'Kindersley', rock: 'Viking sand', where: 'West', oil: 'Light, about 36° API', trap: 'Thin sands that pinch out', how: 'Short horizontals, fracked', note: 'Shallow, at about 700 m, so wells are quick and cheap. A rig can drill one in a day or two.' },
		{ id: 'shaunavon', name: 'Swift Current', rock: 'Shaunavon limestone and sand', where: 'Southwest', oil: 'Medium, about 22 to 25° API', trap: 'Changes in the rock', how: 'Water floods and horizontals', note: 'Jurassic. The lower part is tight, and only took off once wells went sideways.' },
		{ id: 'madison', name: 'Weyburn and Midale', rock: 'Midale and Frobisher beds, Mississippian', where: 'Southeast', oil: 'Medium to light, about 25 to 35° API', trap: 'Worn-off beds under the Watrous', how: 'Water, then carbon dioxide since 2000', note: 'Limestone and dolomite with anhydrite. Weyburn has stored tens of millions of tonnes of carbon dioxide while pushing out more oil.' },
		{ id: 'bakken', name: 'Bakken and Torquay', rock: 'Bakken and Three Forks (Torquay)', where: 'Southeast, near Estevan', oil: 'Light, about 40° API', trap: 'The rock is so tight that the oil can’t leave', how: 'Long horizontals, fracked in many stages', note: 'The middle Bakken is only a few metres thick. Staying in it is the whole job.' },
	];

	// What the province wants filed. Directive PNG013, June 2026, looked up December 2026
	const FILING = [
		['Cuttings, straight and slanted wells', 'Every 5 m'],
		['Cuttings, horizontals, down to kick-off', 'Every 5 to 10 m, from the Second White Specks'],
		['Cuttings, horizontals, the build', 'Every 5 to 10 m'],
		['Cuttings, horizontals, the lateral', 'Every 5 to 20 m'],
		['How many sets', 'Two, in small vials, to the lab in Regina'],
		['When cuttings, tops and logs are due', '30 days after drilling ends'],
		['When core data is due', '10 days after drilling ends'],
		['When the core itself is due', '30 days, or 90 if it’s being analyzed with permission'],
	];
	return { TRAPS, LOGS, HOME, FIELDS, FILING };
})();
