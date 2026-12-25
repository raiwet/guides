// What the Geophysics Guide looks up, beside properties.js: arrays, filters, airborne systems, materials for radar, logging tools,
// Saskatchewan's surveys, checks, and the glossary. Nothing here touches the page. Where it comes from is in about/geophysics.md
const Facts = (function () {
	const ARRAYS = [
		{ id: 'wenner', name: 'Wenner', layout: 'A M N B, evenly spaced', good: 'a strong signal, and flat layers', weak: 'poor at steep boundaries, and slow for depth', at: [[-1.5, 'A'], [-0.5, 'M'], [0.5, 'N'], [1.5, 'B']] },
		{ id: 'schlumberger', name: 'Schlumberger', layout: 'A and B far out, with M and N close together in the middle', good: 'soundings of flat layers', weak: 'weaker signal as it widens', at: [[-2.5, 'A'], [-0.5, 'M'], [0.5, 'N'], [2.5, 'B']] },
		{ id: 'dipole', name: 'Dipole-dipole', layout: 'a current pair, then a potential pair, moved apart', good: 'steep boundaries and narrow bodies, with little coupling in IP', weak: 'the signal drops very quickly as they separate', at: [[-2.5, 'A'], [-1.5, 'B'], [0.5, 'M'], [1.5, 'N']] },
		{ id: 'poledipole', name: 'Pole-dipole', layout: 'one current electrode far away, and a potential pair moved outward', good: 'more depth for the same line, so it’s common in IP', weak: 'lopsided anomalies: read it both ways along the line', at: [[-2, 'A'], [0.5, 'M'], [1.5, 'N']] },
		{ id: 'polepole', name: 'Pole-pole', layout: 'one current and one potential electrode far away', good: 'the greatest depth for its length', weak: 'the poorest detail, and noisy', at: [[-1, 'A'], [1, 'M']] },
	];

	const FILTERS = [
		{ name: 'Reduction to the pole', does: 'recalculates the map as if the field pointed straight down', use: 'puts highs over their sources', watch: 'fails near the equator, and where rock has strong remanence' },
		{ name: 'First vertical derivative', does: 'measures how fast the field changes with height', use: 'sharpens shallow edges and separates close bodies', watch: 'raises noise and line-to-line errors' },
		{ name: 'Tilt derivative', does: 'divides the vertical gradient by the horizontal one, as an angle', use: 'shows weak and strong structures equally', watch: 'loses all sense of amplitude' },
		{ name: 'Analytic signal', does: 'combines the gradients in all three directions', use: 'peaks near edges, whatever the direction of magnetization', watch: 'broadens with depth, so close bodies merge' },
		{ name: 'Upward continuation', does: 'recalculates the map as if flown higher', use: 'removes shallow detail to show deep sources', watch: 'removes your target too, if it’s shallow' },
		{ name: 'Regional removal', does: 'subtracts a smooth background', use: 'isolates local anomalies', watch: 'the choice of background decides what’s left' },
	];

	// Structural index for magnetics. Gravity's is one less
	const INDEXES = [
		{ name: 'Sphere', magnetic: 3, like: 'a compact plug or pod' }, { name: 'Vertical pipe', magnetic: 2, like: 'a kimberlite, or drill casing' }, { name: 'Horizontal cylinder', magnetic: 2, like: 'a pipeline, or a long pod' }, { name: 'Thin dyke or sill', magnetic: 1, like: 'a diabase dyke' }, { name: 'Contact', magnetic: 0, like: 'the edge of a thick intrusion, or a deep fault' },
	];

	const EM = [
		{ name: 'Helicopter time-domain', examples: 'VTEM, HeliTEM, SkyTEM', source: 'a loop hung under a helicopter, switched off sharply', reach: 'often 300 to 600 m for a good conductor', use: 'massive sulphide and graphite over medium depths' },
		{ name: 'Helicopter frequency-domain', examples: 'RESOLVE', source: 'small coils in a towed bird, at several fixed frequencies', reach: 'about 100 m', use: 'shallow mapping: aquifers, clay, permafrost' },
		{ name: 'Natural-source airborne', examples: 'ZTEM, MobileMT', source: 'distant lightning, so there’s no transmitter', reach: '1 to 2 km', use: 'broad resistivity structure under deep cover' },
		{ name: 'Fixed loop on the ground', examples: 'UTEM, PEM, EM37', source: 'one large loop, with readings along lines', reach: 'several hundred metres', use: 'long, steep conductors with a known strike' },
		{ name: 'Moving loop on the ground', examples: 'stepwise moving loop', source: 'a loop that moves with the receiver', reach: '600 m or more, with a large loop', use: 'finding and separating deep conductors, as in the Athabasca' },
		{ name: 'Borehole', examples: 'three-component probes', source: 'a loop on surface, with the receiver down the hole', reach: '100 to 200 m around the hole', use: 'conductors a hole missed' },
		{ name: 'Audio-magnetotellurics', examples: 'AMT', source: 'natural fields, read at stations', reach: '1 to 2 km', use: 'basement conductors and faults at depth' },
	];

	// Relative permittivity, and how far radar usually gets
	const RADAR = [
		{ name: 'Air', permittivity: 1, reach: 'no loss' }, { name: 'Ice', permittivity: 3.2, reach: 'hundreds of metres or more' }, { name: 'Dry sand', permittivity: 4, reach: '10 to 30 m' }, { name: 'Granite', permittivity: 5.5, reach: '10 to 30 m, or more if unbroken' }, { name: 'Dry salt', permittivity: 5.5, reach: 'tens of metres' }, { name: 'Limestone', permittivity: 7, reach: '5 to 15 m' }, { name: 'Till', permittivity: 12, reach: '1 to 8 m, less with clay' }, { name: 'Wet clay', permittivity: 20, reach: 'under 2 m' }, { name: 'Wet sand', permittivity: 25, reach: '5 to 15 m' }, { name: 'Fresh water', permittivity: 80, reach: '5 to 20 m' },
	];

	const LOGGING = [
		{ name: 'Gamma ray', measures: 'natural radioactivity', tells: 'shale against clean rock, and depth matching between runs', fooled: 'radioactive sand, potash, and heavy potassium mud' },
		{ name: 'Spectral gamma', measures: 'potassium, uranium and thorium separately', tells: 'clay type, organic shale, and alteration', fooled: 'uranium carried in by water' },
		{ name: 'Bulk density', measures: 'gamma rays scattered by electrons', tells: 'porosity, when the rock is known', fooled: 'washouts, because the pad loses contact' },
		{ name: 'Photoelectric factor', measures: 'low-energy gamma absorption', tells: 'the mineral, almost regardless of porosity', fooled: 'barite in the mud' },
		{ name: 'Neutron', measures: 'hydrogen', tells: 'porosity, and gas when paired with density', fooled: 'clay-bound water, gypsum and carnallite' },
		{ name: 'Sonic', measures: 'travel time along the wall', tells: 'porosity, rock strength, and the tie to seismic', fooled: 'gas, fractures, and large holes, which cause cycle skips' },
		{ name: 'Deep resistivity', measures: 'resistivity past the invaded zone', tells: 'the fluid in the pores', fooled: 'thin beds, and shale nearby' },
		{ name: 'Spontaneous potential', measures: 'natural voltage in the hole', tells: 'permeable beds, and water salinity', fooled: 'mud as salty as the formation, and oil-based mud' },
		{ name: 'Caliper', measures: 'hole diameter', tells: 'washouts, mud cake, and which other logs to trust', fooled: 'oval holes, if it has only one arm' },
		{ name: 'Nuclear magnetic resonance', measures: 'hydrogen in pore fluid, sorted by pore size', tells: 'porosity without knowing the rock, and movable fluid', fooled: 'magnetic minerals, and heavy oil' },
		{ name: 'Image log', measures: 'resistivity or echo around the whole wall', tells: 'dip of beds, fractures, faults and stress direction', fooled: 'rough holes, and poor orientation' },
	];
	// What's run in a mineral hole, which is narrower than a well
	const MINERAL = [
		{ name: 'Gamma probe', use: 'uranium grade as eU₃O₈, and rock type' }, { name: 'Magnetic susceptibility', use: 'magnetite, alteration, and the numbers for modelling' }, { name: 'Conductivity', use: 'whether a conductor was really hit' }, { name: 'Acoustic or optical televiewer', use: 'oriented fractures, veins and bedding, without oriented core' }, { name: 'Borehole EM', use: 'conductors off to the side' }, { name: 'Density and sonic', use: 'tonnage, and planning seismic' }, { name: 'Fluid temperature and flow', use: 'where water enters the hole' }, { name: 'Gyro', use: 'where the hole went, unaffected by magnetic rock' },
	];

	// How geophysics is used around the province
	const SASK = [
		{ name: 'Athabasca Basin', target: 'unconformity uranium', surveys: 'airborne magnetics and EM, then moving-loop EM on the ground, resistivity, and drilling with gamma probes', see: 'graphitic faults in the basement, and altered sandstone above them', limit: 'EM finds the conductor, not the uranium' },
		{ name: 'Flin Flon and Hanson Lake', target: 'copper-zinc massive sulphide', surveys: 'airborne EM and magnetics, borehole EM, and 3D seismic at the camp', see: 'conductive lenses, some under flat limestone', limit: 'graphitic argillite gives the same response' },
		{ name: 'La Ronge and Glennie', target: 'orogenic gold', surveys: 'detailed magnetics, then IP', see: 'shear zones and altered, demagnetized rock', limit: 'gold itself has no geophysical response' },
		{ name: 'Fort à la Corne', target: 'kimberlite', surveys: 'magnetics, gravity and seismic', see: 'magnetic highs under about 100 m of till', limit: 'a response shows the body, not its diamonds' },
		{ name: 'Potash belt', target: 'potash and hazards to mining', surveys: '3D seismic from surface, with radar, EM and seismic underground', see: 'missing salt and collapses', limit: 'thin barren zones in the ore are below seismic resolution' },
		{ name: 'Southwest', target: 'helium', surveys: 'magnetics, gravity and seismic', see: 'buried hills of basement, and faults above them', limit: 'only a gas sample shows what’s in the trap' },
		{ name: 'Southeast', target: 'oil, and lithium brine', surveys: 'seismic, and well logs', see: 'porous beds, and salt edges that make traps', limit: 'logs don’t measure lithium' },
		{ name: 'Buried valleys', target: 'groundwater', surveys: 'airborne and ground EM, resistivity, and seismic refraction', see: 'sand and gravel channels cut into shale', limit: 'clay-rich till hides sand beneath it' },
	];

	const CHECKS = [
		['Before', ['The target’s properties are measured, or estimated from a table', 'A forward model shows the target would be seen at that depth and spacing', 'Lines cross the strike, and at least two cross the target', 'Older surveys on the same ground have been found', 'Permits, landowners, power lines and flight limits are checked', 'The contract says what’s delivered: raw data, processed data, grids and report']],
		['During', ['A base station or repeat line is recorded every day', 'Test lines are repeated, and the noise is within the specification', 'Data are checked daily, while the crew can still redo a line', 'Coordinates have a stated datum and zone']],
		['After', ['Raw and processed data are both saved, with the units and columns explained', 'Each anomaly has a priority, a reason, and a test', 'Models were compared with drill holes and outcrop', 'The report says what else could explain each anomaly', 'Assessment credit has been filed']],
	];

	// ── Glossary ─────────────────────────────────
	const GROUPS = ['General', 'Gravity', 'Magnetics', 'Electrical and IP', 'Electromagnetics', 'Radiometrics', 'Seismic', 'Well logs'];
	const words = (group, list) => list.map(([name, means, note]) => ({ name, group: GROUPS[group], means, note }));
	const TERMS = [
		...words(0, [
			['Anomaly', 'A reading that departs from the expected background', 'Its size depends on the background you chose.'], ['Contrast', 'The difference in a physical property between a target and its surroundings', 'Without one, no survey will help.'], ['Forward model', 'A calculation of what a known body would produce', 'Run one before a survey, to see if the target would show.'], ['Inversion', 'A search for a model of the ground that reproduces the data', 'Many models fit, so the software’s assumptions choose among them.'], ['Non-uniqueness', 'More than one arrangement of rock giving the same data', 'It’s built into gravity and magnetics, not a fault of the instrument.'],
			['Aliasing', 'False patterns caused by sampling too coarsely', 'Beads along flight lines are the usual sign.'], ['Gridding', 'Estimating values between lines to make a map', 'Any detail finer than the line spacing is invented.'], ['Tie line', 'A line flown across the others to match them', 'Usually about ten times the line spacing apart.'], ['Levelling', 'Adjusting lines so they agree where they cross', 'Poor levelling leaves stripes along the flight direction.'], ['Signal-to-noise ratio', 'How large the response is beside random variation', 'Repeating a reading four times doubles it.'],
			['Potential field', 'A field, such as gravity or magnetics, that fades smoothly with distance', 'That’s why deep sources always look smooth.'], ['Prior', 'What’s assumed before fitting data', 'Drill holes make the best ones.'],
		]),
		...words(1, [
			['Milligal', 'The usual unit of gravity: about a millionth of the Earth’s pull', 'Written mGal. Airborne work may use E for gradients.'], ['Free-air correction', 'Adjusts for height alone: 0.3086 mGal a metre', 'It ignores the rock between the station and the datum.'], ['Bouguer correction', 'Removes the pull of a flat slab of rock below the station', 'It depends on the density you choose, usually 2.67.'], ['Terrain correction', 'Adjusts for hills and valleys near the station', 'It’s always added, because both of them reduce the reading.'], ['Residual', 'What remains after a smooth regional trend is removed', 'Local sources are interpreted from this.'], ['Excess mass', 'How much heavier a body is than the rock it replaced', 'The one quantity gravity gives without assuming a shape.'], ['Gradiometry', 'Measuring how gravity changes over a short distance', 'Sharper than gravity for shallow sources, and works from aircraft.'], ['Isostasy', 'The crust floating at a height set by its thickness and density', 'It explains large lows over mountains.'],
		]),
		...words(2, [
			['Nanotesla', 'The unit of magnetic field used in exploration', 'The Earth’s field is about 57,000 nT in Saskatchewan.'], ['Susceptibility', 'How strongly a rock is magnetized by the Earth’s field', 'Mostly a measure of magnetite.'], ['Remanence', 'Magnetization a rock kept from the past', 'It can point any way, so it can turn a high into a low.'], ['Koenigsberger ratio', 'Remanent magnetization divided by induced', 'Above 1, remanence controls the anomaly.'], ['Inclination', 'The angle of the field below horizontal', 'About 74 to 79 degrees in Saskatchewan.'], ['Diurnal variation', 'Daily change in the field caused by the Sun', 'A base station records it so it can be removed.'], ['Curie temperature', 'Where magnetite stops being magnetic: about 580 °C', 'It sets the bottom of magnetic crust.'], ['Structural index', 'How quickly an anomaly fades with distance, for a given shape', 'Choosing it wrongly shifts every Euler depth.'], ['Total magnetic intensity', 'The strength of the whole field at a point', 'What nearly every airborne survey records.'],
		]),
		...words(3, [
			['Apparent resistivity', 'The resistivity uniform ground would need to give the same reading', 'It isn’t the resistivity at any one place.'], ['Geometric factor', 'The number that turns voltage over current into resistivity for an array', 'It depends only on where the electrodes are.'], ['Pseudosection', 'A plot of apparent resistivity by position and separation', 'It looks like a cross-section, and isn’t one.'], ['Chargeability', 'How much voltage lingers after the current stops', 'In mV/V or milliseconds. Compare only surveys with the same timing.'], ['Induced polarization', 'Storage of charge at mineral grains and clay surfaces', 'Usually shortened to IP.'], ['Metal factor', 'Polarization divided by resistivity', 'It exaggerates conductive ground, so use it with care.'], ['Self-potential', 'Natural voltage in the ground', 'Sulphide and graphite can give lows of hundreds of millivolts.'], ['Mise-à-la-masse', 'Putting current straight into a conductor to map its extent', 'French for “excitation of the mass”.'], ['Depth of investigation', 'The depth beyond which the data say little', 'Colours below it on a section come from the software.'],
		]),
		...words(4, [
			['Skin depth', 'The depth where a signal falls to 37% of its surface strength', 'Greater for low frequencies and resistive ground.'], ['Conductance', 'Conductivity multiplied by thickness, in siemens', 'EM usually gives this, not conductivity by itself.'], ['Time constant', 'How long a conductor’s response takes to fall to 37%', 'Long for large, very conductive bodies.'], ['Time gate', 'A short window in which a decaying signal is measured', 'Also called a channel. Late gates see deeper and better conductors.'], ['Off-time', 'The period when the transmitter is switched off', 'The receiver can hear the ground without the transmitter.'], ['Plate model', 'A thin rectangle used to match a conductor’s response', 'It gives a depth, dip, size and conductance to drill.'], ['Overburden response', 'Signal from conductive cover', 'Strong at early times, and it can delay deeper signals.'], ['Coupling', 'How well the transmitted field cuts through a conductor', 'A loop in line with a plate can miss it completely.'], ['Magnetotellurics', 'Using natural electric and magnetic fields to find resistivity at depth', 'MT for deep crust. AMT, at audio frequencies, for exploration.'], ['Permittivity', 'How a material slows radio waves', 'Water’s is 80, so moisture controls radar.'],
		]),
		...words(5, [
			['Equivalent uranium', 'Uranium estimated from the gamma rays of its decay products', 'Written eU. It assumes they’ve stayed together.'], ['Disequilibrium', 'Uranium and its decay products having been separated', 'Water often does it, so a gamma grade can be wrong either way.'], ['Dead time', 'A short period after each count when a detector can’t record another', 'It makes rich ore read too low.'], ['Stripping', 'Removing counts that belong to another element', 'Thorium adds counts to the uranium and potassium windows.'], ['Ternary map', 'One image with potassium, thorium and uranium as three colours', 'White is high in all three, and black is low.'], ['Footprint', 'The area on the ground that most of the signal comes from', 'It grows with flying height.'], ['Radon', 'A radioactive gas from uranium', 'It gathers in still air and adds false uranium.'],
		]),
		...words(6, [
			['P-wave', 'A compressional wave, the fastest kind', 'It travels through fluids as well.'], ['S-wave', 'A shear wave, slower than P', 'It can’t travel through fluid, so it’s hardly affected by gas.'], ['Acoustic impedance', 'Density multiplied by velocity', 'Reflections come from changes in it.'], ['Reflection coefficient', 'The share of amplitude reflected at a boundary', 'Often under 0.1. It’s negative when impedance falls.'], ['Two-way time', 'Time down to a reflector and back', 'Halve it before multiplying by velocity.'], ['Normal moveout', 'Later arrivals at receivers farther from the shot', 'Correcting it also reveals the velocity.'], ['Stack', 'Adding traces that share a midpoint', 'It strengthens reflections and cancels noise.'], ['Migration', 'Moving dipping reflections back to where they came from', 'It also collapses diffractions.'], ['Multiple', 'Energy that has reflected more than once', 'It shows as a deeper copy of a strong layer.'], ['Fresnel zone', 'The area of a reflector that contributes to one reflection', 'Before migration, features smaller than this blur.'], ['Head wave', 'A wave that travels along a faster layer and returns', 'The basis of refraction surveys.'], ['Synthetic seismogram', 'A trace calculated from sonic and density logs', 'It ties seismic time to real rock.'], ['Vertical seismic profile', 'Recording in a well from a source on surface', 'Also VSP. It gives true velocity.'], ['Bright spot', 'An unusually strong reflection, sometimes from gas', 'Coal and thin limestone make them too.'],
		]),
		...words(7, [
			['Invasion', 'Mud filtrate pushing into permeable rock', 'It’s why there are shallow and deep resistivity curves.'], ['Mud cake', 'A skin of solids left on permeable beds', 'A caliper smaller than the bit shows it.'], ['Matrix', 'The solid part of the rock, without pores', 'Porosity calculations need its density or travel time.'], ['Porosity', 'The share of a rock’s volume that’s pore space', 'Written φ. Not all of it is connected.'], ['Water saturation', 'The share of pore space filled with water', 'The rest is oil or gas.'], ['Archie’s equation', 'The relation between resistivity, porosity and water saturation', 'For clean rock only.'], ['Net pay', 'Thickness that passes cut-offs for porosity, shale and saturation', 'Change a cut-off, and it changes.'], ['Crossover', 'Density porosity reading higher than neutron porosity', 'A large one, in clean rock, suggests gas.'], ['API unit', 'The unit of the gamma log', 'Typical shale is near 100.'], ['Vertical resolution', 'The thinnest bed a tool can measure properly', 'From centimetres for images to a metre or more for deep resistivity.'], ['Repeat section', 'A short interval logged twice', 'It shows whether the tool is working.'], ['LAS file', 'The standard text format for logs', 'The header gives the units, depths and missing-data code.'],
		]),
	];
	return { ARRAYS, FILTERS, INDEXES, EM, RADAR, LOGGING, MINERAL, SASK, CHECKS, GROUPS, TERMS };
})();
