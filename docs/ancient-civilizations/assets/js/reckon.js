// The sums: numbers in four old systems, the Maya and Roman calendars, journeys, pyramids, the size of the Earth, how many people
// fields can feed, Caesar's cipher, a name in Egyptian signs, and old measures. Where each one comes from is in
// about/ancient-civilizations.md. Nothing here touches the page.
const Reckon = (function () {
	// ── Numbers ──
	const ROMAN = [[1000, 'M'], [900, 'CM'], [500, 'D'], [400, 'CD'], [100, 'C'], [90, 'XC'], [50, 'L'], [40, 'XL'], [10, 'X'], [9, 'IX'], [5, 'V'], [4, 'IV'], [1, 'I']];
	// 1 to 3,999: there's no agreed way to write more, and no zero
	function roman(number) { let left = number; return ROMAN.map(([value, sign]) => { const many = Math.floor(left / value); left -= many * value; return sign.repeat(many); }).join(''); }
	// "xiv" to 14, or null. It has to be written the usual way
	function fromRoman(words) { const signs = String(words).trim().toUpperCase(), WORTH = { I: 1, V: 5, X: 10, L: 50, C: 100, D: 500, M: 1000 }; if (!/^[IVXLCDM]+$/.test(signs)) return null; const each = [...signs].map(sign => WORTH[sign]), sum = each.reduce((all, value, i) => all + (value < (each[i + 1] ?? 0) ? -value : value), 0); return sum > 0 && sum < 4000 && roman(sum) === signs ? sum : null; }
	// The digits of a number, biggest first, counting in bases: 60 for Babylon, 20 for the Maya
	function digits(number, base) { const all = []; let left = number; do { all.unshift(left % base); left = Math.floor(left / base); } while (left); return all; }
	const EGYPT = [[1e6, 'a god with raised arms'], [1e5, 'a frog or tadpole'], [1e4, 'a finger'], [1000, 'a lotus'], [100, 'a coil of rope'], [10, 'a hobble for cattle'], [1, 'a stroke']];
	function egypt(number) { let left = number; return EGYPT.map(([value, sign]) => { const many = Math.floor(left / value); left -= many * value; return { value, sign, many }; }).filter(({ many }) => many); }

	// ── Calendars ──
	// The Maya count days from August 11, 3114 BCE (new calendar), day number 584,283: the match most scholars use
	const START = 584283, LONG = [144000, 7200, 360, 20, 1], ROUND = 18980;
	const DAYS = ['Imix', 'Ik’', 'Ak’bal', 'K’an', 'Chikchan', 'Kimi', 'Manik’', 'Lamat', 'Muluk', 'Ok', 'Chuwen', 'Eb’', 'Ben', 'Ix', 'Men', 'Kib’', 'Kab’an', 'Etz’nab’', 'Kawak', 'Ajaw'], MONTHS = ['Pop', 'Wo’', 'Sip', 'Sotz’', 'Sek', 'Xul', 'Yaxk’in', 'Mol', 'Ch’en', 'Yax', 'Sak’', 'Keh', 'Mak', 'K’ank’in', 'Muwan', 'Pax', 'K’ayab’', 'Kumk’u', 'Wayeb’'];
	function maya(number) { const count = number - START; if (count < 0) return null; let left = count; const long = LONG.map(size => { const many = Math.floor(left / size); left -= many * size; return many; }), year = (count + 348) % 365; return { count, long, written: long.join('.'), day: `${(count + 3) % 13 + 1} ${DAYS[(count + 19) % 20]}`, month: `${year % 20} ${MONTHS[Math.floor(year / 20)]}` }; }
	// "9.12.11.5.18" to a day number, or null
	function fromLong(words) { const parts = String(words).trim().split(/[.\s]+/); if (parts.length !== 5 || !parts.every(part => /^\d{1,2}$/.test(part))) return null; const each = parts.map(Number); return each[0] > 19 || each[1] > 19 || each[2] > 19 || each[3] > 17 || each[4] > 19 ? null : START + each.reduce((all, many, i) => all + many * LONG[i], 0); }

	// Roman dates count down, with both ends counted, to one of three named days. year is on the line with a zero
	const LATIN = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'], LENGTH = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];
	function romanDay(year, month, day) {
		const ides = [3, 5, 7, 10].includes(month) ? 15 : 13, nones = ides - 8, leap = month === 2 && year % 4 === 0, name = LATIN[month - 1], down = (many, what) => many === 1 ? what : many === 2 ? `The day before ${what[0].toLowerCase()}${what.slice(1)}` : `${many} days before ${what[0].toLowerCase()}${what.slice(1)}`, latin = (many, what) => many === 1 ? what : many === 2 ? `pridie ${what}` : `a.d. ${roman(many)} ${what}`;
		if (day === 1) return { words: `The Kalends of ${name}`, latin: 'Kalendae', many: 1 }; if (day <= nones) return { words: down(nones - day + 1, `The Nones of ${name}`), latin: latin(nones - day + 1, 'Nonas'), many: nones - day + 1 }; if (day <= ides) return { words: down(ides - day + 1, `The Ides of ${name}`), latin: latin(ides - day + 1, 'Idus'), many: ides - day + 1 };
		const next = `The Kalends of ${LATIN[month % 12]}`; if (leap && day === 24) return { words: `The second 6 days before ${next[0].toLowerCase()}${next.slice(1)}`, latin: 'a.d. bis VI Kalendas', many: 6, twice: true }; const many = leap && day > 24 ? 29 - day + 2 : LENGTH[month - 1] - day + 2; return { words: down(many, next), latin: latin(many, 'Kalendas'), many };
	}
	// Years since Rome was founded, by Varro's count: 753 BCE is year 1. year is as written, with no 0
	const city = year => year > 0 ? year + 753 : 754 + year;

	// ── Journeys ── kilometres a day. cost is against a ship, by weight, from Diocletian's price list of 301 CE
	const WAYS = [
		{ id: 'foot', name: 'On foot', speed: 30, note: 'Day after day, on a road' }, { id: 'army', name: 'An army, with its wagons', speed: 20, note: 'Then it has to build a camp' }, { id: 'ox', name: 'Ox cart', speed: 12, cost: 52, note: 'Slow, but it carries half a tonne' }, { id: 'donkey', name: 'Donkey caravan', speed: 25, note: 'About 75 kg on each' }, { id: 'horse', name: 'On your own horse', speed: 50, note: 'It needs rest, too' },
		{ id: 'relay', name: 'Royal riders, in relays', speed: 250, note: 'Persia’s and Rome’s, with fresh horses. Letters only' }, { id: 'runner', name: 'Inca runners, in relays', speed: 240, note: 'Later than the rest here, but too good to leave out' }, { id: 'boat', name: 'Riverboat, going down', speed: 65, cost: 5, note: 'Going up is about a third as fast' }, { id: 'ship', name: 'Ship, with a fair wind', speed: 160, cost: 1, note: 'By day and night. Hardly ever in winter' }, { id: 'against', name: 'Ship, into the wind', speed: 70, cost: 1, note: 'Or you wait in port' },
	];

	// ── Building and measuring ──
	const CUBIT = 0.5236;
	// A pyramid's size, slope and how fast the stone had to come. block is in tonnes. A seked is how many palms it goes in for each cubit up
	function pyramid({ base, high, years, days = 300, hours = 10, block = 2.5, heavy = 2.3 }) { const volume = base * base * high / 3, tonnes = volume * heavy, blocks = tonnes / block, each = blocks / (years * days); return { volume, tonnes, blocks, each, minutes: hours * 60 / each, slope: Math.atan(high / (base / 2)) * 180 / Math.PI, seked: base / 2 / high * 7 }; }
	// How big the Earth is, from two shadows at noon. angle is the difference between them, in degrees
	const TRUE = 40008, shadow = ({ stick, shadow }) => Math.atan(shadow / stick) * 180 / Math.PI, earth = ({ angle, far }) => { const around = 360 / angle * far; return { around, off: (around / TRUE - 1) * 100, parts: 360 / angle }; };
	// How many people so much land can feed. grain and seed are kg a hectare. rest is the share left empty each year. share is what's taken in tax
	function fields({ land, grain, seed, rest = 0, tax = 0, each = 220 }) { const sown = land * (1 - rest / 100), made = sown * grain, kept = sown * seed, left = made - kept, taken = left * tax / 100; return { sown, made, kept, left, taken, people: Math.max(0, (left - taken) / each), others: Math.max(0, taken / each), ratio: grain / seed }; }

	// ── Secret writing, and a name in Egyptian signs ──
	const caesar = (words, by) => words.replace(/[a-z]/gi, letter => { const start = letter < 'a' ? 65 : 97; return String.fromCharCode((letter.charCodeAt(0) - start + by % 26 + 26) % 26 + start); });
	// How much like English some words look: how often each letter turns up, against how often it should
	const USUAL = 'e12.7 t9.1 a8.2 o7.5 i7 n6.7 s6.3 h6.1 r6 d4.3 l4 c2.8 u2.8 m2.4 w2.4 f2.2 g2 y2 p1.9 b1.5 v1 k0.8 j0.15 x0.15 q0.1 z0.07'.split(' ').map(one => [one[0], Number(one.slice(1))]);
	function crack(words) { const letters = words.toLowerCase().replace(/[^a-z]/g, ''); if (!letters) return []; return Array.from({ length: 26 }, (_, by) => { const back = caesar(letters, -by); return { by, words: caesar(words, -by), off: USUAL.reduce((all, [letter, usual]) => { const want = usual / 100 * back.length, got = back.split(letter).length - 1; return all + (got - want) ** 2 / want; }, 0) }; }).sort((a, b) => a.off - b.off); }
	const SIGNS = { a: ['\u{1313F}', 'vulture'], y: ['\u{131CC}', 'two reeds'], i: ['\u{131CB}', 'reed'], w: ['\u{13171}', 'quail chick'], b: ['\u{130C0}', 'foot'], p: ['\u{132AA}', 'stool'], f: ['\u{13191}', 'horned viper'], m: ['\u{13153}', 'owl'], n: ['\u{13216}', 'water'], r: ['\u{1308B}', 'mouth'], h: ['\u{13254}', 'shelter'], kh: ['\u{1340D}', 'a round basket, maybe'], z: ['\u{13283}', 'door bolt'], s: ['\u{132F4}', 'folded cloth'], sh: ['\u{13219}', 'pool'], q: ['\u{1320E}', 'hill slope'], k: ['\u{133A1}', 'basket'], g: ['\u{133BC}', 'jar stand'], t: ['\u{133CF}', 'loaf'], ch: ['\u{1337F}', 'rope'], d: ['\u{130A7}', 'hand'], j: ['\u{13193}', 'cobra'], l: ['\u{130ED}', 'lion'] };
	const SOUNDS = [['tch', ['ch']], ['sch', ['sh']], ['sh', ['sh']], ['ch', ['ch']], ['kh', ['kh']], ['ph', ['f']], ['th', ['t']], ['ck', ['k']], ['qu', ['k', 'w']], ['ee', ['y']], ['oo', ['w']], ['ou', ['w']], ['x', ['k', 's']], ['v', ['f']], ['c', ['k']], ['o', ['w']], ['u', ['w']], ['e', ['i']]];
	function name(words) { let left = words.toLowerCase().normalize('NFD').replace(/[^a-z]/g, ''); const all = []; while (left) { const [from, to] = SOUNDS.find(([sound]) => left.startsWith(sound)) ?? [left[0], [left[0]]]; to.forEach(sound => { if (!(all.length && all.at(-1).sound === sound && from.length === 1)) all.push({ sound, sign: SIGNS[sound][0], picture: SIGNS[sound][1] }); }); left = left.slice(from.length); } return all; }

	// ── Measures ── in metres, kilograms and litres. Most varied from town to town, and over time
	const MEASURES = {
		long: { name: 'Length', unit: 'm', list: [['cubit', 'Royal cubit, Egypt', 0.5236], ['palm', 'Palm, Egypt', 0.0748], ['kush', 'Cubit, Babylon', 0.5], ['beru', 'Double-hour (beru), Babylon', 10800], ['parasang', 'Parasang, Persia', 5500], ['stadion', 'Stadion, Athens', 185], ['foot', 'Foot, Rome', 0.296], ['mile', 'Mile, Rome', 1480], ['chi', 'Foot (chi), Han China', 0.231], ['li', 'Li, Han China', 415.8], ['metre', 'Metre', 1], ['km', 'Kilometre', 1000], ['english', 'Foot, today', 0.3048], ['now', 'Mile, today', 1609.344]] },
		heavy: { name: 'Weight', unit: 'kg', list: [['talent', 'Talent, Babylon', 30.3], ['mina', 'Mina, Babylon', 0.505], ['shekel', 'Shekel, Babylon', 0.00842], ['deben', 'Deben, Egypt (New Kingdom)', 0.091], ['attic', 'Talent, Athens', 25.8], ['drachma', 'Drachma, Athens', 0.0043], ['libra', 'Pound (libra), Rome', 0.3272], ['indus', 'Indus weight', 0.0137], ['jin', 'Jin, Han China', 0.248], ['gram', 'Gram', 0.001], ['kilo', 'Kilogram', 1], ['pound', 'Pound, today', 0.45359237], ['ounce', 'Troy ounce', 0.0311034768]] },
		full: { name: 'Volume', unit: 'L', list: [['sila', 'Sila, Babylon', 1], ['gur', 'Gur, Babylon', 300], ['hekat', 'Hekat, Egypt', 4.8], ['medimnos', 'Medimnos, Athens', 52], ['modius', 'Modius, Rome', 8.7], ['amphora', 'Amphora, Rome', 26], ['litre', 'Litre', 1], ['cube', 'Cubic metre', 1000], ['gallon', 'US gallon', 3.785411784]] },
	};
	return { roman, fromRoman, digits, egypt, EGYPT, maya, fromLong, START, ROUND, DAYS, MONTHS, romanDay, city, WAYS, CUBIT, pyramid, shadow, earth, TRUE, fields, caesar, crack, SIGNS, name, MEASURES };
})();
