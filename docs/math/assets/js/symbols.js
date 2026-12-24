// Finds derivatives with algebra, the way you would on paper. Nothing here touches the page.
// A formula is kept as a sum: a list of terms, { times, parts }. times is the plain number in front. parts are what it's
// multiplied by, each { name, base, power }: the base (x, a function, another sum…) and the power it's raised to.
//   3x²·sin(x)   is   [{ times: 3, parts: [x to the 2, sin(x) to the 1] }]
// name is the base written out, so two that match can be put together.
const Symbols = (function () {
	const number = value => value === 0 ? [] : [{ times: value, parts: [] }], x = [{ times: 1, parts: [{ name: 'x', base: { kind: 'x' }, power: 1 }] }];
	const isNumber = sum => sum.length === 0 || (sum.length === 1 && !sum[0].parts.length), valueOf = sum => sum.length ? sum[0].times : 0;
	const one = (base, power = 1) => { const name = writeBase(base); return [{ times: 1, parts: [{ name, base, power }] }]; };
	const PI = [{ times: 1, parts: [{ name: 'π', base: { kind: 'fixed', name: 'π', value: Math.PI }, power: 1 }] }], E = [{ times: 1, parts: [{ name: 'e', base: { kind: 'fixed', name: 'e', value: Math.E }, power: 1 }] }];

	// ── Putting pieces together ──
	const nameOf = parts => parts.map(({ name, power }) => `${name}^${power}`).sort().join('*');
	function add(...sums) {
		const all = new Map();
		const opened = sum => sum.flatMap(term => term.parts.length === 1 && term.parts[0].base.kind === 'sum' && term.parts[0].power === 1 ? scale(term.parts[0].base.sum, term.times) : [term]);  // 2(x + 1) added to something is 2x + 2
		for (const { times, parts } of opened(sums.flat())) { const name = nameOf(parts), had = all.get(name); if (had) had.times += times; else all.set(name, { times, parts }); }
		return [...all.values()].filter(({ times }) => Math.abs(times) > 1e-12);
	}
	const scale = (sum, by) => by === 0 ? [] : sum.map(({ times, parts }) => ({ times: times * by, parts }));
	function join(parts) {
		const all = new Map();
		for (const part of parts) { const had = all.get(part.name); all.set(part.name, had ? { ...part, power: had.power + part.power } : part); }
		return [...all.values()].filter(({ power }) => Math.abs(power) > 1e-12);
	}
	function multiply(a, b) {
		if (!a.length || !b.length) return [];
		if (isNumber(a)) return scale(b, valueOf(a));
		if (isNumber(b)) return scale(a, valueOf(b));
		const [left, right] = [a, b].map(sum => sum.length === 1 ? sum[0] : { times: 1, parts: one({ kind: 'sum', sum })[0].parts });
		const parts = join([...left.parts, ...right.parts]), times = left.times * right.times;
		// A sum on its own, with nothing beside it, doesn't need its brackets
		return parts.length === 1 && parts[0].base.kind === 'sum' && parts[0].power === 1 ? scale(parts[0].base.sum, times) : [{ times, parts }];
	}
	function raise(sum, by) {
		if (isNumber(by)) {
			const power = valueOf(by);
			if (power === 0) return number(1);
			if (power === 1) return sum;
			if (isNumber(sum)) { const value = valueOf(sum) ** power; return Number.isInteger(value) || Number.isInteger(power) ? number(value) : one({ kind: 'sum', sum }, power); }
			// (x²) to the ½ is |x|, not x, so an even power inside a root is left alone
			if (sum.length === 1 && (Number.isInteger(power) || (sum[0].times > 0 && sum[0].parts.every(part => part.power % 2 !== 0)))) return multiply(raise(number(sum[0].times), number(power)), [{ times: 1, parts: sum[0].parts.map(part => ({ ...part, power: part.power * power })) }]);
			return one({ kind: 'sum', sum }, power);
		}
		if (nameOf(sum[0]?.parts ?? []) === 'e^1' && sum.length === 1 && sum[0].times === 1) return call('exp', by);
		return one({ kind: 'power', base: sum, by });
	}
	function call(name, inside) {
		if (name === 'sqrt') return raise(inside, number(0.5));
		if (isNumber(inside)) { const value = valueOf(inside), known = { sin: { 0: 0 }, cos: { 0: 1 }, tan: { 0: 0 }, exp: { 0: 1 }, ln: { 1: 0 }, log: { 1: 0 }, abs: { [value]: Math.abs(value) } }[name]?.[value]; if (known !== undefined) return number(known); }
		if (name === 'ln' && write(inside) === 'e') return number(1);
		return one({ kind: 'call', name, inside });
	}

	// ── The derivative ──
	const minus = sum => scale(sum, -1);
	function ofBase(base) {
		if (base.kind === 'x') return number(1);
		if (base.kind === 'fixed') return [];
		if (base.kind === 'sum') return derive(base.sum);
		if (base.kind === 'power') {  // a to the b: a^b × (b′ ln a + b a′ / a)
			const { base: under, by } = base;
			return multiply(one(base), add(multiply(derive(by), call('ln', under)), multiply(multiply(by, derive(under)), raise(under, number(-1)))));
		}
		const { name, inside } = base, inner = derive(inside), itself = one(base);
		const outer = { sin: () => call('cos', inside), cos: () => minus(call('sin', inside)), tan: () => raise(call('cos', inside), number(-2)), exp: () => itself, ln: () => raise(inside, number(-1)), log: () => multiply(raise(inside, number(-1)), raise(call('ln', number(10)), number(-1))), abs: () => multiply(inside, raise(itself, number(-1))) }[name]();
		return multiply(inner, outer);  // the chain rule: the inside's slope, times the outside's
	}
	function derive(sum) {
		// The product rule: each part takes its turn, while the rest stay as they are
		return add(...sum.flatMap(({ times, parts }) => parts.map(({ base, power, name }, i) => {
			const rest = parts.filter((_, j) => j !== i), left = power === 1 ? rest : [...rest, { name, base, power: power - 1 }], beside = left.length ? [{ times: times * power, parts: left }] : number(times * power);
			return multiply(beside, ofBase(base));
		})));
	}

	// ── Writing it out ──
	const raised = power => Number.isInteger(power) ? Draw.raised(power) : `^${/^\d+$/.test(amount(power)) ? amount(power) : `(${amount(power)})`}`;
	// A number, as a fraction if it's a simple one
	function amount(value) {
		if (Number.isInteger(value)) return Draw.say(value, 12);
		for (let under = 2; under <= 60; under++) { const top = value * under; if (Math.abs(top - Math.round(top)) < 1e-9) return `${Draw.say(Math.round(top), 12)}/${under}`; }
		return Draw.say(value, 5);
	}
	function writeBase(base) {
		if (base.kind === 'x') return 'x';
		if (base.kind === 'fixed') return base.name;
		if (base.kind === 'sum') return isNumber(base.sum) ? amount(valueOf(base.sum)) : `(${write(base.sum)})`;
		if (base.kind === 'power') { const under = write(base.base), over = write(base.by); return `${/^(\d+|x|e|π)$/.test(under) ? under : `(${under})`}^${/^(\w|π)+$/.test(over) ? over : `(${over})`}`; }
		const inside = write(base.inside);
		return base.name === 'exp' ? inside === 'x' ? 'eˣ' : `e^(${inside})` : base.name === 'abs' ? `|${inside}|` : `${base.name}(${inside})`;
	}
	function writePart({ name, base }, power) {
		if (power === 1) return name;
		if (power === 0.5) return `√${/^(\w|π)$|^\(/.test(name) || /^\d+$/.test(name) ? name : `(${name})`}`;
		if (base.kind === 'call' && !['exp', 'abs'].includes(base.name) && Number.isInteger(power)) return `${base.name}${raised(power)}(${write(base.inside)})`;
		return `${/^(\w|π|\(.*\)|\|.*\|)$/.test(name) ? name : `(${name})`}${raised(power)}`;
	}
	// Plain numbers first, then x, then brackets, then functions
	const order = ({ base }) => ({ fixed: 0, x: 1, sum: isNumber(base.sum ?? []) ? 0 : 2, power: 3, call: 4 })[base.kind];
	function writeTerm({ times, parts }) {
		const sorted = [...parts].sort((a, b) => order(a) - order(b)), above = sorted.filter(({ power }) => power > 0), below = sorted.filter(({ power }) => power < 0), [top, under = ''] = amount(Math.abs(times)).split('/');
		const beside = list => list.map((part, i) => `${i && (/^\d/.test(part) || (/^[a-z]{2}/.test(part) && /[\w²³]$/.test(list[i - 1])) || list[i - 1].startsWith('√')) ? '·' : ''}${part}`).join('');
		const over = beside([...(top !== '1' || !above.length ? [top] : []), ...above.map(part => writePart(part, part.power))]), low = [...(under ? [under] : []), ...below.map(part => writePart(part, -part.power))];
		return low.length ? `${over} / ${low.length > 1 ? `(${beside(low)})` : low[0]}` : over;
	}
	const write = sum => sum.length ? sum.map((term, i) => `${i ? term.times < 0 ? ' − ' : ' + ' : term.times < 0 ? '−' : ''}${writeTerm(term)}`).join('') : '0';

	// ── Working it out at a point ──
	const CALLS = { sin: Math.sin, cos: Math.cos, tan: Math.tan, exp: Math.exp, ln: Math.log, log: Math.log10, abs: Math.abs };
	const at = (sum, value) => sum.reduce((total, { times, parts }) => total + parts.reduce((made, { base, power }) => made * (base.kind === 'x' ? value : base.kind === 'fixed' ? base.value : base.kind === 'sum' ? at(base.sum, value) : base.kind === 'power' ? at(base.base, value) ** at(base.by, value) : CALLS[base.name](at(base.inside, value))) ** power, times), 0);

	return { number, x, PI, E, add, scale, multiply, raise, call, derive, write, amount, at };
})();
