// The reference numbers: what rocks are like, what logs read in them, what each survey sees, and
// which surveys suit which target. Nothing here touches the page. The README says where they're from.
const Properties = (function () {
	// density g/cm³. magnetic: susceptibility, thousandths of an SI unit. resistivity ohm-metres. velocity km/s
	const rock = (id, name, density, magnetic, resistivity, velocity, note) => ({ id, name, density, magnetic, resistivity, velocity, note });
	const ROCKS = [
		rock('till', 'Till', [1.6, 2.2], [0, 5], [20, 1000], [0.5, 2.5], 'Boulders of anything can be in it, so readings jump around.'),
		rock('clay', 'Lake clay', [1.6, 2], [0, 1], [5, 50], [0.8, 1.8], 'It soaks up electrical signals. A thick layer can hide a conductor under it.'),
		rock('salt', 'Rock salt', [2.1, 2.2], [0, 0.01], [10000, 10000000], [4.5, 5.5], 'Light, fast, and it hardly conducts at all.'),
		rock('sandstone', 'Sandstone', [1.6, 2.6], [0, 20], [10, 10000], [2, 5.5], 'It depends on the holes, and what\u2019s in them.'),
		rock('shale', 'Shale', [1.8, 2.7], [0.01, 15], [5, 100], [2, 4.5], 'Clay makes it conduct.'),
		rock('limestone', 'Limestone', [1.9, 2.8], [0, 3], [100, 100000], [3, 6.5], 'Next to no magnetite.'),
		rock('dolomite', 'Dolomite', [2.4, 2.9], [0, 1], [100, 10000], [3.5, 7], 'A bit denser and faster than limestone.'),
		rock('granite', 'Granite', [2.5, 2.8], [0, 50], [1000, 1000000], [4.5, 6], 'Light for hard rock. Some hold magnetite, and some don\u2019t.'),
		rock('gneiss', 'Gneiss', [2.6, 3], [0.1, 25], [1000, 1000000], [4.5, 6.5], 'Its layers show up as stripes on a magnetic map.'),
		rock('graphite', 'Graphitic schist', [2.3, 2.8], [0.3, 3], [0.1, 50], [4, 6], 'The great pretender: it conducts like a sulphide, but it isn\u2019t dense.'),
		rock('basalt', 'Basalt', [2.7, 3.1], [0.2, 175], [100, 1000000], [4.7, 6.2], 'Altering it usually kills the magnetite.'),
		rock('gabbro', 'Gabbro', [2.8, 3.1], [1, 90], [1000, 1000000], [6, 7], 'Dense, and often magnetic.'),
		rock('peridotite', 'Peridotite', [2.8, 3.3], [90, 200], [1000, 100000], [6.5, 8], 'Turning to serpentine makes it lighter and more magnetic.'),
		rock('kimberlite', 'Kimberlite', [2.2, 2.8], [1, 80], [5, 500], [2, 5], 'Weathered tops turn to clay, which conducts.'),
		rock('ironformation', 'Iron formation', [3, 4], [500, 5000], [10, 10000], [5, 7], 'The strongest magnetic highs there are.'),
		rock('pyrite', 'Massive pyrite or zinc', [4, 4.9], [0, 10], [0.01, 100], [5, 8], 'Heavy, but not magnetic. Pure zinc sulphide doesn\u2019t conduct.'),
		rock('pyrrhotite', 'Massive pyrrhotite', [4, 4.7], [100, 3200], [0.001, 1], [4, 5], 'Heavy, magnetic, and conducts superbly.'),
	];
	const PROPERTIES = { density: ['Density', 'g/cm\u00b3'], magnetic: ['Magnetic susceptibility', '\u00d7 10\u207b\u00b3 SI'], resistivity: ['Resistivity', 'ohm-metres'], velocity: ['Velocity', 'km/s'] };

	// ── What logs read in pure minerals and common rocks ──
	// gamma API. density g/cm³ and neutron % on a limestone scale, as the tool reads them. sonic µs/m. pe barns per electron
	const LOGS = {
		sandstone: { name: 'Clean sandstone', gamma: 25, density: 2.65, neutron: -4, sonic: 182, pe: 1.8, colour: 'sand' },
		limestone: { name: 'Limestone', gamma: 20, density: 2.71, neutron: 0, sonic: 155, pe: 5.1, colour: 'lime' },
		dolomite: { name: 'Dolomite', gamma: 25, density: 2.87, neutron: 4, sonic: 144, pe: 3.14, colour: 'dolomite' },
		shale: { name: 'Shale', gamma: 110, density: 2.5, neutron: 33, sonic: 290, pe: 3, colour: 'shale' },
		anhydrite: { name: 'Anhydrite', gamma: 10, density: 2.98, neutron: -2, sonic: 164, pe: 5.1, colour: 'anhydrite' },
		halite: { name: 'Salt (halite)', gamma: 10, density: 2.03, neutron: -3, sonic: 220, pe: 4.7, colour: 'halite' },
		sylvite: { name: 'Potash (sylvite)', gamma: 500, density: 1.86, neutron: -3, sonic: 242, pe: 8.5, colour: 'sylvite' },
		carnallite: { name: 'Potash (carnallite)', gamma: 220, density: 1.57, neutron: 65, sonic: 256, pe: 4.1, colour: 'carnallite' },
		coal: { name: 'Coal', gamma: 40, density: 1.35, neutron: 55, sonic: 390, pe: 0.2, colour: 'coal' },
	};
	const WATER = { density: 1, sonic: 620 };  // fresh to salty mud: 1 to 1.1

	// ── The surveys ──
	const METHODS = {
		magnetics: { name: 'Magnetics', sees: 'magnetite and pyrrhotite', costs: 'Cheap, fast, and flown from a plane or drone.', good: 'Mapping rock types, faults and dykes under cover.', bad: 'Fences, pipelines, drill casing, and magnetic storms.', depth: Infinity },
		gravity: { name: 'Gravity', sees: 'heavy and light rock', costs: 'Slow on the ground: every station needs an exact height.', good: 'Dense ore, salt, buried valleys, and hidden granite.', bad: 'Hills, and overburden that changes thickness.', depth: Infinity },
		em: { name: 'Electromagnetics', sees: 'things that conduct', costs: 'Flown for big areas, then loops on the ground for detail.', good: 'Massive sulphides, and faults full of graphite.', bad: 'Graphite, clay, salty water and power lines all conduct too.', depth: 800 },
		ip: { name: 'IP and resistivity', sees: 'specks of sulphide, and clay', costs: 'Slow: a crew plants electrodes in the ground.', good: 'Spread-out sulphides that don\u2019t touch each other.', bad: 'Graphite and some clays charge up too. Frozen or bare ground makes poor contact.', depth: 400 },
		radiometrics: { name: 'Radiometrics', sees: 'potassium, uranium and thorium', costs: 'Comes nearly free with airborne magnetics.', good: 'Mapping soil and outcrop, and potassium alteration.', bad: 'Half a metre of anything hides it. So do snow and wet ground.', depth: 0.4 },
		seismic: { name: 'Seismic', sees: 'layers with different speed and density', costs: 'The most expensive by far.', good: 'Flat layers, to great depth: basins, potash, oil and gas.', bad: 'Steep, broken hard rock scatters it.', depth: Infinity },
	};
	// How well each survey suits a target: 3 best, 2 good, 1 helps, 0 not much. Leave out what's 0
	const target = (id, name, suits, why, deposit) => ({ id, name, suits, why, deposit });
	const TARGETS = [
		target('vms', 'Volcanic massive sulphide', { em: 3, gravity: 2, magnetics: 1, ip: 1 }, { em: 'A lens of solid sulphide conducts, unless it\u2019s nearly all zinc.', gravity: 'It\u2019s much denser than volcanics, and graphite isn\u2019t. So it sorts out EM targets.', magnetics: 'Maps the rock. Pyrrhotite or magnetite may light it up.', ip: 'Finds the stringer zone below.' }, 'vms'),
		target('nickel', 'Magmatic nickel-copper', { em: 3, magnetics: 2, gravity: 2 }, { em: 'Pyrrhotite is one of the best conductors in nature.', magnetics: 'Pyrrhotite is magnetic, and so is the ultramafic rock around it.', gravity: 'Dense ore, in dense rock.' }, 'magmaticnickel'),
		target('uranium', 'Unconformity uranium', { em: 3, ip: 2, magnetics: 2, seismic: 1, gravity: 1 }, { em: 'It can\u2019t see uranium. It sees the graphite fault that leads to it.', ip: 'Resistivity finds the clay-altered sandstone above.', magnetics: 'Maps the basement. The graphite sits in magnetic lows, in altered sediments.', seismic: 'Shows steps in the unconformity.', gravity: 'Low where quartz was dissolved away.' }, 'unconformity'),
		target('gold', 'Orogenic gold', { magnetics: 3, ip: 2, em: 1 }, { magnetics: 'Shows the faults, and lows where the fluid destroyed magnetite.', ip: 'Finds the pyrite beside the veins.', em: 'Traces shears and graphite. The gold itself doesn\u2019t show in anything.' }, 'orogenic'),
		target('porphyry', 'Porphyry copper', { ip: 3, magnetics: 2, radiometrics: 2, gravity: 1 }, { ip: 'Specks of sulphide are just what it\u2019s for. Expect a ring from the pyrite.', magnetics: 'A high in the middle where magnetite grew, and a low around it.', radiometrics: 'Potassium alteration, if it\u2019s at the surface.', gravity: 'A low over the light intrusion.' }, 'porphyry'),
		target('iocg', 'Iron oxide copper-gold', { gravity: 3, magnetics: 3, ip: 2, radiometrics: 1 }, { gravity: 'Hematite and magnetite are both heavy.', magnetics: 'Strong where it\u2019s magnetite, weak where it\u2019s hematite.', ip: 'Finds the copper sulphides.', radiometrics: 'Potassium and uranium, at the surface.' }, 'iocg'),
		target('kimberlite', 'Kimberlite', { magnetics: 3, em: 2, gravity: 2, seismic: 1 }, { magnetics: 'Round highs or lows. Fly the lines close together, or you\u2019ll miss them.', em: 'The clay-rich top conducts.', gravity: 'Usually lighter than hard rock around it.', seismic: 'Outlines wide craters in soft sediments.' }, 'kimberlite'),
		target('zinc', 'Zinc-lead in limestone', { gravity: 3, ip: 2 }, { gravity: 'About the only thing that sees zinc sulphide directly.', ip: 'Works if there\u2019s enough pyrite or galena with it.' }, 'mvt'),
		target('iron', 'Iron formation', { magnetics: 3, gravity: 3 }, { magnetics: 'You can\u2019t miss it.', gravity: 'Finds hematite ore, which isn\u2019t very magnetic.' }, 'ironformation'),
		target('pegmatite', 'Lithium pegmatite', { gravity: 1, magnetics: 1 }, { gravity: 'Lighter than basalt, if the dyke is thick.', magnetics: 'A quiet gap in magnetic rock. Mapping and soil samples do better.' }, 'pegmatite'),
		target('potash', 'Potash', { seismic: 3, gravity: 1 }, { seismic: 'Follows the salt, and finds collapses. Logs in wells do the rest.', gravity: 'Lows where the salt is thick.' }, 'potash'),
		target('valley', 'Buried valley, or groundwater', { em: 3, ip: 3, seismic: 2, gravity: 2 }, { em: 'Maps sand against clay from the air.', ip: 'Resistivity: sand is high, and clay is low.', seismic: 'Refraction finds the bedrock.', gravity: 'Thick, light fill makes a low.' }),
		target('fault', 'A fault under cover', { magnetics: 3, em: 2, seismic: 2, ip: 1 }, { magnetics: 'Look for a line where the stripes break, shift or go quiet.', em: 'Shows clay, water or graphite in it.', seismic: 'Shows steps in flat layers.', ip: 'Broken, wet rock has low resistivity.' }),
	];
	// Rough limits, in metres of cover
	function suited(id, cover, isClay) {
		const { suits, why } = TARGETS.find(one => one.id === id);
		return Object.entries(suits).map(([method, score]) => {
			const { depth } = METHODS[method], notes = [];
			let now = score;
			if (cover > depth) { now = 0; notes.push(method === 'radiometrics' ? 'The cover hides it completely.' : `${cover} m is probably too deep for it.`); }
			else if (cover > depth / 2) { now -= 1; notes.push('It\u2019s getting deep for it.'); }
			if (isClay && method === 'em' && now > 0) { now -= 1; notes.push('Clay on top soaks up the signal. Use late times, or a slower transmitter.'); }
			if (isClay && method === 'ip' && now > 0) { now -= 1; notes.push('Clay on top steals the current.'); }
			if (cover > 150 && ['magnetics', 'gravity'].includes(method) && now > 0) { now -= cover > 400 ? 1 : 0.5; notes.push('It still works, but everything looks smoother and weaker.'); }
			return { method, score: Math.max(0, now), why: why[method], notes };
		}).sort((a, b) => b.score - a.score);
	}
	return { ROCKS, PROPERTIES, LOGS, WATER, METHODS, TARGETS, suited, rockOf: id => ROCKS.find(one => one.id === id) };
})();
