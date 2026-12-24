(function () {
	const { say, whole } = Draw, { readNumber, inBase, grouped, fits, stored, unstored, letters, hex, floating, size, lasting } = Bits, { SORTS, GROWTH } = Steps;

	// The lessons, the problems and the tabs are the shared part of every guide: learn.js. ToolParts is in learn-parts.js
	const learn = Learn({ key: 'cs-guide' }), { el, start, number, box, pasteBox, pills, result, problem } = learn;
	const { typed, figure, pair, note, table, select, example, unread, UNREAD } = ToolParts(learn);
	const commas = value => String(value).replace(/\B(?=(\d{3})+$)/g, ','), WIDTHS = [['8', '8 bits'], ['16', '16 bits'], ['32', '32 bits'], ['64', '64 bits']], mono = words => el('p', { className: 'letters', textContent: words });
	const SIZES = { KB: 1e3, MB: 1e6, GB: 1e9, TB: 1e12 };

	const TOOLS = {
		number: { name: 'Numbers', about: 'A number in binary, hex and ordinary digits, and how it’s stored.', fields: () => [box('number-words', 'Number', '255, 0xFF or 0b1111', 'text'), pills('number-base', 'Typed in', [['10', 'Ordinary'], ['2', 'Binary'], ['16', 'Hex']]), pills('number-width', 'Stored in', WIDTHS), example('number', { 'number-words': '-42', 'number-base': '10', 'number-width': '8' })],
			answer() {
				const words = String(typed('number-words')).trim(), base = Number(typed('number-base', '10')), bits = Number(typed('number-width', '8'));
				if (!words) return problem('Type a number. 0x in front means hex, and 0b means binary.');
				if (words.length > 80) return problem('That’s very long. Try 80 digits or fewer.');
				if (base === 10 && /^[-−]?\d*[.,]\d+$/.test(words) && !/^[-−]?\d{1,3}(,\d{3})+$/.test(words)) { const value = Number(words.replace(',', '.').replace('−', '-')), kept = floating(value); return [result(String(value).replace('-', '−'), kept.replace('-', '') === String(Math.abs(value)) ? 'A computer can keep this one exactly.' : 'A computer can’t keep this one exactly.'), el('h3', { textContent: 'What it really stores' }), mono(kept.replace('-', '−')), note('Decimals are usually kept in 64 bits. Only sums of halves, quarters, eighths and so on fit exactly, so most are a hair off. That’s why 0.1 + 0.2 isn’t quite 0.3.')]; }
				const value = readNumber(words, base);
				if (value === null) return problem({ 10: 'That isn’t an ordinary whole number. If it’s hex or binary, pick that above.', 2: 'Binary only has 0 and 1.', 16: 'Hex has 0 to 9 and A to F.' }[base]);
				const minus = value < 0n, top = 2n ** BigInt(bits), plain = !minus && value < top, fit = minus ? fits(value, bits) : plain, digits = fit ? stored(value, bits) : '';
				return [result(commas(value).replace('-', '−'), `${value < 0n ? '' : `It takes ${value.toString(2).length} bit${value.toString(2).length === 1 ? '' : 's'}. `}${fit ? '' : `It doesn’t fit in ${bits} bits.`}`.trim()), table(null, [['Ordinary', commas(value).replace('-', '−')], ['Binary', grouped(inBase(value, 2).replace('-', ''), 4).replace(/^/, minus ? '−' : '')], ['Hex', inBase(value, 16).replace('-', '−')], ['Octal', inBase(value, 8).replace('-', '−')]]),
					...(fit ? [el('h3', { textContent: `Stored in ${bits} bits` }), ...(bits === 8 ? [figure({ bulbs: { digits, heads: [minus ? '−128' : 128, 64, 32, 16, 8, 4, 2, 1] } })] : [mono(grouped(digits, 8))])] : []), ...(fit && minus ? [note(`For minus numbers, the first bit counts as minus its usual worth. This is called two’s complement. The same bits without a sign would be ${commas(BigInt(`0b${digits}`))}.`)] : []), ...(fit && !minus && !fits(value, bits) ? [note(`Read with a sign, those same bits would be ${commas(unstored(digits)).replace('-', '−')}.`)] : [])];
			} },

		bits: { name: 'Bits', about: 'And, or, xor and shifts, done bit by bit.', fields: () => [box('bits-one', 'First', '0xF0', 'text'), box('bits-two', 'Second', '0x3C', 'text'), pills('bits-how', 'Do', [['and', 'AND'], ['or', 'OR'], ['xor', 'XOR'], ['left', 'Shift left'], ['right', 'Shift right']]), note('Use 0x for hex and 0b for binary. A shift moves the first by as many places as the second.'), example('bits', { 'bits-one': '0b11001010', 'bits-two': '0x0F', 'bits-how': 'and' })],
			answer() {
				if (!String(typed('bits-one')).trim() || !String(typed('bits-two')).trim()) return problem('Type two whole numbers.');
				const [a, b] = ['bits-one', 'bits-two'].map(id => readNumber(typed(id))), how = typed('bits-how', 'and'), shifts = how === 'left' || how === 'right';
				if (a === null || b === null) return problem(`I can’t read the ${a === null ? 'first' : 'second'} one. Use 0x for hex and 0b for binary.`);
				if (a < 0n || b < 0n || a >= 2n ** 32n || b >= 2n ** 32n) return problem('Use whole numbers from 0 to 4,294,967,295.');
				if (shifts && b > 32n) return problem('Shift by 32 places or fewer.');
				const made = { and: a & b, or: a | b, xor: a ^ b, left: a << b, right: a >> b }[how], long = Math.max(8, Math.ceil(Math.max(...[a, made, ...(shifts ? [] : [b])].map(value => value.toString(2).length)) / 8) * 8), row = (name, value) => [name, grouped(value.toString(2).padStart(long, '0'), 8), `0x${inBase(value, 16)}`, commas(value)];
				return [result(commas(made), { and: 'On only where both are on. It’s used to keep some bits and clear the rest.', or: 'On where either is on. It’s used to turn bits on.', xor: 'On where they differ. Do it twice and you’re back where you started.', left: `Each place left doubles it: × ${commas(2n ** b)}.`, right: `Each place right halves it, and drops what’s left over: ÷ ${commas(2n ** b)}.` }[how]), el('div', { className: 'mono-table' }, table(['', 'Binary', 'Hex', 'Number'], [row('First', a), ...(shifts ? [] : [row('Second', b)]), row('Result', made)]))];
			} },

		text: { name: 'Text', about: 'The number and bytes behind each letter, and anything hidden in between.', fields: () => [pasteBox('text-words', 'Text', 'Café 🙂', 4), example('text', { 'text-words': 'Café 🙂' })],
			answer() {
				const words = String(typed('text-words'));
				if (!words) return problem('Type or paste some text.');
				if (words.length > 20000) return problem('That’s more than 20,000 letters. Paste a shorter piece.');
				const all = letters(words), bytes = all.reduce((sum, one) => sum + one.bytes.length, 0), HIDDEN = { 9: 'tab', 10: 'new line', 13: 'return', 32: 'space', 160: 'space that won’t break', 173: 'hidden hyphen', 8203: 'zero-width space', 8204: 'zero-width', 8205: 'joiner', 8206: 'left-to-right mark', 8207: 'right-to-left mark', 65039: 'emoji style', 65279: 'byte order mark' }, odd = all.filter(({ point }) => HIDDEN[point] && ![10, 32].includes(point));
				return [result(`${whole(all.length)} character${all.length === 1 ? '' : 's'}`, `${whole(bytes)} byte${bytes === 1 ? '' : 's'} in UTF-8.${all.every(({ point }) => point < 128) ? ' It’s all plain ASCII.' : ''}`, odd.length ? `Hidden in it: ${[...new Set(odd.map(({ point }) => HIDDEN[point]))].join(', ')}.` : ''), table(['Letter', 'Number', 'Unicode', 'Bytes'], all.slice(0, 60).map(({ letter, point, bytes }) => [HIDDEN[point] ?? letter, whole(point), `U+${hex(point, 4)}`, bytes.map(byte => hex(byte)).join(' ')])), ...(all.length > 60 ? [note(`Showing the first 60 of ${whole(all.length)}.`)] : []), note('Some things that look like one letter are several joined together, like families and flags.')];
			} },

		size: { name: 'Files', about: 'How big a picture is, and how long a file takes to send.', fields: () => [pills('size-what', 'Work out', [['time', 'Time to send'], ['photo', 'Size of a picture'], ['sound', 'Size of a recording']], () => learn.showTool('size')), ...({ photo: () => [pair(box('size-wide', 'Dots across', '4000'), box('size-tall', 'Dots down', '3000')), select('size-depth', 'Colour', [['24', 'Full colour (24 bits)'], ['32', 'With see-through (32 bits)'], ['8', 'Greys (8 bits)'], ['1', 'Black and white (1 bit)']])], sound: () => [pair(box('size-minutes', 'Minutes', '3'), select('size-rate', 'Quality', [['44100', 'CD (44,100 a second)'], ['48000', 'Video (48,000)'], ['96000', 'Studio (96,000, 24 bits)'], ['8000', 'Phone (8,000)']])), select('size-sides', 'Channels', [['2', 'Stereo'], ['1', 'Mono']])] }[typed('size-what', 'time')] ?? (() => [pair(box('size-many', 'File size', '5'), select('size-unit', 'In', [['GB', 'GB'], ['MB', 'MB'], ['KB', 'KB'], ['TB', 'TB']])), box('size-speed', 'Speed, Mbps', '100')]))(), example('size', { 'size-what': 'time', 'size-many': '5', 'size-unit': 'GB', 'size-speed': '100' })],
			answer() {
				const what = typed('size-what', 'time');
				if (what === 'time') { const many = number('size-many'), speed = number('size-speed'); if (unread(['size-many', 'size-speed'])) return problem(UNREAD); if (many === null || speed === null) return problem('Type the size of the file and the speed.'); if (!(many > 0 && speed > 0)) return problem('They have to be above zero.'); const bytes = many * SIZES[typed('size-unit', 'GB')], seconds = bytes * 8 / speed / 1e6; return [result(`About ${lasting(seconds)}`, `${say(speed)} Mbps is ${say(speed / 8)} MB a second. Speeds are in bits, and there are 8 in a byte.`), table(['At', 'It takes'], [10, 50, 250, 1000].map(other => [`${whole(other)} Mbps`, lasting(bytes * 8 / other / 1e6)])), note('Real speeds are often a bit lower than what you pay for, and Wi-Fi can be much lower. Upload is usually slower than download.')]; }
				if (what === 'photo') { const wide = number('size-wide'), tall = number('size-tall'), depth = Number(typed('size-depth', '24')); if (unread(['size-wide', 'size-tall'])) return problem(UNREAD); if (wide === null || tall === null) return problem('Type how many dots across and down.'); if (!(wide >= 1 && tall >= 1 && wide * tall <= 1e12)) return problem('Use whole numbers from 1 up.'); const bytes = wide * tall * depth / 8; return [result(size(bytes), `${whole(wide)} × ${whole(tall)} is ${say(wide * tall / 1e6)} megapixels, at ${depth === 1 ? '1 bit' : `${depth} bits`} each.`), note('That’s before it’s squeezed, and it’s what it takes in memory. As a file, a JPEG photo is often a tenth of that, and a simple drawing saved as PNG can be a hundredth.'), note(`Printed at 300 dots an inch, it’s ${say(wide / 300)} by ${say(tall / 300)} inches.`)]; }
				const minutes = number('size-minutes'), rate = Number(typed('size-rate', '44100')), sides = Number(typed('size-sides', '2')), deep = rate === 96000 ? 24 : 16;
				if (unread(['size-minutes'])) return problem(UNREAD); if (minutes === null) return problem('Type how many minutes.'); if (!(minutes > 0)) return problem('It has to be above zero.');
				const bytes = minutes * 60 * rate * sides * deep / 8;
				return [result(size(bytes), `${whole(rate)} numbers a second, ${deep} bits each${sides === 2 ? ', for each ear' : ''}.`), note(`As an MP3 at 192 kbps, it would be about ${size(minutes * 60 * 192000 / 8)}.`)];
			} },

		sort: { name: 'Sort', about: 'Watch your own numbers get sorted, and count the work each way takes.', fields: () => [pasteBox('sort-list', 'Numbers', '34, 12, 58, 7, 46', 3), pills('sort-how', 'Sort', Object.entries(SORTS).map(([id, { name }]) => [id, name])), box('sort-step', 'Stop at step (or leave empty)', ''), example('sort', { 'sort-list': '34, 12, 58, 7, 46, 23, 61, 18', 'sort-how': 'quick', 'sort-step': '' })],
			answer() {
				const words = String(typed('sort-list')).replace(/−/g, '-').split(/[\s,;]+/).filter(Boolean), list = words.map(Number), stop = number('sort-step');
				if (!list.length) return problem('Type some numbers, with spaces or commas between them.');
				if (!list.every(Number.isFinite)) return problem(`I can’t read “${words[list.findIndex(value => !Number.isFinite(value))].slice(0, 20)}”. Only numbers, please.`);
				if (list.length < 2 || list.length > 60) return problem('Use from 2 to 60 numbers.');
				if (stop !== null && !(Number.isInteger(stop) && stop >= 0)) return problem('The step is a whole number, from 0.');
				const how = typed('sort-how', 'bubble'), { frames, looks, moves } = SORTS[how].run(list), at = stop === null ? frames.length - 1 : Math.min(stop, frames.length - 1), all = Object.entries(SORTS).map(([id, sort]) => ({ id, name: sort.name, ...sort.run(list) }));
				return [result(at === frames.length - 1 ? 'Sorted' : `Step ${at} of ${frames.length - 1}`, `${looks} comparisons and ${moves} ${how === 'merge' ? 'numbers put in place' : `swap${moves === 1 ? '' : 's'}`} in all.`, SORTS[how].about), figure({ columns: frames[at] }), ...(at === frames.length - 1 ? [el('p', { textContent: frames[at].list.map(value => say(value, 10)).join(', ') })] : []), el('h3', { textContent: 'Comparisons, each way' }), figure({ bars: { label: 'Comparisons', rows: all.map(({ id, name, looks }) => ({ name: `${name}, ${SORTS[id].growth}`, value: looks, note: String(looks), look: id === how ? 'fill-second' : 'fill-main' })) } })];
			} },

		growth: { name: 'Growth', about: 'How long something will take with more data, from how long it takes now.', fields: () => [pair(box('growth-now', 'Data now', '1000'), box('growth-time', 'Takes, seconds', '2')), box('growth-then', 'Data later', '50000'), example('growth', { 'growth-now': '1000', 'growth-time': '2', 'growth-then': '50000' })],
			answer() {
				const ids = ['growth-now', 'growth-time', 'growth-then'], [now, time, then] = ids.map(number);
				if (unread(ids)) return problem(UNREAD);
				if ([now, time, then].some(value => value === null)) return problem('Type how much data there is now, how long it takes, and how much there will be.');
				if (!(now >= 1 && time > 0 && then >= 1 && now <= 1e12 && then <= 1e12)) return problem('Use numbers above zero, up to a trillion.');
				const rows = Object.entries(GROWTH).map(([id, [name, about, rule]]) => [name, about, id === 'double' ? (then - now) * Math.log10(2) + Math.log10(time) : Math.log10(time * rule(then) / rule(now))]), tell = power => power > 17.6 ? 'longer than the universe has been here' : power > 9 ? `${say(10 ** power / 31557600)} years` : power < -9 ? 'no time at all' : lasting(10 ** power);
				return [result(`${say(then / now)} times the data`, 'How much longer it takes depends on how the work grows:'), table(['Growth', 'Like', 'It would take'], rows.map(([name, about, power]) => [name, about, tell(power)])), note('To find out which yours is, time it with some data, and again with twice as much. Twice the time means O(n). Four times means O(n²).')];
			} },

		guess: { name: 'Passwords', about: 'How long a kind of password would take to guess. Don’t type a real one.', fields: () => [pills('guess-kind', 'Made of', [['words', 'Random words'], ['mixed', 'Letters, numbers, symbols'], ['letters', 'Letters and numbers'], ['small', 'Small letters'], ['digits', 'Numbers only']]), box('guess-long', 'How many', '5'), pills('guess-speed', 'Guessed by', [['fast', 'A thief with a leaked list'], ['slow', 'The same, if the site was careful'], ['online', 'Someone at the sign-in page']]), example('guess', { 'guess-kind': 'words', 'guess-long': '5', 'guess-speed': 'fast' })],
			answer() {
				const kind = typed('guess-kind', 'words'), long = number('guess-long'), who = typed('guess-speed', 'fast');
				if (long === null) return problem(kind === 'words' ? 'Type how many words.' : 'Type how many characters.');
				if (!(Number.isInteger(long) && long >= 1 && long <= 200)) return problem('Use a whole number from 1 to 200.');
				const each = { words: 7776, mixed: 95, letters: 62, small: 26, digits: 10 }[kind], rate = { fast: 1e11, slow: 1e4, online: 10 }[who], power = long * Math.log10(each) - Math.log10(2 * rate), bits = long * Math.log2(each);
				return [result(power > 17.6 ? 'Longer than the universe has been here' : power > 7.5 ? `About ${say(10 ** (power - 7.499))} years` : `About ${lasting(10 ** power)}`, `On average, at ${rate >= 1e6 ? `${say(rate / 1e9)} billion` : whole(rate)} guesses a second.`, `That’s ${say(bits)} bits: ${whole(each)} choices, ${long} time${long === 1 ? '' : 's'} over.`), figure({ bars: { label: 'Bits', unit: '', most: 140, rows: [['Yours', bits], ['Weak', 40], ['Good', 65], ['More than enough', 100]].map(([name, value], i) => ({ name, value, look: i ? 'fill-soft' : 'fill-second' })) } }), note('Only if it’s truly random. A name, a date or a word with a 3 for an E is guessed almost at once, since thieves try those first. The words are from a list of 7,776.'), note('And length won’t help if you use it on two sites, or type it into a fake one.')];
			} },
	};

	start(TOOLS);
})();
