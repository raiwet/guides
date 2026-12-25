// A small database engine: it reads SQL and answers from tables. Nothing here touches the page, or changes a sample.
//   run(sql, tables)    { heads, rows } for SELECT. For INSERT, UPDATE and DELETE: { changed, table, heads, rows }, worked
//                       out on a copy. Throws an Error in plain words if it can't
//   nameTables(data)    what's in it: 'holes (hole, east, …)'
// It knows: SELECT, DISTINCT, AS, FROM, JOIN, LEFT JOIN, WHERE, GROUP BY, HAVING, ORDER BY, LIMIT, OFFSET, UNION, UNION ALL,
// AND, OR, NOT, IN (a list, or a SELECT), EXISTS, BETWEEN, LIKE, IS NULL, CASE, a SELECT in brackets, WITH, and FUNCTIONS below.
// It works like SQLite, but for two things: 5 / 2 is 2.5, and a column that isn't grouped or counted is an error.
const Query = (function () {
	const KEYWORDS = new Set('SELECT DISTINCT FROM WHERE GROUP BY HAVING ORDER LIMIT OFFSET JOIN LEFT INNER OUTER CROSS ON AS AND OR NOT IN IS NULL LIKE BETWEEN CASE WHEN THEN ELSE END ASC DESC UNION ALL EXISTS INSERT INTO VALUES UPDATE SET DELETE WITH'.split(' '));
	const oops = words => { throw new Error(words); }, isNumber = value => typeof value === 'number';

	// ── Reading: letters into pieces ──
	function pieces(sql) {
		const all = [], find = /\s+|--[^\n]*|\/\*[\s\S]*?\*\/|('(?:[^']|'')*')|("(?:[^"]|"")*"|\[[^\]]*\]|`[^`]*`)|(\d+\.?\d*(?:e[+-]?\d+)?|\.\d+)|([\p{L}_][\p{L}\p{N}_]*)|(<=|>=|<>|!=|==|\|\||[-+*/%(),.;=<>])/giuy;
		const text = String(sql).replace(/[‘’]/g, "'").replace(/[“”]/g, '"').replace(/\u2212/g, '-').replace(/\u00a0/g, ' ');  // a phone types curly quotes
		while (find.lastIndex < text.length) {
			const at = find.lastIndex, got = find.exec(text); if (!got) oops(text[at] === "'" ? 'A quote was opened and never closed.' : text[at] === '"' ? 'A double quote was opened and never closed.' : `It can’t read this part: ${text.slice(at, at + 12)}`);
			const [, quoted, named, number, word, sign] = got;
			if (quoted !== undefined) all.push({ kind: 'text', value: quoted.slice(1, -1).replace(/''/g, "'") }); else if (named) all.push({ kind: 'name', value: named.slice(1, -1), quoted: true }); else if (number) all.push({ kind: 'number', value: Number(number) });
			else if (word) all.push(KEYWORDS.has(word.toUpperCase()) ? { kind: 'key', value: word.toUpperCase(), as: word } : { kind: 'name', value: word }); else if (sign) all.push({ kind: 'sign', value: sign });
		}
		return all;
	}

	// ── Reading: pieces into a plan ──
	function parse(sql) {
		const all = pieces(sql); let at = 0; if (!all.length) oops('Type a question, such as SELECT * FROM holes');
		const now = () => all[at], shown = one => !one ? 'the end' : one.kind === 'text' ? `'${one.value}'` : one.as ?? String(one.value), is = (...values) => { const one = now(); return one && (one.kind === 'key' || one.kind === 'sign') && values.includes(one.value); };
		const take = (...values) => is(...values) ? all[at++].value : null, need = (value, after) => take(value) ?? oops(`It expected ${value}${after ? ` ${after}` : ''}, but found ${shown(now())}.`), name = what => { const one = now(); if (one?.kind === 'name') { at++; return one.value; } return oops(one?.kind === 'key' ? `${one.as} is a word SQL uses itself, so it can’t be ${what}. Put it in double quotes, or pick another.` : `It expected ${what}, but found ${shown(one)}.`); };
		const list = read => { const made = [read()]; while (take(',')) made.push(read()); return made; };

		function either() { let left = both(); while (take('OR')) left = { op: 'OR', left, right: both() }; return left; }
		function both() { let left = not(); while (take('AND')) left = { op: 'AND', left, right: not() }; return left; }
		function not() { return take('NOT') ? { op: 'NOT', left: not() } : compare(); }
		function compare() {
			let left = add();
			for (;;) {
				const sign = take('=', '==', '<>', '!=', '<', '<=', '>', '>='); if (sign) { if (is('NULL')) oops(`Nothing equals NULL, not even NULL. Write IS ${/[<>!]/.test(sign) ? 'NOT ' : ''}NULL.`); left = { op: sign === '==' ? '=' : sign === '!=' ? '<>' : sign, left, right: add() }; continue; }
				if (take('IS')) { const no = !!take('NOT'); need('NULL', 'after IS'); left = { op: 'IS NULL', left, no }; continue; }
				const no = is('NOT') && ['IN', 'LIKE', 'BETWEEN'].includes(all[at + 1]?.value) ? !!take('NOT') : false;
				if (take('BETWEEN')) { const low = add(); need('AND', 'in BETWEEN'); left = { op: 'BETWEEN', left, low, high: add(), no }; continue; }
				if (take('LIKE')) { left = { op: 'LIKE', left, right: add(), no }; continue; }
				if (take('IN')) { need('(', 'after IN'); left = is('SELECT', 'WITH') ? { op: 'IN', left, query: select(), no } : { op: 'IN', left, list: list(either), no }; need(')', 'after the list'); continue; }
				return left;
			}
		}
		function add() { let left = times(); for (let op; (op = take('+', '-', '||'));) left = { op, left, right: times() }; return left; }
		function times() { let left = one(); for (let op; (op = take('*', '/', '%'));) left = { op, left, right: one() }; return left; }
		function one() {
			if (take('-')) { const inside = one(); return inside.op === 'value' && isNumber(inside.value) ? { op: 'value', value: -inside.value } : { op: 'minus', left: inside }; } if (take('+')) return one();
			if (take('NULL')) return { op: 'value', value: null }; if (take('(')) { const made = is('SELECT', 'WITH') ? { op: 'query', query: select() } : either(); need(')', 'to close the bracket'); return made; }
			if (take('EXISTS')) { need('(', 'after EXISTS'); const query = select(); need(')', 'after the SELECT'); return { op: 'EXISTS', query }; }
			if (take('CASE')) { const whens = [], of = is('WHEN') ? null : either(); let other = { op: 'value', value: null }; while (take('WHEN')) { const when = either(); need('THEN', 'after WHEN'); whens.push([of ? { op: '=', left: of, right: when } : when, either()]); } if (!whens.length) oops('CASE needs at least one WHEN.'); if (take('ELSE')) other = either(); need('END', 'to finish CASE'); return { op: 'CASE', whens, other }; }
			const piece = now(); if (piece?.kind === 'text' || piece?.kind === 'number') { at++; return { op: 'value', value: piece.value }; }
			if (piece?.kind === 'name') {
				at++; if (!piece.quoted && take('(')) { const fn = piece.value.toUpperCase(); if (!FUNCTIONS[fn] && !GROUPED[fn]) oops(`It doesn’t know ${piece.value}(). It knows ${[...Object.keys(GROUPED), ...Object.keys(FUNCTIONS)].join(', ')}.`); if (take('*')) { if (fn !== 'COUNT') oops(`Only COUNT can take *. Give ${fn} a column.`); need(')', 'after *'); return { op: 'count all' }; } const distinct = !!take('DISTINCT'), args = is(')') ? [] : list(either); need(')', `after ${fn}`); if (GROUPED[fn] && args.length !== 1) oops(`${fn} takes one column.`); return { op: 'call', fn, args, distinct }; }
				if (take('.')) return { op: 'column', table: piece.value, name: name('a column') }; if (/^(true|false)$/i.test(piece.value) && !piece.quoted) return { op: 'value', value: /^t/i.test(piece.value) ? 1 : 0 }; return { op: 'column', name: piece.value, quoted: piece.quoted };
			}
			return oops(piece?.value === 'FROM' ? 'There’s a comma too many before FROM, or nothing to show.' : piece ? `It didn’t expect ${shown(piece)} there.` : 'It ended too soon. Something’s missing at the end.');
		}
		// A comma or a bracket too many shows up as whatever comes next
		const label = () => take('AS') ? (now()?.kind === 'text' ? all[at++].value : name('a name')) : now()?.kind === 'name' ? name('a name') : null;
		function column() {
			if (take('*')) return { star: true }; if (now()?.kind === 'name' && all[at + 1]?.value === '.' && all[at + 2]?.value === '*') { const table = name('a table'); at += 2; return { star: true, table }; }
			const from = at, expression = either(), words = all.slice(from, at); return { expression, as: label() ?? (expression.op === 'column' ? expression.name : words.map((piece, i) => (i && !/^[(),.]$/.test(piece.value) && !/^[(.]$/.test(words[i - 1].value) ? ' ' : '') + shown(piece)).join('')) };
		}
		function source() { if (take('(')) { const query = select(); need(')', 'after the SELECT'); return { query, as: label() ?? 'a table' }; } const table = name('a table'); return { table, as: label() ?? table }; }
		function core() {
			need('SELECT'); const distinct = !!take('DISTINCT'), columns = list(column), made = { distinct, columns, joins: [] };
			if (!take('FROM')) { if (now()?.kind === 'name' || is('WHERE', 'JOIN')) oops(`It expected FROM, but found ${shown(now())}. Is there a comma missing between columns?`); return made; }
			made.from = source();
			for (;;) {
				if (take(',')) { made.joins.push({ ...source(), kind: 'CROSS' }); continue; } const kind = take('LEFT', 'INNER', 'CROSS') ?? (is('JOIN') ? 'INNER' : null); if (!kind) break; if (kind === 'LEFT') take('OUTER'); need('JOIN', `after ${kind}`);
				const join = { ...source(), kind }; if (take('ON')) join.on = either(); else if (kind !== 'CROSS') oops(`Say how ${join.as} matches the other table: ON … = …`); made.joins.push(join);
			}
			if (take('WHERE')) made.where = either(); if (take('GROUP')) { need('BY', 'after GROUP'); made.group = list(either); if (is('WHERE')) oops('WHERE goes before GROUP BY. To filter groups, use HAVING.'); } if (take('HAVING')) made.having = either();
			return made;
		}
		function select() {
			const names = []; if (take('WITH')) do { const as = name('a name'); need('AS', 'after the name'); need('(', 'after AS'); names.push({ as, query: select() }); need(')', 'after the SELECT'); } while (take(','));
			const made = { ...core(), names, unions: [] }; while (take('UNION')) made.unions.push({ all: !!take('ALL'), query: core() });
			if (take('ORDER')) { need('BY', 'after ORDER'); made.order = list(() => { const by = either(), down = take('ASC', 'DESC') === 'DESC'; return { by, down }; }); } if (is('WHERE', 'GROUP')) oops(`${now().value}${now().value === 'GROUP' ? ' BY' : ''} goes before ORDER BY.`);
			if (take('LIMIT')) { made.limit = one(); if (take('OFFSET')) made.offset = one(); if (is('ORDER', 'WHERE')) oops(`${now().value} goes before LIMIT.`); } return made;
		}
		function change() {
			if (take('DELETE')) { need('FROM', 'after DELETE'); return { does: 'DELETE', table: name('a table'), where: take('WHERE') ? either() : null }; }
			if (take('UPDATE')) { const table = name('a table'); need('SET', 'after the table'); const set = list(() => { const column = name('a column'); need('=', 'after the column'); return [column, either()]; }); return { does: 'UPDATE', table, set, where: take('WHERE') ? either() : null }; }
			need('INSERT'); need('INTO', 'after INSERT'); const table = name('a table'); let columns = null; if (take('(')) { columns = list(() => name('a column')); need(')', 'after the columns'); } need('VALUES', 'after the table'); return { does: 'INSERT', table, columns, rows: list(() => { need('(', 'before the values'); const made = list(either); need(')', 'after the values'); return made; }) };
		}
		if (!is('SELECT', 'WITH', 'INSERT', 'UPDATE', 'DELETE')) oops(`It starts with SELECT, INSERT, UPDATE or DELETE. This starts with ${shown(now())}.`);
		const made = is('SELECT', 'WITH') ? select() : change(); while (take(';')); if (now()) oops(`It didn’t expect ${shown(now())} there.`); return made;
	}

	// ── Working things out. null is “not known”, and most of what touches it isn't known either ──
	const text = value => String(value), FUNCTIONS = {
		ROUND: ([value, places = 0]) => { if (value === null) return null; const size = 10 ** places, big = Math.abs(value) * size; return Math.sign(value) * Math.round(big + big * 1e-15) / size; }, ABS: ([value]) => value === null ? null : Math.abs(value), LENGTH: ([value]) => value === null ? null : text(value).length, UPPER: ([value]) => value === null ? null : text(value).toUpperCase(), LOWER: ([value]) => value === null ? null : text(value).toLowerCase(), TRIM: ([value]) => value === null ? null : text(value).trim(),
		SUBSTR: ([value, from, long]) => value === null ? null : text(value).substr(from > 0 ? from - 1 : from, long), REPLACE: ([value, old, fresh]) => value === null || old === null || fresh === null ? null : text(value).split(text(old)).join(text(fresh)), COALESCE: values => values.find(value => value !== null) ?? null, NULLIF: ([a, b]) => a !== null && b !== null && order(a, b) === 0 ? null : a,
		JULIANDAY: ([value]) => { if (value === null) return null; const time = Date.parse(`${value}T00:00:00Z`); return Number.isFinite(time) ? time / 864e5 + 2440587.5 : null; },
	};
	const sum = values => values.reduce((a, b) => a + Number(b), 0), GROUPED = { COUNT: values => values.length, SUM: values => values.length ? tidy(sum(values)) : null, AVG: values => values.length ? sum(values) / values.length : null, MIN: values => values.length ? values.reduce((a, b) => order(b, a) < 0 ? b : a) : null, MAX: values => values.length ? values.reduce((a, b) => order(b, a) > 0 ? b : a) : null };
	// null first, then numbers, then text, as in SQLite
	const rank = value => value === null ? 0 : isNumber(value) ? 1 : 2;
	function order(a, b) { const by = rank(a) - rank(b); return by || (a === b ? 0 : a < b ? -1 : 1); }
	const yes = value => value === null ? null : isNumber(value) ? value !== 0 : Number.parseFloat(value) ? true : false, bit = value => value === null ? null : value ? 1 : 0;
	const like = (value, pattern) => new RegExp(`^${text(pattern).replace(/[.*+?^${}()|[\]\\]/g, '\\$&').replace(/%/g, '[\\s\\S]*').replace(/_/g, '[\\s\\S]')}$`, 'i').test(text(value));
	const near = (word, words) => words.find(other => other.toLowerCase() !== word.toLowerCase() && (other.toLowerCase().startsWith(word.toLowerCase().slice(0, 3)) || other.toLowerCase().includes(word.toLowerCase()) || word.toLowerCase().includes(other.toLowerCase())));
	const has = node => !!node && typeof node === 'object' && (node.op === 'count all' || (node.op === 'call' && !!GROUPED[node.fn]) || Object.entries(node).some(([key, inside]) => key !== 'query' && (Array.isArray(inside) ? inside.flat().some(has) : has(inside))));

	// place is where columns are looked up: { tables: [{ as, heads }], row, outer, group, named }
	function lookup({ table, name, quoted }, place) {
		const low = name.toLowerCase(), found = [];
		for (let i = 0; i < place.tables.length; i++) { const one = place.tables[i]; if (table && one.as.toLowerCase() !== table.toLowerCase()) continue; const at = one.heads.findIndex(head => head.toLowerCase() === low); if (at >= 0) found.push([i, at]); }
		if (found.length > 1 && !table) oops(`${name} is in more than one table. Say which: ${place.tables[found[0][0]].as}.${name}`); if (found.length) return found[0]; if (place.outer) return null;
		if (table && !place.tables.some(({ as }) => as.toLowerCase() === table.toLowerCase())) oops(`There’s no table called ${table} here.`);
		if (quoted) oops(`There’s no column called ${name}. For text, use single quotes: '${name}'`); const other = near(name, place.tables.flatMap(({ heads }) => heads)); return oops(`There’s no column called ${name}${table ? ` in ${table}` : ''}.${other ? ` Did you mean ${other}?` : ` If it’s text, put it in single quotes: '${name}'`}`);
	}
	function work(node, place) {
		const of = inside => work(inside, place);
		switch (node.op) {
			case 'value': return node.value;
			case 'column': {
				if (place.named && !node.table) { const at = place.named.heads.findIndex(head => head.toLowerCase() === node.name.toLowerCase()); if (at >= 0) return place.named.values[at]; }
				const at = lookup(node, place); if (!at) return work(node, place.outer); if (place.group && !place.keys.some(key => key.op === 'column' && lookup(key, place)?.join() === at.join())) { if (!place.inside) oops(`${node.name} isn’t in GROUP BY, and each group could hold several. Add it to GROUP BY, or use something like MAX(${node.name}).`); }
				return place.row[at[0]] ? place.row[at[0]][at[1]] : null;
			}
			case 'AND': { const a = yes(of(node.left)); if (a === false) return 0; const b = yes(of(node.right)); return b === false ? 0 : a === null || b === null ? null : 1; }
			case 'OR': { const a = yes(of(node.left)); if (a) return 1; const b = yes(of(node.right)); return b ? 1 : a === null || b === null ? null : 0; }
			case 'NOT': { const a = yes(of(node.left)); return a === null ? null : bit(!a); }
			case 'IS NULL': return bit((of(node.left) === null) !== node.no);
			case 'BETWEEN': { const value = of(node.left), low = of(node.low), high = of(node.high); if (value === null) return null; const a = low === null ? null : order(value, low) >= 0, b = high === null ? null : order(value, high) <= 0, made = a === false || b === false ? false : a === null || b === null ? null : true; return made === null ? null : bit(made !== node.no); }
			case 'LIKE': { const value = of(node.left), pattern = of(node.right); return value === null || pattern === null ? null : bit(like(value, pattern) !== node.no); }
			case 'IN': { const value = of(node.left), all = node.query ? single(node.query, place).rows.map(([first]) => first) : node.list.map(of); if (!all.length) return bit(node.no); if (value === null) return null; return all.some(other => other !== null && order(value, other) === 0) ? bit(!node.no) : all.includes(null) ? null : bit(node.no); }
			case 'EXISTS': return bit(answer(node.query, place.data, place).rows.length > 0);
			case 'query': return single(node.query, place).rows[0]?.[0] ?? null;
			case 'CASE': { const hit = node.whens.find(([when]) => yes(of(when))); return of(hit ? hit[1] : node.other); }
			case 'minus': { const value = of(node.left); return value === null ? null : -Number(value); }
			case 'count all': if (!place.group) oops('COUNT can’t go in WHERE: the rows haven’t been counted yet. Use HAVING.'); return place.group.length;
			case 'call': {
				if (!GROUPED[node.fn]) return FUNCTIONS[node.fn](node.args.map(of)) ?? null; if (!place.group) oops(`${node.fn} can’t go in WHERE: the rows haven’t been grouped yet. Use HAVING, or a SELECT in brackets.`); if (place.inside) oops(`${node.fn} can’t go inside another one like it.`);
				const values = place.group.map(row => work(node.args[0], { ...place, row, inside: true, named: null })).filter(value => value !== null); return GROUPED[node.fn](node.distinct ? [...new Set(values)] : values);
			}
		}
		const a = of(node.left), b = of(node.right); if (a === null || b === null) return null;
		switch (node.op) {
			case '=': return bit(order(a, b) === 0); case '<>': return bit(order(a, b) !== 0); case '<': return bit(order(a, b) < 0); case '<=': return bit(order(a, b) <= 0); case '>': return bit(order(a, b) > 0); case '>=': return bit(order(a, b) >= 0);
			case '||': return text(a) + text(b); case '+': return tidy(num(a) + num(b)); case '-': return tidy(num(a) - num(b)); case '*': return tidy(num(a) * num(b)); case '/': return num(b) === 0 ? null : num(a) / num(b); case '%': return num(b) === 0 ? null : num(a) % num(b);
		}
	}
	const num = value => isNumber(value) ? value : Number.parseFloat(value) || 0, tidy = value => Number.isInteger(value) ? value : Number(value.toPrecision(15));
	const single = (query, place) => { const made = answer(query, place.data, place); if (made.heads.length !== 1) oops('A SELECT in brackets has to give one column here.'); return made; };

	const get = (data, name) => { const key = Object.keys(data).find(key => key.toLowerCase() === name.toLowerCase()); if (key) return data[key]; const other = near(name, Object.keys(data)); return oops(`There’s no table called ${name}. ${other ? `Did you mean ${other}?` : `There’s ${Object.keys(data).join(', ')}.`}`); };
	function gather(plan, data, outer) {
		if (!plan.from) return { tables: [], rows: [[]] }; const open = one => { const { heads, rows } = one.query ? answer(one.query, data, outer) : get(data, one.table); return { as: one.as, heads, rows }; };
		const first = open(plan.from), tables = [first]; let rows = first.rows.map(row => [row]);
		for (const join of plan.joins) {
			const next = open(join); if (tables.some(({ as }) => as.toLowerCase() === next.as.toLowerCase())) oops(`Two tables are called ${next.as}. Give one a short name: ${next.as} AS b`); tables.push(next); const made = [];
			if (rows.length * next.rows.length > 4e6) oops('That’s too many rows to match here. Use fewer.');
			for (const row of rows) { let hit = false; for (const other of next.rows) { const whole = [...row, other]; if (!join.on || yes(work(join.on, { tables, row: whole, outer, data }))) { made.push(whole); hit = true; } } if (!hit && join.kind === 'LEFT') made.push([...row, null]); } rows = made;
			if (join.on && !next.rows.length) work(join.on, { tables, row: [...tables.map(() => null)], outer, data });
		}
		return { tables, rows };
	}
	function core(plan, data, outer) {
		const { tables, rows } = gather(plan, data, outer), base = { tables, outer, data }, columns = plan.columns.flatMap(one => one.star ? tables.flatMap((table, i) => one.table && one.table.toLowerCase() !== table.as.toLowerCase() ? [] : table.heads.map((name, j) => ({ as: name, at: [i, j] }))) : [one]); if (!columns.length) oops('There’s nothing to show. Is that table in FROM?');
		const kept = plan.where ? rows.filter(row => yes(work(plan.where, { ...base, row }))) : rows; if (plan.where && !rows.length) work(plan.where, { ...base, row: tables.map(() => null) });
		const grouped = plan.group || plan.having || columns.some(({ expression }) => has(expression)) || plan.order?.some(({ by }) => has(by)), show = place => columns.map(({ at, expression }) => at ? work({ op: 'column', table: tables[at[0]].as, name: tables[at[0]].heads[at[1]] }, place) : work(expression, place)), heads = columns.map(({ as }) => as);
		if (!grouped) return { heads, made: kept.map(row => { const place = { ...base, row }; return { place, values: show(place) }; }) };
		// GROUP BY can use a name or a number from SELECT
		const keys = (plan.group ?? []).map(key => key.op === 'value' && isNumber(key.value) ? columns[key.value - 1]?.expression ?? oops(`There’s no column ${key.value}.`) : key.op === 'column' && !key.table && !tables.some(({ heads }) => heads.some(head => head.toLowerCase() === key.name.toLowerCase())) ? columns.find(({ as, expression }) => expression && as.toLowerCase() === key.name.toLowerCase())?.expression ?? key : key), same = new Set(keys.map(key => JSON.stringify(key)));
		const groups = new Map(); for (const row of kept) { const key = JSON.stringify(keys.map(one => work(one, { ...base, row }))); if (!groups.has(key)) groups.set(key, []); groups.get(key).push(row); } if (!plan.group && !groups.size) groups.set('', []);
		const swapped = new Set(columns.filter(({ expression }) => expression && same.has(JSON.stringify(expression))).map(({ expression }) => expression)), all = [...groups.values()].map(group => { const row = group[0] ?? tables.map(() => null); return { ...base, row, group, keys }; }), value = (node, place) => swapped.has(node) || same.has(JSON.stringify(node)) ? work(node, { ...place, group: null }) : work(node, place);
		const made = all.map(place => ({ place, values: columns.map(({ at, expression }) => at ? work({ op: 'column', table: tables[at[0]].as, name: tables[at[0]].heads[at[1]] }, place) : value(expression, place)) })); if (!made.length) columns.forEach(({ expression }) => expression && value(expression, { ...base, row: tables.map(() => null), group: [], keys }));
		return { heads, made: plan.having ? made.filter(({ place, values }) => yes(work(plan.having, { ...place, named: { heads: heads.map((head, i) => tables.some(table => table.heads.some(other => other.toLowerCase() === head.toLowerCase())) ? '\0' : head), values } }))) : made };
	}
	function answer(plan, given, outer) {
		let data = given; for (const { as, query } of plan.names ?? []) data = { ...data, [as]: answer(query, data, outer) };
		let { heads, made } = core(plan, data, outer); const unique = list => { const seen = new Set(); return list.filter(({ values }) => { const key = JSON.stringify(values); return !seen.has(key) && seen.add(key); }); }; if (plan.distinct) made = unique(made);
		for (const { all, query } of plan.unions ?? []) { const next = core(query, data, outer); if (next.heads.length !== heads.length) oops('Both halves of a UNION need the same number of columns.'); made = [...made, ...next.made]; if (!all) made = unique(made); }
		if (plan.order) {
			const by = plan.order.map(({ by, down }) => ({ down, value: ({ place, values }) => { if (by.op === 'value' && isNumber(by.value)) return by.value in Object.keys(values).map(Number).concat(values.length) && by.value > 0 ? values[by.value - 1] : oops(`There’s no column ${by.value} to sort by.`); return work(by, { ...place, named: { heads, values } }); } }));
			made = made.map(row => ({ ...row, by: by.map(({ value }) => value(row)) })).sort((a, b) => { for (let i = 0; i < by.length; i++) { const way = order(a.by[i], b.by[i]); if (way) return by[i].down ? -way : way; } return 0; });
		}
		const count = node => node ? work(node, { tables: [], row: [], data }) : null, skip = count(plan.offset) ?? 0, most = count(plan.limit); if (most !== null && !(most >= 0)) oops('LIMIT needs a number.'); return { heads, rows: made.map(({ values }) => values).slice(skip, most === null ? undefined : skip + most) };
	}

	function run(sql, data) {
		const plan = parse(sql); if (!plan.does) return answer(plan, data, null);
		const key = Object.keys(data).find(key => key.toLowerCase() === plan.table.toLowerCase()), { heads, rows } = get(data, plan.table), place = row => ({ tables: [{ as: key, heads }], row: [row], data }), find = name => { const at = heads.findIndex(head => head.toLowerCase() === name.toLowerCase()); return at < 0 ? oops(`There’s no column called ${name} in ${key}.`) : at; }, hit = row => !plan.where || yes(work(plan.where, place(row)));
		if (plan.does === 'INSERT') { const into = plan.columns ? plan.columns.map(find) : heads.map((_, i) => i), fresh = plan.rows.map(values => { if (values.length !== into.length) oops(`It has ${values.length} ${values.length === 1 ? 'value' : 'values'} for ${into.length} ${into.length === 1 ? 'column' : 'columns'}.`); const row = heads.map(() => null); values.forEach((value, i) => { row[into[i]] = work(value, { tables: [], row: [], data }); }); return row; }); return { does: 'INSERT', changed: fresh.length, table: key, heads, rows: [...rows, ...fresh], hits: fresh }; }
		const hits = rows.filter(hit); if (plan.does === 'DELETE') return { does: 'DELETE', all: !plan.where, changed: hits.length, table: key, heads, rows: rows.filter(row => !hits.includes(row)), hits };
		const set = plan.set.map(([name, value]) => [find(name), value]), fresh = rows.map(row => { if (!hits.includes(row)) return row; const made = [...row]; for (const [at, value] of set) made[at] = work(value, place(row)); return made; }); return { does: 'UPDATE', all: !plan.where, changed: hits.length, table: key, heads, rows: fresh, hits: fresh.filter((row, i) => row !== rows[i]) };
	}
	const nameTables = data => Object.entries(data).map(([name, { heads }]) => `${name} (${heads.join(', ')})`);
	return { run, parse, nameTables, order, KEYWORDS, FUNCTIONS: [...Object.keys(GROUPED), ...Object.keys(FUNCTIONS)] };
})();
