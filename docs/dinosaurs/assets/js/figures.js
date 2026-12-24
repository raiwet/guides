// The drawings. Each takes what's drawn and gives back SVG. The dinosaurs themselves are in outlines.js, the time chart in
// time.js, and graph, bars and so on are in learn-parts.js. Nothing here touches the page.
//   dino    { id, named, alone }        one dinosaur, to scale with a person. alone leaves the person out
//   beside  { ids }                     two or three, all to the same scale, one above another
//   hips    { kind }                    lizard or bird          stance { kind }    upright, sprawl or half
//   track   { kind }                    three, blunt or round   trackway { foot, stride, gait }
//   tree    { picked }                  the family tree         teeth { kind }     knife, grind, peg or crush
const Figures = (function () {
	const { svg, rect, text, line, dot, path, arrow, say } = Draw, { find } = Dinosaurs, TALL = 1.7;
	const metres = value => `${say(value, 3)} m`;
	function dino({ id, named = true, alone }) {
		const one = find(id), high = Outlines.high(one.shape), tail = one.shape === 'sprinter' || one.shape === 'armoured' || one.shape === 'plated' ? 1.09 : 1.03, scale = Math.min(270 / (one.long * tail), 150 / Math.max(one.long * high, alone ? 0 : TALL)), long = one.long * scale, top = Math.max(high * long, alone ? 0 : TALL * scale), y = top + 12, x = 334 - long / 2;
		return svg(340, y + (named ? 34 : 8), named ? `${one.name}, ${metres(one.long)} long, beside a person` : 'A dinosaur to name', line(4, y, 336, y, 'ground') + Outlines.draw(one.shape, x, y, long) + (alone ? '' : Outlines.person(Math.max(12, x - long * (tail - 0.5) - TALL * scale * 0.25 - 12), y, TALL * scale)) + (named ? text(170, y + 24, `${one.name}, ${metres(one.long)}`, 'strong') : ''));
	}
	function beside({ ids }) {
		const all = ids.map(find), most = Math.max(...all.map(({ long }) => long)), scale = 280 / (most * 1.06); let y = 6; const LOOKS = ['dino', 'dino-2', 'dino'];
		const made = all.map(({ name, shape, long }, i) => { const tall = Math.max(Outlines.high(shape) * long, TALL) * scale; y += tall + 6; const at = y; y += 26; return line(4, at, 336, at, 'ground') + Outlines.draw(shape, 334 - long * scale / 2 - 4, at, long * scale, LOOKS[i]) + Outlines.person(16, at, TALL * scale) + text(336, at + 17, `${name}, ${metres(long)}`, 'bar-name at-end'); }).join('');
		return svg(340, y, `${all.map(({ name, long }) => `${name}, ${metres(long)}`).join(', ')}, all to the same scale, with a person`, made);
	}
	const bone = (points, name = 'bone-pale') => `<path d="${Outlines.smooth(points)}" class="${name}"/>`;
	function hips({ kind }) {
		const isBird = kind === 'bird', pubis = isBird ? [[178, 92], [170, 86], [160, 96], [128, 136], [96, 162], [102, 170], [140, 146], [172, 110]] : [[176, 84], [190, 92], [206, 122], [226, 156], [246, 160], [240, 168], [218, 166], [196, 134], [176, 104]];
		return svg(340, 196, isBird ? 'A bird-hipped dinosaur’s hip: the pubis points back' : 'A lizard-hipped dinosaur’s hip: the pubis points forward', bone([[80, 52], [120, 26], [180, 20], [236, 34], [258, 56], [232, 70], [196, 74], [186, 92], [150, 92], [138, 74], [104, 70]]) + bone([[156, 84], [146, 86], [122, 116], [84, 148], [76, 160], [88, 162], [130, 130], [162, 100]], 'bone-dark') + bone(pubis, 'pubis') + (isBird ? bone([[180, 88], [196, 84], [232, 92], [252, 96], [230, 102], [186, 102]], 'pubis') : '') + dot(166, 88, 'bone-hole', 11)
			+ text(168, 50, 'ilium', 'on-pale') + text(isBird ? 60 : 66, 146, 'ischium', 'at-end') + text(isBird ? 128 : 252, isBird ? 186 : 156, 'pubis', isBird ? 'strong' : 'strong at-start') + text(330, 16, 'front →', 'small at-end'));
	}
	function stance({ kind }) {
		const body = `<ellipse cx="170" cy="58" rx="46" ry="30" class="dino"/>`, leg = { upright: [[138, 72], [136, 104], [138, 146]], half: [[132, 68], [106, 96], [112, 146]], sprawl: [[130, 68], [78, 72], [76, 146]] }[kind], thick = (points, name) => `<path d="M${points.map(point => point.join(' ')).join('L')}" class="${name}" style="stroke-width:13;stroke-linejoin:round;stroke-linecap:round"/>`;
		return svg(340, 158, { upright: 'Legs straight under the body', half: 'Legs partly out to the side', sprawl: 'Legs out to the side' }[kind], line(4, 152, 336, 152, 'ground') + thick(leg, 'series look-main') + thick(leg.map(([x, y]) => [340 - x, y]), 'series look-main') + body);
	}
	const PRINTS = {
		three: [[[-3, 20], [-14, -4], [-24, -20], [-26, -27, 1], [-14, -17], [-5, -8], [-4, -26], [0, -40, 1], [4, -26], [5, -8], [14, -17], [26, -27, 1], [24, -20], [14, -4], [3, 20]]],
		blunt: [[[0, 24], [-14, 18], [-15, 6], [-27, -4], [-29, -18], [-18, -20], [-9, -9], [-10, -28], [0, -37], [10, -28], [9, -9], [18, -20], [29, -18], [27, -4], [15, 6], [14, 18]]],
		round: [[[0, 32], [-23, 25], [-27, 2], [-18, -16], [0, -21], [18, -16], [27, 2], [23, 25]], [[-22, -28], [-15, -42], [0, -46], [15, -42], [22, -28], [12, -33], [0, -35], [-12, -33]]],
	};
	const print = (kind, x, y, size, turn = 0) => `<g transform="translate(${Draw.fixed(x)} ${Draw.fixed(y)}) rotate(${turn}) scale(${size})">${PRINTS[kind].map(points => `<path d="${Outlines.smooth(points)}" class="track"/>`).join('')}</g>`;
	const track = ({ kind }) => svg(340, 150, 'A footprint', print(kind, 170, 78, 1.45));
	// Walking to the right. The stride is from one foot to the same foot again
	function trackway({ foot, stride, gait = '' }) {
		const scale = 296 / (stride * 1.5 + foot), X = at => 22 + at * scale, wide = Math.max(10, 30 - stride * 2), size = foot * scale / 64, spots = [0, 0.5, 1, 1.5].map((part, i) => [part * stride + foot / 2, i % 2 ? 78 + wide : 78 - wide]);
		return svg(340, 156, `Footprints ${say(foot)} m long, with a stride of ${say(stride)} m`, spots.map(([at, y], i) => print('three', X(at), y, size, 90 + (i % 2 ? 4 : -4))).join('') + line(X(foot / 2), 22, X(foot / 2 + stride), 22, 'series look-second') + line(X(foot / 2), 16, X(foot / 2), 28, 'series look-second') + line(X(foot / 2 + stride), 16, X(foot / 2 + stride), 28, 'series look-second') + text(X(foot / 2 + stride / 2), 14, `stride ${say(stride)} m`, 'strong') + (gait ? text(170, 150, gait, 'strong') : ''));
	}
	function tree({ picked = '' }) {
		const box = (id, x, y, wide, words, small = '') => rect(x, y, wide, small ? 40 : 28, id === picked ? 'fill-none outline-picked' : 'fill-soft', 8) + text(x + wide / 2, y + 19, words, 'strong') + (small ? text(x + wide / 2, y + 33, small, 'small') : ''), join = (x1, y1, x2, y2) => path([[x1, y1], [x1, (y1 + y2) / 2], [x2, (y1 + y2) / 2], [x2, y2]], 'series look-faint');
		return svg(340, 262, 'The dinosaurs’ family tree: lizard-hipped, with meat-eaters, birds and long-necks; and bird-hipped, with armoured, duckbilled and horned ones', join(170, 30, 86, 56) + join(170, 30, 254, 56) + join(86, 96, 44, 122) + join(86, 96, 130, 122) + join(254, 96, 254, 122) + line(254, 150, 254, 222, 'series look-faint') + join(44, 162, 44, 188)
			+ box('all', 110, 2, 120, 'Dinosaurs') + box('lizard', 12, 56, 148, 'Lizard-hipped', 'saurischians') + box('bird', 180, 56, 148, 'Bird-hipped', 'ornithischians') + box('theropod', 2, 122, 84, 'Theropods', 'T. rex') + box('sauropod', 92, 122, 84, 'Sauropods', 'long-necks') + box('birds', 2, 188, 84, 'Birds', 'still here') + box('armour', 184, 122, 140, 'Armoured, plated') + box('ornithopod', 184, 162, 140, 'Duckbills and kin') + box('horned', 184, 202, 140, 'Horned, domed') + text(4, 254, 'The bird-hipped ones aren’t the ancestors of birds.', 'small at-start'));
	}
	function teeth({ kind }) {
		const tooth = (d, x, name = 'bone-pale') => `<path transform="translate(${x} 0)" d="${d}" class="${name}"/>`, saw = Array.from({ length: 12 }, (_, i) => `l${i % 2 ? -4 : 1.2} ${i % 2 ? 1 : 7.5}`).join('');
		const made = { knife: [90, 170, 250].map(x => tooth('M-14 26Q-12 90 16 128Q20 80 16 26Z', x) + `<path transform="translate(${x + 15} 34)" d="M2 0${Array.from({ length: 11 }, (_, i) => `l${i % 2 ? 2 : -3} 4`).join('')}" class="crease"/>`).join(''), crush: [100, 170, 240].map(x => tooth('M-22 20Q-24 84 0 132Q24 84 22 20Z', x) + `<path transform="translate(${x} 0)" d="M-8 40Q-9 80 -1 116M8 40Q9 76 5 104" class="crease"/>`).join(''), grind: [0, 1, 2].map(row => Array.from({ length: 9 }, (_, i) => tooth(`M0 ${26 + row * 34}l11 14l-11 22l-11 -22Z`, 74 + i * 24 + (row % 2) * 12, row === 0 ? 'bone-dark' : 'bone-pale')).join('')).join(''), peg: Array.from({ length: 8 }, (_, i) => tooth('M-6 24L-5 118Q0 130 5 118L6 24Z', 82 + i * 25)).join('') };
		return svg(340, 144, { knife: 'Curved blades with a saw edge', crush: 'Thick, rounded spikes', grind: 'Rows of small teeth packed into one grinding surface', peg: 'A row of thin pegs' }[kind], made[kind]);
	}
	return { ...Draw.figures, ...Time.figures, dino, beside, hips, stance, track, trackway, tree, teeth };
})();
