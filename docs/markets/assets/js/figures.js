// The drawings. Each takes plain values and gives back SVG. The shared ones are in learn-parts.js (Draw.figures).
//   book      { bids, asks, took }     an order book: [{ price, size }], best first. took is [{ price, size }] just filled
//   candles   { days, marks }          price bars: [{ open, high, low, close }]
// steps is in the money guides' shared dollars.js
const Figures = (function () {
	const { line, text, rect, svg } = Draw, { price } = Exchange;
	function book({ bids, asks, took = [] }) {
		const rows = Math.max(bids.length, asks.length), most = Math.max(...bids.map(({ size }) => size), ...asks.map(({ size }) => size)), high = 25, y = i => 34 + i * high, of = at => took.find(one => Math.abs(one.price - at) < 1e-9)?.size ?? 0, long = size => size / most * 62;
		return svg(340, rows * high + 40, `Buyers: ${bids.map(one => `${one.size} at ${price(one.price)}`).join(', ')}. Sellers: ${asks.map(one => `${one.size} at ${price(one.price)}`).join(', ')}`, text(84, 16, 'Buyers (bids)', 'strong') + text(256, 16, 'Sellers (asks)', 'strong')
			+ bids.map((one, i) => rect(166 - 52 - long(one.size), y(i), long(one.size), 18, 'fill-soft', 3) + (of(one.price) ? rect(166 - 52 - long(of(one.price)), y(i), long(of(one.price)), 18, 'fill-second', 3) : '') + text(164, y(i) + 14, price(one.price), `at-end ${i ? 'bar-name' : 'strong'}`) + text(4, y(i) + 14, Draw.whole(one.size), 'small at-start')).join('')
			+ asks.map((one, i) => rect(174 + 52, y(i), long(one.size), 18, 'fill-soft', 3) + (of(one.price) ? rect(174 + 52, y(i), long(of(one.price)), 18, 'fill-second', 3) : '') + text(176, y(i) + 14, price(one.price), `at-start ${i ? 'bar-name' : 'strong'}`) + text(336, y(i) + 14, Draw.whole(one.size), 'small at-end')).join('') + line(170, 24, 170, rows * high + 34, 'grid'));
	}
	function candles({ days, marks = [], label = 'Price bars' }) {
		const top = Math.max(...days.map(({ high }) => high), ...marks.map(({ y }) => y)), low = Math.min(...days.map(({ low }) => low), ...marks.map(({ y }) => y)), pad = (top - low) * 0.08 || 1, Y = at => 12 + (top + pad - at) / (top - low + 2 * pad) * 160, wide = 290 / days.length, X = i => 40 + (i + 0.5) * wide, thick = Math.max(3, Math.min(20, wide * 0.6));
		return svg(340, 186, `${label}: ${days.map(({ open, close }) => `${open.toFixed(2)} to ${close.toFixed(2)}`).join(', ')}`, Draw.steps(low, top, 4).map(at => line(40, Y(at), 334, Y(at), 'grid') + text(34, Y(at) + 4, Draw.say(at), 'small at-end')).join('') + days.map(({ open, high, low, close }, i) => line(X(i), Y(high), X(i), Y(low), 'axis') + rect(X(i) - thick / 2, Y(Math.max(open, close)), thick, Math.max(1.5, Math.abs(Y(open) - Y(close))), close >= open ? 'fill-main' : 'fill-second', 1)).join('') + marks.map(({ y, name }) => line(40, Y(y), 334, Y(y), 'marker') + text(332, Y(y) - 4, name, 'over marker-name at-end')).join(''));
	}
	return { ...Draw.figures, steps: Dollars.steps, book, candles };
})();
