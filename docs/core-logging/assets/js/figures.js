// The drawings. Each takes what's drawn and gives back SVG. graph, bars, flow and so on are in learn-parts.js, and rock
// symbols are in the guides' shared rocks.js. Nothing here touches the page.
//   barrel   { step }                                 the bottom of the hole, at one step of a run
//   run      { pieces, long, names }                          a run of core: pieces in cm, laid end to end, the 10 cm ones in the main colour
//   specks   { share, size, seed }                          dark specks in pale rock, over so much of its area
//   strip    { units, least, names }                                    a rock log. units thinner than least are swallowed by the one above
//   cut      { way }                                      the end of a core with veins, and where the saw goes
//   ring     { name, hole, core }                          the end of a hole: what's kept, and what's ground away
//   linejump { off }                                      the orientation line on two runs, so many degrees apart
//   bagged   { long, off }                                   a vein in core, and where a sample's cut
const Figures = (function () {
	const { svg, rect, text, line, dot, path, say, clamp } = Draw;
	const HOLE = [{ from: 0, to: 8, rock: 'till', name: 'till' }, { from: 8, to: 22, rock: 'basalt', name: 'basalt' }, { from: 22, to: 22.6, rock: 'granite', name: 'dyke' }, { from: 22.6, to: 31, rock: 'basalt', name: 'basalt' }, { from: 31, to: 32.2, rock: 'mud', name: 'graphitic shale' }, { from: 32.2, to: 40, rock: 'tuff', name: 'tuff' }, { from: 40, to: 41.5, rock: 'schist', name: 'fault zone' }, { from: 41.5, to: 60, rock: 'granite', name: 'granite' }];

	function barrel({ step }) {
		const up = { cut: 0, break: 6, fetch: 34, empty: 150, send: 34 }[step], full = ['cut', 'break', 'fetch'].includes(step), top = 150 - up, below = step === 'break' ? 6 : 0, bitY = 196 - below, inTube = step !== 'empty';
		return svg(340, 250, `The bottom of the hole: ${Shack.find(Shack.CYCLE, step).does}`, Rocks.slab(90, 14, 160, 230, 'granite') + rect(134, 14, 72, 200, 'hole') + rect(140, 10, 8, bitY - 10, 'steel') + rect(192, 10, 8, bitY - 10, 'steel') + rect(136, bitY - 6, 14, 18, 'bit', 2) + rect(190, bitY - 6, 14, 18, 'bit', 2)
			+ (step === 'cut' ? Rocks.slab(158, 176, 24, 38, 'granite') : '') + (inTube ? rect(153, top - 90, 4, 128 + (step === 'cut' ? 6 : 0), 'tube') + rect(183, top - 90, 4, 128 + (step === 'cut' ? 6 : 0), 'tube') + rect(153, top - 94, 34, 7, 'tube') + (full ? Rocks.slab(158, top - 56, 24, step === 'cut' ? 100 : 92, 'granite') : '') : '')
			+ (['fetch', 'send'].includes(step) ? line(170, 4, 170, top - 94, 'cable') + rect(164, top - 104, 12, 11, 'fill-second', 2) : '') + text(262, 62, 'rods', 'strong at-start') + line(202, 58, 258, 58, 'grid') + text(262, bitY + 6, 'bit', 'strong at-start') + line(206, bitY + 2, 258, bitY + 2, 'grid') + (inTube ? text(78, clamp(top - 60, 24, 200), 'inner tube', 'strong at-end') + line(82, clamp(top - 64, 20, 196), 152, clamp(top - 64, 20, 196), 'grid') : text(78, 94, 'inner tube', 'strong at-end') + text(78, 110, 'is up top', 'small at-end')));
	}

	function run({ pieces, long, names = true, rubble = 0, plain = false }) {
		const per = 100, rows = Math.ceil(long / per), wide = 324, X = cm => 8 + cm / per * wide, high = 46, out = []; let at = 0;
		const put = (size, look, label) => { let left = size, first = true; while (left > 0.01) { const row = Math.floor(at / per + 1e-9), room = Math.min(left, (row + 1) * per - at), x = X(at - row * per), y = 12 + row * high; out.push(rect(x + (first ? 1 : 0), y, Math.max(1, room / per * wide - (left - room > 0.01 ? 0 : 1)), 24, look, first && left - room < 0.01 ? 4 : 0) + (first && label && room > 5 ? text(x + room / per * wide / 2, y + 16, label, 'on-colour small') : '')); at += room; left -= room; first = false; } };
		for (const piece of pieces) put(piece, plain ? 'core-stone' : piece >= 10 ? 'fill-main' : 'core-stone', names && piece >= 10 ? say(piece) : ''); if (rubble) put(rubble, 'rubble', '');
		return svg(340, rows * high + 8, `A run of ${say(long)} cm, in ${pieces.length} pieces: ${pieces.map(piece => `${say(piece)} cm`).join(', ')}`, Array.from({ length: rows }, (_, i) => rect(4, 8 + i * high, wide + 8, 32, 'tray', 5)).join('') + out.join(''));
	}

	function specks({ share, size = 5, seed = 11 }) {
		let turn = seed * 7919; const chance = () => (turn = turn * 48271 % 2147483647) / 2147483647, wide = 324, tall = 130, spots = [], want = share / 100 * wide * tall; let have = 0;
		for (let tries = 0; have < want && tries < 60000; tries++) { const r = Math.min(size * (0.55 + chance() * 0.9) * (tries > 20000 ? 0.5 : 1), Math.sqrt(Math.max(1, want - have) / Math.PI) + 0.4), x = 8 + r + chance() * (wide - 2 * r), y = 8 + r + chance() * (tall - 2 * r); if (spots.some(([a, b, c]) => Math.hypot(a - x, b - y) < c + r + 0.3)) continue; spots.push([x, y, r]); have += Math.PI * r * r; }
		return svg(340, 146, 'Dark specks scattered in a pale rock', rect(8, 8, wide, tall, 'pale-rock', 6) + spots.map(([x, y, r]) => dot(x, y, 'speck', r)).join(''));
	}

	// Which units are kept, when none may be thinner than least
	const lumped = least => HOLE.reduce((made, unit) => { if (unit.to - unit.from < least && made.length) made.at(-1).to = unit.to; else if (made.length && made.at(-1).name === unit.name) made.at(-1).to = unit.to; else made.push({ ...unit }); return made; }, []);
	function strip({ least = 0 }) { const units = lumped(least), Y = at => 10 + at * 3.9, spots = []; units.forEach(({ from, to }, i) => { spots[i] = Math.max(Y((from + to) / 2) + 4, i ? spots[i - 1] + 15 : 0); }); return svg(340, 250, `A log: ${units.map(({ from, to, name }) => `${name} from ${from} to ${to} m`).join('; ')}`, [0, 10, 20, 30, 40, 50, 60].map(at => text(44, Y(at) + 4, `${at} m`, 'small at-end') + line(48, Y(at), 56, Y(at), 'axis')).join('') + units.map(({ from, to, rock, name }, i) => Rocks.slab(56, Y(from), 90, Y(to) - Y(from), rock) + path([[148, Y((from + to) / 2)], [160, spots[i] - 4]], 'grid') + text(164, spots[i], name, 'bar-name at-start')).join('')); }

	function cut({ way }) { const c = 170, y = 86, r = 68, across = way === 'across', turn = 0.35, spot = (far, side) => [c + far * Math.cos(turn) - side * Math.sin(turn), y + far * Math.sin(turn) + side * Math.cos(turn)], vein = (side, thick) => { const half = Math.sqrt(r * r - (Math.abs(side) + thick / 2) ** 2); return `<path d="M${spot(-half, side).map(v => v.toFixed(1)).join(' ')}L${spot(half, side).map(v => v.toFixed(1)).join(' ')}" style="stroke-width:${thick}" class="vein-line"/>`; }, saw = across ? [spot(0, -r - 14), spot(0, r + 14)] : [spot(-r - 14, 7), spot(r + 14, 7)]; return svg(340, 176, `The end of a core with veins, sawn ${across ? 'across them' : 'along them'}`, dot(c, y, 'pale-rock', r) + vein(-4, 9) + vein(26, 5) + vein(-34, 4) + line(...saw[0], ...saw[1], 'marker') + text(334, 170, 'dashed: the saw', 'small at-end')); }

	function bagged({ long, off = 0 }) { const X = m => 170 + m * 130, vein = 0.4, a = off - long / 2, b = off + long / 2; return svg(340, 92, `A vein 40 cm wide, and a sample ${say(long)} m long`, rect(6, 24, 328, 30, 'pale-rock', 5) + rect(X(-vein / 2), 24, vein * 130, 30, 'fill-second') + rect(X(a), 18, (b - a) * 130, 42, 'fill-none outline', 3) + text(X(0), 14, 'vein, 40 cm', 'strong') + text(clamp(X(off), 40, 300), 78, `sample, ${say(long)} m`, 'strong')); }
	// The end of the hole: core in the middle, and the ring that's ground away
	function ring({ name, hole, core }) { const r = hole / 122.6 * 66, inner = core / hole * r; return svg(340, 150, `${name}: a hole ${hole} mm wide, with a core of ${core} mm`, dot(96, 75, 'cut-away', r) + dot(96, 75, 'pale-rock', inner) + line(96, 75, 196, 42, 'grid') + text(200, 46, `core, ${core} mm`, 'strong at-start') + line(96 + (r + inner) / 2 * 0.8, 75 + (r + inner) / 2 * 0.6, 196, 112, 'grid') + text(200, 116, `hole, ${hole} mm`, 'strong at-start')); }
	// Two runs of core laid end to end, seen from above, with the line along the bottom of the hole on each
	function linejump({ off }) { const y = 60, r = 28, at = turn => y + r * Math.sin(turn * Math.PI / 180); return svg(340, 116, `Two runs of core. The line on the second is ${off} degrees from the first`, rect(8, y - r, 158, r * 2, 'pale-rock', 4) + rect(174, y - r, 158, r * 2, 'pale-rock', 4) + line(8, at(0), 166, at(0), 'mark-line') + line(174, at(-off), 332, at(-off), 'mark-line') + text(87, 20, 'run 1', 'strong') + text(253, 20, 'run 2', 'strong') + text(170, 108, `${off}° apart`, 'strong')); }
	return { ...Draw.figures, ring, linejump, barrel, run, specks, strip, cut, bagged, lumped };
})();
