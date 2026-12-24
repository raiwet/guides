// The chemistry. Nothing here touches the page. Grams, moles, litres, kilopascals and °C.
const Reactions = (function () {
	const R = 8.314462618, AVOGADRO = 6.02214076e23, WATER = 1e-14, F = 96485.33212;  // the gas constant in kPa·L/(mol·K), and water's K at 25 °C

	// ── Reading a formula ──
	// Turns Ca(OH)2 or CuSO4·5H2O into { Ca: 1, O: 2, H: 2 }. Gives { counts } or { problem }
	const plain = words => String(words).replace(/[\u2080-\u2089]/g, sign => sign.charCodeAt(0) - 0x2080);
	function read(words) {
		const clean = plain(words).replace(/\s+/g, '').replace(/\[/g, '(').replace(/\]/g, ')').replace(/\((aq|s|l|g)\)$/, ''), counts = {};
		if (!clean) return { problem: 'Type a formula, like H2O.' };
		if (/\^|[+\u2212-]$/.test(clean)) return { problem: 'Leave out the charge. It hardly weighs anything.' };
		for (const part of clean.split(/[·•*.]/)) {
			const [, times, rest] = part.match(/^(\d*)(.*)$/), stack = [{}];
			if (!rest) return { problem: `Something’s missing in “${words}”.` };
			for (let left = rest; left;) {
				const piece = left.match(/^([A-Z][a-z]?)(\d*)/), close = left.match(/^\)(\d*)/);
				if (left[0] === '(') { stack.push({}); left = left.slice(1); continue; }
				if (close) { if (stack.length < 2) return { problem: 'There’s a bracket too many.' }; const inside = stack.pop(); for (const [symbol, count] of Object.entries(inside)) stack.at(-1)[symbol] = (stack.at(-1)[symbol] ?? 0) + count * Number(close[1] || 1); left = left.slice(close[0].length); continue; }
				if (!piece) return { problem: /^[a-z]/.test(left) ? `Start each element with a capital: “${left.slice(0, 2)}” should be “${left[0].toUpperCase()}${left[1] ?? ''}”.` : `I can’t read “${left.slice(0, 6)}”.` };
				// Two letters that aren't an element might be one element, then the next's lower-case letter typed by mistake
				if (!Elements.BY[piece[1]]) return { problem: `There’s no element called ${piece[1]}.${/^.[a-z]$/.test(piece[1]) && Elements.BY[piece[1][0]] && Elements.BY[piece[1][1].toUpperCase()] ? ` Did you mean ${piece[1].toUpperCase()}?` : ' Capitals matter: it’s Na, not NA.'}` };
				if (piece[2] && !Number(piece[2])) return { problem: 'A count can’t be zero.' };
				stack.at(-1)[piece[1]] = (stack.at(-1)[piece[1]] ?? 0) + Number(piece[2] || 1);
				left = left.slice(piece[0].length);
			}
			if (stack.length > 1) return { problem: 'A bracket isn’t closed.' };
			for (const [symbol, count] of Object.entries(stack[0])) counts[symbol] = (counts[symbol] ?? 0) + count * Number(times || 1);
		}
		return { counts };
	}
	const pretty = words => plain(words).trim().replace(/([A-Za-z)\]])(\d+)/g, (_, before, count) => before + Draw.lowered(count)).replace(/[*.]/g, '·');
	const massOf = counts => Object.entries(counts).reduce((sum, [symbol, count]) => sum + Elements.BY[symbol].mass * count, 0), mass = words => massOf(read(words).counts);

	// ── Balancing ──
	// Finds the smallest whole numbers that make every element match. Gives { left, right, numbers } or { problem }
	const common = (a, b) => { while (b) [a, b] = [b, a % b]; return Math.abs(a); };
	function balance(words) {
		const sides = String(words).split(/<?[-=\u2212]+>|=|\u2192|\u21cc/).map(side => side.trim());
		if (sides.length !== 2 || !sides[0] || !sides[1]) return { problem: 'Put an arrow between the two sides, like H2 + O2 -> H2O.' };
		// Numbers already in front are left out, and worked out fresh. 2H2O is two waters, but CuSO4·5H2O keeps its 5
		const [left, right] = sides.map(side => side.split('+').map(one => one.trim().replace(/^\d+\s*/, ''))), all = [...left, ...right], counted = all.map(read), wrong = counted.find(({ problem }) => problem);
		if (wrong) return { problem: all.some(one => !one) ? 'There’s a + with nothing beside it.' : wrong.problem };
		const symbols = [...new Set(counted.flatMap(({ counts }) => Object.keys(counts)))], missing = symbols.find(symbol => !left.some((_, i) => counted[i].counts[symbol]) || !right.some((_, i) => counted[left.length + i].counts[symbol]));
		if (missing) return { problem: `${Elements.BY[missing].name} is only on one side.` };
		// Whole-number elimination, so nothing is lost to rounding
		const rows = symbols.map(symbol => counted.map(({ counts }, i) => (counts[symbol] ?? 0) * (i < left.length ? 1 : -1))), wide = all.length, pivots = [];
		let at = 0;
		for (let column = 0; column < wide && at < rows.length; column++) {
			const found = rows.findIndex((row, i) => i >= at && row[column]);
			if (found < 0) continue;
			[rows[at], rows[found]] = [rows[found], rows[at]];
			for (let i = 0; i < rows.length; i++) if (i !== at && rows[i][column]) {
				const [mine, its] = [rows[at][column], rows[i][column]], made = rows[i].map((value, j) => value * mine - rows[at][j] * its), shared = made.reduce(common, 0) || 1;
				rows[i] = made.map(value => value / shared);
			}
			pivots.push(column);
			at++;
		}
		const free = Array.from({ length: wide }, (_, i) => i).filter(i => !pivots.includes(i));
		if (free.length === 0) return { problem: 'It can’t be balanced. Check the formulas, or see if something’s missing.' };
		if (free.length > 1) return { problem: 'It can be balanced in more than one way, so it’s probably two reactions at once. Try one at a time.' };
		const scale = pivots.reduce((least, column, i) => { const value = Math.abs(rows[i][column]); return least / common(least, value) * value; }, 1), numbers = Array(wide).fill(0);
		numbers[free[0]] = scale;
		pivots.forEach((column, i) => { numbers[column] = -rows[i][free[0]] * scale / rows[i][column]; });
		const shared = numbers.reduce(common, 0), sign = Math.sign(numbers[free[0]]), whole = numbers.map(value => value / shared * sign);
		if (whole.some(value => value <= 0)) return { problem: 'It only works with something on the other side. Check which side each one is on.' };
		return { left, right, numbers: whole, counts: counted.map(({ counts }) => counts) };
	}

	// ── Acids and bases, at 25 °C ──
	// The pH of so many moles in a litre. K is null if it's strong: all of it splits up
	function pH(strength, K, isBase) {
		let low = 0, high = strength + 1e-6;  // how much H⁺ (or OH⁻) there is: found by halving, with water's own share counted
		for (let i = 0; i < 200; i++) { const x = (low + high) / 2, made = K === null ? strength : strength * K / (K + x); if (x - WATER / x > made) high = x; else low = x; }
		const own = -Math.log10((low + high) / 2);
		return isBase ? 14 - own : own;
	}

	// ── Gases ──  any three of pressure, volume, moles and temperature give the other
	function gas({ P = null, V = null, n = null, T = null }) {
		const kelvin = T === null ? null : T + 273.15;
		if (P === null) return n * R * kelvin / V;
		if (V === null) return n * R * kelvin / P;
		if (n === null) return P * V / (R * kelvin);
		return P * V / (n * R) - 273.15;
	}

	// ── Speed and balance ──
	const enough = (barrier, T) => Math.exp(-barrier * 1000 / (8.314462618 * (T + 273.15)));  // the share of hits hard enough, by Arrhenius. barrier in kJ/mol
	// A ⇌ B, from so much of each. K is B / A once it settles
	const settle = (a, b, K) => { const all = a + b, left = all / (1 + K); return [left, all - left]; };
	function dissolves(what, T) { const [, list] = Elements.DISSOLVES[what], at = Math.min(4.999999, Math.max(0, T / 20)), i = Math.floor(at); return list[i] + (list[i + 1] - list[i]) * (at - i); }
	// How two kinds of atom share, from how much harder one pulls
	const bond = (a, b) => { const gap = Math.abs(a - b); return { gap, kind: gap >= 1.8 ? 'ionic' : gap >= 0.5 ? 'polar' : 'even' }; };
	// A formula from two ions: the charges cross over, then shrink
	function ionic([plus, up], [minus, down]) { const shared = common(up, down), wrap = (symbol, count) => count === 1 ? symbol : /[A-Z].*[A-Z]|\d/.test(symbol) ? `(${symbol})${count}` : `${symbol}${count}`; return wrap(plus, down / shared) + wrap(minus, up / shared); }

	return { R, AVOGADRO, F, read, pretty, massOf, mass, balance, pH, gas, enough, settle, dissolves, bond, ionic };
})();
