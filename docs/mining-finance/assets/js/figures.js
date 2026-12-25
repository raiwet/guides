// The drawings. Each takes what's drawn and gives back SVG. graph, bars, flow and so on are in learn-parts.js.
// owners and steps are in the guides' shared dollars.js. Nothing here touches the page.
//   story   { picked }             how the share price of a success tends to go, stage by stage
//   payoff  { paid, warrant, strike, at }   what a unit makes at each later price, against a plain share
const Figures = (function () {
	const { owners, steps } = Dollars, { svg, rect, text, line, dot, say, clamp } = Draw;
	const SPOTS = [[4, 8, 'idea'], [18, 16, 'early'], [32, 84, 'discovery'], [47, 62, 'resource'], [64, 34, 'studies'], [80, 58, 'build'], [96, 88, 'mine']];
	function story({ picked = '' }) {
		const X = at => 14 + at * 3.14, Y = up => 158 - up * 1.4, points = SPOTS.map(([a, b]) => [X(a), Y(b)]), d = points.slice(1).reduce((all, [x, y], i) => { const [a, b] = points[i], middle = (a + x) / 2; return `${all}C${Draw.fixed(middle)} ${Draw.fixed(b)} ${Draw.fixed(middle)} ${Draw.fixed(y)} ${Draw.fixed(x)} ${Draw.fixed(y)}`; }, `M${points[0].map(Draw.fixed).join(' ')}`), one = SPOTS.findIndex(([, , id]) => id === picked);
		return svg(340, 186, `How the value of a success tends to go: up at discovery, down through the studies, and up again as it’s built${one < 0 ? '' : `. Marked: ${Finance.find(Finance.STAGES, picked).name}`}`, line(10, 166, 330, 166, 'axis') + `<path d="${d}" class="series look-main"/>` + points.map(([x, y], i) => dot(x, y, `spot ${i === one ? 'fill-second' : 'fill-main'}`, i === one ? 8 : 4.5)).join('') + (one < 0 ? '' : text(clamp(points[one][0], 78, 258), points[one][1] - 15, Finance.find(Finance.STAGES, picked).name, 'strong over')) + text(8, 12, 'value', 'small at-start') + text(332, 181, 'time →', 'small at-end'));
	}
	function payoff({ paid, warrant, strike, at }) {
		const to = Math.max(paid, strike, at ?? 0) * 2.2, points = Array.from({ length: 81 }, (_, i) => i / 80 * to), unit = later => Deals.holder({ paid, warrant, strike, later }).all, top = Math.max(unit(to), paid);
		return Draw.figures.graph({ label: 'What a buyer makes at each later share price, with the warrant and without', x: { from: 0, to, name: 'share price later, $' }, y: { from: -paid * 1.1, to: top * 1.05, name: '$ made on each unit' }, lines: [{ points: points.map(x => [x, x - paid]), look: 'look-faint' }, { points: points.map(x => [x, unit(x)]) }], marks: warrant ? [{ x: strike, name: 'exercise price' }] : [], dots: at === undefined ? [] : [{ x: at, y: unit(at), name: `${unit(at) < 0 ? '−' : '+'}$${Math.abs(unit(at)).toFixed(2)}` }] });
	}
	return { ...Draw.figures, owners, steps, story, payoff };
})();
