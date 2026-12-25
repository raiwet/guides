// The planets, moons, craters, showers, eclipses, meteorites, starlight and words, with their numbers. Nothing here touches the page.
//   WORLDS     mass in 10^24 kg, radius in km, day in hours (sunrise to sunrise), year in days, far in astronomical units, temp in °C
//   LINES      where each element's light falls, in nanometres
//   CRATERS    Saskatchewan's
//   SHOWERS    each year's shooting stars, by the evening they're best
//   ECLIPSES   the ones Regina can see from 2027 to 2045, worked out with PyEphem. Times are Saskatchewan's
//   STONES     kinds of meteorite. share is out of 100 that are seen to fall
//   TERMS      { id, name, means, note, group }
const Worlds = (function () {
	const WORLDS = [
		{ id: 'mercury', name: 'Mercury', kind: 'planet', mass: 0.330, radius: 2440, day: 4222.6, year: 87.97, far: 0.387, tilt: 0.03, temp: '−180 to 430', moons: 'None', air: 'Almost none', known: 'One day here lasts two of its years. It’s nearly all iron core, and has ice in craters that never see the Sun', size: 'A bit bigger than our Moon' },
		{ id: 'venus', name: 'Venus', kind: 'planet', mass: 4.867, radius: 6052, day: 2802, year: 224.7, far: 0.723, tilt: 177.4, temp: '465', moons: 'None', air: 'Thick carbon dioxide, 92 times our pressure', known: 'The hottest planet, day and night. It spins backward, and its clouds are acid', size: 'Nearly Earth’s twin' },
		{ id: 'earth', name: 'Earth', kind: 'planet', mass: 5.972, radius: 6371, day: 24, year: 365.25, far: 1, tilt: 23.4, temp: '−89 to 57', moons: '1', air: 'Nitrogen and oxygen', known: 'The only one known to have seas on top, plates that move, and anyone to ask', size: 'The biggest of the rocky ones' },
		{ id: 'moon', name: 'The Moon', kind: 'moon', mass: 0.0735, radius: 1737, day: 708.7, year: 365.25, far: 1, tilt: 1.5, temp: '−173 to 127', moons: 'None', air: 'None', known: 'Always shows us one face. Its dark patches are basalt, and its bright parts are anorthosite', size: 'About as wide as Australia' },
		{ id: 'mars', name: 'Mars', kind: 'planet', mass: 0.642, radius: 3390, day: 24.66, year: 687, far: 1.524, tilt: 25.2, temp: '−125 to 20', moons: '2', air: 'Thin carbon dioxide, under 1% of our pressure', known: 'Had rivers and lakes over 3 billion years ago. It has the tallest volcano known, 22 km high', size: 'Half as wide as Earth' },
		{ id: 'ceres', name: 'Ceres', kind: 'dwarf planet', mass: 0.00094, radius: 470, day: 9.07, year: 1682, far: 2.77, tilt: 4, temp: '−105', moons: 'None', air: 'Almost none', known: 'The biggest thing in the asteroid belt. Its bright spots are salt, from brine that leaked out', size: 'About as wide as Alberta and half of Saskatchewan' },
		{ id: 'jupiter', name: 'Jupiter', kind: 'planet', mass: 1898, radius: 69911, day: 9.93, year: 4333, far: 5.203, tilt: 3.1, temp: '−110', moons: 'Over 100', air: 'Hydrogen and helium, all the way down', known: 'More than twice as heavy as all the other planets together. The Great Red Spot is a storm wider than Earth', size: '11 times as wide as Earth' },
		{ id: 'europa', name: 'Europa', kind: 'moon', mass: 0.048, radius: 1561, day: 85.2, year: 4333, far: 5.203, tilt: 0.1, temp: '−160', moons: 'None', air: 'Almost none', known: 'A cracked shell of ice, over a sea with more water than all of ours. A probe gets there in 2030', size: 'A bit smaller than our Moon' },
		{ id: 'saturn', name: 'Saturn', kind: 'planet', mass: 568.3, radius: 58232, day: 10.66, year: 10759, far: 9.537, tilt: 26.7, temp: '−140', moons: 'Over 280', air: 'Hydrogen and helium', known: 'Its rings are ice, up to 280,000 km across and often just 10 m thick. It’s less dense than water', size: '9 times as wide as Earth' },
		{ id: 'titan', name: 'Titan', kind: 'moon', mass: 0.1345, radius: 2575, day: 382.7, year: 10759, far: 9.537, tilt: 0.3, temp: '−179', moons: 'None', air: 'Nitrogen, thicker than ours', known: 'It rains methane. There are rivers and lakes of it, over ground of hard ice', size: 'Bigger than Mercury' },
		{ id: 'uranus', name: 'Uranus', kind: 'planet', mass: 86.81, radius: 25362, day: 17.24, year: 30687, far: 19.19, tilt: 97.8, temp: '−195', moons: 'Nearly 30', air: 'Hydrogen, helium and methane', known: 'It rolls around the Sun on its side. Each pole gets 42 years of light, then 42 of dark', size: '4 times as wide as Earth' },
		{ id: 'neptune', name: 'Neptune', kind: 'planet', mass: 102.4, radius: 24622, day: 16.11, year: 60190, far: 30.07, tilt: 28.3, temp: '−200', moons: '16', air: 'Hydrogen, helium and methane', known: 'Found with a pencil: it was predicted from Uranus’s wobble, in 1846. It has the fastest winds, near 2,000 km/h', size: '4 times as wide as Earth' },
		{ id: 'pluto', name: 'Pluto', kind: 'dwarf planet', mass: 0.01303, radius: 1188, day: 153.3, year: 90560, far: 39.48, tilt: 122.5, temp: '−230', moons: '5', air: 'A wisp of nitrogen', known: 'A heart-shaped plain of frozen nitrogen, that’s still turning over. It’s been a dwarf planet since 2006', size: 'Two-thirds as wide as our Moon' },
	];

	const LINES = {
		hydrogen: { name: 'Hydrogen', at: [410.2, 434.0, 486.1, 656.3], note: 'Nearly every star shows it. The one at 656 nm paints the pink in photos of nebulas.' },
		helium: { name: 'Helium', at: [447.1, 471.3, 492.2, 501.6, 587.6, 667.8], note: 'Found in the Sun in 1868, before anyone found it on Earth. It’s named for Helios, the Sun.' },
		sodium: { name: 'Sodium', at: [589.0, 589.6], note: 'Two lines so close that they look like one. It’s the glow of old street lights.' },
		calcium: { name: 'Calcium', at: [393.4, 396.8, 422.7], note: 'The strongest lines in sunlight. Our eyes barely see that far.' },
		iron: { name: 'Iron', at: [430.8, 438.4, 495.8, 527.0, 532.8, 537.1], note: 'It has thousands. These are a few of the strong ones.' },
		magnesium: { name: 'Magnesium', at: [448.1, 516.7, 517.3, 518.4], note: 'Three close together. They’re strong in stars like the Sun.' },
	};

	const CRATERS = [
		{ id: 'carswell', name: 'Carswell', wide: '39 km, or more', age: 'About 481 million years', where: 'In the Athabasca Basin, near Cluff Lake', see: 'Yes: a ring of dolomite cliffs', note: 'The hit lifted basement up through the sandstone. The Cluff Lake uranium mine was dug in the middle. It was long said to be 115 million years old, until better dating in 2017' },
		{ id: 'deepbay', name: 'Deep Bay', wide: '13 km', age: 'About 99 million years', where: 'The south end of Reindeer Lake', see: 'Yes: a round bay, 220 m deep', note: 'It’s the deepest water in the province. The rest of the lake is shallow and ragged. The bay’s a circle' },
		{ id: 'gow', name: 'Gow Lake', wide: '5 km', age: 'Not well known: under 250 million years', where: 'North of La Ronge', see: 'Yes: a round lake with an island in the middle', note: 'The island’s the ground that bounced back up. It’s one of the smallest craters known to have one' },
		{ id: 'maple', name: 'Maple Creek', wide: '6 km', age: 'Under 75 million years', where: 'Near Maple Creek', see: 'No: it’s buried', note: 'Found in the early 1990s, from seismic lines and well logs that didn’t fit' },
		{ id: 'viewfield', name: 'Viewfield', wide: '2.5 km', age: 'About 190 million years', where: 'Near Stoughton', see: 'No: it’s buried', note: 'Oil companies found it by drilling. Oil’s pumped from the broken rock of its rim' },
		{ id: 'elbow', name: 'Elbow', wide: '8 km', age: 'About 395 million years', where: 'Near Elbow, by Lake Diefenbaker', see: 'No: it’s buried', note: 'It shows up in drill core and seismic' },
	];

	const SHOWERS = [
		{ name: 'Quadrantids', month: 1, day: 3, most: 80, from: 'An asteroid, 2003 EH1', note: 'A short, sharp peak. It’s often too cold to enjoy' },
		{ name: 'Lyrids', month: 4, day: 21, most: 18, from: 'Comet Thatcher', note: 'People have written about them for 2,700 years' },
		{ name: 'Eta Aquariids', month: 5, day: 5, most: 50, from: 'Halley’s Comet', note: 'Low from here, just before dawn. The south gets the show' },
		{ name: 'Delta Aquariids', month: 7, day: 30, most: 25, from: 'Probably comet 96P/Machholz', note: 'Faint, and spread over weeks' },
		{ name: 'Perseids', month: 8, day: 12, most: 100, from: 'Comet Swift–Tuttle', note: 'Warm nights and lots of them. Everyone’s favourite' },
		{ name: 'Orionids', month: 10, day: 21, most: 20, from: 'Halley’s Comet', note: 'Fast ones, that leave trails' },
		{ name: 'Leonids', month: 11, day: 17, most: 15, from: 'Comet Tempel–Tuttle', note: 'Usually quiet. In 1833 and 1966 it poured' },
		{ name: 'Geminids', month: 12, day: 13, most: 150, from: 'An asteroid, Phaethon', note: 'The best of the year, if you’ve got the mitts for it' },
		{ name: 'Ursids', month: 12, day: 22, most: 10, from: 'Comet Tuttle', note: 'Quiet, and near the North Star' },
	];

	const ECLIPSES = [
		{ of: 'Moon', date: '2028-01-11', kind: 'Partial', most: 6, at: '22:13', note: 'Only a nibble' },
		{ of: 'Sun', date: '2029-01-14', kind: 'Partial', most: 82, at: '11:05', note: 'The best one from here for years. Late morning, low in the south' },
		{ of: 'Moon', date: '2029-06-25', kind: 'Total', most: 100, at: '21:22', note: 'It rises already dark. Look southeast after sunset, until about 22:10' },
		{ of: 'Moon', date: '2029-12-20', kind: 'Total', most: 100, at: '16:42', note: 'It comes up at sunset, near the end of the dark part' },
		{ of: 'Sun', date: '2033-03-30', kind: 'Partial', most: 56, at: '12:05', note: 'Total in northern Alaska' },
		{ of: 'Moon', date: '2033-10-08', kind: 'Total', most: 100, at: '04:55', note: 'High enough, and in the dark. Set an alarm' },
		{ of: 'Moon', date: '2036-08-06', kind: 'Total', most: 100, at: '20:50', note: 'It rises already dark' },
		{ of: 'Moon', date: '2037-01-31', kind: 'Total', most: 100, at: '07:59', note: 'Before breakfast, in the west' },
		{ of: 'Moon', date: '2037-07-26', kind: 'Partial', most: 81, at: '22:08', note: 'Low in the southeast' },
		{ of: 'Sun', date: '2039-06-21', kind: 'Partial', most: 47, at: '10:25', note: 'A ring of fire farther north' },
		{ of: 'Sun', date: '2040-11-04', kind: 'Partial', most: 49, at: '12:30', note: 'Around noon' },
		{ of: 'Sun', date: '2043-04-09', kind: 'Partial', most: 16, at: '13:28', note: 'A small bite' },
		{ of: 'Sun', date: '2044-08-22', kind: 'Partial', most: 99.7, at: '19:39', note: 'It’s total to the west: at Maple Creek, just barely at Swift Current, and in Calgary and Edmonton. Drive' },
		{ of: 'Sun', date: '2045-08-12', kind: 'Partial', most: 66, at: '10:39', note: 'Total across the United States, for up to 6 minutes' },
	];

	const STONES = [
		{ id: 'chondrite', name: 'Ordinary chondrite', share: 80, looks: 'Grey stone with little round beads, and flecks of metal. A thin black crust', note: 'The beads were drops of melt, floating in space before there were planets. Buzzard Coulee is one' },
		{ id: 'carbon', name: 'Carbonaceous chondrite', share: 4, looks: 'Black and crumbly, like charcoal, with white bits', note: 'The least changed of all, with water in its clays and carbon compounds. Tagish Lake, in B.C., is one' },
		{ id: 'achondrite', name: 'Achondrite', share: 8, looks: 'Looks a lot like basalt or gabbro. No beads, and not much metal', note: 'From something big enough to melt. A few are from the Moon and Mars' },
		{ id: 'iron', name: 'Iron', share: 5, looks: 'Very heavy metal, with dents like thumbprints. Cut and etched, it shows crossing bands', note: 'From a core. The bands, two iron-nickel alloys, need millions of years of slow cooling to grow' },
		{ id: 'pallasite', name: 'Pallasite', share: 1, looks: 'Green olivine crystals, set in metal', note: 'The prettiest rock there is. Springwater, Saskatchewan, found in 1931, is one' },
	];

	const term = (group, list) => list.map(([id, name, means, note]) => ({ id, name, means, note, group })), TERMS = [
		...term('The sky', [
			['zenith', 'Zenith', 'The point straight over your head', 'Things look sharpest there, as you’re looking through the least air.'],
			['ecliptic', 'Ecliptic', 'The path the Sun takes through the stars in a year', 'The Moon and planets keep close to it. It’s the solar system, seen edge on.'],
			['solstice', 'Solstice', 'When the Sun gets as far north or south as it goes', 'Around June 21 and December 21: our longest and shortest days.'],
			['equinox', 'Equinox', 'When the Sun crosses the equator', 'Around March 20 and September 22. Day’s a few minutes longer than night.'],
			['declination', 'Declination', 'How far north or south something is on the sky', 'It’s latitude, for stars.'],
			['ascension', 'Right ascension', 'How far around the sky something is, often in hours', 'It’s longitude, for stars.'],
			['circumpolar', 'Circumpolar', 'Never sets, seen from where you are', 'From Regina, that’s anything within 50° of the North Star, like the Big Dipper.'],
			['precession', 'Precession', 'The slow wobble of the Earth’s axis, over 26,000 years', 'In 12,000 years, Vega will be the north star.'],
			['conjunction', 'Conjunction', 'Two things close together in the sky', 'They’re only lined up. One’s often a billion km behind the other.'],
			['opposition', 'Opposition', 'When a planet’s opposite the Sun', 'It’s up all night, and at its closest and brightest. The best time to look.'],
			['terminator', 'Terminator', 'The line between day and night on a moon or planet', 'Aim your binoculars there. The long shadows make craters stand out.'],
			['magnitude', 'Magnitude', 'How bright something looks. Smaller is brighter', 'Five steps make 100 times. Sirius is about −1.5, and the faintest that you can see is about 6.'],
			['bortle', 'Bortle scale', 'How dark a night sky is, from 1 to 9', 'Downtown Regina’s an 8. Grasslands National Park is a 1.'],
			['seeing', 'Seeing', 'How steady the air is', 'Twinkling means bad seeing. It can be clear and still be poor.'] ]),
		...term('The solar system', [
			['au', 'Astronomical unit (au)', 'How far the Earth is from the Sun, on average', 'About 150 million km, or 8.3 minutes for light.'],
			['ellipse', 'Ellipse', 'A squashed circle. The shape of an orbit', 'The Sun sits off to one side, at a focus.'],
			['eccentricity', 'Eccentricity', 'How squashed an orbit is, from 0 for a circle to nearly 1', 'Earth’s is 0.017. Halley’s Comet’s is 0.97.'],
			['perihelion', 'Perihelion', 'The point in an orbit closest to the Sun', 'Earth’s there in early January, so it isn’t what makes winter.'],
			['retrograde', 'Retrograde', 'Going backward', 'Planets seem to, when we pass them. A few moons really do.'],
			['tidallock', 'Tidally locked', 'Turning once for each trip around, so one side always faces in', 'Our Moon is. Tides slowed it down.'],
			['roche', 'Roche limit', 'How close a moon can come before tides pull it apart', 'Saturn’s rings are mostly inside its limit.'],
			['frostline', 'Frost line', 'How far from a young star water freezes', 'Beyond it there was much more solid stuff, so planets grew huge.'],
			['differentiation', 'Differentiation', 'When a world melts, and the heavy parts sink', 'It’s how you get a core, a mantle and a crust.'],
			['regolith', 'Regolith', 'Loose broken rock on top of solid rock', 'On the Moon it’s metres deep, all from being hit.'],
			['dwarf', 'Dwarf planet', 'Big enough to be round, but it shares its path with other things', 'Pluto, Ceres, Eris, Haumea and Makemake.'],
			['kuiper', 'Kuiper belt', 'A wide ring of icy things past Neptune', 'Pluto’s one of the biggest.'],
			['oort', 'Oort cloud', 'A huge shell of comets around the Sun, perhaps a light year out', 'Nobody’s seen it. It’s worked out from where long comets come from.'],
			['coma', 'Coma', 'The fuzzy cloud around a comet’s head', 'Ice turning straight to gas, and taking dust with it.'] ]),
		...term('Rocks from space', [
			['meteoroid', 'Meteoroid', 'A bit of rock or metal still out in space', 'Smaller than an asteroid: under about a metre.'],
			['meteor', 'Meteor', 'The streak of light when one hits the air', 'Most are no bigger than a grain of sand.'],
			['meteorite', 'Meteorite', 'A piece that lands', 'It’s often cold or only warm when it does. The hot part’s worn away.'],
			['bolide', 'Bolide', 'A very bright meteor that often explodes', 'Buzzard Coulee’s, in 2008, was seen from three provinces.'],
			['chondrule', 'Chondrule', 'A tiny round bead in a stony meteorite', 'They’re about 4,565 million years old.'],
			['widman', 'Widmanstätten pattern', 'Crossing bands in an iron meteorite that’s been cut and etched', 'You can’t fake it: it takes millions of years of cooling.'],
			['shatter', 'Shatter cone', 'Rock broken into nested cones, with lines like a horse’s tail', 'Only a huge shock makes them. They’re how you prove a crater in the field.'],
			['shocked', 'Shocked quartz', 'Quartz with sets of thin parallel lines through it', 'You see them in thin section. It’s the other proof.'],
			['suevite', 'Suevite', 'Breccia with bits of impact glass in it', 'It looks a bit like a tuff. People have mixed them up.'],
			['uplift', 'Central uplift', 'The peak in the middle of a big crater', 'The floor bounces back, like water after a drop.'],
			['tektite', 'Tektite', 'Glass splashed out by an impact', 'It can land thousands of km away.'],
			['iridium', 'Iridium layer', 'A thin clay with far more iridium than the crust has', 'It marks the hit that ended the dinosaurs. You can see it near Eastend and Rock Creek.'] ]),
		...term('Stars', [
			['fusion', 'Fusion', 'Joining small atoms into bigger ones', 'In the Sun, 600 million tonnes of hydrogen a second.'],
			['mainsequence', 'Main sequence', 'Where stars are while they burn hydrogen in their middles', 'About 9 stars in 10. The Sun’s about halfway through.'],
			['spectrum', 'Spectrum', 'Light, spread out by its wavelength', 'The gaps in it tell you what a star’s made of.'],
			['luminosity', 'Luminosity', 'How much light something really gives off', 'It isn’t how bright it looks. That depends on how far it is, too.'],
			['parallax', 'Parallax', 'How much a near thing shifts when you move', 'Hold up a thumb and blink each eye. For stars, we use both sides of our orbit.'],
			['parsec', 'Parsec', 'How far a star is if it shifts by one second of arc', 'About 3.26 light years.'],
			['lightyear', 'Light year', 'How far light goes in a year', 'About 9.5 trillion km. It’s a distance, not a time.'],
			['nebula', 'Nebula', 'A cloud of gas and dust in space', 'Stars form in some, and others are what’s left when they die.'],
			['protostar', 'Protostar', 'A star that’s still falling together', 'It glows from the squeeze, not from fusion.'],
			['redgiant', 'Red giant', 'An old star that’s run low on hydrogen, and swelled up', 'The Sun will be one, in about 5 billion years.'],
			['whitedwarf', 'White dwarf', 'The hot core that’s left of a star like the Sun', 'Over half as heavy as the Sun, and only as wide as the Earth.'],
			['supernova', 'Supernova', 'A star blowing up', 'For a few weeks it can outshine its galaxy.'],
			['neutron', 'Neutron star', 'A squeezed core, of nearly all neutrons', 'Heavier than the Sun, and about as wide as Saskatoon.'],
			['pulsar', 'Pulsar', 'A neutron star that sweeps a beam past us as it spins', 'The first signal was so regular that it was called LGM-1, for little green men.'],
			['blackhole', 'Black hole', 'So much in so little space that light can’t get out', 'From far away, it pulls like anything else as heavy.'],
			['horizon', 'Event horizon', 'The edge of a black hole. Nothing gets out past it', 'About 3 km from the middle, for each Sun’s worth of mass.'],
			['cepheid', 'Cepheid', 'A star that swells and shrinks, with a beat that tells you how bright it is', 'Henrietta Leavitt worked that out in 1912. It’s how we measured galaxies.'],
			['binary', 'Binary', 'Two stars going around each other', 'About half of stars like the Sun have a partner.'] ]),
		...term('Planets and life', [
			['exoplanet', 'Exoplanet', 'A planet around another star', 'Over 6,400 were confirmed by late 2026.'],
			['transit', 'Transit', 'When a planet crosses in front of its star', 'The light dips. It’s how most have been found.'],
			['wobble', 'Radial velocity', 'A star’s wobble toward us and away, pulled by its planet', 'It gives the planet’s weight.'],
			['habitable', 'Habitable zone', 'How far from a star water could stay liquid on top', 'It says could. Venus is close to ours, and look at it.'],
			['hotjupiter', 'Hot Jupiter', 'A giant planet that hugs its star', 'Nobody expected them. They’re easy to find, not common.'],
			['superearth', 'Super-Earth', 'A planet between Earth and Neptune in size', 'It’s the most common kind found, and we don’t have one.'],
			['biosignature', 'Biosignature', 'Something that life could have made', 'It’s a hint, not proof. Rocks and chemistry can fool you.'] ]),
		...term('Galaxies and the universe', [
			['galaxy', 'Galaxy', 'Stars, gas and dark matter, held together by gravity', 'Ours has 100 to 400 billion stars.'],
			['quasar', 'Quasar', 'A very bright middle of a galaxy, where a black hole’s feeding', 'They were first taken for stars.'],
			['darkmatter', 'Dark matter', 'Something that pulls, but gives off no light', 'There’s about five times as much of it as of everything we can see. We don’t know what it is.'],
			['darkenergy', 'Dark energy', 'Whatever’s making the universe grow faster', 'It’s about 70% of everything, and it may be changing.'],
			['redshift', 'Redshift', 'Light stretched to longer waves', 'The farther the galaxy, the more its light’s been stretched on the way.'],
			['cmb', 'Cosmic microwave background', 'The oldest light there is, from 380,000 years after the start', 'It comes from everywhere, at 2.7 degrees above absolute zero.'],
			['bigbang', 'Big Bang', 'When the universe was tiny, hot and crowded, 13.8 billion years ago', 'It didn’t happen at a place. It happened everywhere.'],
			['gravwave', 'Gravitational wave', 'A ripple in space, from heavy things speeding around each other', 'First felt in 2015. By May 2026 there were 390.'],
			['lensing', 'Gravitational lens', 'When something heavy bends the light from behind it', 'It weighs things we can’t see.'],
			['standardcandle', 'Standard candle', 'Something whose real brightness you know', 'How faint it looks then tells you how far it is.'] ]),
		...term('Looking', [
			['aperture', 'Aperture', 'How wide a telescope’s main lens or mirror is', 'It matters most. Power hardly does.'],
			['focal', 'Focal length', 'How far the light goes to come to a point', 'Divide it by the eyepiece’s, and you have the power.'],
			['refractor', 'Refractor', 'A telescope with a lens at the front', 'Tough and sharp. It costs more for its width.'],
			['reflector', 'Reflector', 'A telescope with a mirror at the back', 'The most width for your money.'],
			['dobsonian', 'Dobsonian', 'A reflector on a simple wooden swivel', 'What most people should buy first, if it’s a telescope.'],
			['exitpupil', 'Exit pupil', 'How wide the beam of light is that comes out of the eyepiece', 'Wider than your eye’s pupil, and it’s wasted.'],
			['airmass', 'Airmass', 'How much air you’re looking through. 1 is straight up', 'At 30° up, it’s 2.'],
			['dark', 'Dark adaptation', 'Your eyes getting used to the dark', 'It takes about 30 minutes, and one look at a phone undoes it.'],
			['averted', 'Averted vision', 'Looking a little to one side of a faint thing', 'The edges of your eye see better in the dark than the middle.'] ]),
		...term('Getting there', [
			['orbit', 'Orbit', 'Falling around something, and always missing', 'Astronauts float because they’re falling. Gravity up there’s about 90% of ours.'],
			['escape', 'Escape velocity', 'How fast you have to go to leave, and never fall back', '11.2 km/s from Earth, with no air in the way.'],
			['deltav', 'Delta-v', 'How much a rocket can change its speed, in all', 'It’s the real cost of going anywhere.'],
			['staging', 'Staging', 'Dropping empty tanks on the way up', 'Without it, chemical rockets barely make orbit.'],
			['assist', 'Gravity assist', 'Stealing speed from a planet by flying past it', 'The Voyagers did it. Jupiter won’t miss it.'],
			['lagrange', 'Lagrange point', 'A spot where a small thing can keep pace with two big ones', 'The Webb telescope’s near one, 1.5 million km out.'] ]),
	];
	const find = (list, id) => list.find(one => one.id === id);
	return { WORLDS, LINES, CRATERS, SHOWERS, ECLIPSES, STONES, TERMS, find };
})();
