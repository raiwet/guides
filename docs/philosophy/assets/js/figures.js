// Draws the pictures in the lessons, problems and tools, as SVG. Colours come from the page. bars, timeline, flow, cells and
// the rest are shared, from learn-parts.js. The others are for philosophy:
//   ship     { swapped }: a ship of 12 planks, with some of them new
//   trolley  { how: 'switch' or 'bridge' or 'loop', pulled }: the runaway trolley, drawn plainly
//   lives    { people: [{ name, born, died, picked }], now }: lifetimes side by side
const Figures = (function () {
	const { text, rect, dot, line, svg, path, clamp } = Draw, { year } = Thinkers;
	function ship({ swapped }) {
		return svg(340, 150, `A ship with ${swapped} of 12 planks swapped`, line(170, 10, 170, 78, 'series look-text') + path([[176, 14], [176, 66], [236, 66]], 'fill-faint sail', true) + Array.from({ length: 12 }, (_, i) => { const row = Math.floor(i / 4), inset = row * 16, wide = (240 - inset * 2) / 4; return rect(50 + inset + i % 4 * wide + 1, 80 + row * 20, wide - 2, 18, (i * 5 + 3) % 12 < swapped ? 'fill-second' : 'fill-main', 3); }).join('') + path([[10, 146], [40, 141], [70, 146], [100, 141], [130, 146], [160, 141], [190, 146], [220, 141], [250, 146], [280, 141], [310, 146], [334, 141]], 'series look-faint'));
	}
	function trolley({ how, pulled }) {
		const five = (x, y) => Array.from({ length: 5 }, (_, i) => dot(x + i * 15, y, 'fill-main', 6)).join(''), cart = rect(10, 58, 46, 26, 'fill-second', 6) + dot(22, 88, 'fill-text', 5) + dot(44, 88, 'fill-text', 5);
		if (how === 'bridge') return svg(340, 130, `A trolley, a bridge with one person on it, and five people past it${pulled ? '. The one is pushed' : ''}`, line(4, 94, 336, 94, 'series look-faint') + cart + rect(140, 26, 60, 8, 'fill-soft') + line(144, 34, 144, 94, 'series look-faint') + line(196, 34, 196, 94, 'series look-faint') + dot(170, pulled ? 86 : 18, 'fill-third', 7) + five(256, 86) + text(290, 116, 'five', 'small') + text(170, 116, 'one', 'small'));
		return svg(340, 130, `A trolley and two tracks: five people on one, and one on the other. It’s heading for the ${pulled ? 'one' : 'five'}`, path([[4, 94], [336, 94]], `series ${pulled ? 'look-faint' : 'look-second'}`) + path([[110, 94], [170, 40], [336, 40]], `series ${pulled ? 'look-second' : 'look-faint'}`) + (pulled ? path([[4, 94], [110, 94]], 'series look-second') : '') + cart + five(256, 86) + dot(290, 32, 'fill-third', 7) + text(290, 116, 'five', 'small') + text(312, 28, 'one', 'small'));
	}
	function lives({ people, now }) {
		const ends = people.map(({ died }) => died ?? Thinkers.NOW), from = Math.min(...people.map(({ born }) => born)), to = Math.max(...ends), high = 25, tall = people.length * high + 28, X = at => 8 + (at - from) / Math.max(1, to - from) * 324;
		return svg(340, tall, `Lifetimes: ${people.map(one => `${one.name}, ${Thinkers.dates(one)}`).join('; ')}`, Draw.steps(from, to, 4).map(tick => line(X(tick), 0, X(tick), tall - 22, 'grid') + text(clamp(X(tick), 26, 314), tall - 7, tick === 0 ? '1' : year(tick), 'small')).join('') + people.map(({ name, born, picked }, i) => { const a = X(born), b = X(ends[i]); return rect(a, i * high + 4, Math.max(4, b - a), 17, picked ? 'fill-second' : 'fill-soft', 5) + text(clamp((a + b) / 2, 76, 264), i * high + 17, name, 'over strong'); }).join('') + (now === undefined ? '' : line(X(now), 0, X(now), tall - 22, 'marker')));
	}
	return { ...Draw.figures, ship, trolley, lives };
})();
