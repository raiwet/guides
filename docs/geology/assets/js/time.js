// Geological time, and what happened when. Ages are in millions of years.
//   EONS, ERAS, PERIODS, EPOCHS   { name, from, to }: from is the older end. The ages are the International
//                                 Commission on Stratigraphy's chart (2024/12; the 2026/06 one hasn't changed these)
//   EVENTS                        { name, at, what }, oldest first. Rounded: many of these are still argued about
//   CLOCKS                        ways to date a rock: half is the half-life, dates is what it works on
//   where(at)                     the eon, era, period and epoch an age is in
//   age(id, ratio)                how old, in millions of years, from new atoms ÷ old atoms
const Time = (function () {
	const make = rows => rows.map(([name, from, to]) => ({ name, from, to }));
	const EONS = make([['Hadean', 4567, 4031], ['Archean', 4031, 2500], ['Proterozoic', 2500, 538.8], ['Phanerozoic', 538.8, 0]]);
	const ERAS = make([['Eoarchean', 4031, 3600], ['Paleoarchean', 3600, 3200], ['Mesoarchean', 3200, 2800], ['Neoarchean', 2800, 2500], ['Paleoproterozoic', 2500, 1600], ['Mesoproterozoic', 1600, 1000], ['Neoproterozoic', 1000, 538.8], ['Paleozoic', 538.8, 251.902], ['Mesozoic', 251.902, 66], ['Cenozoic', 66, 0]]);
	const PERIODS = make([['Siderian', 2500, 2300], ['Rhyacian', 2300, 2050], ['Orosirian', 2050, 1800], ['Statherian', 1800, 1600], ['Calymmian', 1600, 1400], ['Ectasian', 1400, 1200], ['Stenian', 1200, 1000], ['Tonian', 1000, 720], ['Cryogenian', 720, 635], ['Ediacaran', 635, 538.8], ['Cambrian', 538.8, 486.85], ['Ordovician', 486.85, 443.1], ['Silurian', 443.1, 419.62], ['Devonian', 419.62, 358.86], ['Carboniferous', 358.86, 298.9], ['Permian', 298.9, 251.902], ['Triassic', 251.902, 201.4], ['Jurassic', 201.4, 143.1], ['Cretaceous', 143.1, 66], ['Paleogene', 66, 23.04], ['Neogene', 23.04, 2.58], ['Quaternary', 2.58, 0]]);
	const EPOCHS = make([['Mississippian', 358.86, 323.4], ['Pennsylvanian', 323.4, 298.9], ['Paleocene', 66, 56], ['Eocene', 56, 33.9], ['Oligocene', 33.9, 23.04], ['Miocene', 23.04, 5.333], ['Pliocene', 5.333, 2.58], ['Pleistocene', 2.58, 0.0117], ['Holocene', 0.0117, 0]]);
	const EVENTS = [
		['The Earth forms', 4567, 'Dust and rock around the young Sun clump together. The Moon follows soon after, likely from a huge crash.'],
		['The oldest crystal known', 4400, 'A zircon from Western Australia, older than any whole rock.'],
		['The oldest rock known', 4030, 'The Acasta gneiss, in the Northwest Territories.'],
		['Life', 3500, 'Mounds built by microbes, called stromatolites. Life may be older still.'],
		['Oxygen builds up in the air', 2400, 'Microbes had been making it for a long time. Iron rusts out of the sea in banded iron.'],
		['The Canadian Shield comes together', 1800, 'Older pieces of crust crash together. The mountains that rose across northern Saskatchewan have worn down to their roots.'],
		['The Athabasca sand', 1700, 'Rivers bury those roots under sand. Uranium later gathers where the two meet.'],
		['Ice nearly covers the Earth', 700, 'Ice reaches the tropics, at least twice.'],
		['Animals everywhere', 520, 'In the Cambrian, most of the main kinds of animal show up as fossils within some 20 million years.'],
		['Plants on land', 470, 'Small and moss-like at first. Forests take another 80 million years.'],
		['The potash sea', 385, 'A shallow sea over Saskatchewan gets cut off, and dries. It leaves salt, and the world’s biggest potash beds.'],
		['The coal forests', 310, 'Swamp forests are buried, and become much of the world’s coal.'],
		['The worst extinction', 252, 'Huge eruptions in Siberia. Most kinds of sea life are gone.'],
		['Dinosaurs', 235, 'Small and rare at first. They take over after another extinction, 201 million years ago.'],
		['Pangaea breaks up', 200, 'The one big continent splits, and the Atlantic starts to open.'],
		['A sea across the Prairies', 95, 'It runs from the Arctic to the Gulf of Mexico, and leaves the grey shale under most of southern Saskatchewan.'],
		['The Rockies', 70, 'The west coast is squeezed, and rock is shoved east in sheets. Sand and mud wash out over the Prairies.'],
		['The asteroid', 66, 'It hits Mexico, and ends the dinosaurs, except for birds. A thin layer from it can be found in southern Saskatchewan.'],
		['India hits Asia', 50, 'The Himalayas start to rise. They’re still rising.'],
		['The ice ages', 2.58, 'Ice sheets come and go, dozens of times.'],
		['Us', 0.3, 'The oldest fossils of our own species, in Africa.'],
		['The last ice at its biggest', 0.021, 'All of Saskatchewan but a few hilltops is under the ice.'],
	].map(([name, at, what]) => ({ name, at, what }));
	const CLOCKS = [
		{ id: 'uranium', name: 'Uranium-238 to lead-206', half: 4468, dates: 'Zircon crystals, in granite and volcanic ash', from: 1, to: 4567 },
		{ id: 'uranium-235', name: 'Uranium-235 to lead-207', half: 703.8, dates: 'The same zircons. If both clocks agree, the date is good', from: 1, to: 4567 },
		{ id: 'potassium', name: 'Potassium-40 to argon-40', half: 1250, dates: 'Lava, mica and feldspar', from: 0.1, to: 4567 },
		{ id: 'rubidium', name: 'Rubidium-87 to strontium-87', half: 49610, dates: 'Mica, feldspar and whole rocks', from: 10, to: 4567 },
		{ id: 'samarium', name: 'Samarium-147 to neodymium-143', half: 106000, dates: 'Old, dark rocks, and garnet', from: 200, to: 4567 },
		{ id: 'rhenium', name: 'Rhenium-187 to osmium-187', half: 41600, dates: 'Molybdenite, so the ore itself', from: 1, to: 4567 },
		{ id: 'carbon', name: 'Carbon-14', half: 0.0057, dates: 'Wood, bone, shell and charcoal', from: 0.0003, to: 0.05 },
	];
	// Potassium-40 mostly turns into calcium. Only this share becomes argon
	const TO_ARGON = 0.581 / 5.543;
	const find = (list, at) => list.find(({ from, to }) => at <= from && (at > to || (to === 0 && at >= 0)))?.name ?? null;
	const where = at => ({ eon: find(EONS, at), era: find(ERAS, at), period: find(PERIODS, at), epoch: find(EPOCHS, at) });
	const clock = id => CLOCKS.find(one => one.id === id);
	const age = (id, ratio) => clock(id).half / Math.LN2 * Math.log(1 + ratio / (id === 'potassium' ? TO_ARGON : 1));
	const ratio = (id, at) => (Math.exp(at * Math.LN2 / clock(id).half) - 1) * (id === 'potassium' ? TO_ARGON : 1);
	// If all of time were one year: the day it falls on
	const DAYS = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31], MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
	function day(at) {
		const into = Math.min(364.99999, (4567 - at) / 4567 * 365);
		let left = Math.floor(into), month = 0;
		while (left >= DAYS[month]) left -= DAYS[month++];
		const toGo = at / 4567 * 365 * 24 * 60;  // minutes to midnight on the last day
		return `${MONTHS[month]} ${left + 1}${toGo < 60 ? `, ${toGo < 2 ? `${Math.max(1, Math.round(toGo * 60))} seconds` : `${Math.round(toGo)} minutes`} before midnight` : ''}`;
	}
	const write = at => at === 0 ? 'now' : at >= 1000 ? `${Number((at / 1000).toPrecision(4))} billion years` : at >= 1 ? `${Number(at.toPrecision(4))} million years` : `${Draw.whole(Number((at * 1e6).toPrecision(3)))} years`;
	return { EONS, ERAS, PERIODS, EPOCHS, EVENTS, CLOCKS, where, clock, age, ratio, day, write };
})();
