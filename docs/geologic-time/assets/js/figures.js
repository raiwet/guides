// The drawings. Each takes what's drawn and gives back SVG. The time chart's own are in time.js, and graph, bars, timeline
// and so on are in learn-parts.js. Nothing here touches the page.
//   magnet { at }                       the last 6 million years of magnetic flips, black for the way it is now
//   dates  { rows, from, to }           dates with their ±. rows: [{ name, at, plus, look }]
//   strip  { long, unit, marks }        all of time shrunk to one line. marks: [{ name, at }]
const Figures = (function () {
	const { svg, rect, text, line, dot, say } = Draw;
	function magnet({ at }) {
		const Y = age => 14 + age / 6 * 230;
		return svg(340, 262, 'Which way the Earth’s magnetism pointed, for the last 6 million years', rect(110, 14, 90, 230, 'flipped') + Ages.FLIPS.map(([from, to]) => rect(110, Y(to), 90, Y(from) - Y(to), 'normal')).join('') + rect(110, 14, 90, 230, 'magnet-edge') + [0, 1, 2, 3, 4, 5, 6].map(tick => line(104, Y(tick), 110, Y(tick), 'axis') + text(98, Y(tick) + 4, tick ? String(tick) : 'now', 'small at-end')).join('') + text(8, 258, 'million years ago', 'small at-start') + rect(222, 30, 16, 16, 'normal') + rect(222, 30, 16, 16, 'magnet-edge') + text(244, 43, 'as it is now', 'small at-start') + rect(222, 56, 16, 16, 'flipped') + rect(222, 56, 16, 16, 'magnet-edge') + text(244, 69, 'flipped', 'small at-start') + (at === undefined ? '' : line(106, Y(at), 212, Y(at), 'series look-second') + dot(212, Y(at), 'spot fill-second', 6)));
	}
	function dates({ rows, from, to }) {
		const X = at => 90 + (from - at) / (from - to) * 238, tall = rows.length * 42 + 30, ticks = Draw.steps(to, from, 4);
		return svg(340, tall, rows.map(({ name, at, plus }) => `${name}: ${say(at, 6)} plus or minus ${say(plus)}`).join('. '), ticks.map(tick => line(X(tick), 0, X(tick), tall - 22, 'grid') + text(X(tick), tall - 7, say(tick, 6), 'small')).join('') + rows.map(({ name, at, plus, look = 'fill-main' }, i) => { const y = i * 42 + 22; return text(6, y + 4, name, 'bar-name at-start') + rect(X(at + plus), y - 6, X(at - plus) - X(at + plus), 12, look === 'fill-main' ? 'fill-soft' : 'fill-faint', 6) + dot(X(at), y, `spot ${look}`, 6); }).join(''));
	}
	const strip = ({ long, unit, marks }) => { const place = at => (4567 - at) / 4567 * long; return Draw.figures.timeline({ label: 'All of time, shrunk', events: marks.map(({ name, at }) => ({ name, at: place(at), note: `${say(place(at), at < 20 ? 6 : 3)} ${unit}` })), from: 0, to: long }); };
	return { ...Draw.figures, ...Time.figures, magnet, dates, strip };
})();
