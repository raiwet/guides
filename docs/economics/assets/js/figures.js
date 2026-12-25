// Draws the pictures in the lessons, problems and tools, as SVG. Colours come from the page. graph, bars, flow and the rest are
// shared, from learn-parts.js. The ones that are only for economics:
//   market   { top, fall, low, rise, tax, held, was }: buyers' and sellers' lines, and where they meet. was draws where they used to be
//   shared   { curve }: how much of the whole the poorest so many have
const Figures = (function () {
	const { graph } = Draw.figures, { say } = Draw;
	function market({ tax = 0, held, was, most = 100, high = 20, names = true, ...set }) {
		const at = Sums.market({ ...set, tax }), across = Array.from({ length: 81 }, (_, i) => i / 80 * most), buyers = ({ top, fall }) => across.map(x => [x, top - fall * x]), sellers = ({ low, rise }, extra = 0) => across.map(x => [x, low + extra + rise * x]), money = value => `$${Number.isInteger(value) ? value : value.toFixed(2)}`, dots = [];
		if (held === undefined) dots.push({ x: at.amount, y: at.pay, name: names ? money(at.pay) : '' });
		return graph({ label: `Buyers and sellers. ${held === undefined ? `They meet at ${say(at.amount)} sold, for ${money(at.pay)}` : `The price is held at ${money(held)}`}`, x: { from: 0, to: most, name: 'how many' }, y: { from: 0, to: high, name: 'price, $' },
			areas: tax && at.amount ? [{ points: [[0, at.pay], [at.amount, at.pay], [at.amount, at.get], [0, at.get]], look: 'fill-soft' }] : [],
			lines: [...(was ? [{ points: buyers(was), look: 'look-faint' }, { points: sellers(was), look: 'look-faint' }] : []), { points: buyers(set), look: 'look-main' }, { points: sellers(set), look: 'look-third' }, ...(tax ? [{ points: sellers(set, tax), look: 'look-third' }] : [])], marks: held === undefined ? [] : [{ y: held, name: 'the rule' }], dots });
	}
	const shared = ({ curve }) => graph({ label: 'How it’s shared', square: true, x: { from: 0, to: 1, name: 'people, poorest first', ticks: [[0, '0'], [0.5, 'half'], [1, 'all']] }, y: { from: 0, to: 1, name: 'share of the total', ticks: [[0, '0'], [0.5, 'half'], [1, 'all']] }, areas: [{ points: [...curve, [0, 0]], look: 'fill-soft' }], lines: [{ points: [[0, 0], [1, 1]], look: 'look-faint' }, { points: curve }] });
	return { ...Draw.figures, market, shared };
})();
