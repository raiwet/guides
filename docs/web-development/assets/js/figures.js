// The drawings. Each takes what's drawn and gives back SVG, or a small real page. flow, bars, cells and so on are in
// learn-parts.js. Nothing here touches the page.
//   page     { html, css, tall, label }     a real page, in a frame of its own with no scripts
//   code     { words, picked, says }        some code. picked is the lines to point out, says is what it prints
//   boxes    { margin, border, padding, content }   the box model, to scale
//   tree     { rows }                       a page as a tree: [{ deep, name, picked }]
//   trip     { stops, at }                  one thing asking another: [{ name, note }]
//   wait     { rows, from, to }             things side by side in time: [{ name, pieces: [{ from, to, name, look }] }]
const Figures = (function () {
	const { svg, rect, text, line, arrow, safe, wrap } = Draw;
	const START = 'html{color-scheme:light}*{box-sizing:border-box}body{margin:12px;font:15px/1.45 -apple-system,system-ui,sans-serif;color:#222;background:#fff}';
	const page = ({ html, css = '', tall = 150, label = 'A small page' }) => `<iframe class="little-page" sandbox="" title="${safe(label)}" style="height:${tall}px" srcdoc="${safe(`<!DOCTYPE html><html lang="en"><meta name="viewport" content="width=device-width"><style>${START}${css}</style><body>${html}</body></html>`)}"></iframe>`;

	const code = ({ words, picked = [], says }) => `<pre class="code-lines">${words.split('\n').map((one, i) => `<span${picked.includes(i) ? ' class="line-picked"' : ''}>${safe(one) || ' '}</span>`).join('\n')}</pre>${says === undefined ? '' : `<pre class="code-says">${safe(says)}</pre>`}`;

	function boxes({ margin, border, padding, content }) {
		const all = content + 2 * (margin + border + padding), scale = 300 / Math.max(all, 1), M = margin * scale, B = border * scale, P = padding * scale, mid = 170, high = 62, C = content * scale, layers = [[M + B + P, 'fill-faint'], [B + P, 'fill-main'], [P, 'fill-soft'], [0, 'box-inside']], tall = high + 2 * Math.min(60, M + B + P) + 8, squash = Math.min(60, M + B + P) / Math.max(1e-9, M + B + P);
		return svg(340, tall, `A box: content ${content} px, padding ${padding}, border ${border} and margin ${margin}, on each side`, layers.map(([edge, look]) => rect(mid - C / 2 - edge, tall / 2 - high / 2 - edge * squash, C + 2 * edge, high + 2 * edge * squash, look, 3)).join('') + text(mid, tall / 2 + 1, 'content', 'strong') + text(mid, tall / 2 + 17, `${Web.near(content)} px`));
	}
	const tree = ({ rows, label = 'A page, as a tree' }) => { const high = 27; return svg(340, rows.length * high + 4, `${label}: ${rows.map(({ name }) => name).join(', ')}`, rows.map(({ deep }, i) => { if (!deep) return ''; let up = i - 1; while (rows[up].deep >= deep) up--; const x = 12 + (deep - 1) * 26; return line(x, up * high + 24, x, i * high + 14, 'grid') + line(x, i * high + 14, x + 14, i * high + 14, 'grid'); }).join('') + rows.map(({ deep, name, picked }, i) => rect(4 + deep * 26, i * high + 2, Math.min(334 - deep * 26, String(name).length * 7.4 + 18), 23, picked ? 'fill-second' : 'fill-soft', 7) + text(13 + deep * 26, i * high + 18, name, `mono at-start${picked ? ' on-colour' : ' on-pale'}`)).join('')); };
	function trip({ stops, at = stops.length - 1, label = 'A trip' }) {
		const high = 50, tall = stops.length * high + 34; return svg(340, tall, `${label}: ${stops.map(({ name, note }) => `${name}, ${note}`).join('; ')}`, text(66, 14, 'browser', 'strong') + text(274, 14, 'the internet', 'strong') + line(66, 22, 66, tall - 4, 'grid') + line(274, 22, 274, tall - 4, 'grid') + stops.map(({ name, note, back }, i) => { const y = 48 + i * high, shown = i <= at, [from, to] = back ? [270, 72] : [70, 268]; return shown ? text(170, y - 7, name, `over${i === at ? ' strong' : ''}`) + arrow(from, y, to, y, i === at ? 'look-second' : 'look-main') + text(170, y + 15, note, 'small over') : ''; }).join(''));
	}
	function wait({ rows, from = 0, to, unit = 'ms', label = 'Over time' }) {
		const left = 80, X = at => left + (at - from) / (to - from) * (334 - left), high = 34, tall = rows.length * high + 24; return svg(340, tall, `${label}: ${rows.map(({ name, pieces }) => `${name}: ${pieces.map(one => `${one.name ?? ''} from ${Math.round(one.from)} to ${Math.round(one.to)}`).join(', ')}`).join('; ')}`, rows.map(({ name, pieces }, i) => { const y = i * high + 3; return text(left - 8, y + 18, name, 'bar-name at-end') + pieces.map(one => rect(X(one.from), y, Math.max(2, X(one.to) - X(one.from) - 1), high - 9, one.look ?? 'fill-main', 3)).join(''); }).join('') + Draw.steps(from, to, 4).map(at => text(Math.min(X(at), 316), tall - 5, `${Draw.say(at)}${at ? ` ${unit}` : ''}`, 'small')).join(''));
	}
	return { ...Draw.figures, page, code, boxes, tree, trip, wait, wrap };
})();
