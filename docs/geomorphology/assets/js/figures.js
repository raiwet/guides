// The drawings, as SVG. Nothing here touches the page. Colours are classes: learn-parts.css, and style.css for land.
//   graph, bars, ladder   from the shared Draw
//   ramp       a slope, with its angle
//   slide      the ways ground comes down
//   network    a stream and what feeds it, seen from above
//   pattern    how streams are laid out
//   channel    a river from above, and cut across
//   dune       dunes from above, with the wind
//   coast      shores from above
//   ice        what ice and meltwater leave
//   bench      hard and soft beds, at a dip
//   contours   a contour map, with the ground cut open under it
//   shade      a hill lit from one side
//   karst      limestone being dissolved
//   soil       a soil, cut down through its layers
//   hill       the parts of a slope, or how water and soil move on it
//   terraces   a valley cut in steps
//   volcano    kinds of volcano, from the side
//   fault      ground offset by a fault
//   frost      patterns in frozen ground, from above
//   marsh      a salt marsh, cut across, with the tide
//   sampled    ground as a computer sees it, in squares of some size
const Figures = (function () {
	const { clamp, path, line, text, rect, dot, svg, arrow, say, figures } = Draw;
	const curve = (points, name, closed) => { let d = `M${points[0].map(value => value.toFixed(1)).join(' ')}`; for (let i = 0; i < points.length - 1; i++) { const at = j => points[clamp(j, 0, points.length - 1)], [a, b, c, e] = [at(i - 1), at(i), at(i + 1), at(i + 2)]; d += `C${[b[0] + (c[0] - a[0]) / 6, b[1] + (c[1] - a[1]) / 6, c[0] - (e[0] - b[0]) / 6, c[1] - (e[1] - b[1]) / 6, c[0], c[1]].map(value => value.toFixed(1)).join(' ')}`; } return `<path d="${d}${closed ? 'Z' : ''}" class="${name}"/>`; };
	const stones = (list, name = 'stone') => list.map(([x, y, r]) => path(Array.from({ length: 7 }, (_, i) => { const angle = i / 7 * Math.PI * 2 + x, far = r * (0.82 + 0.18 * Math.sin(i * 3 + y)); return [x + far * Math.cos(angle), y + far * Math.sin(angle)]; }), name, true)).join('');

	function ramp({ angle }) {
		const long = Math.min(250, 160 / Math.max(0.01, Land.sin(angle))), x = 40 + long * Land.cos(angle), y = 184 - long * Land.sin(angle), rise = Land.percent(angle);
		return svg(340, 206, `A slope of ${say(angle)} degrees`, path([[40, 184], [x, y], [x, 184]], 'land', true) + line(40, 184, 330, 184, 'series look-faint') + line(40, 184, x, y, 'series look-main') + text(36, 180, `${say(angle)}°`, 'strong at-end') + text(330, 202, angle < 89 ? `${say(rise)} m up for every 100 m along` : 'straight up', 'at-end'));
	}

	function slide({ kind, names = true }) {
		const word = (...given) => names ? text(...given) : '', hill = [[0, 40], [110, 40], [230, 160], [340, 164], [340, 200], [0, 200]], parts = {
			fall: () => path([[0, 30], [120, 30], [126, 60], [120, 96], [132, 140], [230, 176], [340, 178], [340, 200], [0, 200]], 'rock', true) + stones([[146, 128, 8], [160, 142, 9], [178, 152, 10], [196, 164, 10], [216, 168, 12], [240, 170, 9], [150, 82, 9], [142, 58, 7]]) + arrow(162, 66, 172, 112, 'ink-dark') + word(236, 90, 'drops free, then rolls'),
			slide: () => path([[0, 40], [96, 40], [250, 150], [340, 164], [340, 200], [0, 200]], 'rock', true) + path([[150, 58], [230, 115], [256, 134], [286, 158], [262, 162], [226, 134], [140, 72]], 'soil', true) + line(96, 40, 250, 150, 'break') + arrow(206, 72, 256, 108, 'ink-dark') + word(262, 72, 'on a flat surface'),
			slump: () => path(hill, 'land', true) + `<path d="M112 42Q118 128 226 158L230 160L176 106Z" class="soil"/><path d="M108 40Q114 132 232 162" class="break"/>` + path([[112, 62], [150, 74], [186, 124], [212, 146], [244, 152], [262, 164], [226, 162], [160, 132], [122, 92]], 'soil', true) + arrow(150, 100, 196, 142, 'ink-dark') + word(214, 60, 'a curved break,') + word(214, 76, 'and a tipped top'),
			flow: () => path(hill, 'land', true) + `<path d="M104 40Q134 52 150 84Q180 126 226 152Q290 156 320 166L230 163Q170 130 140 94Q122 62 104 40Z" class="soil"/>` + arrow(170, 92, 214, 132, 'ink-dark') + word(244, 82, 'runs like wet concrete'),
			creep: () => path(hill, 'land', true) + [[134, 60, 8], [164, 90, 10], [196, 122, 9]].map(([x, y, lean]) => line(x, y + 4, x + lean, y - 26, 'series ink-dark')).join('') + `<path d="M60 40Q58 24 62 6M176 104Q196 100 196 62" class="trunk"/>` + arrow(210, 104, 226, 120, 'ink-dark') + word(272, 58, 'posts lean, trunks bend'),
		}[kind];
		return svg(340, 202, { fall: 'Rock falling off a cliff', slide: 'A slab sliding down a flat surface', slump: 'A block slumping along a curved break', flow: 'Mud flowing down a hill', creep: 'Soil creeping down a hill' }[kind], parts());
	}

	// lines: [{ from, to, order }]. mark: true writes a question mark on the last one
	function network({ lines, names = true }) {
		return svg(340, 220, 'Streams joining, seen from above', rect(0, 0, 340, 220, 'land', 8) + lines.map(({ from, to, order }) => `<path d="M${from.map(value => value.toFixed(1)).join(' ')}L${to.map(value => value.toFixed(1)).join(' ')}" class="stream" stroke-width="${(1 + order * 1.5).toFixed(1)}"/>`).join('') + (names ? lines.map(({ from, to, order }) => text((from[0] + to[0]) / 2 + 9, (from[1] + to[1]) / 2 + 4, String(order), 'on-pale')).join('') : '') + (names ? '' : text(lines[0].to[0] + 18, 208, '?', 'on-pale big')));
	}

	const PATTERNS = {
		dendritic: [[[170, 220], [170, 150], [130, 100], [90, 60], [70, 20]], [[170, 150], [215, 100], [230, 50], [260, 14]], [[130, 100], [150, 60], [140, 14]], [[90, 60], [46, 50], [20, 20]], [[215, 100], [270, 90], [316, 60]], [[230, 50], [200, 14]], [[170, 180], [110, 150], [50, 130], [16, 100]], [[170, 170], [240, 146], [310, 130]], [[110, 150], [80, 186]]],
		trellis: [[[150, 220], [150, 0]], [[150, 40], [14, 40]], [[150, 40], [326, 40]], [[150, 100], [14, 100]], [[150, 100], [326, 100]], [[150, 162], [14, 162]], [[150, 162], [326, 162]], ...[50, 90, 210, 270].flatMap(x => [[[x, 40], [x, 18]], [[x, 40], [x, 60]], [[x + 14, 100], [x + 14, 78]], [[x, 162], [x, 184]]])],
		radial: Array.from({ length: 9 }, (_, i) => { const angle = i / 9 * Math.PI * 2 + 0.2; return [[170 + 24 * Math.cos(angle), 110 + 20 * Math.sin(angle)], [170 + 70 * Math.cos(angle + 0.12), 110 + 52 * Math.sin(angle + 0.12)], [170 + 150 * Math.cos(angle), 110 + 104 * Math.sin(angle)]]; }),
		parallel: Array.from({ length: 6 }, (_, i) => [[20 + i * 44, 0], [46 + i * 44, 80], [70 + i * 44, 150], [96 + i * 44, 220]]),
		rectangular: [[[180, 220], [180, 160], [110, 160], [110, 90], [200, 90], [200, 30], [260, 30], [260, 0]], [[110, 160], [40, 160], [40, 110], [14, 110]], [[110, 90], [60, 90], [60, 20]], [[200, 90], [290, 90], [290, 60], [330, 60]], [[180, 190], [250, 190], [250, 140], [320, 140]], [[200, 30], [130, 30], [130, 0]]],
		deranged: [[[20, 40], [60, 60]], [[90, 80], [120, 60], [150, 70]], [[190, 40], [240, 30]], [[70, 150], [120, 170]], [[200, 120], [180, 150], [220, 180]], [[270, 90], [300, 130]], [[280, 170], [326, 190]]],
	};
	function pattern({ kind }) {
		const lakes = kind === 'deranged' ? [[74, 66, 16, 11], [170, 66, 22, 13], [262, 40, 24, 15], [52, 142, 20, 12], [142, 176, 24, 13], [206, 106, 18, 14], [264, 160, 18, 13], [230, 196, 16, 9], [104, 118, 10, 7], [300, 74, 12, 9]].map(([x, y, a, b]) => `<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" class="water"/>`).join('') : '';
		return svg(340, 220, `Streams in a ${kind} pattern`, rect(0, 0, 340, 220, 'land', 8) + (kind === 'radial' ? dot(170, 110, 'rock', 18) + text(170, 114, 'peak', 'on-pale small') : '') + (kind === 'trellis' ? [12, 70, 132, 192].map(y => rect(0, y - 6, 340, 9, 'rock')).join('') : '') + PATTERNS[kind].map((points, i) => ['rectangular', 'trellis'].includes(kind) ? `<path d="M${points.map(point => point.join(' ')).join('L')}" class="stream" stroke-width="${i ? 2.6 : 4.5}"/>` : curve(points, `stream ${i && kind !== 'parallel' && kind !== 'radial' ? 'stream-small' : 'stream-big'}`)).join('') + lakes);
	}

	function channel({ kind }) {
		const banks = 118, top = {
			meandering: () => curve([[-10, 60], [30, 26], [76, 30], [100, 70], [134, 96], [180, 90], [200, 50], [236, 22], [284, 34], [300, 72], [350, 92]], 'river-wide') + [[64, 58], [168, 62], [262, 58]].map(([x, y]) => `<ellipse cx="${x}" cy="${y}" rx="17" ry="11" class="sand"/>`).join('') + `<path d="M116 28Q140 8 160 24" class="river-old"/>` + text(64, 62, 'sand', 'on-pale small') + text(262, 62, 'sand', 'on-pale small') + text(140, 40, 'old loop', 'on-pale small'),
			braided: () => rect(0, 18, 340, 84, 'gravel') + [[[0, 60], [60, 36], [130, 58], [200, 34], [270, 60], [340, 44]], [[0, 60], [70, 80], [140, 60], [210, 84], [280, 62], [340, 78]], [[60, 38], [110, 82], [170, 92], [230, 72], [340, 96]], [[130, 58], [180, 28], [250, 26], [340, 30]]].map(points => curve(points, 'stream stream-big')).join('') + text(276, 88, 'gravel bars', 'on-pale small'),
			straight: () => curve([[-10, 62], [80, 56], [170, 62], [260, 56], [350, 62]], 'river-wide'),
			delta: () => rect(0, 0, 340, 112, 'land') + path([[190, 0], [340, 0], [340, 112], [190, 112], [250, 90], [282, 58], [250, 22]], 'water', true) + [[[0, 58], [90, 58], [190, 30], [262, 30]], [[90, 58], [180, 58], [282, 58]], [[90, 58], [170, 84], [250, 88]], [[180, 58], [230, 74], [270, 74]], [[190, 30], [230, 42], [276, 44]]].map(points => curve(points, 'stream stream-big')).join(''),
		}[kind], cut = {
			meandering: `<path d="M88 147H250V194H88Z" class="water"/><path d="M0 142L90 142C104 142 104 190 122 192C160 194 196 176 240 142L340 142V208H0Z" class="land"/>` + text(48, 160, 'cut bank', 'on-pale small') + text(262, 172, 'point bar', 'on-pale small') + text(140, 170, 'deep', 'on-pale small'),
			braided: `<path d="M40 157H276V170H40Z" class="water"/><path d="M0 146L40 146C54 166 74 166 84 158L110 150L128 164L156 166L176 152L206 148L222 162L250 164L276 146L340 146V208H0Z" class="gravel"/>` + text(170, 192, 'wide and shallow', 'on-pale small'),
			straight: `<path d="M0 142L110 142L128 184L212 184L230 142L340 142V208H0Z" class="land"/><path d="M114 152L128 184L212 184L226 152Z" class="water"/>` + text(170, 174, 'even', 'on-pale small'),
			delta: `<path d="M170 150H340V206H170Z" class="water"/><path d="M0 146L170 146L250 196L340 204V208H0Z" class="sand"/><path d="M60 146L140 196M100 146L186 200M140 146L226 200" class="bedline"/>` + text(70, 200, 'sand, building out', 'on-pale small'),
		}[kind];
		return svg(340, 210, `A ${kind} river, from above and cut across`, (['meandering', 'straight'].includes(kind) ? rect(0, 0, 340, 112, 'land') : '') + top() + text(6, 12, 'From above', 'on-pale small at-start') + text(6, banks + 16, 'Cut across', 'small at-start') + cut);
	}

	// wind: which way it blows, 1 to the right, -1 to the left
	function dune({ kind, wind = 1, names = true }) {
		const flip = wind < 0 ? 'transform="translate(340 0) scale(-1 1)"' : '', shapes = {
			barchan: () => [[60, 40, 1], [190, 76, 1.35], [80, 130, 0.9]].map(([x, y, size]) => `<g transform="translate(${x} ${y}) scale(${size})"><path d="M0 0C-4 -26 20 -40 62 -38C36 -28 30 -14 30 0C30 14 36 28 62 38C20 40 -4 26 0 0Z" class="dune"/><path d="M62 -38C36 -28 30 -14 30 0C30 14 36 28 62 38" class="crest"/></g>`).join(''),
			parabolic: () => [[210, 60, 1.1], [250, 146, 0.8]].map(([x, y, size]) => `<g transform="translate(${x} ${y}) scale(${size})"><path d="M-150 -42C-60 -44 10 -44 34 0C10 44 -60 44 -150 42C-60 30 -20 26 -4 0C-20 -26 -60 -30 -150 -42Z" class="dune"/><path d="M-60 -43C0 -42 22 -28 34 0C22 28 0 42 -60 43" class="crest"/></g>`).join('') + [[60, 60], [90, 72], [100, 50], [130, 62], [150, 74]].map(([x, y]) => text(x, y, '”', 'grass')).join(''),
			transverse: () => [50, 130, 210].map(x => `<path d="M${x} 0C${x + 14} 50 ${x - 10} 100 ${x + 8} 190L${x + 44} 190C${x + 28} 100 ${x + 52} 50 ${x + 38} 0Z" class="dune"/><path d="M${x + 38} 0C${x + 52} 50 ${x + 28} 100 ${x + 44} 190" class="crest"/>`).join(''),
			linear: () => [26, 78, 130].map(y => `<path d="M0 ${y}C80 ${y - 12} 240 ${y + 12} 340 ${y}L340 ${y + 20}C240 ${y + 34} 80 ${y + 10} 0 ${y + 20}Z" class="dune"/><path d="M0 ${y + 10}C80 ${y - 2} 240 ${y + 22} 340 ${y + 10}" class="crest"/>`).join(''),
			star: () => [[110, 70, 1], [240, 116, 1.1]].map(([x, y, size]) => `<g transform="translate(${x} ${y}) scale(${size})"><path d="M0 -62L14 -16L58 -20L22 8L36 54L0 24L-40 50L-22 6L-62 -16L-14 -16Z" class="dune"/><path d="M0 -62L0 0L58 -20M0 0L36 54M0 0L-40 50M0 0L-62 -16" class="crest"/></g>`).join(''),
		}[kind], winds = kind === 'star' ? arrow(20, 170, 50, 150, 'ink-dark') + arrow(320, 170, 296, 150, 'ink-dark') + arrow(170, 6, 170, 32, 'ink-dark') : kind === 'linear' ? arrow(16, 176, 66, 160, 'ink-dark') + arrow(16, 6, 66, 20, 'ink-dark') : wind > 0 ? arrow(12, 176, 74, 176, 'ink-dark') : arrow(328, 176, 266, 176, 'ink-dark');
		return svg(340, 190, `${kind} dunes from above`, rect(0, 0, 340, 190, kind === 'parabolic' ? 'land' : 'sand', 8) + `<g ${flip}>${shapes()}</g>` + (names ? winds + (kind === 'star' ? '' : text(kind === 'linear' ? 96 : wind > 0 ? 96 : 244, kind === 'linear' ? 174 : 180, 'wind', 'on-pale')) : ''));
	}

	function coast({ kind, names = true }) {
		const word = (...given) => names ? text(...given) : '', sea = rect(0, 0, 340, 200, 'water', 8), parts = {
			spit: () => sea + `<path d="M0 0H340V60H200L180 84L0 84Z" class="land"/><path d="M176 84L186 76L300 96C322 100 322 120 300 118L296 112L186 92L0 92V84Z" class="sand"/>` + arrow(40, 160, 78, 112, 'ink-dark') + arrow(110, 160, 148, 112, 'ink-dark') + arrow(60, 104, 140, 104, 'look-second') + word(110, 178, 'waves come in at an angle', 'on-pale') + word(262, 140, 'spit', 'on-pale'),
			barrier: () => sea + `<path d="M0 0H340V50C260 60 200 44 130 56C80 62 40 50 0 56Z" class="land"/><path d="M14 104C80 94 130 108 190 100L192 112C130 120 80 106 14 116ZM214 100C260 96 300 104 330 98L330 110C300 116 260 108 214 112Z" class="sand"/>` + word(170, 82, 'lagoon', 'on-pale') + word(100, 136, 'barrier islands', 'on-pale') + word(170, 176, 'open sea', 'on-pale'),
			cliff: () => rect(0, 0, 340, 200, 'sky') + `<path d="M0 150H340V200H0Z" class="water"/><path d="M196 200L196 156L190 146L214 142L210 24L340 20V200Z" class="rock"/><path d="M96 158L340 158V200H60Z" class="rock"/><path d="M124 158L128 92L146 88L150 158Z" class="rock"/>` + word(137, 80, 'stack', 'strong') + word(276, 60, 'cliff', 'on-pale') + word(176, 182, 'platform', 'on-pale') + word(170, 146, 'notch', 'small'),
			fiord: () => rect(0, 0, 340, 200, 'land', 8) + `<path d="M130 200C140 150 120 120 150 90C176 64 160 40 178 10L196 12C186 44 200 70 178 100C156 126 178 150 176 200Z" class="water"/><path d="M0 172H340V200H0Z" class="water"/>` + word(70, 70, 'steep walls', 'on-pale') + word(262, 110, 'a valley the ice dug,', 'on-pale small') + word(262, 124, 'then the sea filled', 'on-pale small'),
			raised: () => rect(0, 0, 340, 200, 'land', 8) + `<path d="M0 160C100 150 240 168 340 156V200H0Z" class="water"/><path d="M0 146C100 136 240 154 340 142V156C240 168 100 150 0 160Z" class="sand"/><path d="M0 100C100 90 240 108 340 96V106C240 118 100 100 0 110ZM0 54C100 44 240 62 340 50V58C240 70 100 52 0 62Z" class="sand"/>` + word(170, 84, 'old shores, now dry', 'on-pale') + word(170, 186, 'the lake today', 'on-pale'),
		}[kind];
		return svg(340, 200, { spit: 'A spit growing along a coast', barrier: 'Barrier islands with a lagoon behind', cliff: 'A sea cliff with a stack in front of it', fiord: 'A fiord', raised: 'Old beaches above a lake' }[kind], parts());
	}

	// flow: which way the ice went, 1 to the right, -1 to the left. names: whether to say so
	function ice({ kind, flow = 1, names = true }) {
		const flip = flow < 0 ? 'transform="translate(340 0) scale(-1 1)"' : '', word = (x, y, words, look = 'on-pale') => names ? text(flow < 0 ? 340 - x : x, y, words, look) : '', parts = {
			drumlin: () => [`<path d="M40 128C50 84 78 70 110 72C170 76 240 104 306 128Z" class="till"/><path d="M0 128H340V190H0Z" class="rock"/>`, word(84, 60, 'steep end', 'strong') + word(240, 84, 'long tail', 'strong')],
			sheepback: () => [`<path d="M0 190V150C60 146 110 84 176 74C196 72 206 78 210 90L222 92L224 112L238 114L240 136L262 146H340V190Z" class="rock"/><path d="M50 142C90 116 120 94 160 80" class="crest"/>`, word(84, 78, 'smooth', 'strong') + word(268, 100, 'broken', 'strong')],
			esker: () => [`<rect width="340" height="190" rx="8" class="land"/><path d="M10 150C60 120 70 70 130 80C190 90 180 140 240 120C290 100 290 50 334 40" class="ridge"/><path d="M10 150C60 120 70 70 130 80C190 90 180 140 240 120C290 100 290 50 334 40" class="crest"/>`, word(170, 172, 'from above: a winding ridge of gravel')],
			moraine: () => [`<path d="M0 60H130C160 66 176 110 184 150H0Z" class="ice"/><path d="M164 150C174 124 196 92 214 96C234 100 250 134 270 150Z" class="till"/><path d="M0 150H340V190H0Z" class="rock"/>`, word(70, 110, 'ice') + word(220, 84, 'end moraine', 'strong')],
			kettle: () => [`<path d="M72 122H128V140H72Z" class="water"/><path d="M0 90C40 90 60 96 74 120C84 140 116 140 126 120C140 94 200 90 214 96C224 112 250 112 258 96C290 88 320 92 340 90V190H0Z" class="gravel"/>`, word(100, 74, 'a buried block of ice melted here', 'strong')],
			spillway: () => [`<path d="M0 50H70L104 140H236L270 50H340V190H0Z" class="till"/><path d="M160 138C166 146 178 146 184 138Z" class="water"/>`, word(170, 40, 'cut by a flood', 'strong') + word(172, 164, 'a small creek today')],
			lakeplain: () => [`<path d="M0 110H340V190H0Z" class="clay"/><path d="M0 122H340M0 134H340M0 146H340M0 158H340M0 170H340M0 182H340" class="bedline"/>`, word(170, 96, 'dead flat', 'strong') + word(170, 152, 'clay from still water')],
			hummocks: () => [`<path d="M0 100C16 70 34 70 48 100C58 116 70 116 80 96C96 62 118 66 132 100C142 120 156 118 166 98C180 74 196 72 210 102C220 118 236 116 246 92C262 60 282 66 296 98C306 114 324 110 340 90V190H0Z" class="till"/><path d="M54 108H76C70 116 60 116 54 108ZM136 108H160C154 118 142 118 136 108ZM214 108H240C232 118 222 118 214 108Z" class="water"/>`, word(170, 50, 'no pattern at all', 'strong')],
		}[kind]();
		return svg(340, 190, { drumlin: 'A drumlin from the side', sheepback: 'A bump of bedrock, smooth on one side and broken on the other', esker: 'An esker from above', moraine: 'An end moraine in front of the ice', kettle: 'A kettle', spillway: 'A wide valley with a small creek', lakeplain: 'A flat plain of lake clay', hummocks: 'Hummocky moraine' }[kind], `<g ${flip}>${parts[0]}</g>${parts[1]}` + (names && ['drumlin', 'sheepback'].includes(kind) ? arrow(flow > 0 ? 110 : 230, 24, flow > 0 ? 230 : 110, 24, 'look-second') + text(170, 14, 'ice went this way', 'strong') : ''));
	}

	// Beds with one hard one, at a dip in degrees
	function bench({ dip }) {
		const lean = Land.tan(dip);
		if (dip < 4) return svg(340, 200, 'A mesa: a flat hard cap on soft rock', path([[0, 160], [80, 156], [110, 86], [230, 86], [262, 156], [340, 160], [340, 200], [0, 200]], 'soft', true) + path([[104, 62], [236, 62], [234, 86], [106, 86]], 'rock', true) + path([[288, 158], [296, 104], [318, 104], [326, 159]], 'soft', true) + path([[292, 84], [322, 84], [320, 104], [294, 104]], 'rock', true) + text(170, 50, 'mesa', 'strong') + text(306, 74, 'butte', 'strong') + text(170, 79, 'hard', 'on-pale') + text(170, 134, 'soft', 'on-pale'));
		// The crest stands where the hard bed comes up. Its back slopes with the bed, and its front is worn steep
		const crest = [128, 46], run = Math.min(212, 120 / Math.max(0.05, lean)), back = [crest[0] + run, crest[1] + run * lean], deep = y => [crest[0] + (y - crest[1]) / Math.max(0.05, lean), y];
		const face = [[0, 162], [60, 160], [crest[0] - 8, crest[1] + 40], crest], ground = [...face, back, ...(back[0] < 340 ? [[340, back[1] - 2]] : [])], hardBed = [crest, [crest[0] - 6, crest[1] + 22], ...(dip > 70 ? [[crest[0] - 14, 200], deep(200)] : [[crest[0] - 6 + 400, crest[1] + 26 + 400 * lean], [crest[0] + 400, crest[1] + 400 * lean]])];
		const clip = points => points.map(([x, y]) => [clamp(x, 0, 340), clamp(y, 0, 200)]);
		const cutBed = dip > 70 ? hardBed : (() => { const end = Math.min(340, crest[0] + (200 - crest[1]) / lean), low = Math.min(340, crest[0] - 6 + (200 - crest[1] - 26) / lean); return [crest, [crest[0] - 6, crest[1] + 24], [low, crest[1] + 26 + (low - crest[0] + 6) * lean], [end, crest[1] + (end - crest[0]) * lean]]; })();
		return svg(340, 200, `${dip < 35 ? 'A cuesta' : 'A hogback'}: a hard bed dipping ${say(dip)} degrees`, path(clip([...ground, [340, 200], [0, 200]]), 'soft', true) + path(clip(cutBed), 'rock', true) + text(crest[0], 34, dip < 35 ? 'cuesta' : 'hogback', 'strong') + text(40, 186, 'soft', 'on-pale'));
	}

	// ── Ground as a surface: heights in metres at x and y from 0 to 1 ──
	const bump = (x, y, a, b, wide, tall) => Math.exp(-(((x - a) / wide) ** 2) - ((y - b) / tall) ** 2);
	const GROUND = {
		hill: (x, y) => 100 + 95 * bump(x, y, 0.5, 0.5, 0.26, 0.34),
		steep: (x, y) => 100 + 95 / (1 + Math.exp((x - 0.42 - 0.16 * Math.max(0, x - 0.42)) * (x > 0.42 ? 7 : 40))) * (0.9 + 0.1 * Math.cos((y - 0.5) * 3)),
		valley: (x, y) => 105 + 60 * (1 - y) + 150 * Math.abs(x - 0.5) ** 1.25,
		spur: (x, y) => 195 - 70 * y - 150 * Math.abs(x - 0.5) ** 1.25,
		saddle: (x, y) => 100 + 85 * bump(x, y, 0.22, 0.5, 0.2, 0.3) + 85 * bump(x, y, 0.78, 0.5, 0.2, 0.3) + 8,
		hollow: (x, y) => 170 - 65 * bump(x, y, 0.5, 0.5, 0.22, 0.28),
		drumlins: (x, y) => 100 + [[0.22, 0.26], [0.6, 0.2], [0.42, 0.52], [0.82, 0.58], [0.2, 0.8], [0.64, 0.84]].reduce((sum, [a, b]) => sum + 32 * Math.exp(-(((x - a) / (x < a ? 0.05 : 0.17)) ** 2) - ((y - b) / 0.075) ** 2), 0),
		ridge: (x, y) => 100 + 45 * Math.exp(-(((y - 0.5 - 0.16 * Math.sin(x * 9)) / 0.06) ** 2)),
	};
	function levels(ground, step, wide, tall, size = 10) {
		const across = wide / size, down = tall / size, at = (i, j) => ground(i / across, j / down), marks = {};
		for (let i = 0; i < across; i++) for (let j = 0; j < down; j++) {
			const corners = [[i, j], [i + 1, j], [i + 1, j + 1], [i, j + 1]], high = corners.map(corner => at(...corner)), low = Math.ceil((Math.min(...high) + 1e-6) / step), top = Math.floor(Math.max(...high) / step);
			for (let level = low; level <= top; level++) { const value = level * step, cuts = []; for (let side = 0; side < 4; side++) { const next = (side + 1) % 4, [a, b] = [high[side], high[next]]; if ((a < value) !== (b < value)) { const share = (value - a) / (b - a); cuts.push([(corners[side][0] + (corners[next][0] - corners[side][0]) * share) * size, (corners[side][1] + (corners[next][1] - corners[side][1]) * share) * size]); } } for (let k = 0; k + 1 < cuts.length; k += 2) (marks[value] ??= []).push(`M${cuts[k].map(v => v.toFixed(1)).join(' ')}L${cuts[k + 1].map(v => v.toFixed(1)).join(' ')}`); }
		}
		return marks;
	}
	function contours({ kind, step = 10, cut = true }) {
		const ground = GROUND[kind], marks = levels(ground, step, 340, 170, 10), down = kind === 'valley' || kind === 'spur' ? 0.35 : 0.5, tops = Array.from({ length: 69 }, (_, i) => [i * 5, 262 - (ground(i / 68, down) - 100) * 0.62]);
		const written = Object.keys(marks).map(Number).filter(value => value % (step * 2) === 0), spot = value => { for (let i = 34; i <= 67; i++) { const a = ground(i / 68, down), b = ground((i + 1) / 68, down); if ((a - value) * (b - value) <= 0 && a !== b) return i * 5; } return null; };
		return svg(340, cut ? 270 : 170, `A contour map of ${{ hill: 'a hill', steep: 'a hill, steep on one side', valley: 'a valley', spur: 'a spur', saddle: 'two hills with a saddle between', hollow: 'a hollow', drumlins: 'drumlins', ridge: 'a winding ridge' }[kind]}`, rect(0, 0, 340, 170, 'land', 6) + Object.entries(marks).map(([value, parts]) => `<path d="${parts.join('')}" class="contour${value % (step * 5) === 0 ? ' contour-main' : ''}"/>`).join('') + (kind === 'valley' ? '<path d="M170 0V170" class="stream" stroke-width="3"/>' : '') + written.map(value => [value, spot(value)]).reduce((kept, one) => one[1] !== null && one[1] < 325 && kept.every(([, x]) => Math.abs(x - one[1]) > 28) ? [...kept, one] : kept, []).map(([value, x]) => text(x, down * 170 + 4, value, 'contour-name')).join('') + (cut ? line(0, down * 170, 340, down * 170, 'marker') + path([[0, 268], ...tops, [340, 268]], 'soil', true) + path(tops, 'series look-text') + text(6, 184, 'Cut along the dashed line', 'small at-start') : ''));
	}
	// light: where it comes from, in degrees clockwise from the top of the page
	function shade({ kind, light, high = 40 }) {
		const ground = GROUND[kind], size = 6.8, across = 50, down = 30, sun = [Land.sin(light) * Land.cos(high), -Land.cos(light) * Land.cos(high), Land.sin(high)], cells = [];
		for (let i = 0; i < across; i++) for (let j = 0; j < down; j++) { const x = (i + 0.5) / across, y = (j + 0.5) / down, e = 0.004, a = (ground(x + e, y) - ground(x - e, y)) / (2 * e) / 340 * 1.6, b = (ground(x, y + e) - ground(x, y - e)) / (2 * e) / 204 * 1.6, long = Math.hypot(a, b, 1), lit = clamp((-a * sun[0] - b * sun[1] + sun[2]) / long, 0, 1), grey = Math.round(40 + 205 * lit); cells.push(`<rect x="${(i * size).toFixed(1)}" y="${(j * size).toFixed(1)}" width="7.8" height="7.8" fill="rgb(${grey},${grey},${Math.round(grey * 0.96)})"/>`); }
		return svg(340, 204, `Ground lit from ${say(light)} degrees`, cells.join('') + `<g class="sun">${arrow(170 + 160 * Land.sin(light) * 0.98, 102 - 94 * Land.cos(light), 170 + 118 * Land.sin(light), 102 - 66 * Land.cos(light), 'look-second')}</g>`);
	}

	function karst() {
		return svg(340, 200, 'Limestone with a sinkhole, a cave and a spring', `<path d="M0 60H120C130 60 134 92 146 92C158 92 160 60 172 60H262L300 130H340V200H0Z" class="lime"/><path d="M0 60H120C122 60 124 62 126 66H0ZM166 66C168 62 170 60 172 60H262L266 66Z" class="soil"/><path d="M40 60V104M80 60V120M146 92V126M210 60V124M240 60V116" class="crack"/><path d="M30 124C70 112 90 134 130 128C180 118 230 140 304 134L302 146C240 154 190 140 140 148C100 154 60 142 30 146Z" class="cave"/><path d="M36 143C70 139 100 151 140 145C190 137 240 151 302 142" class="cave-stream"/><path d="M302 142C320 146 330 150 340 152" class="stream" stroke-width="4"/>` + text(146, 52, 'sinkhole', 'strong') + text(166, 172, 'cave, with a stream', 'on-pale') + text(312, 122, 'spring', 'strong'));
	}

	const SOILS = {
		brown: [['A', 12, 'soil-brown', 'brown, thin'], ['B', 26, 'soil-tan', 'blocky'], ['Cca', 26, 'soil-pale', 'lime'], ['C', 40, 'till', 'till']],
		black: [['A', 34, 'soil-black', 'black, thick'], ['B', 26, 'soil-tan', 'blocky'], ['Cca', 24, 'soil-pale', 'lime'], ['C', 30, 'till', 'till']],
		gray: [['LFH', 8, 'soil-black', 'leaves, needles'], ['Ae', 20, 'soil-ash', 'pale, leached'], ['Bt', 40, 'soil-clay', 'clay gathers'], ['C', 46, 'till', 'till']],
		podzol: [['LFH', 10, 'soil-black', 'needles'], ['Ae', 18, 'soil-ash', 'ash-white sand'], ['Bf', 34, 'soil-rust', 'rusty, iron'], ['C', 52, 'sand', 'sand']],
		cold: [['Om', 26, 'soil-black', 'peat'], ['B', 26, 'soil-clay', 'churned'], ['Cz', 62, 'ice', 'frozen all year']],
		salty: [['A', 14, 'soil-brown', 'thin'], ['Bnt', 34, 'soil-clay', 'hard columns'], ['Csa', 26, 'soil-pale', 'salts'], ['C', 40, 'till', 'till']],
		tropic: [['A', 10, 'soil-brown', 'thin'], ['Bo', 62, 'soil-rust', 'red, deep'], ['Cr', 42, 'soil-clay', 'rotted rock']],
	};
	function soil({ kind }) {
		const parts = SOILS[kind]; let y = 22;
		return svg(340, 214, `A soil, from the top down: ${parts.map(([name, , , words]) => `${name}, ${words}`).join('; ')}`, `<path d="M70 22${Array.from({ length: 13 }, (_, i) => `M${78 + i * 9} 22L${76 + i * 9 + (i % 3) * 2} ${11 + i % 4}`).join('')}" class="blade"/>` + parts.map(([name, tall, look, words]) => { const high = tall * 1.6, top = y; y += high; return rect(70, top, 124, high, `${look} soil-edge`) + text(58, top + high / 2 + 4, name, 'strong at-end') + text(206, top + high / 2 + 4, words, 'at-start'); }).join(''));
	}

	function hill({ kind }) {
		const top = 'M0 34C50 30 96 34 130 56C176 88 196 132 250 152C284 162 312 166 340 168', ground = `<path d="${top}V200H0Z" class="soft"/>`, parts = {
			parts: () => ground + `<path d="${top}" class="crest"/>` + [[52, 22, 'crest'], [142, 46, 'shoulder'], [214, 92, 'back slope'], [262, 136, 'foot slope'], [312, 154, 'toe']].map(([x, y, words]) => text(x, y, words, 'strong')).join(''),
			water: () => ground + `<path d="M0 128C90 128 190 144 252 153L340 169V200H0Z" class="water"/><path d="${top}" class="crest"/>` + arrow(60, 44, 60, 112, 'ink-dark') + arrow(110, 136, 178, 146, 'ink-dark') + arrow(168, 78, 200, 116, 'look-second') + text(72, 84, 'soaks in', 'on-pale at-start') + text(216, 90, 'runs off', 'strong at-start') + text(96, 180, 'groundwater', 'on-pale') + text(292, 150, 'wet foot', 'strong'),
			plan: () => rect(0, 0, 340, 200, 'land', 8) + [30, 62, 94, 126, 158].map((y, i) => `<path d="M0 ${y}C40 ${y - 26} 70 ${y - 26} 110 ${y}S190 ${y + 34} 224 ${y + 4}S300 ${y - 26} 340 ${y}" class="contour${i === 2 ? ' contour-main' : ''}"/>`).join('') + arrow(66, 24, 40, 150, 'look-second') + arrow(76, 24, 104, 150, 'look-second') + arrow(130, 28, 162, 160, 'ink-dark') + arrow(216, 28, 178, 160, 'ink-dark') + text(66, 188, 'spreads: dry nose', 'on-pale small') + text(196, 188, 'gathers: wet hollow', 'on-pale small'),
		}[kind];
		return svg(340, 202, { parts: 'The parts of a slope, from its crest to its toe', water: 'Water soaking in, running off, and coming out at the foot', plan: 'A slope from above. Water spreads from the noses and gathers in the hollows' }[kind], parts());
	}

	// step 1: a filled valley. 2: the river cuts down. 3: it widens. 4: it cuts again
	function terraces({ step }) {
		const floor = [84, 124, 124, 158][step - 1], left = [[0, 40], [40, 44], [70, 84]], right = [[270, 84], [300, 44], [340, 40]], cut = step === 1 ? [[70, 84], [270, 84]] : step === 2 ? [[70, 84], [140, 84], [148, 124], [192, 124], [200, 84], [270, 84]] : step === 3 ? [[70, 84], [106, 84], [114, 124], [226, 124], [234, 84], [270, 84]] : [[70, 84], [106, 84], [114, 124], [148, 124], [154, 158], [190, 158], [196, 124], [226, 124], [234, 84], [270, 84]];
		return svg(340, 206, ['A valley filled with gravel', 'The river cuts down, and leaves steps', 'It swings from side to side, and makes a new floor', 'It cuts down again, so there are two sets of steps'][step - 1], path([[0, 40], [40, 44], [84, 176], [256, 176], [300, 44], [340, 40], [340, 200], [0, 200]], 'soft', true) + path([...left.slice(2), ...cut.slice(1, -1), ...right.slice(0, 1), [256, 176], [84, 176]], 'gravel', true) + path([...left, ...cut.slice(1, -1), ...right], 'crest') + rect([110, 152, 150, 158][step - 1], floor - 8, [50, 36, 40, 28][step - 1], 8, 'water') + (step > 1 ? text(88, 76, 'older', 'small strong') + text(254, 76, 'older', 'small strong') : '') + (step > 3 ? text(132, 116, 'newer', 'small strong') + text(212, 116, 'newer', 'small strong') : ''));
	}

	function volcano({ kind }) {
		const parts = {
			shield: () => `<path d="M0 150C70 142 120 112 170 108C220 112 270 142 340 150V190H0Z" class="lava"/><path d="M162 108H178L176 190H164Z" class="magma"/>` + text(170, 94, 'gentle, wide', 'strong') + text(250, 178, 'thin, runny flows', 'on-pale'),
			strato: () => `<path d="M30 160C90 150 130 90 158 36H182C210 90 250 150 310 160V190H30Z" class="ash"/><path d="M58 152C104 136 138 88 162 44M282 152C236 136 202 88 178 44M96 158C124 138 146 100 166 60M244 158C216 138 194 100 174 60" class="flowline"/><path d="M164 36H176L180 190H160Z" class="magma"/>` + text(170, 24, 'steep, layered', 'strong') + text(262, 184, 'ash and lava', 'on-pale'),
			cinder: () => `<path d="M80 160L148 76C156 86 184 86 192 76L260 160V190H80Z" class="ash"/>${stones([[120, 146, 4], [140, 122, 4], [204, 128, 4], [226, 150, 4], [170, 130, 4], [156, 154, 4], [190, 160, 4]])}<path d="M166 84H174L176 190H164Z" class="magma"/>` + text(170, 62, 'loose, at 30 to 35°', 'strong'),
			caldera: () => `<path d="M10 150C60 140 90 96 112 72L120 128H220L228 72C250 96 280 140 330 150V190H10Z" class="ash"/><path d="M119 116H221L220 128H120Z" class="water"/><path d="M150 128C156 112 184 112 190 128Z" class="lava"/>` + text(170, 60, 'the top fell in', 'strong') + text(170, 158, 'emptied magma chamber below', 'on-pale small'),
			neck: () => `<path d="M0 166H340V190H0Z" class="soft"/><path d="M146 166L152 52C160 40 180 42 186 54L194 166Z" class="lava"/><path d="M196 164L300 150L304 158L198 170ZM144 164L40 156L38 162L144 170Z" class="lava"/>` + text(170, 34, 'only the pipe is left', 'strong') + text(284, 142, 'dyke', 'strong'),
			table: () => `<path d="M0 160H340V190H0Z" class="soft"/><path d="M70 160C84 130 96 96 108 90H232C244 96 256 130 270 160Z" class="ash"/><path d="M104 74H236L232 92H108Z" class="lava"/>` + text(170, 60, 'flat lava cap', 'strong') + text(170, 132, 'broken glass and pillows', 'on-pale') + text(170, 180, 'made under an ice sheet', 'on-pale small'),
		}[kind];
		return svg(340, 192, { shield: 'A shield volcano', strato: 'A stratovolcano', cinder: 'A cinder cone', caldera: 'A caldera', neck: 'A volcanic neck with dykes', table: 'A tuya: a volcano that grew under ice' }[kind], parts());
	}

	function fault({ kind }) {
		const parts = {
			fresh: () => path([[0, 70], [170, 78], [176, 122], [340, 130], [340, 200], [0, 200]], 'gravel', true) + line(170, 78, 190, 200, 'break') + text(236, 92, 'a steep, bare face', 'strong'),
			old: () => `<path d="M0 70L120 76C160 82 186 116 226 124L340 130V200H0Z" class="gravel"/>` + line(178, 104, 194, 200, 'break') + text(246, 92, 'worn down to a ramp', 'strong'),
			sideways: () => rect(0, 0, 340, 200, 'land', 8) + line(0, 100, 340, 100, 'break') + curve([[80, 0], [86, 50], [92, 100]], 'stream stream-big') + curve([[92, 100], [140, 102], [190, 102]], 'stream stream-big') + curve([[190, 102], [196, 150], [204, 200]], 'stream stream-big') + arrow(270, 84, 214, 84, 'ink-dark') + arrow(270, 118, 326, 118, 'ink-dark') + text(262, 60, 'a creek bent', 'on-pale') + text(262, 172, 'the same way each time', 'on-pale small'),
			front: () => path([[0, 150], [40, 146], [70, 50], [340, 30], [340, 200], [0, 200]], 'rock', true) + [[60, 118], [150, 100], [240, 88]].map(([x, y]) => path([[x, y + 60], [x + 34, y - 26], [x + 70, y + 54]], 'soft', true)).join('') + line(0, 164, 340, 146, 'break') + path([[0, 166], [340, 148], [340, 200], [0, 200]], 'gravel', true) + text(170, 22, 'faceted spurs along a straight front', 'strong'),
			blocks: () => path([[0, 120], [60, 124], [70, 60], [150, 54], [160, 130], [230, 126], [240, 50], [340, 44], [340, 200], [0, 200]], 'rock', true) + path([[0, 112], [61, 116], [60, 124], [0, 120]], 'sand', true) + path([[159, 118], [231, 114], [230, 126], [160, 130]], 'sand', true) + [[60, 124, 40, 200], [150, 54, 172, 200], [240, 50, 218, 200]].map(points => line(...points, 'break')).join('') + text(110, 44, 'range', 'strong') + text(194, 106, 'basin', 'strong') + text(290, 34, 'range', 'strong'),
		}[kind];
		return svg(340, 202, { fresh: 'A fresh fault scarp', old: 'An old fault scarp, worn to a ramp', sideways: 'A creek offset by a strike-slip fault, from above', front: 'A straight mountain front with triangular facets', blocks: 'Fault blocks: ranges and basins' }[kind], parts());
	}

	function frost({ kind }) {
		const ring = (x, y, r, sides, turnBy) => Array.from({ length: sides }, (_, i) => [x + r * Math.cos(i / sides * 2 * Math.PI + turnBy), y + r * 0.86 * Math.sin(i / sides * 2 * Math.PI + turnBy)]), parts = {
			wedges: () => rect(0, 0, 340, 200, 'land', 8) + [[56, 46], [140, 38], [224, 48], [300, 40], [38, 118], [112, 112], [190, 120], [268, 112], [76, 176], [154, 182], [234, 178], [312, 172]].map(([x, y], i) => path(ring(x, y, 40, 6, i * 0.35), i % 3 ? 'land wedge' : 'water wedge', true)).join(''),
			circles: () => rect(0, 0, 340, 200, 'land', 8) + [[62, 56], [152, 44], [246, 60], [40, 142], [122, 136], [210, 146], [298, 136]].map(([x, y]) => dot(x, y, 'soil', 26) + stones(Array.from({ length: 15 }, (_, i) => [x + 31 * Math.cos(i / 15 * 6.283), y + 31 * Math.sin(i / 15 * 6.283), 5]))).join(''),
			stripes: () => path([[0, 0], [340, 0], [340, 200], [0, 200]], 'soil', true) + [30, 86, 142, 198, 254, 310].map(x => stones(Array.from({ length: 13 }, (_, i) => [x + 5 * Math.sin(i * 1.7), 8 + i * 15.6, 7]))).join('') + arrow(58, 30, 58, 90, 'ink-dark') + text(58, 108, 'down', 'on-pale small'),
			lobes: () => path([[0, 0], [340, 0], [340, 200], [0, 200]], 'land', true) + [[60, 60, 46], [168, 48, 54], [276, 66, 48], [110, 128, 52], [222, 134, 50]].map(([x, y, r]) => `<path d="M${x - r} ${y - 40}V${y}C${x - r} ${y + 34} ${x + r} ${y + 34} ${x + r} ${y}V${y - 40}" class="soil soil-edge"/>`).join('') + arrow(24, 120, 24, 180, 'ink-dark') + text(40, 192, 'downhill', 'on-pale at-start small'),
			thaw: () => rect(0, 0, 340, 200, 'land', 8) + `<path d="M0 0H340V46C300 60 290 92 262 96C230 100 226 60 186 62C146 64 142 104 104 100C66 96 60 58 0 60Z" class="land"/><path d="M0 60C60 58 66 96 104 100C142 104 146 64 186 62C226 60 230 100 262 96C290 92 300 60 340 46V72C304 84 292 114 262 118C226 122 226 84 186 86C150 88 146 126 104 122C62 118 58 82 0 84Z" class="ice"/><path d="M0 84C58 82 62 118 104 122C146 126 150 88 186 86C226 84 226 122 262 118C292 114 304 84 340 72V200H0Z" class="soil"/>` + text(170, 36, 'tundra', 'on-pale') + text(170, 162, 'mud flowing away', 'on-pale') + text(314, 66, 'ice', 'on-pale small'),
		}[kind];
		return svg(340, 202, { wedges: 'Ice-wedge polygons from above', circles: 'Sorted circles from above', stripes: 'Stone stripes running downhill', lobes: 'Lobes of wet soil creeping downhill', thaw: 'A thaw slump: a cliff of ground ice, with mud flowing from it' }[kind], parts());
	}

	function marsh({ tide }) {
		const y = 118 - tide * 12;
		return svg(340, 200, `A salt marsh cut across, with the tide ${say(tide)} metres above its middle`, rect(0, 0, 340, 200, 'sky') + (y < 196 ? rect(0, y, 340, 200 - y, 'water') : '') + `<path d="M0 70L60 78L70 92L150 98L156 132L176 134L182 100L236 106C262 118 290 142 340 158V200H0Z" class="soil"/>` + [84, 100, 116, 132, 196, 212, 228].map(x => line(x, 98, x + 3, 84, 'blade')).join('') + [16, 30, 44].map(x => line(x, 74, x + 2, 52, 'blade')).join('') + line(0, y, 340, y, 'series look-main') + text(4, 44, 'high marsh', 'strong at-start') + text(112, 74, 'low marsh', 'strong') + text(166, 156, 'creek', 'on-pale') + text(290, 184, 'mud flat', 'on-pale'));
	}

	// The same ridge as squares so many metres wide
	function sampled({ cell }) {
		const real = x => 12 + 16 * Math.exp(-(((x - 90) / 14) ** 2)) + 9 * Math.exp(-(((x - 150) / 5) ** 2)) + 3 * Math.sin(x / 26) + 6 * Math.exp(-(((x - 38) / 9) ** 2)), X = x => 10 + x / 200 * 320, Y = y => 160 - y * 3.6, blocks = [];
		for (let from = 0; from < 200; from += cell) { const to = Math.min(200, from + cell), points = Array.from({ length: 12 }, (_, i) => real(from + (to - from) * (i + 0.5) / 12)), mean = points.reduce((a, b) => a + b, 0) / 12; blocks.push(rect(X(from), Y(mean), X(to) - X(from), 172 - Y(mean), 'soft soil-edge')); }
		return svg(340, 196, `Ground averaged over squares ${say(cell)} metres wide`, blocks.join('') + path(Array.from({ length: 201 }, (_, x) => [X(x), Y(real(x))]), 'series look-second') + text(330, 190, '200 m across. The line is the real ground', 'small at-end'));
	}

	return { ...figures, soil, hill, terraces, volcano, fault, frost, marsh, sampled, ramp, slide, network, pattern, channel, dune, coast, ice, bench, contours, shade, karst, GROUND };
})();
