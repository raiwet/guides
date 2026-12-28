// Geological time, and what happened when. Ages are in millions of years. Shared by the Geology, Geologic Time, Fossils and
// Dinosaurs Guides. The Mineral Systems Guide uses where(). Load it after learn-parts.js, with time.css if the drawings are used. Nothing here touches the page.
//   EONS, ERAS, PERIODS, EPOCHS   { name, from, to }: from is the older end. The ages are the International
//                                 Commission on Stratigraphy's chart, 2026/06. To update it, change these and STAGES
//   STAGES                        the smallest parts, { name, from, to, period }
//   figures                       drawings: column, zoom and spans. Spread them into a guide's Figures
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
	// Each stage by its older end. It lasts until the next one starts
	const STAGES = (rows => rows.map(([name, from], i) => { const next = rows[i + 1]?.[1] ?? 0; return { name, from, to: next, period: PERIODS.find(one => from <= one.from && from > one.to).name }; }))([
		['Fortunian', 538.8], ['Stage 2', 529], ['Stage 3', 521], ['Stage 4', 514.5], ['Wuliuan', 506.5], ['Drumian', 504.5], ['Guzhangian', 500.5], ['Paibian', 497], ['Jiangshanian', 494.2], ['Stage 10', 491],
		['Tremadocian', 486.85], ['Floian', 477.1], ['Dapingian', 471.3], ['Darriwilian', 469.4], ['Sandbian', 458.2], ['Katian', 452.8], ['Hirnantian', 445.2],
		['Rhuddanian', 443.1], ['Aeronian', 440.5], ['Telychian', 438.6], ['Sheinwoodian', 432.9], ['Homerian', 430.6], ['Gorstian', 426.7], ['Ludfordian', 425], ['Pridoli', 422.7],
		['Lochkovian', 419.62], ['Pragian', 413.02], ['Emsian', 410.62], ['Eifelian', 393.47], ['Givetian', 387.95], ['Frasnian', 382.31], ['Famennian', 372.15],
		['Tournaisian', 358.86], ['Visean', 346.7], ['Serpukhovian', 330.3], ['Bashkirian', 323.4], ['Moscovian', 315.2], ['Kasimovian', 307], ['Gzhelian', 303.7],
		['Asselian', 298.9], ['Sakmarian', 293.52], ['Artinskian', 290.1], ['Kungurian', 283.3], ['Roadian', 274.4], ['Wordian', 266.9], ['Capitanian', 264.28], ['Wuchiapingian', 259.857], ['Changhsingian', 254.14],
		['Induan', 251.902], ['Olenekian', 250.8], ['Anisian', 247], ['Ladinian', 241.464], ['Carnian', 237], ['Norian', 227.3], ['Rhaetian', 205.7],
		['Hettangian', 201.4], ['Sinemurian', 199.5], ['Pliensbachian', 192.9], ['Toarcian', 184.2], ['Aalenian', 174.7], ['Bajocian', 170.9], ['Bathonian', 168.2], ['Callovian', 165.3], ['Oxfordian', 161.5], ['Kimmeridgian', 154.8], ['Tithonian', 149.2],
		['Berriasian', 143.1], ['Valanginian', 137.05], ['Hauterivian', 132.6], ['Barremian', 125.77], ['Aptian', 121.4], ['Albian', 113.2], ['Cenomanian', 100.5], ['Turonian', 93.9], ['Coniacian', 89.8], ['Santonian', 85.7], ['Campanian', 83.6], ['Maastrichtian', 72.2],
		['Danian', 66], ['Selandian', 61.66], ['Thanetian', 59.24], ['Ypresian', 56], ['Lutetian', 48.07], ['Bartonian', 41.03], ['Priabonian', 37.71], ['Rupelian', 33.9], ['Chattian', 27.3],
		['Aquitanian', 23.04], ['Burdigalian', 20.45], ['Langhian', 15.98], ['Serravallian', 13.82], ['Tortonian', 11.63], ['Messinian', 7.246], ['Zanclean', 5.333], ['Piacenzian', 3.6],
		['Gelasian', 2.58], ['Calabrian', 1.8], ['Chibanian', 0.774], ['Late Pleistocene', 0.129], ['Greenlandian', 0.0117], ['Northgrippian', 0.0082], ['Meghalayan', 0.0042],
	]);
	const EVENTS = [
		['The Earth forms', 4567, 'Dust and rock around the young Sun clump together. The Moon follows soon after, likely from a huge crash.'],
		['The oldest crystal known', 4400, 'A zircon from Western Australia, older than any whole rock.'],
		['The oldest rock known', 4030, 'The Acasta gneiss, in the Northwest Territories. Rock in northern Quebec may be older, at about 4,160, but that’s still argued over.'],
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
	const where = at => ({ eon: find(EONS, at), era: find(ERAS, at), period: find(PERIODS, at), epoch: find(EPOCHS, at), stage: at <= 538.8 ? find(STAGES, at) : null });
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
	// ── Drawings. Each name has its own colour on the chart, in time.css ──
	const look = name => `time-${name.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`;
	// Names stacked up, oldest at the bottom. rows: [{ name, from, to }], youngest first. even: all the same height, or to scale
	function column({ rows, picked = '', even = true, ages = true, blank = '', label = 'Part of the time chart' }) {
		const { svg, rect, text, line, say } = Draw, high = 26, tall = even ? rows.length * high : Math.max(190, rows.length * 17), [top, low] = [rows[0].to, rows.at(-1).from], size = ({ from, to }) => even ? high : (from - to) / (low - top) * tall; let y = 8;
		const made = rows.map(row => { const h = size(row), at = y; y += h; const small = h < 13, isBlank = row.name === blank; return rect(78, at, 176, h, `${isBlank ? 'time-blank' : look(row.name)} time-edge`) + (small ? '' : text(166, at + h / 2 + 4.5, isBlank ? '?' : row.name, isBlank ? 'on-pale' : `${look(row.name)}-name`)) + (row.name === picked ? rect(76, at - 1, 180, h + 2, 'time-picked', 3) : '') + (ages && h > 9 ? text(72, at + h + 4, say(row.from, 5), 'small at-end') : '') + (small ? line(254, at + h / 2, 262, at + h / 2, 'grid') + (h > 6 ? text(266, at + h / 2 + 4, row.name, 'small at-start') : '') : ''); }).join('');
		return svg(340, y + 12, `${label}, youngest at the top: ${rows.map(({ name }) => name === blank ? 'one to name' : name).join(', ')}`, made + (ages ? text(72, 12, top ? say(top, 5) : 'now', 'small at-end') : ''));
	}
	// One moment, on three bars that zoom in: all of time, then since animals, then its own era
	function zoom({ at }) {
		const { svg, rect, text, line, path, dot } = Draw, isOld = at > 538.8, bars = isOld ? [EONS] : [EONS, ERAS.slice(-3), PERIODS.filter(({ from, to }) => { const era = ERAS.slice(-3).find(one => at <= one.from && (at > one.to || !one.to)) ?? ERAS.at(-1); return from <= era.from && to >= era.to; })], WIDE = 328;
		const X = (bar, age) => 6 + (bar[0].from - age) / (bar[0].from - bar.at(-1).to) * WIDE;
		return svg(340, isOld ? 84 : 232, `${write(at)} ago, on all of time${isOld ? '' : ', then zoomed in twice'}`, bars.map((bar, i) => { const y = 24 + i * 74, x = X(bar, at), next = bars[i + 1]; return (next ? path([[X(bar, next[0].from), y + 30], [X(bar, next.at(-1).to), y + 30], [334, y + 74], [6, y + 74]], 'fill-faint', true) : '') + bar.map(({ name, from, to }) => { const a = X(bar, from), w = X(bar, to) - a, fits = w > name.length * 6.4 + 4; return rect(a, y, w, 30, `${look(name)} time-edge`) + (w > 16 ? text(a + w / 2, y + 19, fits ? name : `${name.slice(0, Math.max(1, Math.floor(w / 8) - 1))}.`, `${look(name)}-name small`) : ''); }).join('') + line(x, y - 6, x, y + 36, 'series look-second') + dot(x, y - 8, 'spot fill-second', 6); }).join('') + text(6, 11, 'all of time', 'small at-start') + (isOld ? text(334, 78, 'now', 'small at-end') : ''));
	}
	// Bars along a line of time, older at the left. rows: [{ name, from, to, look }]. shade: [from, to]
	function spans({ rows, from, to, shade }) {
		const { svg, rect, text, line, say } = Draw, left = 104, wide = 226, X = at => left + (from - at) / (from - to) * wide, high = 28, tall = rows.length * high + 26, ticks = Draw.steps(to, from, 4);
		return svg(340, tall, rows.map(({ name, from: a, to: b }) => `${name}, ${say(a)} to ${say(b)} million years ago`).join('. '), (shade ? rect(X(shade[0]), 0, X(shade[1]) - X(shade[0]), tall - 22, 'fill-soft') : '') + ticks.map(tick => line(X(tick), 0, X(tick), tall - 22, 'grid') + text(X(tick), tall - 7, say(tick), 'small')).join('') + rows.map(({ name, from: a, to: b, look = 'fill-main' }, i) => (words => words.map((part, j) => text(left - 8, i * high + (words.length > 1 ? 12 + j * 13 : 19), part, words.length > 1 ? 'small at-end' : 'bar-name at-end')).join(''))(Draw.wrap(name, 15).slice(0, 2)) + rect(X(a), i * high + 8, Math.max(3, X(b) - X(a)), 13, look, 6)).join(''));
	}

	return { EONS, ERAS, PERIODS, EPOCHS, STAGES, EVENTS, CLOCKS, look, figures: { column, zoom, spans }, where, clock, age, ratio, day, write };
})();
