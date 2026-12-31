// The drawings, as SVG. Nothing here touches the page. Colours are classes: learn-parts.css and style.css.
//   graph, bars, timeline, flow…   from the shared Draw
//   map         Saskatchewan's domains, from shapes.js, with one or more picked out
//   whole       the whole orogen and the old continents around it: a rough sketch
//   step        one step of the orogeny, cut open from northwest to southeast
//   section     the crust under northern Saskatchewan today, with one part picked out
//   chart       things that lasted a while, as bars, with an age marked
//   pt          rock from across the orogen by temperature and depth, with one marked
const Figures = (function () {
	const { clamp, path, line, text, rect, dot, svg, arrow, say, whole: round, figures } = Draw;
	const shape = (points, look) => path(points, `${look} cut-edge`, true), fault = (...points) => path(points, 'fault'), push = (x1, x2, y) => arrow(x1, y, x2, y, 'push'), rise = (x, from, to) => line(x, from, x, to, 'series melt-line');
	const cone = (x, y, size = 1) => path([[x - 13 * size, y], [x - 3, y - 15 * size], [x + 3, y - 15 * size], [x + 13 * size, y]], 'stitch cut-edge', true), on = (x, y, said, look = '') => text(x, y, said, `on-pale small on-cut ${look}`), above = (x, y, said) => text(x, y, said, 'small strong');

	// ── Maps. Both use a Lambert projection, so the north isn't stretched ──
	// middle, south and north set the projection. corners are fitted into [left, top, right, bottom]
	function lambert([middle, south, north], corners, [left, top, right, bottom]) {
		const rad = Math.PI / 180, t = at => Math.tan(Math.PI / 4 + at * rad / 2), n = Math.log(Math.cos(south * rad) / Math.cos(north * rad)) / Math.log(t(north) / t(south)), f = Math.cos(south * rad) * t(south) ** n / n, flat = ([east, up]) => { const far = f / t(up) ** n, turn = n * (east - middle) * rad; return [far * Math.sin(turn), far * Math.cos(turn)]; };
		const all = corners.map(flat), xs = all.map(([x]) => x), ys = all.map(([, y]) => y), [x0, y0] = [Math.min(...xs), Math.min(...ys)], [wide, tall] = [Math.max(...xs) - x0, Math.max(...ys) - y0], scale = Math.min((right - left) / wide, (bottom - top) / tall), pad = (right - left - wide * scale) / 2;
		return spot => { const [x, y] = flat(spot); return [left + pad + (x - x0) * scale, top + (y - y0) * scale]; };
	}
	const VIEWS = { shield: { tall: 300, at: lambert([-105.8, 50, 58], [[-108.3, 60], [-102, 60], [-108.3, 54.2], [-101.7, 54.2]], [4, 6, 336, 282]) }, all: { tall: 440, at: lambert([-105.8, 50, 58], [[-110, 60], [-102, 60], [-110, 49], [-101.4, 49]], [4, 6, 336, 420]) } };
	const SPOTS = { mudjatik: [-106.4, 57.4], wollaston: [-103.7, 57.55], 'peter-lake': [-103.1, 57.12], wathaman: [-104.35, 56.72], rottenstone: [-103.6, 56.55], 'la-ronge': [-104.5, 55.85], kisseynew: [-102.55, 55.9], glennie: [-104.1, 55.3], 'flin-flon': [-102.4, 54.95], pelican: [-102.9, 55.1] };
	function map({ picked = [], view = 'shield', names = true }) {
		const { tall, at } = VIEWS[view], mine = [picked].flat(), spot = ([west, north]) => at([-west, north]), drawn = Shapes.map(one => ({ ...one, line: one.points.map(spot) })), of = id => Hudson.find(Hudson.DOMAINS, id);
		return svg(340, tall, names && mine.length ? `Map of Saskatchewan’s domains. Marked: ${mine.map(id => of(id)?.name ?? id).join(', ')}` : 'Map of Saskatchewan’s domains', `<svg x="0" y="0" width="340" height="${tall}" viewBox="0 0 340 ${tall}">${drawn.map(({ id, cover, line: points }) => path(points, `${Hudson.PIECE[id]} thin-edge${cover === 'shield' ? '' : ' is-under'}`, true)).join('')}${drawn.filter(({ id, cover }) => mine.includes(id) && (view === 'all' || cover !== 'buried')).map(({ line: points, holes }) => [points, ...holes.map(ring => ring.map(spot))].map(ring => path(ring, 'cut-picked', true)).join('')).join('')}</svg>`
			+ (names ? mine.filter(id => SPOTS[id]).map(id => { const [x, y] = at(SPOTS[id]); return on(clamp(x, 34, 306), y, of(id).name); }).join('') : '') + text(4, tall - 6, view === 'all' ? 'faded: under younger rock' : 'faded: under younger sandstone or limestone', 'small at-start over'));
	}
	const LAND = {
		orogen: [[-105.5, 42.3], [-101, 42.5], [-98.5, 46], [-98.5, 53], [-96, 56.8], [-88, 58.5], [-79, 61.3], [-72.5, 62], [-66, 61.5], [-63.5, 64], [-67, 67.5], [-76, 67.5], [-84, 65.5], [-92, 62.5], [-97, 59.5], [-103, 57.4], [-106.5, 55], [-107.3, 50], [-106, 46.5]],
		superior: [[-97.2, 55.8], [-92, 57], [-85, 57.7], [-78, 60.4], [-73.5, 61.2], [-69.5, 58.8], [-67.5, 55.5], [-66.3, 53], [-73, 50], [-80, 46.8], [-84.5, 46.8], [-92, 46.5], [-96, 44.5], [-98.2, 46], [-98.8, 49.5], [-98.6, 53]],
		hearne: [[-103.4, 57.2], [-99, 58.6], [-95, 60.2], [-93, 62], [-96, 63.2], [-101, 61.7], [-106, 58.9], [-110, 56], [-113, 52.5], [-110.5, 50.5], [-107.6, 52.5], [-106.4, 55]],
		rae: [[-111, 57.8], [-106.2, 59.3], [-101, 62.2], [-95.8, 63.8], [-88, 65.2], [-80, 67], [-72, 69], [-74, 72], [-85, 72], [-98, 69], [-107, 65], [-111.5, 61]],
		sask: [[-105, 55.2], [-102.8, 55], [-102.8, 52], [-103.4, 49], [-105, 48.4], [-106, 51], [-106, 53.5]],
		wyoming: [[-111.5, 47.3], [-106, 47], [-104.6, 43.6], [-105.7, 41.6], [-110, 41.5], [-112.3, 44]],
	}, BAY = [[-94.7, 58.8], [-92.5, 57], [-88, 56.6], [-82.5, 55.2], [-82.3, 53], [-80, 51.3], [-78.8, 52.5], [-79, 54.6], [-76.6, 56.2], [-78.5, 58.7], [-77.5, 60.5], [-78, 62.4], [-82, 62.9], [-87, 64], [-90.5, 63.5], [-94.2, 61]], PROVINCE = [[-110, 49], [-101.4, 49], [-102, 60], [-110, 60]];
	const REACH = { sask: { name: 'Saskatchewan and Manitoba', at: [-103, 55.6] }, thompson: { name: 'Thompson', at: [-97.9, 55.7] }, dakotas: { name: 'The Dakotas', at: [-101.5, 46.5] }, bay: { name: 'Under Hudson Bay', at: [-87, 60] }, baffin: { name: 'Baffin Island', at: [-69.5, 64.5] }, quebec: { name: 'Northern Quebec', at: [-74.5, 61.7] } };
	const WHOLE = lambert([-90, 49, 65], [[-113, 41.5], [-113, 52], [-63.5, 64], [-66, 53], [-98, 41.5], [-85, 71]], [6, 24, 334, 312]);
	function whole({ part, names = true }) {
		const at = WHOLE, draw = (points, look) => path(points.map(at), look, true), one = REACH[part], [x, y] = at(one.at), say2 = (east, north, said) => { const [a, b] = at([east, north]); return on(a, b, said); };
		return svg(340, 330, `The Trans-Hudson Orogen and the old continents around it, roughly${names ? `. Marked: ${one.name}` : ''}`, draw(LAND.orogen, 'orogen cut-edge') + ['superior', 'hearne', 'rae', 'sask', 'wyoming'].map(id => draw(LAND[id], `${id === 'wyoming' ? 'other' : id} cut-edge`)).join('') + draw(BAY, 'sea is-under') + draw(PROVINCE, 'border') + say2(-85, 52, 'Superior') + say2(-105, 57.6, 'Hearne') + say2(-98, 66.5, 'Rae') + say2(-104.3, 51.6, 'Sask') + say2(-108.3, 44, 'Wyoming') + say2(-86, 58.6, 'Hudson Bay') + dot(x, y, 'spot melt', 8) + (names ? text(4, 14, one.name, 'strong at-start') : '') + text(4, 324, 'dashed: Saskatchewan', 'small at-start'));
	}

	// ── The steps, cut open. Northwest is on the left. Up is stretched ──
	const mantle = (top = 62) => rect(0, top, 340, 190 - top, 'soft'), water = (from, to, deep = 78) => path([[from, 58], [to, 58], [to, deep], [from, deep]], 'sea', true), floor = (from, to) => path([[from, 76], [to, 76], [to, 83], [from, 83]], 'sea-floor cut-edge', true), root = (from, to, deep = 126) => shape([[from, 83], [to, 83], [to, deep], [from, deep]], 'deep-plate');
	const slab = (x, x2, y2) => { const way = Math.sign(x2 - x); return shape([[x, 76], [x + way * 16, 82], [x2, y2], [x2 - way * 13, y2 + 12], [x + way * 4, 100], [x - way * 10, 92], [x - way * 10, 76]], 'sea-floor'); };
	const hearne = (edge = 70) => shape([[0, 52], [edge - 24, 52], [edge, 76], [edge - 8, 92], [0, 104]], 'hearne') + shape([[edge - 26, 53], [edge - 6, 57], [edge + 16, 74], [edge, 77]], 'margin'), superior = edge => shape([[340, 52], [edge + 22, 52], [edge, 76], [edge + 8, 92], [340, 104]], 'superior') + shape([[edge + 24, 53], [edge + 6, 57], [edge - 12, 74], [edge, 77]], 'margin'), isle = (x, half = 24, look = 'arc') => shape([[x - half, 78], [x - half * 0.5, 60], [x + half * 0.5, 60], [x + half, 78], [x + half * 0.5, 96], [x - half * 0.5, 96]], look);
	const CUTS = {
		split: () => mantle(100) + shape([[0, 54], [118, 54], [146, 76], [146, 90], [0, 104]], 'hearne') + shape([[340, 54], [222, 54], [194, 76], [194, 90], [340, 104]], 'other') + shape([[128, 62], [212, 62], [194, 77], [146, 77]], 'margin') + shape([[146, 77], [194, 77], [194, 90], [146, 90]], 'sea-floor') + rise(170, 124, 78) + push(80, 26, 138) + push(260, 314, 138) + on(58, 82, 'Hearne') + on(282, 82, 'the other half') + above(170, 44, 'a rift, then a narrow sea'),
		ocean: () => mantle() + water(60, 280) + floor(56, 284) + root(60, 164) + root(176, 280) + hearne() + superior(270) + rise(170, 134, 80) + push(110, 64, 146) + push(230, 276, 146) + on(28, 78, 'Hearne') + on(310, 78, 'Superior') + above(170, 40, 'Manikewan Ocean') + above(70, 28, 'sand and mud'),
		arcs: () => mantle() + water(56, 300) + floor(56, 300) + slab(170, 112, 184) + slab(246, 196, 184) + hearne(62) + superior(306) + isle(118) + isle(204) + shape([[252, 78], [260, 66], [282, 66], [290, 78], [282, 98], [260, 98]], 'sask') + cone(118, 61, 0.9) + cone(204, 61, 0.9) + rise(118, 140, 62) + rise(204, 140, 62) + on(24, 78, 'Hearne') + on(271, 84, 'Sask') + above(112, 32, 'La Ronge') + above(204, 32, 'Glennie, Flin Flon') + above(310, 44, 'Superior'),
		collage: () => mantle() + water(56, 300) + floor(56, 300) + slab(240, 182, 184) + hearne(62) + superior(306) + isle(94, 22) + isle(178, 21) + isle(210, 23) + fault([194, 62], [190, 94]) + fault([74, 74], [82, 92]) + shape([[252, 78], [260, 66], [282, 66], [290, 78], [282, 98], [260, 98]], 'sask') + push(150, 176, 118) + push(250, 220, 118) + push(128, 104, 118) + on(24, 78, 'Hearne') + on(271, 84, 'Sask') + above(90, 40, 'La Ronge') + above(196, 40, 'arcs run together'),
		andes: () => mantle() + water(150, 300) + floor(140, 300) + slab(178, 78, 186) + shape([[0, 52], [40, 48], [60, 74], [54, 108], [0, 110]], 'hearne') + shape([[40, 48], [66, 38], [90, 38], [108, 56], [96, 108], [54, 108], [60, 74]], 'stitch') + shape([[108, 56], [134, 58], [156, 76], [130, 94], [98, 98]], 'arc') + superior(306) + isle(222, 24) + shape([[256, 78], [264, 66], [284, 66], [292, 78], [284, 98], [264, 98]], 'sask') + cone(78, 39, 1) + rise(78, 144, 40) + push(230, 196, 112) + on(24, 84, 'Hearne') + on(78, 84, 'Wathaman') + on(274, 84, 'Sask') + above(130, 40, 'La Ronge') + above(222, 40, 'Glennie, Flin Flon'),
		sask: () => mantle(84) + water(268, 304) + shape([[0, 54], [44, 50], [52, 116], [0, 116]], 'hearne') + shape([[44, 50], [76, 46], [84, 112], [52, 116]], 'stitch') + shape([[76, 46], [108, 50], [116, 100], [84, 112]], 'arc') + shape([[108, 50], [140, 56], [146, 92], [116, 100]], 'basin') + shape([[140, 56], [172, 42], [222, 46], [262, 74], [220, 84], [146, 92]], 'arc') + shape([[132, 118], [146, 93], [220, 85], [264, 76], [290, 80], [284, 112], [210, 128], [150, 130]], 'sask') + path([[132, 118], [146, 92], [220, 84], [264, 75]], 'main-fault') + superior(304) + push(330, 296, 134) + push(20, 54, 136) + on(22, 88, 'Hearne') + on(190, 68, 'Glennie, Flin Flon') + on(212, 108, 'Sask Craton') + above(196, 28, 'pushed over the craton') + above(84, 34, 'basin closes'),
		superior: () => mantle(100) + shape([[0, 56], [46, 46], [56, 126], [0, 122]], 'hearne') + shape([[46, 46], [76, 32], [84, 130], [56, 126]], 'stitch') + shape([[76, 32], [102, 24], [112, 116], [84, 130]], 'arc') + shape([[102, 24], [130, 26], [136, 106], [112, 116]], 'basin') + shape([[130, 26], [166, 14], [214, 24], [246, 44], [220, 86], [136, 106]], 'arc') + shape([[124, 140], [136, 106], [220, 86], [246, 46], [262, 80], [258, 132], [190, 150]], 'sask') + path([[124, 138], [136, 106], [220, 86], [246, 50]], 'main-fault') + shape([[246, 44], [272, 44], [286, 128], [258, 132], [262, 80]], 'basin') + shape([[272, 44], [310, 52], [340, 56], [340, 122], [286, 128]], 'superior') + [[70, 44, 60, 110], [150, 24, 142, 94], [276, 60, 262, 104]].map(([a, b, c, d]) => fault([a, b], [c, d])).join('') + push(6, 44, 150) + push(334, 296, 150) + on(24, 90, 'Hearne') + on(196, 118, 'Sask Craton') + on(314, 92, 'Superior') + above(262, 14, 'as high as the Himalayas?'),
		worn: () => section({ inside: true }),
	};
	const step = ({ id }) => svg(340, 190, `${Hudson.find(Hudson.STEPS, id).name}, cut open from northwest to southeast`, CUTS[id]());

	// ── Today: what's under northern Saskatchewan ──
	const PARTS = [
		{ id: 'hearne', name: 'Hearne Craton', look: 'hearne', at: [[0, 60], [62, 60], [78, 128], [0, 126]], words: 'Old granite gneiss, with the Wollaston’s folded sediment on its edge. It carries on far to the northwest.' },
		{ id: 'wathaman', name: 'Wathaman Batholith', look: 'stitch', at: [[62, 60], [88, 60], [92, 104], [73, 108]], words: 'One long body of granite that cuts across the join between the Hearne and the arcs.' },
		{ id: 'rottenstone', name: 'Rottenstone', look: 'basin', at: [[88, 60], [106, 60], [114, 108], [92, 104]], words: 'Sediment from in front of the La Ronge’s islands, heated until it began to melt.' },
		{ id: 'laronge', name: 'La Ronge', look: 'arc', at: [[106, 60], [122, 60], [132, 104], [114, 108]], words: 'A narrow slice of volcanic islands. Rock that conducts electricity dips under it to the northwest.' },
		{ id: 'kisseynew', name: 'Kisseynew', look: 'basin', at: [[122, 60], [142, 60], [150, 96], [132, 104]], words: 'Deep-sea mud between the arcs, now gneiss. The true join between them may be in here.' },
		{ id: 'glennie', name: 'Glennie and Flin Flon', look: 'arc', at: [[142, 60], [190, 60], [196, 66], [202, 60], [256, 60], [230, 82], [190, 80], [150, 96]], words: 'A sheet of island arcs and granite, only a few to perhaps 20 km thick, lying on the Sask Craton.' },
		{ id: 'sask', name: 'Sask Craton', look: 'sask', at: [[108, 134], [150, 96], [190, 80], [196, 66], [202, 80], [230, 82], [262, 92], [250, 140], [180, 152]], words: 'Hidden, except at a few windows. It’s over 100,000 km², and it has a small root that bulges down into the mantle.' },
		{ id: 'pelican', name: 'Pelican Thrust', look: '', at: [[108, 134], [150, 96], [190, 80], [230, 82], [262, 92]], words: 'A zone of mylonite, up to a few kilometres thick. The arcs slid southwest on it, over the craton.' },
		{ id: 'superior', name: 'Superior’s edge', look: 'superior', at: [[280, 60], [340, 60], [340, 126], [250, 140], [262, 92]], words: 'In Manitoba, and under Saskatchewan’s southeast corner. Here the deep reflectors dip east, under the Superior.' },
	];
	function section({ part, inside, names = true }) {
		const one = PARTS.find(({ id }) => id === part), drawn = rect(0, 100, 340, 90, 'soft') + shape([[256, 60], [280, 60], [262, 92], [230, 82]], 'basin') + PARTS.filter(({ look }) => look).map(({ at, look }) => shape(at, look)).join('') + path(PARTS.find(({ id }) => id === 'pelican').at, 'main-fault') + shape([[0, 54], [44, 54], [58, 60], [0, 60]], 'sandstone') + (inside ? above(62, 44, 'Athabasca sandstone') + above(196, 44, 'worn flat') + on(26, 96, 'Hearne') + on(198, 122, 'Sask Craton') + on(310, 98, 'Superior') : '') + on(170, 178, 'mantle');
		if (inside) return drawn;
		return svg(340, 190, names ? `The crust under northern Saskatchewan today. Marked: ${one.name}` : 'The crust under northern Saskatchewan today, with one part marked', drawn + (one.id === 'pelican' ? path(one.at, 'cut-picked') : path(one.at, 'cut-picked', true)) + (names ? text(clamp(one.at.reduce((sum, [x]) => sum + x, 0) / one.at.length, 70, 270), 20, one.name, 'strong') : '') + text(4, 40, 'northwest', 'small at-start') + text(336, 40, 'southeast', 'small at-end'));
	}

	// ── What lasted when. rows: [{ name, from, to, picked }] in Ma. age: a line at that age ──
	function chart({ rows, from = Math.max(...rows.map(row => row.from)), to = Math.min(...rows.map(row => row.to)), age, label = 'Ages' }) {
		const high = 23, left = 150, right = 330, tall = rows.length * high + 34, X = at => left + (from - clamp(at, to, from)) / Math.max(1, from - to) * (right - left), ticks = Draw.steps(to, from, 4);
		return svg(340, tall, `${label}, in millions of years ago: ${rows.map(row => `${row.name}, ${round(row.from)} to ${round(row.to)}`).join('; ')}`, ticks.map(at => line(X(at), 6, X(at), tall - 28, 'grid') + text(clamp(X(at), left + 6, 322), tall - 14, round(at), 'small')).join('') + text(4, tall - 14, 'million years ago', 'small at-start')
			+ rows.map((row, i) => text(144, i * high + 21, row.name, `small at-end${row.picked ? ' strong' : ''}`) + rect(X(row.from), i * high + 11, Math.max(4, X(row.to) - X(row.from)), 12, row.picked ? 'fill-second' : 'fill-main', 3)).join('') + (age === undefined || age > from || age < to ? '' : line(X(age), 4, X(age), tall - 26, 'marker')));
	}
	function pt({ heat, squeeze, picked, names = true }) {
		const deep = Math.max(30, squeeze ?? 0), at = 10 + 1000 / 1;
		return figures.graph({ label: 'Temperature and depth of rock from across the orogen', tall: 270, x: { from: 0, to: 1000, name: '°C' }, y: { from: -Math.ceil(Hudson.depth(deep) / 10) * 10, to: 0, name: 'km down', ticks: Draw.steps(-Math.ceil(Hudson.depth(deep) / 10) * 10, 0, 5).map(tick => [tick, String(-tick)]) }, lines: [8, 25, 40].map(each => ({ points: [[10, 0], [at - 10, -(at - 20) / each]].map(([x, y]) => [x, y]), look: 'look-faint' })), dots: [...Hudson.ROCKS.map(one => ({ x: one.heat, y: -Hudson.depth(one.squeeze), look: one.name === picked ? 'fill-second' : 'fill-soft', name: names && heat === undefined && one.name === picked ? one.name.split(',')[0] : '' })), ...(heat === undefined ? [] : [{ x: heat, y: -Hudson.depth(squeeze), look: 'fill-third', name: 'yours' }])] });
	}

	return { ...figures, map, whole, step, section, chart, pt, PARTS, REACH };
})();
