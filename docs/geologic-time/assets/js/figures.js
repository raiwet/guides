// The drawings. Each takes what's drawn and gives back SVG. The time chart's own are in time.js, and graph, bars, timeline
// and so on are in learn-parts.js. Nothing here touches the page.
//   magnet { at }                       the last 6 million years of magnetic flips, black for the way it is now
//   dates  { rows, from, to }           dates with their ±. rows: [{ name, at, plus, look }]
//   section   { step }                  a cross-section, built up in six steps
//   concordia { points, line, long }     the two uranium clocks. points: [{ fast, slow }]. line: [from, to], two ages to join
//   strip  { long, unit, marks }        all of time shrunk to one line. marks: [{ name, at }]
const Figures = (function () {
	const { svg, rect, text, line, dot, say, whole } = Draw;
	function magnet({ at }) {
		const Y = age => 14 + age / 6 * 230;
		return svg(340, 262, 'Which way the Earth’s magnetism pointed, for the last 6 million years', rect(110, 14, 90, 230, 'flipped') + Ages.FLIPS.map(([from, to]) => rect(110, Y(to), 90, Y(from) - Y(to), 'normal')).join('') + rect(110, 14, 90, 230, 'magnet-edge') + [0, 1, 2, 3, 4, 5, 6].map(tick => line(104, Y(tick), 110, Y(tick), 'axis') + text(98, Y(tick) + 4, tick ? String(tick) : 'now', 'small at-end')).join('') + text(8, 258, 'million years ago', 'small at-start') + rect(222, 30, 16, 16, 'normal') + rect(222, 30, 16, 16, 'magnet-edge') + text(244, 43, 'as it is now', 'small at-start') + rect(222, 56, 16, 16, 'flipped') + rect(222, 56, 16, 16, 'magnet-edge') + text(244, 69, 'flipped', 'small at-start') + (at === undefined ? '' : line(106, Y(at), 212, Y(at), 'series look-second') + dot(212, Y(at), 'spot fill-second', 6)));
	}
	function dates({ rows, from, to }) {
		const X = at => 90 + (from - at) / (from - to) * 238, tall = rows.length * 42 + 30, ticks = Draw.steps(to, from, 4);
		return svg(340, tall, rows.map(({ name, at, plus }) => `${name}: ${say(at, 6)} plus or minus ${say(plus)}`).join('. '), ticks.map(tick => line(X(tick), 0, X(tick), tall - 22, 'grid') + text(X(tick), tall - 7, say(tick, 6), 'small')).join('') + rows.map(({ name, at, plus, look = 'fill-main' }, i) => { const y = i * 42 + 22; return text(6, y + 4, name, 'bar-name at-start') + rect(X(at + plus), y - 6, X(at - plus) - X(at + plus), 12, look === 'fill-main' ? 'fill-soft' : 'fill-faint', 6) + dot(X(at), y, `spot ${look}`, 6); }).join(''));
	}
	const strip = ({ long, unit, marks }) => { const place = at => (4567 - at) / 4567 * long; return Draw.figures.timeline({ label: 'All of time, shrunk', events: marks.map(({ name, at }) => ({ name, at: place(at), note: `${say(place(at), at < 20 ? 6 : 3)} ${unit}` })), from: 0, to: long }); };
	function section({ step }) {
		const { path } = Draw, beds = [['fill-main', 0], ['fill-soft', 1], ['fill-second', 2]], tilted = step > 1;
		// Each bed as a strip. Tilted, it slopes down to the right. Worn flat, all that's above the surface is gone
		const slope = tilted ? 0.32 : 0, high = 34, Y = (x, i) => (tilted ? 72 : 78) + i * high + (x - 20) * slope, xs = Array.from({ length: 61 }, (_, i) => 20 + i * 5), shift = x => step === 6 && x > 236 ? 20 : 0;
		const cap = step > 3 ? 100 : 0, low = 196, strip = (from, to) => { const upper = xs.map(x => [x, Math.min(low, Math.max(cap, from(x))) + shift(x)]), under = [...xs].reverse().map(x => [x, Math.min(low, Math.max(cap, to(x))) + shift(x)]); return [...upper, ...under]; };
		const layers = beds.map(([look, i]) => path(strip(x => Y(x, 2 - i), x => Y(x, 3 - i)), `${look} edge`, true)).join(''), under = tilted ? path(strip(x => Y(x, 3), () => low), 'fill-faint edge', true) : '';
		const dyke = step > 2 ? path([[112, low], [128, low], [158, cap || 52], [142, cap || 52]], 'dyke', true) : '', cover = step > 4 ? path([...xs.map(x => [x, 66 + shift(x)]), ...[...xs].reverse().map(x => [x, 100 + shift(x)])], 'fill-faint edge', true) : '', worn = step > 3 ? path(xs.map((x, i) => [x, 100 + shift(x) + (i % 2 ? 1.6 : -1.6)]), 'series look-second') : '', fault = step === 6 ? line(236, 50, 236, 214, 'series') : '';
		const label = (x, y, words) => text(x, y, words, 'small');
		return svg(340, 226, `A cross-section, step ${step} of 6`, under + layers + dyke + cover + worn + fault + (step > 4 ? label(72, 88, 'new bed') : '') + (step === 3 ? label(176, 48, 'dyke') : '') + (step === 4 ? label(250, 92, 'worn surface') : '') + (step === 6 ? label(236, 44, 'fault') : ''));
	}
	function concordia({ points, line: joined = null, long }) {
		const most = Math.min(4567, long ?? Math.max(...points.map(one => Sums.crystal(one).three), joined ? Math.max(...joined) : 0, 200) * 1.15), step = Draw.steps(0, most, 5), end = Sums.concordia(most), near = step.filter(at => at);
		return Draw.figures.graph({ label: 'Concordia', x: { from: 0, to: end.fast, name: '²⁰⁷Pb/²³⁵U' }, y: { from: 0, to: end.slow, name: '²⁰⁶Pb/²³⁸U' }, lines: [{ points: Array.from({ length: 81 }, (_, i) => { const { fast, slow } = Sums.concordia(most * i / 80); return [fast, slow]; }) }, ...(joined ? [{ points: joined.map(at => { const { fast, slow } = Sums.concordia(at); return [fast, slow]; }), look: 'look-faint' }] : [])], dots: [...near.map(at => { const { fast, slow } = Sums.concordia(at); return { x: fast, y: slow, look: 'fill-main small-dot', name: at < most * 0.3 ? '' : whole(at), side: 'left' }; }), ...points.map(({ fast, slow }) => ({ x: fast, y: slow }))] });
	}
	return { ...Draw.figures, ...Time.figures, magnet, dates, strip, section, concordia };
})();
