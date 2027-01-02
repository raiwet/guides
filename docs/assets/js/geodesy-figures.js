// The drawings, as SVG. Nothing here touches the page. Colours are classes: learn-parts.css and style.css.
//   graph, bars, timeline, flow…   from the shared Draw
//   world       { zone }                    all 60 zones, with one picked
//   canada      { zone, at, names }         Canada's zones, closing in to the north
//   province    { at, zone }                Saskatchewan's three zones
//   zone        { east, north, names }      one zone, with a point, and where its numbers count from
//   secant      {}                          how the flat map cuts through the earth
//   code        { part, kind }              a UTM or MGRS coordinate, with one part picked out
//   square      { east, north, names }      a few 1 km squares from a topographic map, and a point
//   norths      { turn, magnetic, names }   true, grid and magnetic north. Small angles are drawn larger
//   grids       { lat, lon }                how the grid sits on lines of latitude and longitude
//   shadow      { angle }                   Eratosthenes' two shadows
//   flat        { times }                   the earth's flattening, drawn larger than it is
//   latitudes   { lat }                     the two kinds of latitude
//   triangles   { step }                    a chain of triangles
//   heights     { names }                   ground, geoid and ellipsoid
//   shift       { e, n, from, to }          one place, in two datums
//   letters     { lat, lon }                100 km squares and their letters
const GeodesyFigures = (function () {
	const { clamp, path, line, text, rect, dot, svg, arrow, say, whole, figures } = Draw, G = Geodesy, on = (x, y, said, look = 'small') => text(x, y, said, `on-land ${look}`), range = (from, to, step = 1) => Array.from({ length: Math.floor((to - from) / step + 1e-9) + 1 }, (_, i) => from + i * step);
	const SHADES = ['zone-a', 'zone-b', 'zone-c'];

	function world({ zone }) {
		const X = lon => 10 + (lon + 180) / 360 * 320, Y = lat => 88 - lat * 0.86, middle = G.middleOf(zone);
		return svg(340, 190, `The 60 zones, numbered from 180° going east. Zone ${zone} is picked`, range(1, 60).map(one => rect(X(one * 6 - 186), Y(84), 320 / 60, Y(-80) - Y(84), `${one === zone ? 'zone-picked' : SHADES[one % 2]} edge`)).join('') + line(10, Y(0), 330, Y(0), 'heavy') + line(X(0), Y(84), X(0), Y(-80), 'dashes') + rect(X(middle - 3), Y(84), 320 / 60, Y(-80) - Y(84), 'picked-edge')
			+ [[-180, '180°'], [-90, '90° W'], [0, '0°'], [90, '90° E'], [180, '180°']].map(([lon, name]) => text(clamp(X(lon), 18, 322), 172, name, 'small')).join('') + on(40, Y(0) - 5, 'equator', 'small') + text(clamp(X(middle), 30, 310), 12, `zone ${zone}`, 'strong') + text(170, 187, 'longitude', 'small'));
	}

	const flatten = (lat, lon) => { const { east, north } = G.lambert(lat, lon, { first: 49, second: 77, from: 49, middle: -95 }); return [172 + east / 17200, 208 - north / 17200]; };
	const PRAIRIES = [[[49, -110], [60, -110], [60, -120], [53.8, -120], [51.2, -116], [49, -114.1]], [[49, -101.4], [53, -101.6], [55.8, -102], [60, -102], [60, -110], [49, -110]]];
	function canada({ zone, at = [], names = true }) {
		const draw = (points, look, shut) => path(points.map(([lat, lon]) => flatten(lat, lon)), look, shut), side = lon => range(42, 74, 4).map(lat => [lat, lon]), wedge = one => { const west = one * 6 - 186; return [...side(west), ...side(west + 6).reverse()]; };
		return svg(340, 268, `Canada’s UTM zones, 7 to 22, closing in to the north${zone && names ? `. Zone ${zone} is picked` : ''}`, range(7, 22).map(one => draw(wedge(one), `${one === zone ? 'zone-picked' : SHADES[one % 2]} edge`, true)).join('') + PRAIRIES.map(edge => draw(edge, 'heavy', true)).join('') + (zone ? draw(wedge(zone), 'picked-edge', true) : '') + (names ? range(7, 22).map(one => { const [x, y] = flatten(67.5, G.middleOf(one)); return on(x, y, String(one), one === zone ? 'strong' : 'small'); }).join('') : '')
			+ at.map(({ lat, lon, name = '' }) => { const [x, y] = flatten(lat, lon); return dot(x, y, 'spot fill-second', 5) + (name ? on(clamp(x, 40, 300), y + 17, name, 'small') : ''); }).join(''));
	}

	// Saskatchewan, drawn in zone 13's own grid, so the edges lean as they do on its maps
	const local = (lat, lon) => { const { east, north } = G.onto(lat, lon, { middle: -105 }); return [170 + (east - 480000) / 5600, 232 - (north - 5427000) / 5600]; };
	const THIRDS = [[12, [[49, -110], [60, -110], [60, -108], [49, -108]]], [13, [[49, -108], [60, -108], [60, -102], [55.8, -102], [49, -102]]], [14, [[49, -102], [55.8, -102], [53, -101.6], [49, -101.4]]]];
	function province({ at = [], zone }) {
		return svg(340, 250, `Saskatchewan’s three zones: 12 in the west, 13 in the middle and 14 along the southeast edge${zone ? `. Zone ${zone} is picked` : ''}`, THIRDS.map(([one, edge], i) => path(edge.map(([lat, lon]) => local(lat, lon)), `${one === zone ? 'zone-picked' : SHADES[i]} edge`, true)).join('') + path(range(49, 60, 1).map(lat => local(lat, -105)), 'dashes')
			+ [[12, 57.6, -109], [13, 57.6, -106.4], [14, 51.5, -100.6]].map(([one, lat, lon]) => { const [x, y] = local(lat, lon); return one === 14 ? text(x + 2, y, '14', one === zone ? 'strong' : 'small') : on(x, y, String(one), one === zone ? 'strong' : 'small'); }).join('') + [[-110, '110°'], [-108, '108°'], [-105, '105°'], [-102, '102°']].map(([lon, name]) => { const [x] = local(49, lon); return text(x - 2, 247, name, 'small'); }).join('')
			+ at.map(({ lat, lon, name = '' }) => { const [x, y] = local(lat, lon); return dot(x, y, 'spot fill-second', 6) + (name ? on(x, y - 11, name, 'strong') : ''); }).join(''));
	}

	// One zone north of the equator. It's drawn about four times too wide
	function zone({ east = 527365, north = 5586802, names = true }) {
		const X = e => 170 + (e - 500000) / 334000 * 84, Y = n => 246 - n / 9330000 * 226, side = sign => range(0, 84, 4).map(lat => { const one = G.onto(lat, sign * 3, { middle: 0 }); return [X(one.east), Y(one.north)]; });
		return svg(340, 274, `One zone, from the equator to 84° north. The point is ${whole(east)} m east and ${whole(north)} m north`, path([...side(-1), ...side(1).reverse()], 'zone-b edge', true) + line(X(500000), Y(0), X(500000), 16, 'dashes') + line(X(0), Y(0), X(0), 16, 'dashes') + line(20, Y(0), 320, Y(0), 'axis') + arrow(X(0), Y(north), X(east) - 7, Y(north), 'mark-b') + arrow(X(east), Y(0), X(east), Y(north) + 7, 'mark-a') + dot(X(east), Y(north), 'spot fill-second', 6)
			+ (names ? text(X(0), 12, '0 m east', 'small') + text(X(500000), 12, '500,000', 'small') + text(300, Y(0) - 6, 'equator', 'small') + text(95, Y(north) - 7, 'easting', 'over strong') + on(X(east) + 9, Y(north / 2), 'northing', 'strong at-start') : '') + text(170, 268, 'drawn about 4 times too wide', 'small'));
	}

	function secant() {
		const mid = 170, top = 46, R = 210, y = x => top + R - Math.sqrt(R * R - (x - mid) ** 2), cut = y(mid + 86), arc = range(20, 320, 10).map(x => [x, y(x)]);
		return svg(340, 170, 'A slice across one zone. The flat map cuts through the curved earth, so it’s below the surface in the middle and above it at the edges', path([...arc, [320, 166], [20, 166]], 'earth edge', true) + line(20, cut, 320, cut, 'picked-edge') + dot(mid - 86, cut, 'spot fill-second', 6) + dot(mid + 86, cut, 'spot fill-second', 6) + line(mid, top - 4, mid, cut + 34, 'dashes')
			+ text(mid, 14, 'central meridian', 'strong') + text(mid, 30, 'map distances too short', 'small') + on(mid, cut + 50, 'the earth', 'small') + on(mid - 86, cut + 22, 'exact', 'strong') + on(mid + 86, cut + 22, 'exact', 'strong') + text(36, cut - 9, 'too long', 'small') + text(304, cut - 9, 'too long', 'small') + on(262, cut + 62, 'curve exaggerated', 'small'));
	}

	const CODES = { utm: [['13', 'zone'], ['U', 'band'], ['527365', 'easting'], ['5586802', 'northing']], mgrs: [['13U', 'zone, band'], ['ER', '100 km square'], ['27364', 'east in it'], ['86801', 'north in it']] };
	function code({ kind = 'utm', part, made = CODES[kind], names = true }) {
		const total = made.reduce((all, [words]) => all + words.length * 13 + 14, 0), size = Math.min(1.3, (328 - (made.length - 1) * 6) / total); let x = (340 - total * size - (made.length - 1) * 6) / 2;
		return svg(340, 92, `${made.map(([words]) => words).join(' ')}${names ? `: ${made.map(([, name]) => name).join(', ')}` : ''}`, made.map(([words, name], i) => { const wide = (words.length * 13 + 14) * size, at = x; x += wide + 6; return rect(at, 14, wide, 38, i === part ? 'code-picked' : 'code-box', 6) + text(at + wide / 2, 39, words, i === part ? 'on-colour' : 'strong') + (names ? text(clamp(at + wide / 2, 30, 300), i % 2 ? 84 : 68, name, `small${i === part ? ' strong' : ''}`) : ''); }).join(''));
	}

	// Lines from a 1:50,000 sheet. The labels are the two digits printed on its edges
	function square({ east, north, names = true }) {
		const side = 78, e0 = Math.floor(east / 1000) - 1, n0 = Math.floor(north / 1000) - 1, X = e => 62 + (e / 1000 - e0) * side, Y = n => 246 - (n / 1000 - n0) * side, two = value => String(value % 100).padStart(2, '0');
		return svg(340, 272, `Grid lines 1 km apart, numbered ${range(e0, e0 + 3).map(two).join(', ')} across the bottom and ${range(n0, n0 + 3).map(two).join(', ')} up the side, with a point among them`, rect(62, 12, side * 3, side * 3, 'paper') + range(0, 3).map(i => line(62 + i * side, 12, 62 + i * side, 246, 'heavy') + line(62, 246 - i * side, 62 + side * 3, 246 - i * side, 'heavy') + text(62 + i * side, 264, two(e0 + i), 'strong') + text(50, 251 - i * side, two(n0 + i), 'strong at-end')).join('') + (names ? rect(62 + side, 246 - 2 * side, side, side, 'picked-edge') : '') + range(1, 9).map(i => line(62 + side + i * side / 10, 246 - side, 62 + side + i * side / 10, 246 - side - 5, 'edge') + line(62 + side, 246 - side - i * side / 10, 62 + side + 5, 246 - side - i * side / 10, 'edge')).join('') + dot(X(east), Y(north), 'spot fill-second', 6));
	}

	function norths({ turn, magnetic, names = true }) {
		const base = [170, 196], big = Math.min(9, 38 / Math.max(Math.abs(turn), Math.abs(magnetic ?? 0), 0.5)), tip = (angle, long) => { const a = clamp(angle * big, -62, 62) * Math.PI / 180; return [base[0] + long * Math.sin(a), base[1] - long * Math.cos(a)]; }, all = [['true', 0, 168, 'look-main'], ['grid', turn, 140, 'look-second'], ...(magnetic === undefined ? [] : [['magnetic', magnetic, 112, 'look-third']])];
		const written = value => Math.abs(value) < 0.005 ? 'none' : `${say(Math.abs(value), 2)}° ${value > 0 ? 'east' : 'west'}`;
		return svg(340, 226, names ? `True north, with grid north ${written(turn)}${magnetic === undefined ? '' : ` and magnetic north ${written(magnetic)}`}` : 'True, grid and magnetic north', all.map(([name, angle, long, look]) => { const [x, y] = tip(angle, long); return arrow(...base, x, y, look) + text(clamp(x + (angle > 0 ? 8 : angle < 0 ? -8 : 0), 34, 306), y - 7, name, 'over strong'); }).join('') + dot(...base, 'fill-main', 5) + text(170, 220, `angles drawn ${say(big, 2)} times larger`, 'small'));
	}

	// The grid against lines of latitude and longitude, with the lean made larger
	function grids({ side }) {
		const lean = side * 9 * Math.PI / 180, turn = ([x, y]) => [170 + x * Math.cos(lean) + y * Math.sin(lean), 104 - y * Math.cos(lean) + x * Math.sin(lean)], cut = range(-3, 3);
		return svg(340, 222, `Grid lines and lines of longitude, ${side ? `${side < 0 ? 'west' : 'east'} of the central meridian` : 'at the central meridian'}`, rect(30, 8, 280, 192, 'paper') + cut.map(i => line(170 + i * 42, 12, 170 + i * 42, 196, 'dashes')).join('') + cut.slice(1, -1).map(i => path([turn([i * 42, -84]), turn([i * 42, 84])], 'heavy')).join('') + cut.slice(1, -1).map(i => path([turn([-100, i * 40]), turn([100, i * 40])], 'heavy')).join('') + text(170, 216, 'solid: grid. dashed: true north. Lean exaggerated', 'small'));
	}

	function shadow({ angle = 7.2 }) {
		const cx = 150, cy = 196, R = 150, a = -angle * 2.4 * Math.PI / 180, spot = [cx - R * Math.sin(a), cy - R * Math.cos(a)], top = [cx - (R + 34) * Math.sin(a), cy - (R + 34) * Math.cos(a)], arc = range(-58, 58, 4).map(d => [cx + R * Math.sin(d * Math.PI / 180), cy - R * Math.cos(d * Math.PI / 180)]);
		return svg(340, 214, `The sun straight overhead in one city, and ${say(angle)}° from overhead in the other. The angle at the earth’s centre is the same`, path([...arc, [cx, cy]], 'earth edge', true) + [cx, top[0], top[0] + 18].map(x => line(x, 6, x, x === cx ? cy - R : x === top[0] ? top[1] : cy - Math.sqrt(R * R - (x - cx) ** 2), 'ray')).join('') + line(cx, cy, cx, cy - R, 'heavy') + line(cx, cy, ...spot, 'heavy') + line(...spot, ...top, 'picked-edge') + dot(cx, cy - R, 'spot fill-main', 6) + dot(...spot, 'spot fill-second', 6) + text(cx - 10, 30, 'Syene', 'strong at-end') + text(Math.min(262, top[0] + 26), 30, 'Alexandria', 'strong at-start') + on(cx - 20, cy - 92, `${say(angle)}°`, 'strong') + on(cx - 50, cy - 56, 'earth', 'small') + text(300, 190, 'angles drawn', 'small') + text(300, 204, 'larger', 'small'));
	}

	function flat({ times }) {
		const R = 88, short = R * (1 - Math.min(0.5, times / 298.257)), ring = (a, b) => range(0, 355, 5).map(d => [170 + a * Math.cos(d * Math.PI / 180), 104 - b * Math.sin(d * Math.PI / 180)]);
		return svg(340, 210, `The earth’s flattening, drawn ${times} times larger than it is`, path(ring(R, short), 'earth edge', true) + path(ring(R, R), 'dashes', true) + line(170 - R, 104, 170 + R, 104, 'heavy') + line(170, 104 - short, 170, 104 + short, 'heavy') + on(212, 98, '6,378 km', 'small') + on(198, 104 - short / 2, '6,357 km', 'small') + text(170, 207, times === 1 ? 'to scale' : `flattening drawn ${times} times larger`, 'small'));
	}

	function latitudes({ lat }) {
		const a = 132, b = 88, p = lat * Math.PI / 180, e2 = 1 - (b / a) ** 2, n = a / Math.sqrt(1 - e2 * Math.sin(p) ** 2), x = n * Math.cos(p), y = n * (1 - e2) * Math.sin(p), cx = 60, cy = 170, foot = x - y / Math.tan(p), arc = range(0, 90, 3).map(d => [cx + a * Math.cos(d * Math.PI / 180), cy - b * Math.sin(d * Math.PI / 180)]), out = [cx + x + 34 * Math.cos(p), cy - y - 34 * Math.sin(p)];
		return svg(340, 206, `A point on a flattened earth. One line goes straight out of the surface, and the other goes to the centre`, path([[cx, cy], ...arc], 'earth edge', true) + line(cx, cy, cx + x, cy - y, 'dashes') + line(cx + foot, cy, ...out, 'picked-edge') + dot(cx + x, cy - y, 'spot fill-second', 6) + dot(cx, cy, 'fill-main', 4) + text(cx, 190, 'centre', 'small') + text(Math.min(282, out[0] + 8), Math.max(14, out[1]), 'straight out', 'small at-start') + text(272, 172, 'solid: geodetic', 'small') + text(272, 188, 'dashed: geocentric', 'small'));
	}

	const CHAIN = [[24, 150], [78, 62], [112, 160], [164, 56], [202, 156], [250, 48], [300, 140]];
	function triangles({ step }) {
		const shown = CHAIN.slice(0, step + 1), last = shown.length - 1;
		return svg(340, 196, `A chain of ${Math.max(0, step - 1)} ${step === 2 ? 'triangle' : 'triangles'}, built from one measured line`, rect(4, 6, 332, 168, 'paper') + shown.map((at, i) => [i + 1, i + 2].filter(j => j <= last).map(j => line(...at, ...CHAIN[j], 'heavy')).join('')).join('') + line(...CHAIN[0], ...CHAIN[1], 'picked-edge') + shown.map(([x, y], i) => dot(x, y, `spot ${i < 2 ? 'fill-second' : 'fill-main'}`, 6)).join('') + on(70, 120, 'baseline', 'strong') + text(170, 190, step > 1 ? 'measure the angles, and work out the sides' : 'measure this one line with great care', 'small'));
	}

	// names: false hides the letters, for practice
	function heights({ names = true, ground = 577, geoid = -19, numbers = true }) {
		const hill = range(0, 340, 10).map(x => [x, 62 - 22 * Math.sin(x / 54) - 8 * Math.sin(x / 17)]), sea = range(0, 340, 10).map(x => [x, 136 + 6 * Math.sin(x / 46)]), x = 170, top = hill[17][1], level = sea[17][1], E = level - 30;
		return svg(340, 206, `The ground, the ellipsoid and the geoid, one above another, with the heights between them`, path([...hill, [340, 184], [0, 184]], 'ground', true) + path(hill, 'heavy') + path([[0, E], [340, E]], 'picked-edge') + path(sea, 'dashes') + arrow(x - 54, level, x - 54, hill[12][1] + 2, 'mark-a') + arrow(x + 50, E, x + 50, hill[22][1] + 2, 'mark-b') + arrow(x + 112, E, x + 112, sea[28][1], 'mark-c') + on(x - 62, 88, 'H', 'strong') + on(x + 62, 82, 'h', 'strong') + on(x + 124, E + 20, 'N', 'strong')
			+ on(40, hill[4][1] + 16, 'ground') + on(38, E - 6, 'ellipsoid') + on(36, level + 20, 'geoid') + (names && numbers ? text(170, 200, `H ${whole(ground)} m, N ${whole(geoid)} m, so h ${whole(ground + geoid)} m`, 'small') : text(170, 200, 'not to scale', 'small')));
	}

	function shift({ e, n, from = 'old', to = 'new', unit = 'm' }) {
		const most = Math.max(Math.abs(e), Math.abs(n), 1e-9), size = 74 / most, step = [0.1, 0.2, 0.5, 1, 2, 5, 10, 20, 50, 100, 200].find(one => one * size >= 18) ?? 500, cx = 170 - e * size / 2, cy = 104 + n * size / 2, far = Math.hypot(e, n);
		return svg(340, 226, `From ${from} to ${to}: ${say(Math.abs(n))} ${unit} ${n < 0 ? 'south' : 'north'} and ${say(Math.abs(e))} ${unit} ${e < 0 ? 'west' : 'east'}`, rect(20, 8, 300, 192, 'paper') + range(-20, 20).map(i => cx + i * step * size).filter(x => x > 20 && x < 320).map(x => line(x, 8, x, 200, 'edge')).join('') + range(-20, 20).map(i => cy + i * step * size).filter(y => y > 8 && y < 200).map(y => line(20, y, 320, y, 'edge')).join('') + arrow(cx, cy, cx + e * size * (1 - 8 / (far * size)), cy - n * size * (1 - 8 / (far * size)), 'mark-b') + dot(cx, cy, 'spot fill-main', 6) + dot(cx + e * size, cy - n * size, 'spot fill-second', 6)
			+ on(cx + (e > 0 ? -12 : 12), cy + (n < 0 ? -12 : 20), from, `strong ${e > 0 ? 'at-end' : 'at-start'}`) + on(cx + e * size + (e > 0 ? 12 : -12), cy - n * size + (n < 0 ? 20 : -10), to, `strong ${e > 0 ? 'at-start' : 'at-end'}`) + text(170, 218, `squares are ${say(step)} ${unit} across. North is up`, 'small'));
	}

	function letters({ lat, lon, names = true }) {
		const { zone: one, east, north } = G.utm(lat, lon), side = 50, e0 = clamp(Math.floor(east / 100000) - 2, 1, 4), n0 = Math.floor(north / 100000) - 1, X = e => 46 + (e / 100000 - e0) * side, Y = n => 178 - (n / 100000 - n0) * side, mine = [Math.floor(east / 100000), Math.floor(north / 100000)];
		return svg(340, 214, `100 km squares around a point in zone ${one}${names ? `, which is in square ${G.lettersOf(one, east, north)}` : ''}`, range(0, 4).flatMap(i => range(0, 2).map(j => { const at = [e0 + i, n0 + j], picked = at[0] === mine[0] && at[1] === mine[1]; return rect(X(at[0] * 100000), Y((at[1] + 1) * 100000), side, side, `${picked ? 'zone-picked' : 'zone-b'} edge`) + (names || !picked ? on(X(at[0] * 100000) + 25, Y(at[1] * 100000) - 9, G.lettersOf(one, at[0] * 100000 + 5, at[1] * 100000 + 5), picked ? 'strong' : 'small') : ''); })).join('') + dot(X(east), Y(north), 'spot fill-second', 5) + range(0, 5).map(i => text(X((e0 + i) * 100000), 192, `${e0 + i}00`, 'small')).join('') + range(0, 3).map(j => text(40, Y((n0 + j) * 100000) + 4, `${n0 + j}00`, 'small at-end')).join('') + text(170, 209, 'km east, and km north up the side', 'small'));
	}
	return { ...figures, world, canada, province, zone, secant, code, square, norths, grids, shadow, flat, latitudes, triangles, heights, shift, letters };
})();
