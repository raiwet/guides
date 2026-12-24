// How information is stored: numbers, letters, colours and files. Nothing here touches the page.
//   readNumber(words)       any of 255, 0xFF, 0b1111 or 0o17 to a BigInt, or null
//   inBase(value, base)     a BigInt written in base 2, 8, 10 or 16
//   stored(value, bits)     how a whole number is kept in so many bits, with minus signs (two's complement)
//   letters(words)          each letter with its Unicode number and its bytes (UTF-8)
//   floating(value)         the exact number a computer keeps when you type a decimal
const Bits = (function () {
	const BASES = { 2: '0b', 8: '0o', 16: '0x' }, DIGITS = { 2: /^[01]+$/, 8: /^[0-7]+$/, 10: /^\d+$/, 16: /^[0-9a-f]+$/i };
	function readNumber(words, base = 10) {
		let text = String(words).trim().replace(/[\s,_]/g, '').replace('\u2212', '-'); const minus = text.startsWith('-');
		if (minus) text = text.slice(1);
		const marked = Object.entries(BASES).find(([, mark]) => text.toLowerCase().startsWith(mark)) ?? (text.startsWith('#') ? ['16', '#'] : null);
		if (marked) { base = Number(marked[0]); text = text.slice(marked[1].length); }
		if (!DIGITS[base].test(text)) return null;
		const value = BigInt(base === 10 ? text : BASES[base] + text);
		return minus ? -value : value;
	}
	const inBase = (value, base) => (value < 0n ? '-' : '') + (value < 0n ? -value : value).toString(base).toUpperCase();
	const grouped = (digits, size) => digits.replace(new RegExp(`\\B(?=(.{${size}})+$)`, 'g'), ' ');
	const fits = (value, bits) => value >= -(2n ** BigInt(bits - 1)) && value < 2n ** BigInt(bits - 1);
	const stored = (value, bits) => BigInt.asUintN(bits, value).toString(2).padStart(bits, '0');
	const unstored = digits => BigInt.asIntN(digits.length, BigInt(`0b${digits}`));

	function bytes(point) {
		if (point < 0x80) return [point];
		if (point < 0x800) return [0xc0 | point >> 6, 0x80 | point & 63];
		if (point < 0x10000) return [0xe0 | point >> 12, 0x80 | point >> 6 & 63, 0x80 | point & 63];
		return [0xf0 | point >> 18, 0x80 | point >> 12 & 63, 0x80 | point >> 6 & 63, 0x80 | point & 63];
	}
	const hex = (value, size = 2) => value.toString(16).toUpperCase().padStart(size, '0');
	const letters = words => [...String(words)].map(letter => { const point = letter.codePointAt(0); return { letter, point, bytes: bytes(point) }; });

	// The exact value of a decimal as it's kept, written out in full
	function floating(value) {
		const view = new DataView(new ArrayBuffer(8)); view.setFloat64(0, value);
		const raw = view.getBigUint64(0), size = Number(raw >> 52n & 2047n), front = raw & 2n ** 52n - 1n;
		if (size === 2047) return null;
		if (value === 0) return '0';
		let top = size ? front | 2n ** 52n : front, power = (size || 1) - 1075;
		while (power < 0 && top % 2n === 0n && top) { top /= 2n; power++; }
		if (power >= 0) return (raw >> 63n ? '-' : '') + String(top * 2n ** BigInt(power));
		const digits = String(top * 5n ** BigInt(-power)).padStart(-power + 1, '0'), cut = digits.length + power;
		return `${raw >> 63n ? '-' : ''}${digits.slice(0, cut)}.${digits.slice(cut)}`;
	}

	const GATES = { and: ['AND', (a, b) => a & b], or: ['OR', (a, b) => a | b], xor: ['XOR', (a, b) => a ^ b], nand: ['NAND', (a, b) => 1 - (a & b)], nor: ['NOR', (a, b) => 1 - (a | b)] };

	// Bytes, the way people say them
	const size = bytes => { const names = ['bytes', 'KB', 'MB', 'GB', 'TB', 'PB']; let i = 0, value = bytes; while (value >= 999.5 && i < names.length - 1) { value /= 1000; i++; } return `${Draw.say(value)} ${i || value !== 1 ? names[i] : 'byte'}`; };
	const lasting = seconds => { if (!(seconds > 0)) return 'no time'; for (const [name, long] of [['year', 31557600], ['day', 86400], ['hour', 3600], ['minute', 60], ['second', 1]]) if (seconds >= long * 0.9995) { const many = Draw.say(seconds / long); return `${many} ${name}${many === '1' ? '' : 's'}`; } return seconds >= 1e-3 ? `${Draw.say(seconds * 1e3)} thousandths of a second` : seconds >= 1e-6 ? `${Draw.say(seconds * 1e6)} millionths of a second` : `${Draw.say(seconds * 1e9)} billionths of a second`; };

	return { readNumber, inBase, grouped, fits, stored, unstored, letters, hex, floating, GATES, size, lasting };
})();
