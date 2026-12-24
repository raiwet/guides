// The drawings, as SVG. Nothing here touches the page. Colours are classes, in learn-parts.css and style.css.
//   graph, bars, ladder   from the shared Draw
//   atom       a nucleus, and its electrons in shells
//   table      the periodic table, shaded by kind or by how hard each atom pulls
//   shared     two atoms, and where the electrons between them sit
//   counted    molecules on each side of a reaction, and if the atoms match
//   hill       the energy before, during and after a reaction
//   scale      the pH scale, with a marker
//   chain      a chain of carbons
const Figures = (function () {
	const { clamp, path, line, text, rect, dot, svg, arrow, say, figures } = Draw;

	const SHELLS = [2, 8, 8, 18];
	function atom({ protons, neutrons, electrons }) {
		const middle = [170, 112], all = protons + neutrons, size = 6.2, spots = Array.from({ length: all }, (_, i) => { const far = size * 1.12 * Math.sqrt(i), turn = i * 2.39996; return [middle[0] + far * Math.cos(turn), middle[1] + far * Math.sin(turn)]; });
		let left = electrons;
		const shells = SHELLS.map(most => { const here = Math.min(left, most); left -= here; return here; }).filter(Boolean), room = Array.from({ length: all }, (_, i) => Math.floor((i + 1) * protons / all) > Math.floor(i * protons / all));
		return svg(340, 224, `An atom with ${protons} protons, ${neutrons} neutrons and ${electrons} electrons`, shells.map((count, i) => { const far = 48 + i * 27; return `<circle cx="${middle[0]}" cy="${middle[1]}" r="${far}" class="fill-none grid"/>` + Array.from({ length: count }, (_, j) => { const turn = j / count * 2 * Math.PI - Math.PI / 2; return dot(middle[0] + far * Math.cos(turn), middle[1] + far * Math.sin(turn), 'spot fill-third', 6); }).join(''); }).join('')
			+ spots.map(([x, y], i) => dot(x, y, `spot ${room[i] ? 'fill-second' : 'nucleus'}`, size)).join('') + text(8, 206, '● proton', 'at-start key-second') + text(170, 206, '● neutron', 'key-neutron') + text(332, 206, '● electron', 'at-end key-third'));
	}

	// show: 'kind' or 'pull'. picked: symbols to outline
	function table({ show = 'kind', picked = [] }) {
		const cell = 18.6, X = column => 2 + (column - 1) * cell, Y = row => 2 + (row > 7 ? row + 0.4 : row - 1) * cell - (row > 7 ? cell : 0);
		return svg(340, 180, `The periodic table${picked.length ? `, with ${picked.join(' and ')} marked` : ''}`, Elements.LIST.map(({ symbol, column, row, kind, pull }) => {
			const look = show === 'kind' ? `kind-${kind}` : pull === null ? 'fill-faint' : `level-${clamp(Math.floor((pull - 0.7) / 0.6), 0, 4)}`, isPicked = picked.includes(symbol);
			return rect(X(column), Y(row), cell - 1.4, cell - 1.4, `${look}${isPicked ? ' picked-cell' : ''}`, 2.5) + text(X(column) + cell / 2 - 0.7, Y(row) + 12, symbol, `cell-name${show === 'pull' && pull !== null && pull >= 1.9 ? ' cell-dark' : ''}`);
		}).join(''));
	}

	function shared({ one, other }) {
		const [a, b] = [Elements.BY[one], Elements.BY[other]], { kind } = Reactions.bond(a.pull, b.pull), lean = (b.pull - a.pull) / 3.3, middle = 170 + lean * 92, gap = kind === 'ionic' ? 74 : 56;
		return svg(340, 140, `${a.name} and ${b.name}: the electrons are ${kind === 'even' ? 'shared evenly' : `closer to ${(b.pull > a.pull ? b : a).name}`}`, `<ellipse cx="${middle}" cy="66" rx="${kind === 'ionic' ? 60 : 96 - Math.abs(lean) * 30}" ry="46" class="fill-soft"/>` + [[170 - gap, a, b], [170 + gap, b, a]].map(([x, mine, its]) => dot(x, 66, 'spot fill-main', 25) + text(x, 71, mine.symbol, 'on-colour big') + text(x, 126, kind === 'even' ? '' : mine.pull > its.pull ? kind === 'ionic' ? 'took it: −' : 'a bit −' : kind === 'ionic' ? 'gave it: +' : 'a bit +', 'strong')).join('') + (kind === 'ionic' ? '' : dot(middle, 58, 'spot fill-second', 5) + dot(middle, 74, 'spot fill-second', 5)));
	}

	// sides: [[{ name, atoms: ['H', 'H'], count }]]. Every molecule is drawn, then the atoms are added up
	const ATOMS = { H: ['fill-faint', 8], O: ['fill-second', 11], N: ['fill-main', 11], C: ['nucleus', 11] };
	function counted({ left, right }) {
		const draw = (side, x) => { let y = 24; return side.map(({ atoms, count, name }) => { const title = text(x, y, `${count} ${name}`, 'strong'), rows = Math.ceil(count / 3); y += 20; const all = Array.from({ length: count }, (_, i) => { const row = Math.floor(i / 3), inRow = Math.min(3, count - row * 3), middle = x + (i % 3 - (inRow - 1) / 2) * 48, down = y + row * 26, wide = 13; return atoms.map((symbol, j) => dot(middle + (j - (atoms.length - 1) / 2) * wide, down + (atoms.length === 3 && j !== 1 ? 5 : 0), `outline ${ATOMS[symbol][0]}`, ATOMS[symbol][1])).join(''); }).join(''); y += rows * 26 + 14; return title + all; }).join(''); };
		const tall = 44 + 2 * 74;
		return svg(340, tall, `${left.map(({ count, name }) => `${count} ${name}`).join(' and ')} make ${right.map(({ count, name }) => `${count} ${name}`).join(' and ')}`, draw(left, 84) + arrow(160, 90, 192, 90, 'look-text') + draw(right, 262));
	}

	function hill({ barrier, change }) {
		const points = Array.from({ length: 101 }, (_, i) => { const x = i / 100, s = x < 0.25 ? 0 : x > 0.75 ? 1 : (x - 0.25) * 2, rise = s * s * (3 - 2 * s), top = x > 0.2 && x < 0.8 ? Math.sin((x - 0.2) / 0.6 * Math.PI) ** 2 : 0; return [x, change * rise + (barrier - change / 2) * top]; });
		return figures.graph({ label: `Energy through a reaction: up ${barrier}, then ending ${say(change)} from where it began`, x: { from: 0, to: 1, name: 'as it happens', ticks: [] }, y: { from: -140, to: 220, name: 'energy, kJ/mol' }, lines: [{ points }], marks: [{ y: 0, name: '' }] });
	}

	const COLOURS = ['#c8322b', '#d9512c', '#e8792f', '#f0a13a', '#f3c74a', '#dfd458', '#a9c653', '#6fae4c', '#4d9a68', '#3b8a8c', '#3a72a8', '#3f5aa9', '#4b459f', '#553790', '#5a2d80'];
	function scale({ at, marks = [['Stomach acid', 1.5], ['Vinegar', 2.9], ['Rain', 5.6], ['Pure water', 7], ['Sea water', 8.1], ['Soap', 10], ['Lye', 13.5]] }) {
		const X = value => 14 + value * 312 / 14, wide = 312 / 15;
		return svg(340, 118, `The pH scale, at ${say(at)}`, COLOURS.map((colour, i) => `<rect x="${(14 + i * wide).toFixed(1)}" y="38" width="${(wide + 0.5).toFixed(1)}" height="22" fill="${colour}"/>`).join('') + [0, 7, 14].map(value => text(X(value), 76, value, 'small')).join('') + path([[X(at), 36], [X(at) - 8, 22], [X(at) + 8, 22]], 'fill-text', true) + text(clamp(X(at), 24, 316), 16, `pH ${say(at)}`, 'strong') + marks.map(([name, value], i) => text(clamp(X(value), 34, 306), 92 + i % 2 * 16, name, 'small')).join(''));
	}

	function chain({ carbons }) {
		const step = Math.min(34, 290 / Math.max(1, carbons)), from = 170 - (carbons - 1) * step / 2, at = i => [from + i * step, 62 + (i % 2 ? -9 : 9)], size = Math.min(12, step * 0.36);
		return svg(340, 124, `A chain of ${carbons} carbon${carbons === 1 ? '' : 's'}, with ${2 * carbons + 2} hydrogens`, Array.from({ length: carbons }, (_, i) => { const [x, y] = at(i), out = i % 2 ? -1 : 1, ends = [[x - size * 0.6, y + out * 27], [x + size * 0.6, y + out * 27], ...(i === 0 ? [[x - 24, y - out * 7]] : []), ...(i === carbons - 1 ? [[x + 24, y - out * 7]] : [])]; return (i ? line(...at(i - 1), x, y, 'series look-text') : '') + ends.map(([a, b]) => line(x, y, a, b, 'grid') + dot(a, b, 'outline fill-faint', size * 0.55)).join(''); }).join('') + Array.from({ length: carbons }, (_, i) => dot(...at(i), 'outline nucleus', size)).join(''));
	}

	return { ...figures, atom, table, shared, counted, hill, scale, chain, ATOMS };
})();
