// The fossils, drawn: Shapes.draw(id, x, y, size). Each is made in a box about 100 across, around 0, 0. Nothing here
// touches the page. To add one, give it the id it has in record.js.
const Shapes = (function () {
	const { path, dot, line } = Draw, TAU = Math.PI * 2, f = Draw.fixed;
	const range = (from, to, step) => Array.from({ length: Math.floor((to - from) / step + 1e-9) + 1 }, (_, i) => from + i * step);
	const oval = (x, y, wide, tall, name = 'shell', turn = 0) => `<ellipse cx="${f(x)}" cy="${f(y)}" rx="${f(wide)}" ry="${f(tall)}" class="${name}"${turn ? ` transform="rotate(${turn} ${f(x)} ${f(y)})"` : ''}/>`;
	const raw = (d, name = 'shell') => `<path d="${d}" class="${name}"/>`;
	const spiral = (turns, start, end, squash = 1) => at => { const turn = at * turns * TAU, size = start * (end / start) ** at; return [size * Math.cos(turn), size * Math.sin(turn) * squash]; };
	const mix = (a, b, share) => [a[0] + (b[0] - a[0]) * share, a[1] + (b[1] - a[1]) * share];

	const SHAPES = {
		trilobite() {
			const wide = y => 34 * Math.sqrt(Math.max(0, 1 - ((y + 8) / 60) ** 2)), ribs = range(-14, 30, 6).map(y => { const w = wide(y + 5) - 1.5; return raw(`M${f(-w)} ${f(y + 5)}Q${f(-w * 0.62)} ${f(y - 4)} -11 ${y}Q0 ${f(y - 3)} 11 ${y}Q${f(w * 0.62)} ${f(y - 4)} ${f(w)} ${f(y + 5)}`, 'crease'); }).join('');
			return raw('M-34 -14Q-34 -48 0 -50Q34 -48 34 -14L42 6L33 -6Q33 22 14 42Q0 52 -14 42Q-33 22 -33 -6L-42 6Z') + raw('M-34 -15Q-20 -20 -11 -18L11 -18Q20 -20 34 -15', 'crease-bold') + raw('M-11 -18Q-14 -42 0 -43Q14 -42 11 -18L8 34Q0 42 -8 34Z', 'shell-dark') + ribs + raw('M-19 34Q0 24 19 34', 'crease-bold') + oval(-21, -29, 5, 7, 'hole') + oval(21, -29, 5, 7, 'hole');
		},
		ammonite() {
			const out = spiral(3, 5, 48), way = range(0, 1, 0.008).map(out), inside = at => out(Math.max(0, at - 1 / 3)), ribs = range(0.36, 0.99, 0.022).map(at => { const a = out(at), b = inside(at), m = mix(a, b, 0.5), next = out(Math.min(1, at + 0.012)), k = mix(next, inside(at + 0.012), 0.5); return raw(`M${f(a[0])} ${f(a[1])}Q${f(k[0])} ${f(k[1])} ${f(b[0])} ${f(b[1])}`, 'crease'); }).join('');
			const shell = path([...way, ...range(0, 1 / 3, 0.02).map(share => out(1 - share)).reverse().slice(0, 0), inside(1)], 'shell', true);
			return dot(0, 0, 'nothing', 0) + path(range(0, 1, 0.01).map(share => out(2 / 3 + share / 3)), 'shell', true) + shell + ribs + path(way, 'crease-bold') + line(...out(1), ...inside(1), 'crease-bold');
		},
		snail() {
			const whorls = [[-34, 9], [-23, 15], [-9, 22], [9, 30]];
			return raw('M0 -50L-6 -40Q-40 6 -34 26Q-26 50 4 46Q38 42 36 14Q34 -4 7 -40Z') + whorls.map(([y, w]) => raw(`M${-w + 3} ${y + 4}Q0 ${y + 13} ${w} ${y - 2}`, 'crease-bold')).join('') + raw('M6 20Q30 14 33 22Q34 40 12 44Q-2 40 6 20Z', 'hole');
		},
		baculite() {
			const frill = x => raw(`M${x} -9l3 2.4l-5 2.4l6 2.4l-6 2.4l6 2.4l-6 2.4l5 2.4`, 'crease');
			return raw('M-50 -9L48 -15L50 13L-50 8Z') + range(-42, 34, 12).map(frill).join('') + raw('M44 -15Q38 0 46 13', 'crease-bold');
		},
		nautiloid: () => raw('M-50 0L44 -19Q52 0 44 19Z') + range(-32, 26, 9).map(x => { const h = (x + 50) * 0.2; return raw(`M${x} ${f(-h)}Q${x + 6} 0 ${x} ${f(h)}`, 'crease'); }).join('') + raw('M30 -16Q38 0 30 16', 'crease-bold') + raw('M-48 0H32', 'crease'),
		belemnite: () => raw('M-50 0Q-34 -11 0 -13H34V13H0Q-34 11 -50 0Z') + raw('M-30 4Q0 8 26 7', 'crease') + dot(44, 0, 'nothing', 0) + oval(34, 0, 7, 13, 'shell-dark') + range(0, 330, 30).map(turn => { const a = turn / 360 * TAU; return line(34, 0, 34 + 6 * Math.cos(a), 12 * Math.sin(a), 'crease'); }).join(''),
		clam: () => raw('M-22 -30Q-10 -42 2 -30Q40 -26 46 6Q42 38 2 40Q-40 38 -44 8Q-42 -20 -22 -30Z') + [0.82, 0.63, 0.45, 0.28].map(k => raw(`M${f(-14 - 30 * k)} ${f(-30 + 38 * k)}Q${f(-14 - 24 * k)} ${f(-30 + 70 * k)} ${f(-14 + 18 * k)} ${f(-30 + 70 * k)}Q${f(-14 + 56 * k)} ${f(-30 + 66 * k)} ${f(-14 + 60 * k)} ${f(-30 + 36 * k)}`, 'crease')).join('') + raw('M-22 -30Q-10 -42 2 -30', 'crease-bold'),
		lampshell: () => raw('M-46 -18Q-20 -26 -9 -30Q0 -44 9 -30Q20 -26 46 -18Q44 20 14 36Q0 28 -14 36Q-44 20 -46 -18Z') + range(-5, 5, 1).map(i => raw(`M${f(i * 1.6)} -26Q${f(i * 5.4)} -6 ${f(i * 7.6)} ${f(33 - Math.abs(i) * 4.2 + (Math.abs(i) < 2 ? -2 : 0))}`, 'crease')).join('') + oval(0, -34, 3, 2.6, 'hole') + raw('M-30 14Q0 24 30 14', 'crease'),
		horncoral: () => raw('M-30 46Q-44 6 -22 -30Q0 -48 34 -34Q40 -20 26 -12Q-4 4 -30 46Z') + range(0.15, 0.85, 0.14).map(k => raw(`M${f(-31 - 7 * k * (1 - k) * 2 + 4 * k * k)} ${f(42 - 66 * k)}Q${f(-26 + 22 * k)} ${f(42 - 58 * k)} ${f(-25 + 40 * k + 6 * k * k)} ${f(38 - 50 * k)}`, 'crease')).join('') + oval(6, -29, 30, 13, 'shell-dark', -8) + range(0, 345, 15).map(turn => { const a = turn / 360 * TAU; return line(6 + 8 * Math.cos(a), -29 + 3 * Math.sin(a), 6 + 28 * Math.cos(a), -29 + 12 * Math.sin(a) - 4 * Math.cos(a), 'crease'); }).join(''),
		honeycomb() {
			const cells = []; for (let r = -3; r <= 3; r++) for (let c = -3; c <= 3; c++) { const x = c * 15 + (r % 2 ? 7.5 : 0), y = r * 13; if (Math.hypot(x, y) < 44) cells.push(path(range(0, 5, 1).map(i => [x + 8.4 * Math.sin(i * TAU / 6), y + 8.4 * Math.cos(i * TAU / 6)]), 'shell', true) + dot(x, y, 'shell-dark', 3.6)); }
			return cells.join('');
		},
		sealily() {
			const disc = (x, y, size) => dot(x, y, 'shell', size) + range(0, 336, 24).map(turn => { const a = turn / 360 * TAU; return line(x + size * 0.62 * Math.cos(a), y + size * 0.62 * Math.sin(a), x + size * 0.94 * Math.cos(a), y + size * 0.94 * Math.sin(a), 'crease'); }).join('') + dot(x, y, 'hole', size * 0.2);
			const star = path(range(0, 9, 1).map(i => [26 + (i % 2 ? 8 : 17) * Math.sin(i * TAU / 10), 26 - (i % 2 ? 8 : 17) * Math.cos(i * TAU / 10)]), 'shell', true) + dot(26, 26, 'hole', 2.6);
			return range(0, 8, 1).map(i => `<rect x="${f(-40 + (i % 2) * 1.6)}" y="${f(-46 + i * 8)}" width="${f(24 - (i % 2) * 3.2)}" height="8" rx="2.5" class="shell"/>`).join('') + disc(20, -22, 22) + star + disc(-24, 38, 10);
		},
		urchin: () => dot(0, 0, 'shell', 44) + range(0, 4, 1).map(i => { const a = i * TAU / 5, at = (r, side) => [r * Math.sin(a + side), -r * Math.cos(a + side)]; return raw(`M0 0Q${f(at(24, 0.42)[0])} ${f(at(24, 0.42)[1])} ${f(at(38, 0.12)[0])} ${f(at(38, 0.12)[1])}L${f(at(38, -0.12)[0])} ${f(at(38, -0.12)[1])}Q${f(at(24, -0.42)[0])} ${f(at(24, -0.42)[1])} 0 0Z`, 'shell-dark') + [12, 19, 26, 33].map(r => dot(...at(r, 0.2 - r * 0.0025), 'hole', 1.4) + dot(...at(r, -0.2 + r * 0.0025), 'hole', 1.4)).join(''); }).join('') + dot(0, 0, 'hole', 3),
		graptolite: () => raw(`M-46 30L44 -34L46 -30${range(0, 13, 1).map(i => `l-3 7l-3.8 -2.4`).join('')}L-44 34Z`, 'hole') + raw(`M-40 -8L8 -40L10 -37${range(0, 6, 1).map(() => 'l-2.8 6.2l-3.8 -2').join('')}L-38 -5Z`, 'hole'),
		conodont: () => raw('M-46 18Q-30 34 44 24Q46 16 40 12L35 14L32 4L27 14L23 2L18 13L13 -2L8 12L2 -6L-3 12L-8 -8L-14 11L-24 -36Q-34 -20 -34 8Z') + raw('M-34 18Q0 28 36 19', 'crease'),
		foram: () => range(0, 11, 1).map(i => { const a = i * 0.95, far = 4 + i * 2.7, size = 5 + i * 1.55; return dot(far * Math.cos(a), far * Math.sin(a), 'shell', size); }).join('') + dot(0, 0, 'shell-dark', 4),
		shark: () => raw('M0 -46Q14 -14 22 14L-22 14Q-14 -14 0 -46Z') + raw('M-34 34Q-36 14 -22 12Q0 20 22 12Q36 14 34 34Q22 40 14 28Q0 22 -14 28Q-22 40 -34 34Z', 'shell-dark') + raw('M0 -36Q3 -12 2 8M-8 -8Q-11 2 -13 10M9 -8Q12 2 14 10', 'crease'),
		fern: () => raw('M-10 48Q-2 0 8 -48', 'crease-bold') + range(0, 8, 1).flatMap(i => [-1, 1].map(side => { const y = 38 - i * 10, x = -8 + i * 1.75, long = 34 - i * 3; return raw(`M${f(x)} ${y}Q${f(x + side * long * 0.5)} ${f(y - 12)} ${f(x + side * long)} ${f(y - 9)}Q${f(x + side * long * 0.55)} ${f(y + 1)} ${f(x)} ${y}Z`, 'shell-dark'); })).join(''),
		mat: () => raw('M-50 40V4Q-34 -26 -18 -2Q0 -44 20 -4Q34 -26 50 2V40Z') + range(1, 6, 1).map(i => { const y = i * 6; return raw(`M-50 ${4 + y}Q-34 ${-26 + y * 1.12} -18 ${-2 + y}Q0 ${-44 + y * 1.25} 20 ${-4 + y}Q34 ${-26 + y * 1.12} 50 ${2 + y}`, 'crease'); }).join(''),
		sunflower() {
			const arms = 18, rings = 9, at = (ring, arm) => { const size = 5 * 1.29 ** ring, turn = (arm + ring * 0.5) / arms * TAU; return [size * Math.cos(turn), size * Math.sin(turn)]; }, cells = [];
			for (let ring = 0; ring < rings - 1; ring++) for (let arm = 0; arm < arms; arm++) cells.push(path([at(ring, arm), at(ring + 1, arm), at(ring + 2, arm - 1), at(ring + 1, arm - 1)], (ring + arm) % 2 ? 'shell' : 'shell-dark', true));
			return cells.join('') + dot(0, 0, 'shell', 5);
		},
		mammoth: () => raw('M-46 -8Q-40 -26 0 -28Q42 -26 46 -8L42 28Q30 40 20 26Q8 42 -4 28Q-16 42 -28 27Q-40 38 -44 22Z') + range(-34, 34, 9.7).map(x => oval(x, -14, 3.2, 10, 'shell-dark')).join('') + range(-30, 32, 10).map(x => raw(`M${f(x)} 4V22`, 'crease')).join(''),
	};
	const draw = (id, x, y, size = 1) => `<g transform="translate(${f(x)} ${f(y)}) scale(${size})">${SHAPES[id]()}</g>`;
	return { SHAPES, draw };
})();
