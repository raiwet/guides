// The drawings, as SVG. Nothing here touches the page. Colours are classes: learn-parts.css and style.css.
//   graph, bars, timeline, flow…   from the shared Draw
//   prairies    { meridian, at: [{lat, lon, name}], lines }    the Prairies, with their meridians
//   township    { section, colours: 'owners', names, system }  36 sections, with road allowances
//   section     { lsd, quarter, names }                        16 LSDs and 4 quarters
//   nest        { step }          from the Prairies down to an LSD, one step at a time
//   code        { land, part }    a land location, with one part picked out
//   well        { part }          a well's 16 characters
//   lean        { lat }           two lines of longitude getting closer
//   jogs        { range }         a correction line, and the roads that miss each other there
//   blocks      { line }          base lines and correction lines between two meridians
//   strips      { kind }          a river, with lots or squares beside it
//   corner      {}                where the posts are, beside a road allowance
const Figures = (function () {
	const { clamp, path, line, text, rect, dot, svg, arrow, say, whole, figures } = Draw, { snake, unsnake } = Place, on = (x, y, said, look = 'small') => text(x, y, said, `on-land ${look}`);
	const LANDS = { homestead: 'homestead', railway: 'railway', bay: 'bay', part: 'bay', school: 'school' };

	// A simple cone, to bring the north closer together
	const cone = (lat, lon) => { const turn = (lon + 106) * 0.0152, out = 640 - (lat - 49) * 15.2; return [168 + out * Math.sin(turn), out * Math.cos(turn) - 460]; };
	const PROVINCES = [[[49, -110], [60, -110], [60, -120], [53.8, -120], [52.2, -117.5], [51.2, -116], [50.6, -114.7], [49, -114.1]], [[49, -101.4], [53, -101.6], [55.8, -102], [60, -102], [60, -110], [49, -110]], [[49, -95.15], [52.85, -95.15], [56, -91.5], [56.9, -91.5], [58.7, -94.7], [60, -94.8], [60, -102], [55.8, -102], [53, -101.6], [49, -101.4]]];
	function prairies({ meridian, at = [], lines, names = true }) {
		const draw = (points, look, shut) => path(points.map(([lat, lon]) => cone(lat, lon)), look, shut), along = lat => Array.from({ length: 15 }, (_, i) => [lat, -120 + i * 1.8]);
		return svg(340, 210, `The Prairie provinces and the meridians that ranges count from${meridian && names ? `. Picked: ${Survey.MERIDIANS[meridian - 1].name}` : ''}`, PROVINCES.map(edge => draw(edge, 'land province-edge', true)).join('') + (lines ? [50.4, 51.8, 53.2].map(lat => draw(along(lat).filter(([, lon]) => lon > -114 && lon < -95.3), 'base-line')).join('') : '')
			+ Survey.MERIDIANS.map(({ id, west, short }) => { const mine = id === meridian, [x, y] = cone(48.55, -west); return draw([[49, -west], [id === 6 ? 60 : 60, -west]], mine ? 'cell-picked' : 'meridian') + (names ? text(x, y + 8, short, `small${mine ? ' strong' : ''}`) : ''); }).join('')
			+ [['Alberta', 56.6, -114.9], ['Saskatchewan', 56.6, -106], ['Manitoba', 56, -97.4]].map(([name, lat, lon]) => { const [x, y] = cone(lat, lon); return on(x, y, name); }).join('') + at.map(({ lat, lon, name = '' }) => { const [x, y] = cone(lat, lon); return dot(x, y, 'spot fill-second', 6) + (name ? on(clamp(x, 60, 280), y - 11, name, 'small') : ''); }).join(''));
	}

	// A township. Roads are drawn wider than they are
	function township({ section, colours, names = true, system = 3, township: number = 17 }) {
		const side = 38, gap = 7, thin = 1, first = system === 1, X = col => 14 + (5 - col) * (side + gap), rise = row => row * side + (first ? row * gap : Math.floor(row / 2) * gap + Math.ceil(row / 2) * thin), Y = row => 288 - rise(row) - side, wide = 6 * side + 5 * gap + 14, all = Array.from({ length: 36 }, (_, i) => i + 1);
		return svg(340, 306, `A township${section && names ? `, with section ${section} picked` : ''}${colours ? ', coloured by who each section was meant for' : ''}`, rect(7, Y(5) - 7, wide, 288 - Y(5) + 14, 'road') + all.map(one => { const { row, col } = unsnake(one, 6), owner = Survey.ownerOf(one, number), mine = one === section; return rect(X(col), Y(row), side, side, `${colours ? LANDS[owner] : 'land'} cell-edge`) + (colours && owner === 'part' ? rect(X(col) + side / 2, Y(row), side / 2, side / 2, 'homestead cell-edge') : '') + (names ? on(X(col) + side / 2, Y(row) + side / 2 + 5, String(one), mine ? 'strong' : 'small') : ''); }).join('') + (section ? (({ row, col }) => rect(X(col), Y(row), side, side, 'cell-picked'))(unsnake(section, 6)) : '')
			+ text(309, 150, 'north', 'small') + arrow(309, 136, 309, 106, 'look-main') + text(309, 200, 'grey:', 'small') + text(309, 214, 'roads', 'small'));
	}
	function section({ lsd, quarter, names = true }) {
		const side = 62, X = col => 46 + (3 - col) * side, Y = row => 8 + (3 - row) * side, picked = lsd ? [lsd] : quarter ? Survey.QUARTERS[quarter] : [];
		return svg(340, 280, `A section, with its 16 LSDs and 4 quarters${names && lsd ? `. LSD ${lsd} is picked` : names && quarter ? `. The ${quarter} quarter is picked` : ''}`, Array.from({ length: 16 }, (_, i) => { const { row, col } = unsnake(i + 1, 4); return rect(X(col), Y(row), side, side, `${picked.includes(i + 1) ? 'school' : 'land'} cell-edge`) + (names ? on(X(col) + side / 2, Y(row) + side / 2 + 5, String(i + 1), picked.includes(i + 1) ? 'strong' : 'small') : ''); }).join('') + path([[X(1), Y(3)], [X(1), Y(-1)]], 'cell-heavy') + path([[X(3), Y(1)], [X(-1), Y(1)]], 'cell-heavy') + rect(X(3), Y(3), side * 4, side * 4, 'cell-heavy') + (lsd ? (({ row, col }) => rect(X(col), Y(row), side, side, 'cell-picked'))(unsnake(lsd, 4)) : '')
			+ [['NW', 24, 74], ['NE', 316, 74], ['SW', 24, 198], ['SE', 316, 198]].map(([name, x, y]) => names || !quarter ? text(x, y, name, name === quarter ? 'strong' : 'small') : '').join('') + text(170, 273, 'one mile, or 1.6 km', 'small'));
	}

	const LEVELS = [['The Prairies', 'Which meridian? Everything here is west of the Second'], ['Range and township', 'Range 20 is 20 columns west. Township 17 is 17 rows north'], ['Section', 'One of 36 squares, a mile across'], ['Quarter', 'One of four, half a mile across'], ['LSD', 'One of 16, a quarter of a mile across']];
	function nest({ step }) {
		if (step === 1) return prairies({ meridian: 2, at: [{ ...Survey.where(Survey.read('17-20W2')), name: '' }] }); if (step === 3) return township({ section: 12 }); if (step === 4) return section({ quarter: 'SW' }); if (step === 5) return section({ lsd: 4 });
		const side = 24, X = range => 30 + (24 - range) * side, Y = row => 14 + (20 - row) * side;
		return svg(340, 220, 'Townships west of the Second Meridian. Township 17, range 20 is picked', Array.from({ length: 7 }, (_, i) => 20 - i).flatMap(row => Array.from({ length: 11 }, (_, j) => 24 - j).map(range => rect(X(range), Y(row), side, side, `${row === 17 && range === 20 ? 'school' : 'land'} cell-edge`))).join('') + rect(X(20), Y(17), side, side, 'cell-picked') + Array.from({ length: 11 }, (_, j) => 24 - j).map(range => text(X(range) + 12, 198, String(range), range === 20 ? 'strong' : 'small')).join('') + Array.from({ length: 7 }, (_, i) => 20 - i).map(row => text(17, Y(row) + 16, String(row), row === 17 ? 'strong' : 'small')).join('') + text(162, 214, 'range, counting west', 'small'));
	}

	const PARTS = [['LSD', 0], ['section', 1], ['township', 2], ['range', 3], ['meridian', 4]];
	const boxes = (made, picked, label, tall = 92) => { let x = 6; const total = made.reduce((sum, [words]) => sum + words.length * 13 + 12, 0), scale = Math.min(1.35, (328 - (made.length - 1) * 5) / total); x = (340 - total * scale - (made.length - 1) * 5) / 2; return svg(340, tall, label, made.map(([words, name], i) => { const wide = (words.length * 13 + 12) * scale, at = x; x += wide + 5; return rect(at, 14, wide, 38, i === picked ? 'code-picked' : 'code-box', 6) + text(at + wide / 2, 39, words, i === picked ? 'on-colour' : 'strong') + text(clamp(at + wide / 2, 26, 312), i % 2 ? 84 : 68, name, `small${i === picked ? ' strong' : ''}`); }).join('')); };
	function code({ land = Survey.read('04-12-017-20W2'), part, names = true }) { const words = Survey.write(land).split('-'), last = words.pop(), [range, meridian] = [last.slice(0, 2), last.slice(2)], full = [...words, range, meridian], heads = [land.lsd ? 'LSD' : land.quarter ? 'quarter' : null, land.section ? 'section' : null, 'township', 'range', 'meridian'].filter(Boolean); return boxes(full.map((one, i) => [one, names ? heads[i] : '']), part, `The land location ${Survey.write(land)}${names ? `: ${heads.join(', ')}` : ''}`); }
	const well = ({ part, land = Survey.read('100/04-12-017-20W2/00') }) => boxes([['1', 'system'], [land.well.exception, 'exception'], [Survey.write(land), 'land location'], [land.well.event, 'event']], part, `A well’s identifier: ${Survey.wellOf(land, land.well.exception, land.well.event)}`);

	function lean({ lat }) {
		const Y = at => 184 - (at - 49) * 14.5, half = at => 118 * Survey.between(at) / Survey.between(49);
		return svg(340, 206, `Two meridians 4° apart, closing in to the north. At ${say(lat)}°, they’re ${whole(Survey.between(lat) / 1000)} km apart`, path([[170 - half(49), Y(49)], [170 - half(60), Y(60)], [170 + half(60), Y(60)], [170 + half(49), Y(49)]], 'land province-edge', true) + path([[170 - half(49), Y(49)], [170 - half(60), Y(60)]], 'meridian') + path([[170 + half(49), Y(49)], [170 + half(60), Y(60)]], 'meridian') + line(170 - half(lat), Y(lat), 170 + half(lat), Y(lat), 'cell-picked') + on(170, clamp(Y(lat) - 7, 34, 176), `${whole(Survey.between(lat) / 1000)} km`, 'strong') + text(24, Y(49) + 4, '49°', 'small') + text(24, Y(60) + 4, '60°', 'small') + text(170, 202, 'the U.S. border', 'small'));
	}
	// Roads from the south and from the north, at one correction line. The jog is drawn to scale beside a mile
	function jogs({ range, township: number = 34 }) {
		const { chains } = Survey.jog(number, range), mile = 74, step = chains / 80 * mile, start = 26, roads = [0, 1, 2, 3, 4];
		return svg(340, 190, `A correction line at range ${range}. Roads from the north are ${whole(chains * Survey.CHAIN)} m west of the ones from the south`, rect(0, 6, 340, 158, 'land') + roads.map(i => line(start + i * mile + 8, 164, start + i * mile + 8, 88, 'cell-heavy')).join('') + [0, 1, 2, 3, 4, 5].map(i => start + i * mile + 8 - step).filter(x => x > 0 && x < 340).map(x => line(x, 82, x, 6, 'cell-heavy')).join('') + line(0, 85, 340, 85, 'correction') + (step > 6 ? arrow(start + 2 * mile + 8, 104, start + 2 * mile + 8 - step, 104, 'look-second') : '') + on(start + 2.5 * mile + 8, 124, `jog: ${whole(chains * Survey.CHAIN)} m`, 'strong') + text(6, 181, 'solid: roads, a mile apart', 'small at-start') + text(334, 181, 'dashed: correction line', 'small at-end'));
	}
	function blocks({ line: picked }) {
		const Y = township => 196 - township * 15, X = out => 292 - out * 1.7;  // the lean is drawn far larger than it is
		const band = row => { const base = Math.floor((row + 2) / 4) * 4, at = township => 128 + (township - base) * -5; return [at(row), at(row + 1)]; };
		return svg(340, 226, 'Twelve townships, south to north, west of a meridian. Base lines are at 0, 4, 8 and 12, and correction lines at 2, 6 and 10', Array.from({ length: 12 }, (_, row) => { const [low, high] = band(row); return path([[X(0), Y(row)], [X(low), Y(row)], [X(high), Y(row + 1)], [X(0), Y(row + 1)]], 'land cell-edge', true) + Array.from({ length: 5 }, (_, i) => path([[X(low * (i + 1) / 6), Y(row)], [X(high * (i + 1) / 6), Y(row + 1)]], 'cell-edge')).join('') + text(302, Y(row) - 4, String(row + 1), 'small at-start'); }).join('') + [0, 4, 8, 12].map(at => line(52, Y(at), 296, Y(at), picked === 'base' ? 'cell-picked' : 'cell-heavy') + text(46, Y(at) + 4, 'base', `small at-end${picked === 'base' ? ' strong' : ''}`)).join('') + [2, 6, 10].map(at => line(52, Y(at), 296, Y(at), picked === 'correction' ? 'cell-picked' : 'correction') + text(46, Y(at) + 4, 'corr.', `small at-end${picked === 'correction' ? ' strong' : ''}`)).join('') + text(170, 220, 'the lean is drawn far larger than it is', 'small'));
	}
	function strips({ kind }) {
		const river = x => 40 + 13 * Math.sin(x / 46), bank = Array.from({ length: 35 }, (_, i) => [i * 10, river(i * 10)]), lots = kind === 'lots', blue = path([...bank.map(([x, y]) => [x, y - 11]), ...[...bank].reverse().map(([x, y]) => [x, y + 11])], 'water', true);
		return svg(340, 206, lots ? 'River lots: narrow strips running back from the water' : 'Square quarters beside a river. Only some of them touch it', rect(0, 6, 340, 176, lots ? 'lot' : 'land') + (lots ? Array.from({ length: 12 }, (_, i) => 14 + i * 28).map(x => path([[x, river(x) + 11], [x, 182]], 'cell-edge')).join('') : [20, 100, 180, 260].map(x => line(x, 6, x, 182, 'cell-heavy')).join('') + [22, 102, 182].map(y => line(0, y, 340, y, 'cell-heavy')).join('')) + blue + on(170, 126, lots ? 'every lot has water' : 'most quarters have none', 'strong') + text(170, 201, lots ? 'a few chains wide, and up to 2 miles deep' : 'half a mile a side', 'small'));
	}
	const corner = () => svg(340, 220, 'Where two road allowances cross. The post is at the southwest corner of the crossing', rect(0, 6, 340, 190, 'road') + rect(0, 6, 140, 70, 'land cell-edge') + rect(186, 6, 154, 70, 'land cell-edge') + rect(0, 122, 140, 74, 'land cell-edge') + rect(186, 122, 154, 74, 'land cell-edge') + dot(140, 122, 'spot fill-second', 8) + on(70, 146, 'the post', 'strong') + on(163, 60, '20 m', 'small') + on(70, 103, 'road allowance', 'small') + text(170, 213, 'the road is east and north of the post', 'small'));
	return { ...figures, prairies, township, section, nest, code, well, lean, jogs, blocks, strips, corner, LEVELS, PARTS };
})();
