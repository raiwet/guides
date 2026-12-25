// The working parts: which rule wins, colours and contrast, boxes and sizes, and reading a pattern, some HTML, some JSON,
// an address, a timetable or a security policy. Nothing here touches the page.
const Web = (function () {
	const near = (value, places = 2) => Number(value.toFixed(places)), plain = value => String(near(value, 4));
	const lineOf = (text, at) => text.slice(0, at).split('\n').length;

	// ── Which CSS rule wins ──
	// Commas that aren't inside brackets
	function split(text, mark = ',') { const all = ['']; let deep = 0; for (const sign of text) { if ('([{'.includes(sign)) deep++; if (')]}'.includes(sign)) deep--; if (sign === mark && !deep) all.push(''); else all[all.length - 1] += sign; } return all.map(one => one.trim()); }
	const more = (a, b) => { for (let i = 0; i < 3; i++) if (a[i] !== b[i]) return a[i] - b[i]; return 0; }, strongest = all => all.map(weigh).sort(more).at(-1) ?? [0, 0, 0];
	// How strong a selector is: [IDs, classes, tags]. One selector, with no comma
	function weigh(selector) {
		let rest = selector.trim(); const total = [0, 0, 0], add = by => by.forEach((count, i) => { total[i] += count; }), take = pattern => { const found = rest.match(pattern); if (found) rest = rest.slice(found[0].length); return found; };
		while (rest) {
			if (take(/^[\s>+~*&|]+/)) continue;
			if (take(/^#[\w-]+/)) { add([1, 0, 0]); continue; }
			if (take(/^\.[\w-]+/) || take(/^\[[^\]]*\]/)) { add([0, 1, 0]); continue; }
			if (take(/^::[\w-]+(\([^)]*\))?/) || take(/^:(before|after|first-line|first-letter)\b/)) { add([0, 0, 1]); continue; }
			const named = take(/^:([\w-]+)/);
			if (named) {
				let inside = null; if (rest[0] === '(') { let deep = 0, end = 0; for (; end < rest.length; end++) { if (rest[end] === '(') deep++; if (rest[end] === ')' && !--deep) break; } inside = rest.slice(1, end); rest = rest.slice(end + 1); }
				if (named[1] === 'where') continue;
				if (['is', 'not', 'has', 'matches'].includes(named[1])) add(strongest(split(inside ?? '')));
				else { add([0, 1, 0]); const of = /^nth-(last-)?child$/.test(named[1]) && (inside ?? '').match(/\sof\s+(.+)$/); if (of) add(strongest(split(of[1]))); }
				continue;
			}
			if (take(/^[a-zA-Z][\w-]*/)) { add([0, 0, 1]); continue; }
			throw new Error(`It can’t read “${rest.slice(0, 12)}”.`);
		}
		return total;
	}

	// ── Colours ──
	const NAMES = { black: '000000', white: 'ffffff', red: 'ff0000', green: '008000', blue: '0000ff', yellow: 'ffff00', orange: 'ffa500', purple: '800080', pink: 'ffc0cb', brown: 'a52a2a', grey: '808080', gray: '808080', silver: 'c0c0c0', navy: '000080', teal: '008080', maroon: '800000', olive: '808000', lime: '00ff00', aqua: '00ffff', cyan: '00ffff', magenta: 'ff00ff', gold: 'ffd700', tomato: 'ff6347', coral: 'ff7f50', salmon: 'fa8072', crimson: 'dc143c', indigo: '4b0082', violet: 'ee82ee', khaki: 'f0e68c', beige: 'f5f5dc', ivory: 'fffff0', tan: 'd2b48c', chocolate: 'd2691e', skyblue: '87ceeb', steelblue: '4682b4', royalblue: '4169e1', slategray: '708090', dimgray: '696969', lightgray: 'd3d3d3', darkgray: 'a9a9a9', whitesmoke: 'f5f5f5', rebeccapurple: '663399' };
	const limit = (value, low, high) => Math.min(high, Math.max(low, value));
	// A colour, however it's written, as [red, green, blue], each 0 to 255. null if it can't be read
	function colour(text) {
		let plain = String(text).trim().toLowerCase().replace(/;$/, ''); if (NAMES[plain]) plain = NAMES[plain];
		const hex = plain.match(/^#?([0-9a-f]{3,4}|[0-9a-f]{6}|[0-9a-f]{8})$/); if (hex) { const wide = hex[1].length < 5 ? [...hex[1]].map(sign => sign + sign).join('') : hex[1]; return [0, 2, 4].map(at => parseInt(wide.slice(at, at + 2), 16)); }
		const made = plain.match(/^(rgb|hsl)a?\(\s*([\d.]+)(?:deg)?[\s,]+([\d.]+)(%?)[\s,]+([\d.]+)(%?)/); if (!made) return null; const [, kind, a, b, , c] = made;
		return kind === 'rgb' ? [a, b, c].map(value => limit(Math.round(Number(value)), 0, 255)) : fromHsl(Number(a), Number(b), Number(c));
	}
	const hex = rgb => `#${rgb.map(value => limit(Math.round(value), 0, 255).toString(16).padStart(2, '0')).join('')}`;
	function fromHsl(turn, rich, light) { const s = limit(rich, 0, 100) / 100, l = limit(light, 0, 100) / 100, a = s * Math.min(l, 1 - l), part = n => { const k = (n + (((turn % 360) + 360) % 360) / 30) % 12; return Math.round(255 * (l - a * Math.max(-1, Math.min(k - 3, 9 - k, 1)))); }; return [part(0), part(8), part(4)]; }
	function toHsl(rgb) { const [r, g, b] = rgb.map(value => value / 255), high = Math.max(r, g, b), low = Math.min(r, g, b), gap = high - low, l = (high + low) / 2; const turn = !gap ? 0 : high === r ? ((g - b) / gap + 6) % 6 : high === g ? (b - r) / gap + 2 : (r - g) / gap + 4; return [Math.round(turn * 60) % 360, Math.round(gap ? gap / (1 - Math.abs(2 * l - 1)) * 100 : 0), Math.round(l * 100)]; }
	// WCAG's contrast between two colours: 1 to 21
	const shine = rgb => { const [r, g, b] = rgb.map(value => value / 255).map(value => value <= 0.04045 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4); return 0.2126 * r + 0.7152 * g + 0.0722 * b; };
	const contrast = (a, b) => { const [low, high] = [shine(a), shine(b)].sort((x, y) => x - y); return (high + 0.05) / (low + 0.05); };
	const blend = (a, b, share) => a.map((value, i) => Math.round(value + (b[i] - value) * share));
	// The nearest colour to this one that's easy enough to read on that background
	function readable(words, back, wanted = 4.5) { if (contrast(words, back) >= wanted) return words; for (const end of contrast([0, 0, 0], back) >= contrast([255, 255, 255], back) ? [[0, 0, 0], [255, 255, 255]] : [[255, 255, 255], [0, 0, 0]]) for (let share = 0.01; share <= 1.001; share += 0.01) { const made = blend(words, end, Math.min(1, share)); if (contrast(made, back) >= wanted) return made; } return null; }

	// ── Boxes and sizes ──
	// How wide a box ends up. All in px
	function box({ width, padding = 0, border = 0, margin = 0, sizing = 'content-box' }) { const edges = 2 * (padding + border), seen = sizing === 'border-box' ? Math.max(width, edges) : width + edges; return { content: seen - edges, seen, room: seen + 2 * margin }; }
	// A size that grows with the window: from low px at a window this narrow, to high px at one this wide
	function fluid({ low, high, narrow, wide, root = 16 }) { const slope = (high - low) / (wide - narrow), start = low - slope * narrow, rem = value => `${near(value / root, 4)}rem`; return { css: `clamp(${rem(Math.min(low, high))}, ${rem(start)} ${slope < 0 ? '-' : '+'} ${near(Math.abs(slope) * 100, 4)}vw, ${rem(Math.max(low, high))})`, at: window => limit(start + slope * window, Math.min(low, high), Math.max(low, high)) }; }
	// About how long a page takes to show, in ms. size in KB, speed in Mbit/s, trip is there and back in ms. deep is how many
	// files have to be read before the next is known about
	function load({ size, speed, trip, deep = 2 }) { const start = trip * 3, ask = trip * (1 + deep), move = size * 8 / speed; return { start, ask, move, total: start + ask + move }; }

	// ── A pattern (regular expression), piece by piece ──
	const CLASSES = { d: 'a digit', D: 'anything but a digit', w: 'a letter, digit or _', W: 'anything but a letter, digit or _', s: 'a space, tab or new line', S: 'anything but a space', b: 'the edge of a word', B: 'not the edge of a word', n: 'a new line', t: 'a tab', r: 'a carriage return' };
	const often = (low, high, lazy) => `${high === low ? `exactly ${low}` : high === Infinity ? low === 0 ? 'any number, even none' : low === 1 ? 'one or more' : `${low} or more` : low === 0 && high === 1 ? 'one or none' : `${low} to ${high}`}${lazy ? ', as few as will do' : ''}`;
	// Gives back pieces: [{ text, means, deep }], and risky: one that can take forever
	function explain(pattern) {
		const pieces = []; let at = 0, groups = 0, risky = false;
		const fail = words => { throw new Error(words); };
		const quote = sign => sign === ' ' ? 'a space' : `“${sign}”`;
		function repeats() { const found = pattern.slice(at).match(/^(?:([*+?])|\{(\d+)(,?)(\d*)\})(\?)?/); if (!found) return null; at += found[0].length; const [text, mark, low, comma, high, lazy] = found, [from, to] = mark ? { '*': [0, Infinity], '+': [1, Infinity], '?': [0, 1] }[mark] : [Number(low), comma ? high ? Number(high) : Infinity : Number(low)]; if (to < from) fail(`{${low},${high}} is backward: the small number goes first.`); return { text, means: often(from, to, Boolean(lazy)), many: to === Infinity }; }
		function set() { let end = at + 1; if (pattern[end] === '^') end++; const first = end; while (end < pattern.length && (pattern[end] !== ']' || end === first && false)) end += pattern[end] === '\\' ? 2 : 1; if (end >= pattern.length) fail('There’s a [ with no ] to close it.'); const text = pattern.slice(at, end + 1), not = text[1] === '^', inside = text.slice(not ? 2 : 1, -1), parts = []; let rest = inside; while (rest) { const range = rest.match(/^([^\\])-([^\]\\])/), escaped = rest.match(/^\\(.)/); if (range) { parts.push(`${range[1]} to ${range[2]}`); rest = rest.slice(3); } else if (escaped) { parts.push(CLASSES[escaped[1]] ?? quote(escaped[1])); rest = rest.slice(2); } else { parts.push(quote(rest[0])); rest = rest.slice(1); } } at = end + 1; return { text, means: parts.length ? `${not ? 'any one character but' : 'one of'} ${parts.join(', ')}` : not ? 'any character at all' : 'nothing: an empty [ ] never matches' }; }
		// Reads until a closing bracket or the end. Gives back whether anything in it repeats without end
		function read(deep) {
			let any = false, letters = '';
			const flush = () => { if (letters) pieces.push({ text: letters, means: letters.length === 1 ? quote(letters) : letters.trim() ? `“${letters}”, just like that` : `${letters.length} spaces`, deep }); letters = ''; };
			while (at < pattern.length && pattern[at] !== ')') {
				const sign = pattern[at]; let piece = null, inner = false;
				if (sign === '|') { flush(); pieces.push({ text: '|', means: 'or', deep }); at++; continue; }
				if (sign === '^' || sign === '$') { flush(); pieces.push({ text: sign, means: sign === '^' ? 'the start' : 'the end', deep }); at++; continue; }
				if (sign === '(') {
					flush(); const kind = pattern.slice(at).match(/^\((?:\?(?::|=|!|<=|<!|<([A-Za-z_$][\w$]*)>))?/); let means; const name = kind[1];
					if (kind[0] === '(' && pattern[at + 1] === '?') fail('“(?” has to be followed by :, =, !, <=, <! or <name>.');
					if (kind[0] === '(' || name) means = `remember this, as ${name ? `“${name}”` : `number ${++groups}`}`; else means = { '(?:': 'keep these together', '(?=': 'only if this comes next', '(?!': 'only if this doesn’t come next', '(?<=': 'only if this came before', '(?<!': 'only if this didn’t come before' }[kind[0]]; if (name) groups++;
					const opened = { text: kind[0], means, deep }; pieces.push(opened); at += kind[0].length; inner = read(deep + 1); if (pattern[at] !== ')') fail('There’s a ( with no ) to close it.'); at++; const again = repeats(); pieces.push({ text: `)${again?.text ?? ''}`, means: again ? `that whole group, ${again.means}` : 'the end of that group', deep }); if (again?.many) { if (inner) risky = true; any = true; } any ||= inner; continue;
				}
				if (sign === '[') { flush(); piece = set(); }
				else if (sign === '\\') {
					const next = pattern[at + 1]; if (next === undefined) fail('It ends with a \\, which has to have something after it.');
					const unicode = pattern.slice(at).match(/^\\[pP]\{[^}]+\}/), back = pattern.slice(at).match(/^\\k<([^>]+)>/); if (unicode) { flush(); at += unicode[0].length; piece = { text: unicode[0], means: `a character of the kind ${unicode[0].slice(3, -1)} (it needs the u flag)` }; } else if (back) { flush(); at += back[0].length; piece = { text: back[0], means: `the same thing that “${back[1]}” found` }; } else { flush(); at += 2; piece = { text: `\\${next}`, means: CLASSES[next] ?? (/[1-9]/.test(next) ? `the same thing that group ${next} found` : `a real ${quote(next)}`) }; }
				} else if (/[*+?]/.test(sign)) fail(letters || pieces.length ? `Two repeats in a row, at “${pattern.slice(at - 1, at + 1)}”.` : `“${sign}” says how many, so it needs something before it.`);
				else if (sign === '.') { flush(); at++; piece = { text: '.', means: 'any one character' }; }
				else { at++; const mark = at; const again = repeats(); if (again) { flush(); pieces.push({ text: sign + again.text, means: `${quote(sign)}, ${again.means}`, deep }); any ||= again.many; } else { at = mark; letters += sign; } continue; }
				const again = repeats(); pieces.push({ text: piece.text + (again?.text ?? ''), means: again ? `${piece.means}: ${again.means}` : piece.means, deep }); any ||= Boolean(again?.many);
			}
			flush(); return any;
		}
		read(0); if (at < pattern.length) fail('There’s a ) with no ( to open it.');
		return { pieces, groups, risky };
	}

	// ── A piece of HTML, checked ──
	const VOID = new Set('area base br col embed hr img input link meta source track wbr'.split(' ')), OPTIONAL = new Set('li dt dd p tr td th thead tbody tfoot option optgroup'.split(' ')), OLD = { center: 'text-align in CSS', font: 'font and color in CSS', marquee: 'nothing. It’s hard to read', big: 'font-size in CSS', strike: '<s> or <del>', tt: '<code>', frame: 'an <iframe>', frameset: 'CSS grid', blink: 'nothing' };
	const BLOCKS = new Set('address article aside blockquote details div dl fieldset figure footer form h1 h2 h3 h4 h5 h6 header hr main menu nav ol p pre section table ul'.split(' '));
	// Every tag in it: [{ name, line, close, own, has: { attribute: value } }], and what was said between them
	function tags(html) {
		const made = [], pattern = /<!--[\s\S]*?(?:-->|$)|<!doctype[^>]*>|<(\/?)([a-zA-Z][\w-]*)((?:\s+|"[^"]*"|'[^']*'|[^'">])*)>/gi; let found, last = 0;
		while ((found = pattern.exec(html))) {
			const words = html.slice(last, found.index); if (words.trim()) made.push({ words: words.trim(), line: lineOf(html, last + words.search(/\S/)) }); last = pattern.lastIndex;
			if (!found[2]) { if (/^<!doctype/i.test(found[0])) made.push({ name: '!doctype', line: lineOf(html, found.index), has: {} }); continue; }
			const has = {}, twice = []; for (const [, name, , a, b, c] of found[3].matchAll(/([^\s=/"'>]+)(\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s"'>]+)))?/g)) { const key = name.toLowerCase(); if (key in has) twice.push(key); else has[key] = a ?? b ?? c ?? ''; }
			const name = found[2].toLowerCase(), one = { name, line: lineOf(html, found.index), close: Boolean(found[1]), own: /\/\s*$/.test(found[3]), has, twice }; made.push(one);
			if (!one.close && ['script', 'style', 'textarea', 'title'].includes(name)) { const end = html.toLowerCase().indexOf(`</${name}`, last); if (end >= 0) { const inside = html.slice(last, end).trim(); if (inside && !['script', 'style'].includes(name)) made.push({ words: inside, line: one.line }); one.inside = inside; last = pattern.lastIndex = end; } }
		}
		const words = html.slice(last); if (words.trim()) made.push({ words: words.trim(), line: lineOf(html, last + words.search(/\S/)) });
		return made;
	}
	function checkHtml(html) {
		const all = tags(html), wrong = [], better = [], open = [], ids = new Map(), labels = new Set(), said = (list, line, text) => list.push({ line, text }), named = one => one.has['aria-label'] || one.has['aria-labelledby'] || one.has.title;
		const real = all.filter(one => one.name && !one.close), some = (...names) => real.filter(({ name }) => names.includes(name)), whole = real.some(({ name }) => ['html', 'head', '!doctype', 'body'].includes(name));
		for (const one of some('label')) if (one.has.for) labels.add(one.has.for);
		let heading = 0;
		for (const one of all) {
			if (one.words) { open.forEach(parent => { parent.words = true; }); if (/<[a-z/]/i.test(one.words)) said(wrong, one.line, 'There’s a < that never gets its >, or a quote that isn’t closed.'); continue; }
			const { name, line, has } = one; if (name === '!doctype') continue;
			if (one.close) {
				if (VOID.has(name)) { said(wrong, line, `<${name}> never has a closing tag.`); continue; }
				const at = open.map(({ name }) => name).lastIndexOf(name); if (at < 0) { said(wrong, line, `</${name}> closes something that isn’t open.`); continue; }
				for (const left of open.splice(at + 1)) if (!OPTIONAL.has(left.name)) said(wrong, left.line, `<${left.name}> isn’t closed before </${name}> on line ${line}.`);
				const done = open.pop(); if (['a', 'button'].includes(name) && !done.words && !named(done)) said(wrong, done.line, `This ${name === 'a' ? 'link' : 'button'} has no words. A screen reader can’t say what it’s for. Add some, or an aria-label.`); if (/^h[1-6]$/.test(name) && !done.words) said(better, done.line, `<${name}> is empty.`);
				continue;
			}
			for (const twice of one.twice) said(wrong, line, `<${name}> has ${twice} twice. The second one’s ignored.`);
			if (OLD[name]) said(better, line, `<${name}> is out of date. Use ${OLD[name]}.`);
			if ('id' in has) { if (!has.id || /\s/.test(has.id)) said(wrong, line, 'An id can’t be empty, or have a space in it.'); else if (ids.has(has.id)) said(wrong, line, `id="${has.id}" was already used on line ${ids.get(has.id)}. Each one has to be different.`); else ids.set(has.id, line); }
			if (name === 'img') { if (!('alt' in has)) said(wrong, line, 'This picture has no alt. Say what it shows, or use alt="" if it’s only for looks.'); else if (/^(image|picture|photo) of/i.test(has.alt)) said(better, line, 'The alt doesn’t need “image of”. A screen reader says that already.'); else if (/\.(jpe?g|png|gif|webp|svg)$/i.test(has.alt)) said(better, line, 'The alt’s a file name. Say what’s in the picture.'); if (!has.width || !has.height) said(better, line, 'Give the picture a width and height, so the page doesn’t jump when it arrives.'); if (!has.src && !has.srcset) said(wrong, line, 'This picture has no src.'); open.forEach(parent => { if (has.alt) parent.words = true; }); }
			if (name === 'svg' && named(one)) open.forEach(parent => { parent.words = true; });
			if (name === 'a' && !('href' in has)) said(better, line, 'A link with no href can’t be reached with a keyboard. If it does something, use a <button>.'); if (name === 'a' && /^(#|javascript:)/.test(has.href ?? '') && has.href.length < 2 || /^javascript:/.test(has.href ?? '')) said(better, line, 'This link goes nowhere. If it does something, use a <button>.'); if (/^http:\/\/(?!localhost)/.test(has.href ?? has.src ?? '')) said(better, line, 'It uses http. Use https, if the site has it.');
			if (['input', 'select', 'textarea'].includes(name) && !['hidden', 'submit', 'button', 'reset', 'image'].includes(has.type)) { const inside = open.some(({ name }) => name === 'label'); if (!inside && !named(one) && !labels.has(has.id)) said(wrong, line, `This ${name === 'input' ? 'box' : `<${name}>`} has no label. Use <label for="…">, with the same word as its id.`); }
			if (name === 'button' && !has.type && open.some(({ name }) => name === 'form')) said(better, line, 'In a form, a button sends it unless you add type="button".');
			if (/^on[a-z]+$/.test(Object.keys(has).find(key => /^on[a-z]+$/.test(key)) ?? '')) said(better, line, `${Object.keys(has).find(key => /^on[a-z]+$/.test(key))}="…" mixes code into the page. Use addEventListener in your script.`); if (has.style) said(better, line, 'style="…" is hard to change later. Use a class.'); if (Number(has.tabindex) > 0) said(better, line, 'A tabindex over 0 scrambles the order for people who use a keyboard.');
			if (/^h[1-6]$/.test(name)) { const level = Number(name[1]); if (heading && level > heading + 1) said(better, line, `It goes from h${heading} to h${level}. Don’t skip a level: pick the size in CSS.`); heading = level; }
			const parent = open.at(-1)?.name; if (name === 'li' && parent !== 'li' && !['ul', 'ol', 'menu'].includes(parent)) said(wrong, line, '<li> has to be inside <ul> or <ol>.'); if (parent === 'li' && name === 'li' || parent === 'p' && BLOCKS.has(name)) { const left = open.pop(); if (left.name === 'p') said(name === 'p' ? better : wrong, line, name === 'p' ? 'The <p> before this wasn’t closed.' : `<${name}> can’t go inside <p>. The browser ends the paragraph first.`); } if (['a', 'button'].includes(name) && open.some(one => ['a', 'button'].includes(one.name))) said(wrong, line, `A <${name}> can’t go inside a link or a button.`);
			if (one.own && !VOID.has(name) && !open.some(({ name }) => name === 'svg') && name !== 'svg') said(wrong, line, `<${name}/> doesn’t close itself in HTML. Add </${name}>.`); if (!VOID.has(name) && !(one.own && open.some(({ name }) => ['svg', 'math'].includes(name)))) open.push(one);
		}
		for (const left of open) if (!OPTIONAL.has(left.name) && !['html', 'body', 'head'].includes(left.name)) said(wrong, left.line, `<${left.name}> is never closed.`);
		if (whole) { const missing = (test, list, text) => { if (!test) said(list, 1, text); }; missing(real.some(({ name }) => name === '!doctype'), wrong, 'It should start with <!DOCTYPE html>. Without it, browsers act like it’s 1998.'); missing(some('html').some(({ has }) => has.lang), wrong, 'Say what language it’s in: <html lang="en">.'); missing(some('title').some(({ inside }) => inside), wrong, 'There’s no <title>. It’s the name on the tab, and in search results.'); missing(some('meta').some(({ has }) => has.name === 'viewport'), wrong, 'There’s no viewport line, so a phone will show it tiny.'); missing(some('meta').some(({ has }) => has.charset), better, 'Add <meta charset="utf-8">, or curly quotes and accents may come out as junk.'); missing(some('meta').some(({ has }) => has.name === 'description' && has.content), better, 'There’s no description. Search results may show it.'); missing(some('main').length, better, 'There’s no <main>. It lets people skip to the point.'); missing(some('h1').length, better, 'There’s no <h1>.'); if (some('h1').length > 1) said(better, some('h1')[1].line, 'There’s more than one <h1>. One for the page is clearest.'); if (some('main').length > 1) said(wrong, some('main')[1].line, 'There can only be one <main>.'); }
		const order = list => list.sort((a, b) => a.line - b.line); return { wrong: order(wrong), better: order(better), tags: real.filter(({ name }) => name !== '!doctype').length, whole };
	}

	// ── JSON, with what's wrong and where ──
	function checkJson(text) {
		let at = 0; const fail = (why, where = at) => { throw Object.assign(new Error(why), { at: where, line: lineOf(text, where), column: where - text.lastIndexOf('\n', where - 1) }); }, skip = () => { while (/\s/.test(text[at] ?? '')) at++; if (text[at] === '/' && /[/*]/.test(text[at + 1] ?? '')) fail('JSON can’t have comments. Take it out.'); };
		const counts = { things: 0, lists: 0, deepest: 0 };
		function word() { const start = at; at++; while (at < text.length && text[at] !== '"') { if (text[at] === '\n') fail('This piece of text isn’t closed. It needs a " before the end of the line.', start); if (text[at] === '\\') { const next = text[at + 1]; if (next === 'u' ? !/^[0-9a-fA-F]{4}$/.test(text.slice(at + 2, at + 6)) : !'"\\/bfnrt'.includes(next ?? ' ')) fail(`\\${next ?? ''} isn’t allowed. For a real backslash, write \\\\.`); at++; } at++; } if (at >= text.length) fail('This piece of text isn’t closed. It needs a ".', start); at++; return JSON.parse(text.slice(start, at).replace(/\t/g, '\\t')); }
		function value(deep) {
			skip(); const sign = text[at], start = at; counts.deepest = Math.max(counts.deepest, deep); if (sign === undefined) fail('It stops too soon. Something isn’t closed.');
			if (sign === '"') return word(); if (sign === "'" || sign === '`') fail('Use straight double quotes: ". JSON doesn’t take single ones.'); if ('“”‘’'.includes(sign)) fail('That’s a curly quote. JSON needs straight ones: ". A notes app or a word processor likely changed it.');
			if (sign === '{') { counts.things++; const made = {}; at++; skip(); if (text[at] === '}') { at++; return made; } for (;;) { skip(); if (text[at] === '}') fail('There’s a comma before the }. Take it out.', text.lastIndexOf(',', at)); if (text[at] !== '"') fail('“”‘’'.includes(text[at] ?? ' ') ? 'That’s a curly quote. JSON needs straight ones: ".' : 'A name has to be in double quotes, like "title".'); const where = at, name = word(); if (Object.hasOwn(made, name)) fail(`“${name}” is there twice in the same { }. Only the last would be kept.`, where); skip(); if (text[at] !== ':') fail(`There should be a : after "${name}".`); at++; Object.defineProperty(made, name, { value: value(deep + 1), enumerable: true, writable: true, configurable: true }); skip(); if (text[at] === ',') { at++; continue; } if (text[at] === '}') { at++; return made; } fail(text[at] === undefined ? 'It stops too soon. A { isn’t closed.' : 'There should be a comma here, or a }.'); } }
			if (sign === '[') { counts.lists++; const made = []; at++; skip(); if (text[at] === ']') { at++; return made; } for (;;) { skip(); if (text[at] === ']') fail('There’s a comma before the ]. Take it out.', text.lastIndexOf(',', at)); made.push(value(deep + 1)); skip(); if (text[at] === ',') { at++; continue; } if (text[at] === ']') { at++; return made; } fail(text[at] === undefined ? 'It stops too soon. A [ isn’t closed.' : 'There should be a comma here, or a ].'); } }
			const bare = text.slice(at).match(/^[^\s,\]}:]+/)?.[0] ?? sign; at += bare.length; if (bare === 'true') return true; if (bare === 'false') return false; if (bare === 'null') return null; if (/^-?(0|[1-9]\d*)(\.\d+)?([eE][+-]?\d+)?$/.test(bare)) return Number(bare);
			return fail(/^[-+.\d]/.test(bare) ? `${bare} isn’t a number that JSON can read.${/^-?0\d/.test(bare) ? ' It can’t start with a 0. If it’s an ID, put it in quotes.' : ''}` : ['True', 'False', 'None', 'undefined', 'NaN'].includes(bare) ? `${bare} isn’t JSON. It’s true, false or null, in small letters.` : `${bare} has to be in double quotes.`, start);
		}
		if (!text.trim()) return { wrong: { why: 'It’s empty.', line: 1, column: 1 } };
		try { const made = value(0); skip(); if (at < text.length) fail('There’s something extra after the end.'); return { value: made, ...counts }; } catch (e) { if (!e.line) throw e; return { wrong: { why: e.message, line: e.line, column: e.column } }; }
	}

	// ── A web address, taken apart ──
	const unwrap = text => { try { return decodeURIComponent(text.replace(/\+/g, ' ')); } catch (e) { return text; } };
	function address(text) {
		const found = text.trim().match(/^([a-z][a-z0-9+.-]*):\/\/(?:([^@/?#]*)@)?([^:/?#]+)(?::(\d+))?([^?#]*)(?:\?([^#]*))?(?:#(.*))?$/i); if (!found) return null;
		const [, scheme, user, host, port, path, query, hash] = found; return { scheme: scheme.toLowerCase(), user: user ?? '', host: host.toLowerCase(), port: port ?? '', path: path || '/', asks: query ? query.split('&').filter(Boolean).map(one => { const at = one.indexOf('='); return at < 0 ? [unwrap(one), ''] : [unwrap(one.slice(0, at)), unwrap(one.slice(at + 1))]; }) : [], hash: hash === undefined ? '' : unwrap(hash) };
	}
	// Where a link goes from a page. Both are the part after the site's name: /projects/ and ../resume/
	function follow(page, link) { if (/^[a-z][a-z0-9+.-]*:/i.test(link)) return link; if (link.startsWith('/')) return follow('/', link.slice(1)); if (link.startsWith('#')) return page + link; const all = page.slice(0, page.lastIndexOf('/') + 1).split('/').slice(1, -1), parts = link.split('/'), folder = /(^|\/)\.{0,2}$/.test(link); for (const part of parts) { if (part === '..') all.pop(); else if (part && part !== '.') all.push(part); } return `/${all.join('/')}${folder && all.length ? '/' : ''}`; }

	// ── A timetable for GitHub Actions (cron) ──
	const DAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'], MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'], PARTS = [['minute', 0, 59], ['hour', 0, 23], ['day of the month', 1, 31], ['month', 1, 12], ['day of the week', 0, 7]];
	const list = all => all.length < 2 ? all.join('') : `${all.slice(0, -1).join(', ')} and ${all.at(-1)}`, two = value => String(value).padStart(2, '0');
	function cron(text) {
		const given = text.trim().replace(/^-?\s*cron:\s*/, '').replace(/^['"]|['"]$/g, '').trim().split(/\s+/); if (given.length !== 5) throw new Error(`It needs five parts: minute, hour, day, month and weekday. This has ${given.filter(Boolean).length}.`);
		const sets = given.map((part, i) => {
			const [name, low, high] = PARTS[i], short = i === 3 ? MONTHS : i === 4 ? DAYS : null, read = word => { const at = short?.findIndex(one => one.slice(0, 3).toLowerCase() === word.toLowerCase()); if (at >= 0) return at + (i === 3 ? 1 : 0); if (!/^\d+$/.test(word)) throw new Error(`“${word}” can’t be read, in the ${name}.`); const value = Number(word); if (value < low || value > high) throw new Error(`The ${name} goes from ${low} to ${i === 4 ? 6 : high}. This has ${word}.`); return value; }, all = new Set();
			for (const one of part.split(',')) { const [range, step] = one.split('/'), by = step === undefined ? 1 : Number(step); if (!Number.isInteger(by) || by < 1) throw new Error(`“/${step}” can’t be read, in the ${name}.`); const [from, to] = range === '*' ? [low, i === 4 ? 6 : high] : range.includes('-') ? range.split('-').map(read) : [read(range), step === undefined ? read(range) : high]; if (from > to) throw new Error(`${range} is backward, in the ${name}.`); for (let at = from; at <= to; at += by) all.add(i === 4 ? at % 7 : at); }
			return all;
		});
		const [minutes, hours, days, months, weekdays] = sets, every = i => given[i] === '*', step = i => given[i].match(/^\*\/(\d+)$/)?.[1], sorted = set => [...set].sort((a, b) => a - b);
		const when = every(1) && every(0) ? 'every minute' : step(0) && every(1) ? `every ${step(0)} minutes` : every(1) ? minutes.size === 1 && minutes.has(0) ? 'every hour, on the hour' : `at ${list(sorted(minutes))} minutes past every hour` : step(1) && minutes.size === 1 ? `every ${step(1)} hours, ${minutes.has(0) ? 'on the hour' : `at ${sorted(minutes)[0]} minutes past`}` : minutes.size * hours.size <= 6 ? `at ${list(sorted(hours).flatMap(hour => sorted(minutes).map(minute => `${two(hour)}:${two(minute)}`)))}` : `at ${list(sorted(minutes))} minutes past hours ${list(sorted(hours))}`;
		const same = (set, all) => set.size === all.length && all.every(one => set.has(one)), dow = every(4) ? '' : same(weekdays, [1, 2, 3, 4, 5]) ? 'from Monday to Friday' : same(weekdays, [0, 6]) ? 'on weekends' : `on ${list(sorted(weekdays).map(day => `${DAYS[day]}s`))}`, dom = every(2) ? '' : `day ${list(sorted(days))} of the month`;
		return { words: `${when}, ${dow && dom ? `on ${dom}, and also ${dow}` : dow ? dow : dom ? `on ${dom}` : 'every day'}${every(3) ? '' : `, in ${list(sorted(months).map(month => MONTHS[month - 1]))}`}`, often: every(0) || Number(step(0)) < 5,
			// The next few times, from this one. Both are in ms, and in the timetable's own time
			next(from, many = 5) { const made = [], day = 86400000; for (let at = Math.floor(from / day) * day, i = 0; made.length < many && i < 366 * 9; at += day, i++) { const date = new Date(at), byDay = days.has(date.getUTCDate()), byWeek = weekdays.has(date.getUTCDay()); if (!months.has(date.getUTCMonth() + 1) || !(!every(2) && !every(4) ? byDay || byWeek : byDay && byWeek)) continue; for (const hour of sorted(hours)) for (const minute of sorted(minutes)) { const time = at + (hour * 60 + minute) * 60000; if (time > from && made.length < many) made.push(time); } } return made; } };
	}

	// ── A Content-Security-Policy, in words ──
	const LOADS = { 'default-src': 'Anything not listed', 'script-src': 'Scripts', 'style-src': 'Styles', 'img-src': 'Pictures', 'font-src': 'Fonts', 'connect-src': 'Data requests (fetch)', 'media-src': 'Sound and video', 'frame-src': 'Pages inside it', 'worker-src': 'Workers', 'manifest-src': 'The app manifest', 'object-src': 'Plug-ins', 'form-action': 'Where forms can send', 'base-uri': 'Changing where links start from', 'frame-ancestors': 'Sites that can put it in a frame', 'child-src': 'Frames and workers' }, FROM = { "'none'": 'nothing', "'self'": 'this site', "'unsafe-inline'": 'written right in the page', "'unsafe-eval'": 'code made from text', "'strict-dynamic'": 'whatever a trusted script loads', 'data:': 'data: addresses', 'blob:': 'files made in the browser', 'https:': 'any https site', 'http:': 'any http site', '*': 'anywhere' };
	function policy(text) {
		const inside = text.match(/content\s*=\s*"([^"]*)"/i)?.[1] ?? text.replace(/^\s*content-security-policy(-report-only)?\s*:/i, ''), rules = inside.split(';').map(one => one.trim().split(/\s+/)).filter(([name]) => name).map(([name, ...from]) => ({ name: name.toLowerCase(), from })), warn = [], find = name => rules.find(one => one.name === name), scripts = find('script-src') ?? find('default-src');
		if (!rules.some(({ name }) => /-src$|^(form-action|base-uri|frame-ancestors|sandbox|upgrade-insecure-requests|report-)/.test(name))) return null;
		if (!find('default-src')) warn.push('There’s no default-src, so anything it doesn’t list is allowed. Start with default-src \'none\'.'); if (!scripts) warn.push('Scripts can come from anywhere.'); else { if (scripts.from.includes("'unsafe-inline'") && !scripts.from.some(one => /^'(nonce|sha\d+)-/.test(one))) warn.push('Scripts written right in the page can run. That’s the main thing a policy’s meant to stop.'); if (scripts.from.includes("'unsafe-eval'")) warn.push('Text can be turned into code. Only allow it if something needs it.'); if (scripts.from.some(one => ['*', 'https:', 'http:'].includes(one))) warn.push('Scripts can come from any site at all.'); }
		if (!find('base-uri')) warn.push('There’s no base-uri. It isn’t covered by default-src, so add base-uri \'none\'.'); if (!find('form-action')) warn.push('There’s no form-action. It isn’t covered by default-src either.'); if (/<meta/i.test(text) && find('frame-ancestors')) warn.push('frame-ancestors is ignored in a <meta> tag. It has to be sent by the server.');
		return { rules: rules.map(({ name, from }) => ({ name, what: LOADS[name] ?? name, from: from.length ? from.map(one => FROM[one] ?? (/^'nonce-/.test(one) ? 'ones with the right password (nonce)' : /^'sha\d+-/.test(one) ? 'one exact piece of code (hash)' : one)).join(', ') : name === 'upgrade-insecure-requests' ? 'http becomes https' : 'nothing' })), warn };
	}

	// ── Making a page's code safe to try: a loop that never ends is stopped ──
	// Adds a count to every loop. It keeps each line on the same line, so an error's line number is right
	function guard(code) {
		const skips = []; let at = 0;  // where the text, comments and patterns are
		const before = () => { let i = at - 1; while (i >= 0 && /\s/.test(code[i])) i--; return i < 0 ? '' : /[\w$]/.test(code[i]) ? code.slice(0, i + 1).match(/[\w$]+$/)[0] : code[i]; };
		while (at < code.length) { const sign = code[at], start = at; let end = 0; if (sign === '/' && code[at + 1] === '/') { end = code.indexOf('\n', at); if (end < 0) end = code.length; } else if (sign === '/' && code[at + 1] === '*') { end = code.indexOf('*/', at + 2); end = end < 0 ? code.length : end + 2; } else if ('"\'`'.includes(sign)) { end = at + 1; while (end < code.length && code[end] !== sign && (sign === '`' || code[end] !== '\n')) end += code[end] === '\\' ? 2 : 1; end++; } else if (sign === '/' && /^$|[=(,;:!&|?{}[+\-*%<>~^]|^return$|^typeof$/.test(before())) { let set = false; end = at + 1; while (end < code.length && code[end] !== '\n' && (code[end] !== '/' || set)) { if (code[end] === '\\') end++; else if (code[end] === '[') set = true; else if (code[end] === ']') set = false; end++; } end++; } if (end) { skips.push([start, end]); at = end; } else at++; }
		const bare = [...code]; if (bare.length !== code.length) return code; for (const [from, to] of skips) for (let i = from; i < Math.min(to, code.length); i++) if (bare[i] !== '\n') bare[i] = ' '; const clear = bare.join(''), adds = [];
		const close = from => { let deep = 0; for (let i = from; i < clear.length; i++) { if ('([{'.includes(clear[i])) deep++; if (')]}'.includes(clear[i]) && !--deep) return i; } return -1; };
		for (const found of clear.matchAll(/\b(while|for)\s*(?:await\s*)?\(/g)) { if (/[.\w$]/.test(clear[found.index - 1] ?? '')) continue; const open = found.index + found[0].length - 1, end = close(open); if (end < 0) continue; if (found[1] === 'while') { adds.push([open + 1, 'turn(), (']); adds.push([end, ')']); continue; } const marks = []; let deep = 0; for (let i = open + 1; i < end; i++) { if ('([{'.includes(clear[i])) deep++; if (')]}'.includes(clear[i])) deep--; if (clear[i] === ';' && !deep) marks.push(i); } if (marks.length === 2) adds.push([marks[1] + 1, clear.slice(marks[1] + 1, end).trim() ? 'turn(), ' : 'turn()']); }
		return adds.sort((a, b) => b[0] - a[0]).reduce((made, [where, what]) => made.slice(0, where) + what + made.slice(where), code);
	}

	// ── The top of a page, written out ──
	const safe = text => String(text).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
	function head({ title, about, url, image, language = 'en', site }) { const card = (name, content) => content ? [`\t<meta property="og:${name}" content="${safe(content)}">`] : []; return [`<!DOCTYPE html>`, `<html lang="${safe(language)}">`, '<head>', '\t<meta charset="utf-8">', '\t<meta name="viewport" content="width=device-width, initial-scale=1">', `\t<title>${safe(title)}</title>`, ...(about ? [`\t<meta name="description" content="${safe(about)}">`] : []), ...(url ? [`\t<link rel="canonical" href="${safe(url)}">`] : []), '', '\t<!-- How the link looks when it’s shared -->', ...card('type', 'website'), ...card('site_name', site), ...card('title', title), ...card('description', about), ...card('url', url), ...card('image', image), ...(image ? ['\t<meta name="twitter:card" content="summary_large_image">'] : []), '', '\t<link rel="icon" href="/favicon.ico">', '\t<link rel="stylesheet" href="style.css">', '\t<script src="app.js" defer></script>', '</head>', '<body>', '\t<main>', `\t\t<h1>${safe(title)}</h1>`, '\t</main>', '</body>', '</html>'].join('\n'); }

	return { near, plain, split, weigh, more, colour, hex, fromHsl, toHsl, shine, contrast, blend, readable, box, fluid, load, explain, tags, checkHtml, checkJson, address, follow, cron, policy, guard, head, safe, list, MONTHS, DAYS };
})();
