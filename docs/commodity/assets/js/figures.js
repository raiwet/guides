// The drawings, as SVG. Nothing here touches the page. Colours are classes: learn-parts.css, and style.css for ground.
//   graph, bars, ladder   from the shared Draw
//   mine       the ways things are got out of the ground
//   pit        an open pit, with the waste that has to be moved
//   mill       ore going in, concentrate and tailings coming out, as squares of the right size
//   chain      the steps from rock to product
//   split      one bar cut into parts, with what each is
const Figures = (function () {
	const { clamp, path, line, text, rect, dot, svg, arrow, say, figures } = Draw;

	function mine({ kind }) {
		const ground = (y = 60) => rect(0, y, 340, 200 - y, 'ground'), parts = {
			pit: () => ground() + `<path d="M50 60H290L270 82H258L240 104H228L210 128H130L112 104H100L82 82H70Z" class="sky"/><path d="M146 128L196 128L226 200H150Z" class="ore"/>` + rect(20, 38, 34, 14, 'truck', 3) + text(188, 168, 'ore', 'on-pale') + text(170, 50, 'open pit', 'strong') + text(60, 170, 'waste', 'on-pale'),
			underground: () => ground() + `<path d="M196 90L232 96L262 200H214Z" class="ore"/><path d="M96 60H110V186H96ZM110 100H204V108H110ZM110 140H218V148H110ZM110 178H230V186H110Z" class="hole"/><path d="M86 60L103 20L120 60" class="frame"/>` + text(60, 130, 'shaft', 'on-pale') + text(286, 150, 'ore', 'on-pale'),
			solution: () => ground(50) + rect(0, 140, 340, 34, 'salt') + rect(110, 20, 8, 122, 'pipe') + rect(210, 20, 8, 122, 'pipe') + `<path d="M84 142H246C258 150 256 164 240 170H92C76 164 74 150 84 142Z" class="brine"/>` + arrow(114, 60, 114, 120, 'ink-dark') + arrow(214, 120, 214, 60, 'ink-dark') + text(60, 40, 'hot water in', 'strong') + text(272, 40, 'brine out', 'strong') + text(300, 162, 'potash', 'on-pale'),
			leach: () => ground(50) + rect(0, 80, 340, 22, 'clay') + rect(0, 102, 340, 46, 'sandy') + rect(0, 148, 340, 22, 'clay') + `<path d="M90 110C140 104 210 106 262 116C250 142 130 146 90 110Z" class="ore"/>` + rect(74, 24, 7, 116, 'pipe') + rect(166, 24, 7, 116, 'pipe') + rect(262, 24, 7, 116, 'pipe') + arrow(84, 126, 156, 126, 'ink-dark') + arrow(258, 130, 184, 130, 'ink-dark') + text(78, 16, 'in', 'strong') + text(170, 16, 'out', 'strong') + text(266, 16, 'in', 'strong') + text(170, 95, 'clay seal', 'on-pale small') + text(170, 163, 'clay seal', 'on-pale small'),
			brine: () => ground(110) + [[14, 'brine-1'], [122, 'brine-2'], [230, 'brine-3']].map(([x, look]) => `<path d="M${x} 104H${x + 96}L${x + 84} 126H${x + 12}Z" class="${look}"/>`).join('') + rect(4, 60, 6, 130, 'pipe') + arrow(60, 70, 60, 96, 'look-second') + arrow(170, 70, 170, 96, 'look-second') + arrow(280, 70, 280, 96, 'look-second') + text(170, 60, 'the sun dries it, pond by pond', 'strong') + text(62, 146, 'weak', 'on-pale') + text(278, 146, 'strong', 'on-pale'),
			placer: () => ground(120) + rect(0, 86, 340, 34, 'brine-1') + `<path d="M0 120H340V150C260 158 100 146 0 156Z" class="gravel"/><path d="M0 156C100 146 260 158 340 150V158C260 166 100 154 0 164Z" class="ore"/><path d="M110 86L122 68H226L238 86Z" class="truck"/>` + line(200, 70, 268, 138, 'series ink-dark') + text(174, 58, 'dredge', 'strong') + text(60, 142, 'gravel', 'on-pale') + text(170, 186, 'heavy grains lie on bedrock', 'on-pale'),
		}[kind];
		return svg(340, 200, { pit: 'An open pit', underground: 'An underground mine', solution: 'Solution mining', leach: 'Wells that leach ore where it lies', brine: 'Ponds where brine dries', placer: 'A dredge digging river gravel' }[kind], parts());
	}

	function pit({ ratio }) {
		const deep = 30 + ratio * 11, top = 26 + deep * 1.15, x = 170;
		return svg(340, 190, `A pit where ${say(ratio)} tonnes of waste are moved for each tonne of ore`, rect(0, 24, 340, 166, 'ground') + path([[x - top, 24], [x + top, 24], [x + 26, 24 + deep], [x - 26, 24 + deep]], 'waste', true) + path([[x - 20, 24], [x + 20, 24], [x + 20, 190], [x - 20, 190]], 'ore', true) + path([[x - top, 24], [x - 26, 24 + deep], [x + 26, 24 + deep], [x + top, 24]], 'series ink-dark') + text(x, 24 + deep / 2 + 6, 'ore', 'on-pale') + (deep > 50 ? text(x - 26 - (top - 26) / 3, 44, 'waste', 'on-pale') + text(x + 26 + (top - 26) / 3, 44, 'waste', 'on-pale') : '') + text(334, 16, `${say(ratio)} t of waste for each tonne of ore`, 'strong at-end'));
	}

	// made: tonnes of concentrate from one tonne of ore
	function mill({ made, grade, target, left }) {
		const big = 120, small = Math.max(7, big * Math.sqrt(made)), rest = big * Math.sqrt(1 - made), unit = made * 1000;
		return svg(340, 176, `A tonne of ore gives ${say(unit)} kilograms of concentrate`, rect(6, 24, big, big, 'ore-block', 4) + text(66, 88, `${say(grade)}% metal`, 'on-pale') + text(66, 16, '1,000 kg of ore', 'strong') + arrow(134, 84, 160, 84, 'look-text') + rect(170, 84 - small / 2, small, small, 'rich', 3) + text(170, 84 + small / 2 + 16, `${say(unit)} kg`, 'strong at-start') + text(170, 84 + small / 2 + 31, `${say(target)}% metal`, 'at-start') + text(284, 16, 'tailings', 'strong') + rect(284 - rest / 2 * 0.86, 84 - rest / 2 * 0.86, rest * 0.86, rest * 0.86, 'waste', 4) + text(284, 82, `${say(left, 2)}%`, 'on-pale') + text(284, 97, 'metal left', 'on-pale small'));
	}

	// steps: [[name, what happens]]
	function chain({ steps }) {
		const high = 46;
		return svg(340, steps.length * high - 4, steps.map(([name]) => name).join(', then '), steps.map(([name, what], i) => (i ? arrow(24, i * high - 13, 24, i * high + 2, 'look-faint') : '') + dot(24, i * high + 17, i === steps.length - 1 ? 'fill-second' : 'fill-main', 13) + text(24, i * high + 21.5, i + 1, 'on-colour') + text(48, i * high + 14, name, 'strong at-start') + text(48, i * high + 30, what, 'small at-start')).join(''));
	}

	// parts: [{ name, value, look, note }], values above zero
	function split({ parts, label = 'How it’s shared out' }) {
		const shown = parts.filter(({ value }) => value > 0), total = shown.reduce((sum, { value }) => sum + value, 0), wide = 332;
		let x = 4;
		return svg(340, 48 + shown.length * 22, `${label}: ${shown.map(({ name, note }) => `${name} ${note}`).join(', ')}`, shown.map(({ value, look }) => { const long = value / total * wide, box = rect(x, 6, Math.max(1, long - 1.5), 28, look, Math.min(3, long / 3)); x += long; return box; }).join('') + shown.map(({ name, look, note }, i) => rect(6, 48 + i * 22, 13, 13, look, 3) + text(27, 59 + i * 22, name, 'bar-name at-start') + text(334, 59 + i * 22, note, 'bar-value-end')).join(''));
	}

	return { ...figures, mine, pit, mill, chain, split, clamp };
})();
