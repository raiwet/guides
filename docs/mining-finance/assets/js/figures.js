// The drawings. Each takes what's drawn and gives back SVG. graph, bars, flow and so on are in learn-parts.js.
// Nothing here touches the page.
//   owners  { steps }              a bar for each step, cut into who owns what. steps: [{ name, note, slices: [{ name, share }] }]
//   story   { picked }             how the share price of a success tends to go, stage by stage
//   payoff  { paid, warrant, strike, at }   what a unit makes at each later price, against a plain share
//   steps   { rows }               money coming in and going out, as a staircase: [{ name, value, isTotal }]
const Figures = (function () {
	const { svg, rect, text, line, dot, say, clamp } = Draw;
	function owners({ steps }) {
		const names = [...new Set(steps.flatMap(({ slices }) => slices.map(({ name }) => name)))], high = 46, key = Math.ceil(names.length / 2) * 20;
		return svg(340, steps.length * high + key + 6, steps.map(({ name, slices }) => `${name}: ${slices.map(({ name, share }) => `${name} ${Math.round(share * 100)}%`).join(', ')}`).join('. '), steps.map(({ name, note = '', slices }, i) => { let x = 4; const y = i * high; return text(4, y + 14, name, 'bar-name at-start') + text(336, y + 14, note, 'small at-end') + slices.map(({ name: who, share }) => { const wide = share * 332, at = x; x += wide; return rect(at, y + 19, wide, 20, `slice slice-${names.indexOf(who) % 6}`) + (wide > 30 ? `<text x="${Draw.fixed(at + wide / 2)}" y="${y + 33}" class="slice-name">${Math.round(share * 100)}%</text>` : ''); }).join(''); }).join('') + names.map((name, i) => rect(4 + i % 2 * 168, steps.length * high + 7 + Math.floor(i / 2) * 20, 11, 11, `slice-${i % 6}`, 3) + text(21 + i % 2 * 168, steps.length * high + 17 + Math.floor(i / 2) * 20, name, 'bar-name at-start')).join(''));
	}
	const SPOTS = [[4, 8, 'idea'], [18, 16, 'early'], [32, 84, 'discovery'], [47, 62, 'resource'], [64, 34, 'studies'], [80, 58, 'build'], [96, 88, 'mine']];
	function story({ picked = '' }) {
		const X = at => 14 + at * 3.14, Y = up => 158 - up * 1.4, points = SPOTS.map(([a, b]) => [X(a), Y(b)]), d = points.slice(1).reduce((all, [x, y], i) => { const [a, b] = points[i], middle = (a + x) / 2; return `${all}C${Draw.fixed(middle)} ${Draw.fixed(b)} ${Draw.fixed(middle)} ${Draw.fixed(y)} ${Draw.fixed(x)} ${Draw.fixed(y)}`; }, `M${points[0].map(Draw.fixed).join(' ')}`), one = SPOTS.findIndex(([, , id]) => id === picked);
		return svg(340, 186, `How the value of a success tends to go: up at discovery, down through the studies, and up again as it’s built${one < 0 ? '' : `. Marked: ${Finance.find(Finance.STAGES, picked).name}`}`, line(10, 166, 330, 166, 'axis') + `<path d="${d}" class="series look-main"/>` + points.map(([x, y], i) => dot(x, y, `spot ${i === one ? 'fill-second' : 'fill-main'}`, i === one ? 8 : 4.5)).join('') + (one < 0 ? '' : text(clamp(points[one][0], 78, 258), points[one][1] - 15, Finance.find(Finance.STAGES, picked).name, 'strong over')) + text(8, 12, 'value', 'small at-start') + text(332, 181, 'time →', 'small at-end'));
	}
	function payoff({ paid, warrant, strike, at }) {
		const to = Math.max(paid, strike, at ?? 0) * 2.2, points = Array.from({ length: 81 }, (_, i) => i / 80 * to), unit = later => Deals.holder({ paid, warrant, strike, later }).all, top = Math.max(unit(to), paid);
		return Draw.figures.graph({ label: 'What a buyer makes at each later share price, with the warrant and without', x: { from: 0, to, name: 'share price later, $' }, y: { from: -paid * 1.1, to: top * 1.05, name: '$ made on each unit' }, lines: [{ points: points.map(x => [x, x - paid]), look: 'look-faint' }, { points: points.map(x => [x, unit(x)]) }], marks: warrant ? [{ x: strike, name: 'exercise price' }] : [], dots: at === undefined ? [] : [{ x: at, y: unit(at), name: `${unit(at) < 0 ? '−' : '+'}$${Math.abs(unit(at)).toFixed(2)}` }] });
	}
	function steps({ rows }) {
		let level = 0; const made = rows.map(({ name, value, isTotal }) => { const from = isTotal ? 0 : level, to = isTotal ? value : level + value; level = to; return { name, value, isTotal, low: Math.min(from, to), high: Math.max(from, to) }; }), low = Math.min(0, ...made.map(one => one.low)), top = Math.max(...made.map(one => one.high)), X = at => 134 + (at - low) / (top - low) * 116, high = 27;
		return svg(340, rows.length * high + 4, rows.map(({ name, value }) => `${name}: ${Deals.cash(value)}`).join('. '), line(X(0), 0, X(0), rows.length * high, 'grid') + made.map(({ name, value, isTotal, low, high: up }, i) => text(126, i * high + 18, name, `bar-name at-end${isTotal ? ' strong' : ''}`) + rect(X(low), i * high + 6, Math.max(2, X(up) - X(low)), 16, isTotal ? 'fill-main' : value < 0 ? 'fill-third' : 'fill-second', 3) + text(336, i * high + 18, `${!isTotal && value > 0 ? '+' : ''}${Deals.cash(value)}`, 'bar-name at-end')).join(''));
	}
	return { ...Draw.figures, owners, story, payoff, steps };
})();
