// The drawings, as SVG. Nothing here touches the page. Colours are classes: learn-parts.css, and style.css for the ground.
//   flow, cells, timeline…   from the shared Draw
//   ground     the same ground, divided one of four ways: { by: 'layered' | 'unlayered' | 'crust' | 'time' }
//   ladders    the ranks for layered rock, and for rock without layers, side by side: { picked }
//   inside     boxes in boxes: { boxes: [[name, note]] }, biggest first
const Figures = (function () {
	const { text, rect, svg, wrap } = Draw;
	const WIDE = 340, TALL = 250;
	// Three flat layers on top of old folded crust, with a shear zone through it, and a granite that cuts the crust but not the layers
	const SHAPES = {
		shale: 'M4 8H336V34H4Z', sand: 'M4 34H336V62H4Z', lime: 'M4 62H336V93Q300 99 256 94Q212 89 168 96Q130 101 86 94Q40 88 4 96Z',
		gneiss: 'M4 96Q40 88 86 94Q130 101 168 96L142 246H4Z', schist: 'M168 96Q212 89 256 94Q300 99 336 93V246H142Z',
		granite: 'M206 246Q196 172 222 134Q238 116 258 126Q286 142 284 190Q284 222 292 246Z',
	};
	const at = { shale: [170, 25], sand: [170, 52], lime: [170, 82], gneiss: [74, 170], schist: [176, 222], granite: [245, 178] };
	const WAYS = {
		layered: { shale: [1, 'Formation'], sand: [2, 'Formation'], lime: [3, 'Formation'], gneiss: null, schist: null, granite: null, extra: 'group' },
		unlayered: { shale: null, sand: null, lime: null, gneiss: [4, 'Gneiss'], schist: [5, 'Schist'], granite: [6, 'Granite'] },
		crust: { shale: null, sand: null, lime: null, gneiss: [4, 'Domain A'], schist: [7, ''], granite: [7, 'Domain B'], extra: 'under' },
		time: { shale: [2, 'Cretaceous'], sand: [2, 'Cretaceous'], lime: [3, 'Mississippian'], gneiss: [4, 'Archean'], schist: [6, ''], granite: [6, 'Proterozoic'] },
	};
	const NAMES = { layered: 'three formations in one group, and nothing marked below', unlayered: 'a gneiss, a schist and a granite, each a lithodeme, and nothing marked above', crust: 'two domains, with a shear zone between them', time: 'four ages' };
	function ground({ by }) {
		const way = WAYS[by], order = ['shale', 'sand', 'lime', 'gneiss', 'schist', 'granite'];
		return svg(WIDE, TALL, `The ground, cut open: ${NAMES[by]}`, order.map(id => `<path d="${SHAPES[id]}" class="unit unit-${way[id] ? way[id][0] : 'quiet'}"/>`).join('')
			+ `<path d="M168 96L142 246" class="shear"/>`
			+ order.map(id => way[id]?.[1] ? text(...(by === 'crust' && id === 'granite' ? [240, 178] : at[id]), way[id][1], 'on-pale') : '').join('')
			+ (way.extra === 'group' ? text(66, 52, 'Group: all three', 'on-pale') : '') + (way.extra === 'under' ? text(170, 52, 'The domains carry on underneath', 'on-pale') : '') + text(by === 'crust' ? 112 : 114, 238, by === 'crust' ? 'Shear zone' : '', 'on-pale small'));
	}
	function ladders({ picked } = {}) {
		const rows = [['Supergroup', 'Supersuite', 'supergroup'], ['Group', 'Suite', 'group'], ['Formation', 'Lithodeme', 'formation'], ['Member', '', 'member'], ['Bed', '', 'bed']], high = 38;
		return svg(WIDE, rows.length * high + 32, `Two ladders, biggest at the top. Layered: ${rows.map(([one]) => one).join(', ')}. Not layered: Supersuite, Suite, Lithodeme. Complex can match a suite or a supersuite`,
			text(86, 16, 'Layered', 'strong') + text(254, 16, 'Not layered', 'strong') + rows.map(([one, two, id], i) => { const y = 28 + i * high, look = id === picked ? 'fill-none outline-picked' : id === 'formation' ? 'fill-soft' : 'fill-faint'; return rect(6, y, 160, 30, look, 8) + text(86, y + 20, one, 'bar-name') + (two ? rect(174, y, 160, 30, look, 8) + text(254, y + 20, two, 'bar-name') : ''); }).join('') + text(254, 28 + 3 * high + 14, 'A complex has no fixed rank.') + text(254, 28 + 3 * high + 30, 'It can match a suite or more.'));
	}
	function inside({ boxes }) {
		const step = 34, tall = boxes.length * step * 1.5 + 34;
		return svg(WIDE, tall, `Boxes, one inside another: ${boxes.map(([name, note]) => `${name}, ${note}`).join('; ')}`, boxes.map(([name, note], i) => { const x = 4 + i * 12, y = 4 + i * 44, wide = WIDE - 8 - i * 24, deep = tall - 8 - i * 50; return rect(x, y, wide, deep, i === boxes.length - 1 ? 'fill-soft' : i ? 'fill-none outline' : 'fill-faint', 9) + text(WIDE / 2, y + 17, name, 'strong') + text(WIDE / 2, y + 32, note, 'small'); }).join(''));
	}
	return { ...Draw.figures, ground, ladders, inside };
})();
