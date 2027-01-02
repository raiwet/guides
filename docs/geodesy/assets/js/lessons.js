// The lessons, in order. Nothing here touches the page.
//   id, title, about     about is the line under its name in the list
//   parts                what's in it, top to bottom: { text }, { heading }, { list } or
//                        { explore, start }: something to play with, from explorers.js
//   check                a question at the end: ask, and choices as [text, isRight, why]. The right one goes first
//   practice, tool       the kinds of problem, and the tool, that go with it
const Lessons = (function () {
	const PARTS = [
		{ title: 'Overview', lessons: [
			{ id: 'geodesy', title: 'What geodesy is', about: 'The science underneath every map', parts: [
				{ text: '<b>Geodesy</b> is the science of measuring the earth: its size, its shape, its gravity, and where things are on it. A map grid such as UTM is only the last step.' },
				{ explore: 'set_surfaces', start: { which: 'The ground' } },
				{ list: ['<b>The ground</b> is too bumpy to do sums on.', 'So we use a smooth <b>ellipsoid</b> for latitude and longitude.', 'We use the <b>geoid</b> for heights, since water follows it.', 'Then we flatten the ellipsoid to make a <b>map</b>.'] },
				{ text: 'A <b>datum</b> says exactly where the ellipsoid sits. Most of the trouble people have with coordinates comes from that step.' },
			], check: { ask: 'Latitude and longitude are measured on which surface?', choices: [['The ellipsoid', true, 'A smooth ball, slightly flattened.'], ['The ground', false, 'It’s too bumpy for a formula.'], ['The geoid', false, 'That’s for heights.']] }, practice: ['earth'], tool: 'terms' },
			{ id: 'threeparts', title: 'What geodesists measure', about: 'Shape, gravity and rotation', parts: [
				{ text: 'Maps are the part that most people meet. But geodesy has three parts, and <b>each one needs the other two</b>.' },
				{ explore: 'set_pillars', start: { which: 'Shape and position' } },
				{ text: 'To say where you are, you need satellites. To know where a satellite is, you need gravity, which bends its path. And to tie that to the ground, you need to know how far the earth has turned under it.' },
				{ text: 'None of the three stays still. The ground moves, gravity shifts as water moves, and the day changes length. So geodesy is less about measuring the earth once, and more about <b>keeping up with it</b>.' },
			], check: { ask: 'Why does a positioning system need to know about gravity?', choices: [['Gravity sets the satellites’ paths', true, 'A lump of dense rock bends an orbit.'], ['It keeps the receiver on the ground', false, 'That doesn’t help to find it.'], ['It makes radio signals heavier', false, 'Radio has no weight to speak of.']] }, practice: ['earth'], tool: 'terms' },
			{ id: 'everyday', title: 'Where you meet it', about: 'Phones, floods, tractors and the sea', parts: [
				{ explore: 'set_everyday', start: { which: 'Farm equipment' } },
				{ text: 'It’s invisible when it works. When it doesn’t, a bridge meets in the middle 54 cm apart, or a drill hole’s collared 220 m from where it should be. Both have happened, and both are in this guide.' },
				{ text: 'For UTM, grid references and working with lists of coordinates, see the <a href="/guides/utm/">UTM Guide</a>.' },
			], check: { ask: 'Why do flood maps use heights above the geoid, and not GPS’s own heights?', choices: [['Water follows gravity, and so does the geoid', true, 'The ellipsoid’s only a formula. Water doesn’t know about it.'], ['GPS can’t measure height', false, 'It can, to a centimetre or two with good equipment.'], ['The geoid’s easier to work out', false, 'It’s much harder.']] }, practice: ['heights'], tool: 'height' },
		] },
		{ title: 'The shape of the earth', lessons: [
			{ id: 'shadow', title: 'How big is the earth?', about: 'Measured with a shadow', parts: [
				{ text: 'About 240 BCE, Eratosthenes ran the library at Alexandria, in Egypt. He’d heard that at noon on the longest day, the sun shone straight down a well in Syene, now Aswan. In Alexandria, it cast a shadow at about <b>7.2°</b>.' },
				{ explore: 'shadow', start: { angle: 7.2, far: 800 } },
				{ text: 'The sun’s rays are parallel. So the difference comes from the ground curving, and 7.2° is one-fiftieth of a circle. The earth must be 50 times as far around as the distance between the cities.' },
				{ text: 'He got 250,000 <i>stadia</i>. Nobody’s sure how long his stadion was, so his answer was anywhere from nearly perfect to about 15% too large. The method is exactly right.' },
			], check: { ask: 'Two towns are 555 km apart, north to south. At noon the sun is 5° higher in one. How far around is the earth?', choices: [['About 40,000 km', true, '5° is 1/72 of a circle, and 72 × 555 is 39,960.'], ['About 2,800 km', false, 'That’s 5 × 555.'], ['About 200,000 km', false, 'That’s 360 × 555.']] }, practice: ['round'], tool: 'degree' },
			{ id: 'flattened', title: 'It isn’t quite round', about: 'Newton, Lapland and the Andes', parts: [
				{ text: 'In 1687, Isaac Newton reasoned that a spinning earth should bulge at the equator. French measurements seemed to show the opposite, that it was longer from pole to pole.' },
				{ text: 'So in the 1730s, France sent two expeditions to measure one degree of latitude: one to <b>Lapland</b>, near the Arctic Circle, and one to what’s now <b>Ecuador</b>. If the earth is flattened, it curves less near the poles, so a degree there should be longer. It was. Newton was right.' },
				{ explore: 'flat', start: { times: '1' } },
				{ text: 'The earth is <b>21 km</b> shorter from centre to pole than from centre to equator. That’s 1 part in 298. You’d never see it, but ignore it and a map of Canada is off by kilometres.' },
			], check: { ask: 'Where is a degree of latitude longest?', choices: [['Near the poles', true, 'It curves less there: 111.7 km, against 110.6 at the equator.'], ['At the equator', false, 'That’s where a degree of longitude is longest.'], ['It’s the same everywhere', false, 'Only on a perfect ball.']] }, practice: ['earth'], tool: 'degree' },
			{ id: 'ellipsoids', title: 'Ellipsoids', about: 'A flattened ball, and two numbers', parts: [
				{ text: 'An <b>ellipsoid</b> is a ball flattened evenly. It takes two numbers: the radius at the equator, and how flat it is. (Older books say <b>spheroid</b>.)' },
				{ explore: 'ellipsoids', start: { id: 'clarke' } },
				{ text: 'Every country used to choose the one that fit its own land best. That’s why there are so many. Satellites gave us one that fits the whole earth, <b>GRS80</b>, in 1980.' },
				{ text: 'WGS84’s ellipsoid was meant to be the same as GRS80’s. A rounding difference makes it 0.1 mm different at the poles. You can forget about that. The <b>datums</b> are different for other reasons.' },
			], check: { ask: 'What two numbers describe an ellipsoid?', choices: [['Its radius at the equator, and its flattening', true, 'The rest can be worked out.'], ['Latitude and longitude', false, 'Those are places on it.'], ['Mass and volume', false, 'It’s only a shape.']] }, practice: ['earth'], tool: 'degree' },
			{ id: 'twolatitudes', title: 'What latitude really measures', about: 'Straight out of the surface, and not from the centre', parts: [
				{ text: 'On a perfect ball, a line straight up from the ground goes through the centre. On a flattened one, it misses. So there are two latitudes.' },
				{ explore: 'latitudes', start: { lat: 50 } },
				{ list: ['<b>Geodetic:</b> the angle of the line straight out of the ellipsoid. It’s the one on every map.', '<b>Geocentric:</b> the angle at the earth’s centre. Used in some physics and geophysics.'] },
				{ text: 'They agree at the equator and the poles. At 45°, they’re 0.19° apart, which is 21 km on the ground. If someone’s own formula is about 20 km off, this is a likely reason.' },
			], check: { ask: 'Which latitude does a GPS show?', choices: [['Geodetic', true, 'Like every map.'], ['Geocentric', false, 'It’s worked out inside, then converted.'], ['Magnetic', false, 'That’s a third thing, used for auroras.']] }, practice: ['earth'], tool: 'degree' },
			{ id: 'degrees', title: 'How long is a degree?', about: '111 km north, and it depends, east', parts: [
				{ explore: 'degree', start: { lat: 50 } },
				{ text: 'A degree of <b>latitude</b> is about 111 km everywhere. A degree of <b>longitude</b> is 111 km at the equator, 71 km at Regina, 56 km at the 60th parallel, and nothing at the pole.' },
				{ text: 'So you can’t use Pythagoras on degrees. At Regina, 0.01° north is 1,112 m, and 0.01° east is only 710 m. A “square” in degrees is a tall rectangle on the ground.' },
				{ text: 'For a rough sum, multiply the longitude difference by 111 km and by the cosine of the latitude.' },
			], check: { ask: 'At 60° north, about how long is a degree of longitude?', choices: [['56 km', true, 'The cosine of 60° is a half.'], ['111 km', false, 'That’s at the equator.'], ['67 km', false, 'That’s 111 × 60%. Use the cosine.']] }, practice: ['round', 'earth'], tool: 'degree' },
			{ id: 'longitude', title: 'Longitude is time', about: 'Why it took 2,000 years longer than latitude', parts: [
				{ text: 'Latitude’s easy. Measure how high the North Star is, and you’re nearly done. Longitude has no star, because the whole sky <b>turns</b>.' },
				{ text: 'But that turning is a clock. The earth goes around 360° in 24 hours, or <b>15° each hour</b>. If you know the time in London when it’s noon where you are, you know your longitude.' },
				{ explore: 'hours', start: { hours: 7 } },
				{ text: 'So the problem was making a clock that kept time at sea. John Harrison, an English carpenter, solved it by about 1760. When Alexander Mackenzie reached the Pacific in 1793, his clock was Jupiter. Its moons go behind it at the same moment for everyone, and the times were printed in tables.' },
				{ text: 'It’s still true now. GPS is really a very good set of clocks.' },
			], check: { ask: 'Your watch is set to London time. The sun’s highest at 6 p.m. on it. Where are you?', choices: [['About 90° west', true, '6 hours × 15°. That’s around Winnipeg or Chicago.'], ['About 90° east', false, 'East of London, noon comes earlier.'], ['About 6° west', false, 'An hour is 15°, not 1°.']] }, practice: ['timing'], tool: 'degree' },
			{ id: 'prime', title: 'Where zero is', about: 'Greenwich, and the line that moved', parts: [
				{ text: 'The equator’s a real thing. Zero longitude isn’t: it has to be chosen. Paris, Cádiz, Washington and others all had their own, until 25 countries met in 1884 and most agreed on a telescope at <b>Greenwich</b>, in London.' },
				{ text: 'Go there now with a phone, and zero’s about <b>102 m east</b> of the brass line. Nothing was built wrong, and the ground didn’t move 102 m.' },
				{ explore: 'plumb', start: { side: '1' } },
				{ text: 'The old telescope was set level, and level follows <b>gravity</b>. At Greenwich, gravity leans very slightly sideways. GPS measures from the earth’s centre, and doesn’t feel that lean. A study in 2015 showed that this explains all of the gap.' },
				{ text: 'Only the line at Greenwich looks wrong. The world’s longitudes were kept steady when the systems were joined up.' },
			], check: { ask: 'Why is GPS’s zero 102 m from the brass line at Greenwich?', choices: [['Local gravity tilted the old telescope’s idea of “up”', true, 'Called the deflection of the vertical.'], ['The plate moved', false, 'That’s a few metres since 1884, and it goes northeast.'], ['GPS isn’t accurate enough', false, 'It’s good to centimetres there.']] }, practice: ['pull'], tool: 'cases' },
			{ id: 'xyz', title: 'X, Y and Z', about: 'The coordinates inside every GPS', parts: [
				{ text: 'Latitude, longitude and height need an ellipsoid. Satellites don’t. They use three plain distances from the <b>centre of the earth</b>.' },
				{ explore: 'axes', start: { place: 'Regina' } },
				{ list: ['<b>Z</b> goes up through the North Pole.', '<b>X</b> goes out through the equator at 0° longitude, in the sea south of Ghana.', '<b>Y</b> goes out through the equator at 90° east, near Sumatra.'] },
				{ text: 'The axes turn with the earth, so a rock’s numbers stay about the same. It’s called <b>earth-centred, earth-fixed</b>, or ECEF. With them, distance is Pythagoras in three dimensions, and changing datum is a slide and a small twist.' },
				{ text: 'It’s useless for people. “Up” isn’t Z, unless you’re at the pole. So the last thing a receiver does is turn X, Y and Z into latitude, longitude and height.' },
			], check: { ask: 'In X, Y and Z, which one is below zero for all of Canada?', choices: [['Y', true, 'Canada’s in the western half, and Y points to 90° east.'], ['Z', false, 'That’s above zero in the northern hemisphere.'], ['None', false, 'They can all be below zero somewhere.']] }, practice: ['earth'], tool: 'xyz' },
			{ id: 'shortest', title: 'The shortest way', about: 'Why flights go north', parts: [
				{ text: 'Regina and London are at almost the same latitude. So the shortest way is due east, along it? No. It’s much shorter to go <b>up and over</b>.' },
				{ explore: 'route', start: { to: 'London' } },
				{ text: 'On a ball, the shortest path is part of a circle with its centre at the ball’s centre: a <b>great circle</b>. On the ellipsoid it’s slightly different, and it’s called a <b>geodesic</b>. Stretch a string on a globe and you’ve made one.' },
				{ text: 'Your bearing <b>changes</b> all the way along. Holding one bearing gives a different path, a spiral toward the pole. Sailors liked that one because it was simple to steer, and it’s a straight line on Mercator’s map.' },
			], check: { ask: 'You fly the shortest way from Regina to London. What happens to your bearing?', choices: [['It swings from northeast to southeast', true, 'You go over southern Greenland or close to it, then down.'], ['It stays at 90°', false, 'That’s along the parallel, which is longer.'], ['It stays at 44°', false, 'That’s only how you start.']] }, practice: ['round'], tool: 'path' },
			{ id: 'curve', title: 'Seeing the curve', about: 'Horizons, and why level isn’t straight', parts: [
				{ explore: 'curve', start: { high: 2 } },
				{ text: 'A level line follows the sea. A laser goes straight. In 1 km they part by <b>8 cm</b>, and in 10 km by 8 m. It grows with the <b>square</b> of the distance.' },
				{ text: 'Air helps a little. It’s denser lower down, so it bends light downward, and you see about 7% farther than you would with no air. On a cold morning, it can bend enough to lift a town over the horizon.' },
				{ text: 'Surveyors deal with both by standing <b>halfway</b> between two points. Then the errors are the same each way, and cancel.' },
				{ text: 'You don’t need an ocean to see it. On the Prairies, a grain elevator’s top shows before its base.' },
			], check: { ask: 'The curve drops 8 cm in 1 km. What about 3 km?', choices: [['About 70 cm', true, '8 × 3 × 3 is 72.'], ['24 cm', false, 'It goes by the square of the distance.'], ['8 cm', false, 'It keeps growing.']] }, practice: ['lookout'], tool: 'horizon' },
			{ id: 'mountains', title: 'What’s the highest mountain?', about: 'It depends where you start', parts: [
				{ explore: 'peaks', start: { by: 'sea' } },
				{ text: 'All three answers are right. They’re answers to <b>different questions</b>, which is what this whole subject is about: higher than what?' },
				{ text: 'Everest’s number is two measurements. One’s the top, by GPS. The other’s where the sea would be if it reached under the mountain: the <b>geoid</b>, from gravity. The second is the harder one. China and Nepal agreed on 8,848.86 m in 2020.' },
				{ text: 'Whose top, too? That number includes the snow. The rock’s a few metres lower.' },
			], check: { ask: 'Which peak is closest to the stars?', choices: [['Chimborazo', true, 'It’s the farthest from the earth’s centre, by about 2 km.'], ['Everest', false, 'It’s highest above sea level, but it’s farther from the equator.'], ['Mauna Kea', false, 'It’s tallest from base to top.']] }, practice: ['earth'], tool: 'xyz' },
			{ id: 'triangulation', title: 'Triangulation', about: 'One measured line, and a lot of angles', parts: [
				{ text: 'Before satellites, measuring long distances over hills and rivers was slow and poor. Measuring <b>angles</b> was quick and very good. So surveyors measured one line, then did everything else with angles.' },
				{ explore: 'chain', start: { step: 1 } },
				{ text: 'Chains of triangles crossed whole continents. Stations went on hilltops, or on wooden towers in the bush. Lamps were sighted at night, when the air was steadier. Every so often a new baseline was measured, to check.' },
				{ text: 'Small errors still built up along each chain. That’s why old datums are <b>stretched unevenly</b>, and why one simple shift can’t fix NAD27.' },
			], check: { ask: 'In triangulation, what’s measured directly?', choices: [['One side, and all the angles', true, 'The other sides are worked out.'], ['Every side', false, 'That’s trilateration, which needed radio or lasers.'], ['Only angles', false, 'Without one length, you’d have the shape and not the size.']] }, practice: ['earth'], tool: 'cases' },
			{ id: 'history', title: 'Measuring the earth over time', about: 'From wells to satellites', parts: [
				{ explore: 'tale_size', start: { which: 'Eratosthenes' } },
				{ explore: 'set_people', start: { which: 'Gladys West' } },
			], check: { ask: 'What did satellites give geodesy that triangles couldn’t?', choices: [['The earth’s centre', true, 'Everything in orbit goes around it.'], ['Angles', false, 'Triangulation was very good at those.'], ['The first measure of its size', false, 'That’s over 2,000 years old.']] }, practice: ['order', 'earth'], tool: 'terms' },
		] },
		{ title: 'Gravity', lessons: [
			{ id: 'gravity', title: 'Gravity isn’t 9.8 everywhere', about: 'Spin, bulge and height', parts: [
				{ text: 'School uses 9.8 or 9.81 m/s². It’s really from about <b>9.78</b> at the equator to <b>9.83</b> at the poles.' },
				{ explore: 'pull', start: { lat: 50, high: 500 } },
				{ list: ['<b>Spin:</b> at the equator, turning throws you outward a little. That’s most of it.', '<b>Bulge:</b> at the equator, you’re 21 km farther from the centre.', '<b>Height:</b> up 3 m, it drops by about a millionth.', '<b>Rock:</b> dense rock below adds a little.'] },
				{ text: 'Surveys use the <b>milligal</b>, or mGal: about a millionth of the earth’s gravity. Going from equator to pole changes it by about 5,200. An ore body might change it by 1.' },
			], check: { ask: 'A gold bar is weighed on a spring scale in Quito, then in Yellowknife. What happens?', choices: [['It reads slightly more in Yellowknife', true, 'About half a percent. Balances, with weights on both sides, aren’t fooled.'], ['It reads slightly less in Yellowknife', false, 'Gravity’s stronger near the poles, and Quito’s high up too.'], ['It reads exactly the same', false, 'A spring feels gravity. The amount of gold is the same.']] }, practice: ['pull'], tool: 'gravity' },
			{ id: 'plumb', title: 'Which way is down?', about: 'Not quite toward the middle', parts: [
				{ text: 'Hang a weight on a string, and it points <b>down</b>. But down isn’t toward the earth’s centre, and it isn’t quite straight into the ellipsoid either.' },
				{ explore: 'plumb', start: { side: '-1' } },
				{ text: 'The lean is called the <b>deflection of the vertical</b>. On the plains it’s a few thousandths of a degree or less. Beside large mountains it can reach a hundredth or more.' },
				{ text: 'In 1774, a team at <b>Schiehallion</b>, a mountain in Scotland, used that to weigh the earth. They measured how far the mountain pulled a plumb line, worked out its size, and got the earth’s density to within about 20%.' },
				{ text: 'Every instrument with a bubble level feels it. So old coordinates from the stars can be tens or hundreds of metres from GPS, with nobody having made a mistake.' },
			], check: { ask: 'Just north of a big mountain range, which way does a plumb line lean?', choices: [['South, toward the mountains', true, 'Their mass pulls it.'], ['North, away from them', false, 'Gravity only pulls.'], ['It doesn’t', false, 'It’s small, but easy to measure with stars.']] }, practice: ['pull'], tool: 'gravity' },
			{ id: 'gmeasure', title: 'Measuring gravity', about: 'From pendulums to falling mirrors', parts: [
				{ explore: 'set_gmeasure', start: { which: 'A falling mirror' } },
				{ text: 'They do different jobs. A few <b>absolute</b> stations measure gravity itself. Crews then carry a <b>relative</b> meter from one of those to hundreds of field stations, and come back to check how much it has drifted.' },
				{ text: 'Height matters as much as the meter. A 10 cm mistake in height is 0.03 mGal, which is more than the meter’s own error. So a gravity survey’s also a careful GPS survey.' },
			], check: { ask: 'Why does a gravity crew go back to the same base station during the day?', choices: [['To see how much the meter has drifted, and the tides changed', true, 'The difference is spread over the day’s readings.'], ['To rest the meter', false, 'It’s working all the time.'], ['Because gravity’s strongest there', false, 'Any fixed spot will do.']] }, practice: ['pull'], tool: 'gravity' },
			{ id: 'lumps', title: 'What the leftovers say', about: 'Gravity anomalies', parts: [
				{ text: 'Measure gravity. Take away what you’d expect for that latitude and height. What’s left over is an <b>anomaly</b>, and it comes from the rock.' },
				{ list: ['<b>Free-air anomaly:</b> takes off latitude and height only. Geodesists use it to make the geoid.', '<b>Bouguer anomaly:</b> also takes off the rock between you and sea level. Geologists use it to find what’s below.'] },
				{ text: 'Over mountains, the Bouguer anomaly is strongly <b>below zero</b>. The mountains have a deep root of light crust under them, and they float on the denser mantle like ice on water. That’s <b>isostasy</b>. The <a href="/guides/tectonics/">Tectonics Guide</a> has more.' },
				{ text: 'Same measurements, two sciences. The <a href="/guides/geophysics/">Geophysics Guide</a> covers gravity surveys for ore.' },
			], check: { ask: 'What does the Bouguer anomaly take away that the free-air one doesn’t?', choices: [['The pull of the rock between you and sea level', true, 'So what’s left is about what’s below.'], ['The effect of latitude', false, 'Both take that away.'], ['The effect of height', false, 'Both take that away too.']] }, practice: ['pull'], tool: 'gravity' },
			{ id: 'twins', title: 'Weighing water from space', about: 'GRACE and the changing geoid', parts: [
				{ explore: 'twins', start: { step: '1' } },
				{ text: 'Since 2002, pairs of satellites have mapped gravity <b>every month</b>. Rock hardly changes in a month. Water does. So what they see is water and ice moving.' },
				{ list: ['<b>Greenland and Antarctica</b> losing ice', '<b>Groundwater</b> being pumped faster than it’s refilled, in California, India and elsewhere', '<b>Droughts and wet years</b>, including on the Prairies', '<b>Hudson Bay</b> gaining, as rock flows back in under it'] },
				{ text: 'It’s blurry: a few hundred kilometres across at best. You can’t see one farm’s well, and it can’t tell snow from groundwater without help.' },
				{ text: 'The second pair, GRACE-FO, has flown since 2018. A third is planned for late 2028.' },
			], check: { ask: 'What does GRACE measure directly?', choices: [['The distance between two satellites', true, 'Gravity’s worked out from how that changes.'], ['The height of the ice', false, 'Laser and radar satellites do that.'], ['How wet the soil looks', false, 'It feels weight, and sees nothing.']] }, practice: ['moving'], tool: 'terms' },
		] },
		{ title: 'Datums', lessons: [
			{ id: 'datum', title: 'What a datum is', about: 'An ellipsoid, and where it’s put', parts: [
				{ text: 'An ellipsoid is only a shape. To give a place coordinates, you have to decide where that shape sits: where its centre is, and which way it’s turned. That’s a <b>datum</b>.' },
				{ explore: 'set_datumkinds', start: { which: 'Local' } },
				{ text: 'Move the ellipsoid, and the same rock gets a new latitude and longitude. The rock hasn’t moved. So two maps can both be right and disagree by 200 m.' },
				{ text: 'People also say <b>reference frame</b>. It’s much the same thing, for the modern kind: a datum made real by stations with measured coordinates.' },
			], check: { ask: 'You change a project from NAD27 to NAD83. What happened to the drill holes?', choices: [['Nothing. Only their numbers changed', true, 'They’re where they were drilled.'], ['They moved about 220 m', false, 'The steel’s in the same place.'], ['They moved about 1.5 m', false, 'Nothing moved.']] }, practice: ['datums'], tool: 'datum' },
			{ id: 'nad27', title: 'NAD27', about: 'A continent hung from a ranch in Kansas', parts: [
				{ text: 'The <b>North American Datum of 1927</b> uses Clarke’s ellipsoid from 1866. It’s pinned at one point: a bronze mark on <b>Meades Ranch</b>, in Kansas. Every other coordinate was worked out from there, triangle by triangle.' },
				{ text: 'It fit North America well. But its centre is over 200 m from the earth’s real one. And the farther you went from Kansas, the more the errors built up, by several metres in parts of Canada.' },
				{ text: 'You’ll meet it in anything from before about 1990: reports, claim maps, drill logs and older map sheets. Many don’t say so.' },
				{ explore: 'datum', start: { place: 'Regina' } },
			], check: { ask: 'A 1968 drill log gives UTM coordinates, with no datum. What should you assume?', choices: [['NAD27, until you can check', true, 'NAD83 didn’t exist until 1986.'], ['NAD83', false, 'It was 18 years away.'], ['WGS84', false, 'That came in the 1980s.']] }, practice: ['datums', 'shift'], tool: 'datum' },
			{ id: 'nad83', title: 'NAD83', about: 'The same idea, centred on the earth', parts: [
				{ text: 'By the 1970s, satellites had found the earth’s centre, and computers could work out a whole continent at once. The U.S., Canada and others redid everything: about 250,000 stations together. The result, in 1986, was the <b>North American Datum of 1983</b>.' },
				{ list: ['It uses the <b>GRS80</b> ellipsoid.', 'It was meant to be centred on the earth. Better measurements later showed its centre is about <b>2 m</b> off.', 'It’s <b>fixed to the North American plate</b>, so coordinates here hardly change.'] },
				{ text: 'That first version is now called <b>NAD83 (original)</b>. It was still built mostly from triangles, so it has errors of up to about a metre in places.' },
			], check: { ask: 'What’s the biggest difference between NAD27 and NAD83?', choices: [['NAD83 is centred on the earth, or nearly, and NAD27 is pinned to a spot in Kansas', true, 'And they use different ellipsoids.'], ['NAD83 is in metres', false, 'Either can be in metres or degrees.'], ['NAD27 is only for the U.S.', false, 'Canada used it for about 60 years.']] }, practice: ['datums'], tool: 'datum' },
			{ id: 'twoshifts', title: 'Why the shift is 220 m in UTM and 40 m in degrees', about: 'Different earths, different distances', parts: [
				{ text: 'This confuses nearly everyone. In Regina, NAD27 and NAD83 are about <b>226 m</b> apart in UTM, but only about <b>40 m</b> apart in latitude and longitude. Both are right.' },
				{ explore: 'twoways', start: { place: 'Regina' } },
				{ list: ['<b>In degrees,</b> the shift is from moving the ellipsoid.', '<b>In UTM,</b> there’s more. A northing is the distance from the equator along the ellipsoid. Clarke’s is flatter, and a slightly different size. So the same latitude is about 220 m farther from the equator on GRS80.'] },
				{ text: 'This is a handy clue. If old points are off by about 220 m north to south, they were plotted from <b>UTM</b>. If they’re off by only tens of metres, and mostly east to west, they were plotted from <b>degrees</b>.' },
			], check: { ask: 'In Regina, some old points plot about 40 m too far east, and hardly off in the north. What likely happened?', choices: [['NAD27 latitudes and longitudes were read as NAD83', true, 'In degrees, the shift there is mostly west.'], ['NAD27 UTM was read as NAD83', false, 'That would be about 220 m off to the south.'], ['The wrong zone', false, 'That’s hundreds of kilometres.']] }, practice: ['shift'], tool: 'datum' },
			{ id: 'wgs84', title: 'WGS84 and ITRF', about: 'What your phone uses', parts: [
				{ text: '<b>WGS84</b> is the American military’s datum, made for GPS. <b>ITRF</b> is the scientific one, kept by an international group. They’ve been lined up to within a few centimetres, so for most purposes they’re the same.' },
				{ text: 'NAD83 and WGS84 were meant to match, and in the 1980s nobody could tell them apart. Now we can. In Saskatchewan they differ by about <b>1.5 m</b>, and the gap is growing.' },
				{ explore: 'drift', start: { place: 'Regina', year: 2025 } },
				{ text: 'For a soil sample, it doesn’t matter. For lidar, property lines or a mine, it does. And be careful: much software treats them as the same, without telling you.' },
			], check: { ask: 'Your drone’s picture sits about 1.5 m from the survey points everywhere. What’s likely?', choices: [['One’s in WGS84 and the other’s in NAD83', true, 'It’s the right size, and the same everywhere.'], ['One’s in NAD27', false, 'That’s tens to hundreds of metres.'], ['Bad satellites', false, 'That wouldn’t be the same everywhere.']] }, practice: ['modern', 'shift'], tool: 'datum' },
			{ id: 'plates', title: 'The ground moves', about: 'Two centimetres a year, and why dates matter', parts: [
				{ text: 'North America is moving. In Saskatchewan, it’s about <b>2 cm a year</b> to the west-southwest, compared with the rest of the world. In ten years, that’s 20 cm.' },
				{ explore: 'drift', start: { place: 'Regina', year: 2050 } },
				{ list: ['<b>ITRF and WGS84</b> don’t follow any plate. So a post’s coordinates change every year, and need a date: an <b>epoch</b>, such as 2020.0.', '<b>NAD83</b> turns with the plate, so a post’s coordinates stay put. But it drifts away from GPS.'] },
				{ text: 'Neither is wrong. One is steady for a surveyor, and the other for a satellite. Australia moves 7 cm a year, and had to update its maps by 1.8 m so that phones would match.' },
			], check: { ask: 'Why do ITRF coordinates need a date?', choices: [['The ground moves, so they change', true, 'About 2 cm a year here.'], ['The satellites get replaced', false, 'That doesn’t change where a post is.'], ['The ellipsoid grows', false, 'It’s a fixed shape.']] }, practice: ['modern'], tool: 'datum' },
			{ id: 'csrs', title: 'NAD83(CSRS), versions and epochs', about: 'Canada’s improved NAD83', parts: [
				{ text: 'In the 1990s, Canada measured NAD83 again with GPS, from a network of pillars set in rock. The result is <b>NAD83(CSRS)</b>, for the Canadian Spatial Reference System. It’s good to centimetres, and includes height.' },
				{ text: 'It has <b>versions</b>, up to v8 in 2024, and provinces use different <b>epochs</b>:' },
				{ list: ['<b>Saskatchewan,</b> Quebec and New Brunswick: 1997', '<b>Alberta, Manitoba,</b> Ontario and most others: 2010', '<b>BC’s mainland</b> and Yukon: 2002'] },
				{ text: 'The difference between them is mostly in height, since the land’s still rising after the ice age. Sideways, it’s a centimetre or so on the Prairies.' },
				{ text: 'For exploration, “NAD83” is usually enough to say. For survey work, give it all: <b>NAD83(CSRS) v7, epoch 2010.0</b>.' },
			], check: { ask: 'What does CSRS add to NAD83?', choices: [['A much better measurement, by GPS', true, 'Centimetres, and not up to a metre.'], ['A new ellipsoid', false, 'It’s still GRS80.'], ['A new grid', false, 'UTM works on top of either.']] }, practice: ['modern'], tool: 'datum' },
			{ id: 'natrf', title: 'What’s replacing NAD83', about: 'NATRF2022, and another shift', parts: [
				{ text: 'The U.S. and Canada are replacing NAD83 with the <b>North American Terrestrial Reference Frame of 2022</b>, or <b>NATRF2022</b>. It’s centred properly on the earth, and turns with the plate.' },
				{ list: ['As of late 2026, Canada’s federal government planned to start using it in <b>early 2027</b>.', '<b>Provinces decide for themselves,</b> and are expected to by about 2030.', 'Coordinates will change by about <b>1 to 2 m</b>. In Saskatchewan, it’s about 1.5 m.', '<b>Canada’s geoid</b> will be updated as well.'] },
				{ text: 'So for some years there will be files in both. That’s like the change from NAD27, with one difference: 220 m is easy to see, and 1.5 m isn’t. Label everything.' },
				{ explore: 'tale_canada', start: { which: 'NATRF2022' } },
			], check: { ask: 'Why will the change to NATRF2022 be harder to catch than NAD27 to NAD83?', choices: [['It’s only 1 to 2 m, so mistakes won’t stand out', true, 'They’ll look like ordinary GPS error.'], ['It’s secret', false, 'It’s well published.'], ['It changes the zones', false, 'UTM works the same way on it.']] }, practice: ['modern'], tool: 'datum' },
			{ id: 'converting', title: 'Converting between datums', about: 'Three numbers, seven numbers or a grid file', parts: [
				{ explore: 'set_convert', start: { which: 'A grid file' } },
				{ text: 'For NAD27 in Canada, use <b>NTv2</b>, the national grid file. Software may also offer a list of “NAD27 to WGS84” choices with numbers in brackets. Many of those are three-number shifts for another country, or for one region.' },
				{ list: ['<b>QGIS</b> may ask which to use. Pick the one with the best accuracy for your area, and let it download the grid.', '<b>The <a href="/coordinate-converter/">Coordinate Converter</a></b> uses NTv2’s numbers, and takes lists.', '<b>Check one point you know,</b> every time.'] },
				{ text: '<b>Setting</b> a file’s datum and <b>converting</b> it are different. Setting fixes a wrong label, and changes no numbers. Converting changes the numbers. First set it right, and then convert.' },
			], check: { ask: 'A file’s numbers are NAD27, but it’s labelled NAD83. What do you do first?', choices: [['Set its label to NAD27', true, 'Then convert it to NAD83.'], ['Convert it to NAD83', false, 'The software thinks it’s NAD83 already, so nothing would change.'], ['Convert it to NAD27', false, 'That would shift numbers that are already in it.']] }, practice: ['datums', 'shift'], tool: 'mismatch' },
			{ id: 'which', title: 'Working out an unlabelled datum', about: 'Dates, known points and the size of the gap', parts: [
				{ list: ['<b>Date.</b> Before about 1988, it’s NAD27. From then to the late 1990s, it could be either.', '<b>The base map.</b> If points were read off an NTS sheet, look up that sheet’s datum.', '<b>Something you can see.</b> Plot a few holes, roads or shorelines on a satellite picture, both ways.', '<b>Overlap.</b> If a newer survey has any of the same points, subtract.'] },
				{ heading: 'In Saskatchewan, newer minus older' },
				{ list: ['About <b>+220 m north, and 15 to 70 m west:</b> NAD27 to NAD83, in UTM.', '<b>1 to 2 m:</b> NAD83 to WGS84.', '<b>Around 400 km east or west:</b> a zone.', '<b>Different for every point:</b> not a datum. Look for typing mistakes, or poor surveying.'] },
				{ text: 'Write down how you decided. “Assumed NAD27: fits the 1971 road” is worth a lot to the next person.' },
			], check: { ask: 'Six holes are resurveyed. New minus old is +223, +221, +224, +222, +223 and +12 m north. What’s going on?', choices: [['Five are in NAD27. The sixth is different, so check it', true, 'It may have been converted already, or mistyped.'], ['All are in NAD27, with one good survey', false, 'The datum shift doesn’t skip a hole.'], ['All are in NAD83', false, 'Then they’d be within metres.']] }, practice: ['shift'], tool: 'mismatch' },
			{ id: 'canada', title: 'Canada’s datums over time', about: 'From King Mountain to satellites', parts: [
				{ explore: 'tale_canada', start: { which: 'First triangles' } },
				{ explore: 'set_na', start: { which: 'NAD27' } },
				{ text: 'The Prairies had been surveyed long before any of this. The Dominion Land Survey is tied to posts in the ground, and not to a datum. The <a href="/guides/land-survey/">Land Survey Guide</a> covers that.' },
			], check: { ask: 'How was most of Canada’s north first tied to the south?', choices: [['Radio signals timed from aircraft', true, 'Shoran, from 1949 to 1957.'], ['Triangles across the tundra', false, 'It was too large and too hard to reach.'], ['Dog sleds and tapes', false, 'Distances were far too long.']] }, practice: ['order', 'datums'], tool: 'terms' },
			{ id: 'others', title: 'Datums elsewhere', about: 'Europe, Britain, Japan and Australia', parts: [
				{ explore: 'set_world', start: { which: 'ED50' } },
				{ text: 'Work abroad brings its own. Most countries have an old local datum and a new one centred on the earth, just as we do. Gaps of 100 to 1,000 m are common.' },
				{ text: 'The best-known example is at Greenwich. Stand on the brass line at the observatory, and GPS says you’re about 102 m west of zero.' },
			], check: { ask: 'You’re given drill collars in South America, in “UTM 19S”. What should you ask?', choices: [['Which datum', true, 'Several old ones are still in use there, hundreds of metres from WGS84.'], ['Whether it’s in metres', false, 'UTM always is.'], ['Nothing', false, 'The zone isn’t enough.']] }, practice: ['datums'], tool: 'cases' },
		] },
		{ title: 'Heights', lessons: [
			{ id: 'heights', title: 'Ellipsoid, geoid and ground', about: 'What h, H and N are', parts: [
				{ text: '“Above sea level” sounds simple, until you’re 1,000 km from a sea. You need a surface that carries on under the land. There are two, and they’re tens of metres apart.' },
				{ explore: 'heights', start: { place: 'Regina' } },
				{ list: ['<b>h, ellipsoid height:</b> above the smooth ellipsoid. It’s what GPS measures.', '<b>H, orthometric height:</b> above the geoid. It’s “above sea level”, and it’s what maps show.', '<b>N, geoid height:</b> how far the geoid is above the ellipsoid. In Canada it’s nearly always below zero.'] },
				{ text: '<b>h = H + N</b>, so <b>H = h − N</b>. In Regina, the ground is at 577 m and N is about −19, so GPS gives about 558.' },
			], check: { ask: 'GPS gives h = 480 m, and N is −22 m. What’s the height above sea level?', choices: [['502 m', true, '480 − (−22). Taking away a number below zero adds.'], ['458 m', false, 'That adds N. It should be taken away.'], ['480 m', false, 'That’s from the ellipsoid.']] }, practice: ['heights'], tool: 'height' },
			{ id: 'geoid', title: 'The geoid', about: 'A lumpy sea level, made by gravity', parts: [
				{ text: 'Gravity isn’t the same everywhere. Dense rock pulls slightly harder, and water heaps up toward it. So even with no tides or wind, the sea would have broad rises and dips, up to about <b>100 m</b> high across the world.' },
				{ text: 'The <b>geoid</b> is that surface, carried on under the continents. It’s the real meaning of level: a ball placed on it wouldn’t roll, and water wouldn’t flow.' },
				{ explore: 'heights', start: { place: 'Churchill' } },
				{ text: 'Canada’s lowest part is <b>Hudson Bay</b>, at about −48 m. Some of that is left from the weight of the ice sheet, which pushed rock aside that hasn’t all flowed back. The rest is from deep in the mantle.' },
			], check: { ask: 'Why isn’t the geoid a smooth ellipsoid?', choices: [['Gravity varies, because the earth’s rock does', true, 'So “level” is slightly bumpy.'], ['Waves', false, 'It’s what the sea would be without them.'], ['Mountains stick up through it', false, 'It’s under them.']] }, practice: ['heights', 'vertical'], tool: 'height' },
			{ id: 'makegeoid', title: 'How the geoid’s made', about: 'From satellites, ships, planes and hills', parts: [
				{ text: 'You can’t see the geoid, or stand on it. It’s worked out from gravity, in layers:' },
				{ list: ['<b>Satellites</b> give the broad shape, hundreds of kilometres across.', '<b>Gravity readings</b> on land, at sea and from aircraft fill in the next level.', '<b>Maps of the hills</b> give the finest part, since each hill pulls.'] },
				{ text: 'The sum behind it is from George Stokes, in 1849: if you know gravity everywhere on the earth, you know the geoid’s shape. Everywhere is the hard part.' },
				{ text: 'To check it, go to a mark that’s been levelled, and measure it with GPS. The difference between the two heights is the geoid. In southern Canada, models are good to a few centimetres. In the mountains and the far north, it’s more.' },
				{ explore: 'heights', start: { place: 'Regina' } },
			], check: { ask: 'Which part of the geoid do satellites give best?', choices: [['The broad shape', true, 'They’re too high to feel single hills.'], ['The fine detail', false, 'That comes from ground readings and maps of the land.'], ['All of it equally', false, 'The signal fades with height.']] }, practice: ['vertical'], tool: 'height' },
			{ id: 'vertical', title: 'Canada’s two height datums', about: 'CGVD28 and CGVD2013', parts: [
				{ explore: 'set_vertical', start: { which: 'CGVD28' } },
				{ text: '<b>CGVD28</b> took the sea as zero at five tide gauges, on both coasts. But the sea isn’t level: the Pacific side stands higher than the Atlantic. Forcing them both to zero tilted the whole country’s heights.' },
				{ text: '<b>CGVD2013</b> is a geoid model instead. The change depends on where you are:' },
				{ list: ['Halifax: 64 cm lower', 'Regina: about 33 cm lower', 'Edmonton: 4 cm lower', 'Calgary: about 12 cm higher'] },
				{ text: 'Not everyone has moved, so for anything about floods, drainage or groundwater, <b>ask which one</b>. 33 cm can turn a slope around.' },
			], check: { ask: 'Two wells in Regina were levelled years apart, one in each datum. Their water levels look 30 cm different. What should you suspect?', choices: [['The datums', true, 'They’re about 33 cm apart there.'], ['Water flowing between them', false, 'Maybe, but not until the heights agree.'], ['The tide', false, 'Not in Regina.']] }, practice: ['vertical'], tool: 'height' },
			{ id: 'levelling', title: 'Levelling and GPS heights', about: 'Two ways to get a height', parts: [
				{ list: ['<b>Levelling:</b> a level sight to a rod behind, then to one ahead. Take one reading from the other, move on, and repeat. Slow, and good to millimetres over short distances.', '<b>GPS:</b> gives h. Take away N from a geoid model. Quick, and good to a few centimetres with good equipment.', '<b>Handheld GPS:</b> off by 10 m or more in height, often two or three times worse than its position.', '<b>Lidar:</b> good to about 10 cm, over a whole landscape.'] },
				{ text: 'For drill collars, it’s often better to take the height from <b>lidar</b> at a good GPS position than to trust the GPS’s own height.' },
				{ text: 'A phone’s height may come from GPS, air pressure or a map. Apps don’t always say which, or whether they’ve used a geoid.' },
			], check: { ask: 'All your GPS collar heights are about 20 m below the lidar. Why?', choices: [['They’re from the ellipsoid, with no geoid model', true, 'N is about −20 m there.'], ['The lidar’s wrong', false, 'It’s good to about 10 cm.'], ['The ground sank', false, 'Not by 20 m.']] }, practice: ['heights', 'vertical'], tool: 'height' },
			{ id: 'uphill', title: 'When water flows “uphill”', about: 'Two places at the same height may not be level', parts: [
				{ text: 'Level surfaces aren’t parallel. Gravity’s stronger toward the poles, so they’re <b>closer together</b> there. A lake is level from end to end, but its north end is slightly fewer metres above the geoid than its south end.' },
				{ text: 'On a lake 500 km long and 200 m up, it can come to about 8 cm. So by the numbers, water could run from 200.00 m in the north to 200.05 m in the south. Nothing’s wrong: <b>metres aren’t what water cares about</b>. It’s the work needed to lift something, which is height times gravity.' },
				{ text: 'Engineers on large water systems use <b>dynamic heights</b>, which are based on that. Water never runs from a low one to a high one. The Great Lakes have their own datum for it.' },
				{ text: 'It also means that levelling between two towns by two different routes gives two different answers, even with no mistakes. You need gravity readings along the way to fix that.' },
			], check: { ask: 'What decides which way water flows between two lakes?', choices: [['How much work it takes to lift water to each', true, 'Height and gravity together.'], ['Height above the ellipsoid', false, 'That can be wrong by metres. It has no gravity in it.'], ['Which is farther north', false, 'That matters only a tiny bit.']] }, practice: ['vertical'], tool: 'height' },
			{ id: 'sealevel', title: 'Measuring the sea', about: 'Tide gauges, satellites, and why it isn’t level', parts: [
				{ text: 'A tide gauge measures the sea against the <b>land it’s bolted to</b>. In Churchill, the sea seems to be dropping by almost a centimetre a year, because the land’s rising. In a sinking delta, it seems to rise too fast.' },
				{ text: 'Since 1992, satellites have measured it from above, with radar, to a few centimetres each pass. Averaged over the world, the sea has risen by <b>over 3 mm a year</b>, and lately by more than 4.' },
				{ text: 'The sea isn’t level, even with no waves or tides. Warm water stands higher, and currents pile it up. Off Nova Scotia, it’s about half a metre lower than off BC. Canada’s 1928 heights assumed the two were the same, and everything in between was <b>bent to fit</b>.' },
				{ explore: 'set_vertical', start: { which: 'CGVD28' } },
			], check: { ask: 'A tide gauge shows the sea falling by 9 mm a year. The world’s sea is rising. What’s going on?', choices: [['The land under the gauge is rising faster', true, 'That’s Churchill.'], ['The gauge is broken', false, 'Possible, but there’s a well-known reason.'], ['The sea’s draining there', false, 'Water would flow in to level it.']] }, practice: ['vertical', 'moving'], tool: 'cases' },
			{ id: 'chart', title: 'Zero on a sea chart', about: 'And other zeros', parts: [
				{ explore: 'set_zeros', start: { which: 'Chart datum' } },
				{ text: 'A chart’s zero is chosen for safety. So land maps and sea charts of the same beach <b>don’t meet</b>: one counts up from average sea level, and the other down from a low tide. Along a coast, the gap between them changes from harbour to harbour.' },
				{ text: 'Joining them up is a big job going on now, because flood planning needs one surface from the hills to the sea floor.' },
			], check: { ask: 'A chart says 3 m deep. At an ordinary tide, how much water is there?', choices: [['More than 3 m', true, 'The zero’s a very low tide.'], ['Exactly 3 m', false, 'Only when the tide’s at chart datum.'], ['Less than 3 m', false, 'Rarely. That’s the point of choosing a low zero.']] }, practice: ['vertical'], tool: 'terms' },
		] },
		{ title: 'An earth that moves', lessons: [
			{ id: 'howfast', title: 'How fast is it all moving?', about: 'Your own speed, and everyone else’s', parts: [
				{ explore: 'plates', start: { place: 'Honolulu', years: 50 } },
				{ text: 'A plate doesn’t slide in a line. It <b>turns</b> about a point on the globe, so its speed depends on how far you are from that point. Three numbers describe a whole plate.' },
				{ text: 'Iceland’s two halves are on two plates, and part by about 2 cm a year. Los Angeles is on the Pacific plate, and is heading for San Francisco, in about 15 million years.' },
				{ text: 'This is what’s behind epochs. The <a href="/guides/tectonics/">Tectonics Guide</a> has what the plates do when they meet.' },
			], check: { ask: 'Two towns are on the same plate. Can they move at different speeds?', choices: [['Yes. It turns, so the far side goes faster', true, 'Like the outside of a record.'], ['No. A plate’s rigid', false, 'It is, nearly. But a rigid thing can turn.'], ['Only in an earthquake', false, 'It’s steady.']] }, practice: ['plates'], tool: 'plate' },
			{ id: 'quakes', title: 'When the ground jumps', about: 'Earthquakes, and the waiting between', parts: [
				{ text: 'Plates move steadily, but their edges <b>stick</b>. The land beside them bends, like a ruler pushed against a table. Then it slips, and springs back.' },
				{ explore: 'cases_otherplaces', start: { which: 'The Oshika Peninsula' } },
				{ text: 'Geodesy sees the bending <b>before</b> the earthquake. On Vancouver Island, GPS stations creep northeast by about a centimetre a year, squeezed by the plate that’s diving under them. So the fault offshore is locked. The last great slip was in January 1700.' },
				{ text: 'About every 14 months, they back up by a few millimetres over a couple of weeks. That’s <b>slow slip</b>: an earthquake that nobody feels. It was found here, by Canadian scientists, around 2000.' },
				{ text: 'None of this says <b>when</b>. It says where, and how much has been stored up.' },
			], check: { ask: 'GPS shows a coast being squeezed inland, year after year. What does that mean?', choices: [['The fault’s locked, and strain is building', true, 'Some day, it’ll be let go.'], ['The fault has stopped for good', false, 'The plates haven’t stopped.'], ['An earthquake will come this year', false, 'It can’t say when.']] }, practice: ['moving'], tool: 'plate' },
			{ id: 'tides', title: 'The ground has tides', about: 'Up and down, twice a day', parts: [
				{ text: 'The moon pulls on rock as well as water. So the solid ground rises and falls, usually twice a day, by as much as <b>30 to 40 cm</b> near the equator and less toward the poles.' },
				{ explore: 'moon', start: { hour: 0 } },
				{ text: 'You don’t notice, since the whole countryside goes together. But GPS does. So does the 27 km ring at CERN, near Geneva, which changes in length by about a millimetre.' },
				{ text: 'Precise GPS work takes it out. Two receivers near each other move together, so it cancels. Working on your own, as with PPP, the software has to <b>model it</b>, or you’d be wrong by more than the rest of the errors put together.' },
				{ explore: 'set_loads', start: { which: 'Ocean tides' } },
			], check: { ask: 'Why don’t two survey receivers 5 km apart notice earth tides?', choices: [['They rise and fall together', true, 'Only the difference between them matters.'], ['The ground between them is rigid', false, 'All of it moves.'], ['They’re switched off at high tide', false, 'Nobody needs to.']] }, practice: ['moving'], tool: 'terms' },
			{ id: 'rebound', title: 'Land that’s still rising', about: 'The ice sheet’s slow release', parts: [
				{ text: 'The last ice sheet was about 3 km thick over Hudson Bay, and it pushed the crust down by hundreds of metres. The ice was gone by about 7,000 years ago, and the land is still coming back up. That’s <b>glacial rebound</b>.' },
				{ list: ['<b>Churchill</b> rises about 1 cm a year.', '<b>Northern Saskatchewan</b> rises by a few millimetres a year.', '<b>South of the Great Lakes,</b> the land is slowly sinking.'] },
				{ text: 'So heights have a date, just as positions do. It’s the main reason NAD83(CSRS) needs epochs at all. The <a href="/guides/geomorphology/">Geomorphology Guide</a> has more on old shorelines.' },
				{ explore: 'cases_otherplaces', start: { which: 'Churchill' } },
			], check: { ask: 'A harbour in Churchill was built 100 years ago. What’s happened to its depth?', choices: [['About a metre shallower', true, '1 cm a year, for 100 years. Rising seas take some of that back.'], ['About a metre deeper', false, 'The land’s rising, not sinking.'], ['Nothing', false, 'It’s one of the fastest-rising places on the continent.']] }, practice: ['vertical'], tool: 'cases' },
			{ id: 'sinking', title: 'Land that sinks', about: 'Pumping, mining and mud', parts: [
				{ explore: 'set_sinks', start: { which: 'Above Saskatchewan’s potash' } },
				{ text: 'Levelling finds it along a line. <b>Radar satellites</b> find it everywhere. Take two pictures of the same ground from the same place in space, weeks apart, and compare the waves. Where they’ve slipped out of step, the ground has moved toward you or away. It’s called <b>InSAR</b>, and it can see less than a centimetre.' },
				{ text: 'Canada’s RADARSAT satellites do this. It’s used on mines, pipelines, permafrost, landslides and volcanoes. Snow, crops and wet ground spoil it, since the surface itself has changed.' },
			], check: { ask: 'Why doesn’t InSAR work well over a wheat field in summer?', choices: [['The crop changes between pictures', true, 'So the two sets of waves don’t match.'], ['Radar can’t see plants', false, 'It sees them. That’s the trouble.'], ['Fields never move', false, 'They can, above a mine.']] }, practice: ['moving'], tool: 'cases' },
			{ id: 'spin', title: 'The length of a day', about: 'Not quite 24 hours, and not steady', parts: [
				{ text: 'The moon’s tides <b>drag</b> on the earth, so it’s slowing. A day gets longer by about 2 thousandths of a second each century. When dinosaurs died out, it was about 23½ hours. The proof is in old eclipses, and growth lines in fossil shells and corals.' },
				{ text: 'On top of that, it wobbles by thousandths of a second from week to week and decade to decade:' },
				{ list: ['<b>Wind:</b> when the jet streams speed up, the ground slows down, to balance.', '<b>The liquid core:</b> changes over decades, and hard to predict.', '<b>Ice:</b> as it melts near the poles and spreads to the equator, the earth slows, like a skater putting her arms out.'] },
				{ text: 'Since about 2016, the core’s effect has been winning, and days have been slightly <b>short</b>.' },
				{ text: 'It matters, because the ground at the equator moves 465 m each second. Be a thousandth of a second wrong, and you’re off by nearly half a metre.' },
			], check: { ask: 'A skater pulls her arms in and spins faster. What would make the earth spin faster?', choices: [['Moving weight toward its axis', true, 'Such as rock rising back under Hudson Bay.'], ['Melting Greenland’s ice into the sea', false, 'That moves weight toward the equator, and slows it.'], ['The moon’s tides', false, 'They slow it.']] }, practice: ['moving'], tool: 'terms' },
			{ id: 'leap', title: 'Leap seconds', about: 'And why they’re ending', parts: [
				{ text: 'Atomic clocks are steady, and the earth isn’t. So from 1972, whenever they’d drifted apart by most of a second, the world added one: 23:59:60. It’s been done <b>27 times</b>, and the last was at the end of 2016.' },
				{ text: 'Computers hate it. A minute with 61 seconds has crashed airlines and websites. And since the earth sped up, people faced something worse: a <b>negative</b> one, which has never been tried.' },
				{ explore: 'tale_space', start: { which: 'Leap seconds end' } },
				{ text: 'In October 2026, the world’s measurement body voted to stop. From <b>May 20, 2027</b>, clocks may drift from the sun by up to an hour before anyone has to act. That should take many centuries.' },
				{ text: 'GPS never used them. Its clocks have run without a break since 1980, so they’re 18 seconds ahead of world time, and your receiver takes those off.' },
			], check: { ask: 'Who still needs to know the earth’s exact angle after 2027?', choices: [['Astronomers, and anyone who runs satellites', true, 'It’ll still be measured and published. Clocks just won’t follow it.'], ['Nobody', false, 'Without it, you couldn’t aim a telescope or steer a spacecraft.'], ['Anyone with a wristwatch', false, 'They won’t notice.']] }, practice: ['moving'], tool: 'terms' },
			{ id: 'wobble', title: 'The wandering poles', about: 'The North Pole’s a few metres from where you left it', parts: [
				{ text: 'The earth’s axis isn’t fixed to the ground. The spot where it comes out <b>moves in loops</b>, up to about 15 m across.' },
				{ explore: 'wander', start: { years: 4 } },
				{ text: 'So latitude isn’t quite steady. Astronomers in the 1880s noticed theirs changing, by about 0.3 of a second of arc. Seth Chandler, an insurance man in Boston, found the 14-month loop in 1891. What keeps it going was a puzzle for over a century. It’s mostly changes in ocean pressure and the air.' },
				{ text: 'The middle of the loops drifts too, by about 10 cm a year. Rising land, melting ice and even pumped groundwater all push it.' },
				{ text: 'Coordinates use a <b>fixed</b> pole, agreed on long ago. This isn’t the magnetic pole, which wanders tens of kilometres a year, for quite different reasons.' },
			], check: { ask: 'Does your latitude change as the pole wanders?', choices: [['Not on a map, since maps use a fixed pole', true, 'By the stars, it changes by up to several metres’ worth.'], ['Yes, and maps are redone each year', false, 'That’s why a fixed pole was chosen.'], ['Yes, by kilometres', false, 'That’s the magnetic pole.']] }, practice: ['moving'], tool: 'terms' },
		] },
		{ title: 'Measuring from space', lessons: [
			{ id: 'gps', title: 'How GPS finds you', about: 'Distances from four clocks', parts: [
				{ text: 'Each satellite says two things, over and over: <b>where it is, and what time it is</b>. The signal takes about 7 hundredths of a second to reach you. Multiply by the speed of light, and you have a distance.' },
				{ explore: 'fix', start: { many: 3 } },
				{ text: 'A billionth of a second is 30 cm. The satellites have atomic clocks. Yours has a cheap crystal, so it needs a <b>fourth satellite</b> to work out its own error.' },
				{ text: 'They only send. Your receiver only listens, and nobody knows that it’s there. There are about 31 GPS satellites, 20,200 km up. Most phones now use Europe’s, Russia’s and China’s as well, so you might have 30 in view.' },
				{ text: 'The <a href="/guides/maps/">Maps and GIS Guide</a> has tips on using one in the field.' },
			], check: { ask: 'Why are four satellites needed, when three distances fix a point?', choices: [['To correct the receiver’s own clock', true, 'Four unknowns: three for position, and one for time.'], ['In case one fails', false, 'Extra ones help, but that isn’t why it’s four.'], ['One for each direction', false, 'Each one helps with all of them.']] }, practice: ['space'], tool: 'xyz' },
			{ id: 'einstein', title: 'Clocks and Einstein', about: '38 millionths of a second a day', parts: [
				{ text: 'Time doesn’t run at the same speed everywhere. Einstein worked out two reasons, and GPS has to deal with both.' },
				{ explore: 'clocks', start: { days: 1 } },
				{ list: ['<b>Gravity slows time.</b> Satellites are higher up, so their clocks run fast.', '<b>Speed slows time.</b> They go at 3.9 km/s, so their clocks run slow. But only by a sixth as much.'] },
				{ text: 'So the clocks are built to tick slightly slow on the ground, and they’re right in orbit. People often say that GPS would drift 11 km a day otherwise. That’s how much each <b>distance</b> would be off. Much of it’s the same for every satellite, so the error in your position would be less, but still hopeless.' },
				{ text: 'Now it’s being turned around. The best clocks can feel a height difference of <b>a centimetre</b>, so they could measure heights.' },
			], check: { ask: 'Which effect is bigger for GPS satellites?', choices: [['Weaker gravity, which makes them run fast', true, '46 against 7.'], ['Their speed, which makes them run slow', false, 'That’s about a sixth as much.'], ['They’re equal', false, 'They’d be equal in an orbit about 3,200 km up.']] }, practice: ['space'], tool: 'terms' },
			{ id: 'spoils', title: 'What spoils a position', about: 'Air, walls and bad luck', parts: [
				{ explore: 'set_spoils', start: { which: 'The ionosphere' } },
				{ text: 'Height’s always worse than position, by about <b>1½ to 3 times</b>. All the satellites are above you, so there’s nothing to pin you from below.' },
				{ text: 'The errors aren’t random from second to second. They drift over minutes to hours. So averaging for 30 seconds makes the number steadier, and hardly any better. Come back a few hours later instead.' },
			], check: { ask: 'Your handheld shows ±3 m. You average for a minute. How much better is it?', choices: [['Hardly any', true, 'The error changes slowly, so you’ve averaged the same one.'], ['About eight times', false, 'That’s for errors that change every second.'], ['It’s now perfect', false, 'If only.']] }, practice: ['space'], tool: 'terms' },
			{ id: 'sharper', title: 'From metres to millimetres', about: 'WAAS, RTK, PPP and permanent stations', parts: [
				{ explore: 'set_sharper', start: { which: 'PPP' } },
				{ text: 'The trick in the best ones is to stop timing the message, and measure the <b>radio wave itself</b>. It’s 19 cm long, and a receiver can read it to a couple of millimetres. What it can’t see is how many whole waves came before. Working that out is most of the job.' },
				{ text: 'They answer in different <b>datums</b>. WAAS gives WGS84, or close to it. RTK gives whatever the base station was set to, right or wrong. PPP gives ITRF, and Canada’s service turns it into NAD83(CSRS) if you ask.' },
			], check: { ask: 'You need 2 cm, at a camp 300 km from any town, by tomorrow. Which one?', choices: [['PPP: record for hours, and send it away', true, 'It needs no base station nearby.'], ['RTK with a base in the nearest town', false, '300 km is far too far.'], ['WAAS', false, 'That’s a metre or two.']] }, practice: ['space'], tool: 'datum' },
			{ id: 'quasars', title: 'Listening to quasars', about: 'The fixed points at the edge of the universe', parts: [
				{ text: 'To know how the earth turns, you need something that <b>doesn’t move</b>. Stars drift. Quasars are bright galaxies billions of light years off, so far that they look still.' },
				{ explore: 'dishes', start: { angle: 45 } },
				{ text: 'Two telescopes record the same quasar, each with an atomic clock. Line up the recordings, and you get the delay between them, and so the distance. It’s called <b>VLBI</b>. Canada was among the first to do it, in 1967, from Algonquin Park to Penticton.' },
				{ text: 'It’s the only way to measure the earth’s angle against the universe. Without it, GPS would slowly lose track of which way the earth’s facing.' },
			], check: { ask: 'Why use quasars, and not stars in our own galaxy?', choices: [['They’re so far away that they don’t seem to move', true, 'Nearby stars shift over the years.'], ['They’re brighter to the eye', false, 'You need a telescope to see any.'], ['They orbit the earth', false, 'They’re billions of light years away.']] }, practice: ['space'], tool: 'cases' },
			{ id: 'frame', title: 'Putting it together', about: 'How ITRF is made', parts: [
				{ explore: 'set_techniques', start: { which: 'SLR' } },
				{ text: 'Each is good at something, and has gaps. At some sites, two or more stand side by side, and surveyors measure between them to a millimetre. Those <b>ties</b> let all four be solved together.' },
				{ text: 'What comes out is a list: about a thousand or more places, each with X, Y and Z, a date and a speed. That list is the <b>frame</b>. ITRF2020 is good to about <b>5 mm</b>, and drifts by less than half a millimetre a year.' },
				{ text: 'It seems like more than anyone could need. But the sea’s rising by a few millimetres a year. If your ruler drifts by one, you’ve got the climate wrong.' },
			], check: { ask: 'Which method is best at finding the earth’s centre?', choices: [['Lasers to satellites', true, 'They orbit the centre of mass, so their paths show where it is.'], ['Quasars', false, 'They’re so far off that they can’t tell where the centre is.'], ['Levelling', false, 'That only compares heights.']] }, practice: ['space'], tool: 'terms' },
		] },
		{ title: 'The bigger picture', lessons: [
			{ id: 'today', title: 'Who does this now', about: 'Canada, the provinces and the world', parts: [
				{ explore: 'set_today', start: { which: 'The Canadian Geodetic Survey' } },
				{ text: 'It’s a small field, and people in it worry about that. In some countries, more geodesists retire than are trained, while more depends on them: farms, phones, self-driving trucks, sea level. The UN’s resolution in 2015 was partly about this.' },
				{ text: 'Geologists are close neighbours. Gravity, plates, rebound and sinking ground are in both.' },
				{ explore: 'tale_space', start: { which: 'Canada links two telescopes' } },
			], check: { ask: 'Who decides when Saskatchewan changes to a new datum?', choices: [['The province', true, 'Ottawa changes its own, and each province chooses a time.'], ['The United States', false, 'They choose for themselves. The two countries work together.'], ['The UN', false, 'It encourages sharing, and sets no datums.']] }, practice: ['modern'], tool: 'terms' },
			{ id: 'open', title: 'What’s still unsolved', about: 'Open questions', parts: [
				{ explore: 'set_debates', start: { which: 'Can a clock measure height?' } },
				{ text: 'Notice how often the answer is “it depends what you measure from”. Every number in this guide rests on a choice that somebody made: a zero, a pole, a date. <b>Ask what it was</b>, and most of the mysteries go away.' },
			], check: { ask: 'Why does sea level research need a better frame than 5 mm?', choices: [['The sea only rises by a few millimetres a year', true, 'The ruler has to be steadier than what it measures.'], ['Ships need it', false, 'Metres are fine for ships.'], ['Waves are small', false, 'They’re much larger, and average out.']] }, practice: ['moving'], tool: 'terms' },
			{ id: 'places', title: 'Notable Saskatchewan places', about: 'Where you can see it here', parts: [
				{ explore: 'cases_places', start: { which: 'Regina’s benchmark 60S051' } },
			], check: { ask: 'Why does one benchmark in Regina have two heights?', choices: [['They’re in two height datums', true, 'CGVD28 and CGVD2013, 33 cm apart.'], ['It was moved', false, 'It’s one mark, in one place.'], ['One’s in feet', false, 'Both are in metres.']] }, practice: ['cases-places'], tool: 'cases' },
			{ id: 'otherplaces', title: 'Notable places outside Saskatchewan', about: 'From Greenwich to the Indian Ocean', parts: [
				{ explore: 'cases_otherplaces', start: { which: 'Laufenburg Bridge' } },
			], check: { ask: 'What went wrong at Laufenburg?', choices: [['A height correction was made the wrong way', true, 'So 27 cm became 54.'], ['Nobody knew the two countries’ heights differed', false, 'They knew, and allowed for it.'], ['The river rose', false, 'It was in the sums.']] }, practice: ['cases-otherplaces'], tool: 'cases' },
			{ id: 'glossary', title: 'Terminology', about: 'Pairs that are easily confused', parts: [
				{ list: ['<b>Ellipsoid</b> and <b>geoid:</b> smooth and made by a formula, or bumpy and made by gravity.', '<b>Ellipsoid</b> and <b>datum:</b> a shape, and a shape put in place.', '<b>Datum</b> and <b>projection:</b> where the earth model sits, and how it’s flattened. UTM is the second.', '<b>Epoch</b> and <b>version:</b> the date of the coordinates, and the edition of the datum.', '<b>Set</b> and <b>convert:</b> fix the label, or change the numbers.', '<b>NAD83</b> and <b>WGS84:</b> about 1.5 m apart here, and growing.', '<b>Precise</b> and <b>accurate:</b> steady, and right. GPS can be steady and wrong.', '<b>The pole</b> and the <b>magnetic pole:</b> metres of wander, or kilometres.'] },
				{ text: 'The rest are in the glossary, under Tools.' },
			], check: { ask: 'Ten GPS readings agree to 1 cm, and all are 2 m from the truth. What are they?', choices: [['Precise, but not accurate', true, 'A wrong datum does exactly this.'], ['Accurate, but not precise', false, 'It’s the other way around.'], ['Both', false, 'They’re 2 m off.']] }, practice: ['terms'], tool: 'terms' },
		] },
	];
	const LIST = PARTS.flatMap(({ lessons }) => lessons);
	return { PARTS, LIST, find: id => LIST.find(lesson => lesson.id === id) };
})();
