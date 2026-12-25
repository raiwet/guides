// The drawings. Each takes plain values and gives back SVG. The shared ones are in learn-parts.js (Draw.figures).
//   lid     { kind }          a town in a valley, and its smoke: 'mixed' air, or under a 'lid'
//   layers  { kind }          a lake from the side: 'summer', 'fall' or 'winter'
//   chain   { broken }        where dirt is, how it gets to someone, and who: broken is the link that's cut
//   pile    { cover }         a waste rock pile, with or without a cover
const Figures = (function () {
	const { path, line, text, rect, dot, svg, arrow, lines } = Draw;
	const HILLS = [[0, 150], [40, 108], [90, 138], [130, 162], [210, 162], [250, 140], [300, 104], [340, 146]];
	function lid({ kind }) {
		const held = kind === 'lid', puffs = held ? [[130, 128], [150, 122], [172, 120], [194, 123], [214, 129], [112, 126], [232, 127]] : [[158, 112], [168, 88], [184, 66], [206, 48], [232, 36], [262, 28]];
		return svg(340, 200, held ? 'A town in a valley. Warm air sits on top of cold air like a lid, and smoke spreads out under it' : 'A town in a valley. Air gets colder with height, so smoke rises and blows away',
			(held ? rect(0, 74, 340, 34, 'fill-soft') + text(170, 95, 'warm air', 'strong') + text(170, 60, 'colder again', 'small') : text(80, 40, 'colder up here', 'small') + text(80, 100, 'warmer down here', 'small')) + puffs.map(([x, y], i) => dot(x, y, 'fill-third', held ? 11 : 8 + i * 1.8)).join('')
			+ path([...HILLS, [340, 200], [0, 200]], 'fill-main', true) + rect(150, 148, 12, 14, 'fill-second') + rect(155, 134, 5, 16, 'fill-second') + rect(166, 152, 12, 10, 'fill-second') + rect(182, 150, 12, 12, 'fill-second') + (held ? text(170, 190, 'cold air, stuck in the valley', 'on-colour') : text(170, 190, 'the town', 'on-colour')));
	}
	function layers({ kind }) {
		const y = depth => 40 + depth * 7.5, bowl = (from, to) => { const edge = depth => 20 + (depth / 18) ** 1.6 * 90; const down = Array.from({ length: 9 }, (_, i) => from + (to - from) * i / 8); return [...down.map(depth => [edge(depth), y(depth)]), ...down.reverse().map(depth => [340 - edge(depth), y(depth)])]; };
		const parts = { summer: [[0, 6, 'fill-soft', 'warm: 21 °C, lots of oxygen'], [6, 9, 'fill-faint', 'changing fast'], [9, 18, 'fill-main', '6 °C, short of oxygen']], fall: [[0, 18, 'fill-soft', 'all 4 °C, and all mixed up']], winter: [[0, 1.2, 'fill-second', ''], [1.2, 18, 'fill-soft', 'just above 0 °C on top, 4 °C at the bottom']] }[kind];
		return svg(340, 196, `A lake from the side: ${parts.map(([from, to, , words]) => `${from} to ${to} m, ${words || 'ice'}`).join('; ')}`, parts.map(([from, to, look, words]) => path(bowl(from, to), look, true) + (words ? text(170, y((from + to) / 2) + 4, words, look === 'fill-main' ? 'on-colour' : 'strong') : '')).join('') + (kind === 'winter' ? text(170, 32, 'ice', 'small strong') : '') + (kind === 'fall' ? arrow(110, 70, 110, 130, 'look-second') + arrow(230, 130, 230, 70, 'look-second') : '') + line(4, 40, 20, 40, 'axis') + line(320, 40, 336, 40, 'axis'));
	}
	function chain({ broken = '' }) {
		const parts = [['source', 'Source', 'fuel in the soil'], ['pathway', 'Pathway', 'a well'], ['receptor', 'Receptor', 'a family']], X = i => 4 + i * 115;
		return svg(340, 92, `Source, pathway, receptor${broken ? `. The ${broken}’s been taken away` : ''}`, parts.map(([id, name, what], i) => rect(X(i), 14, 100, 56, broken === id ? 'fill-faint' : 'fill-soft', 9) + text(X(i) + 50, 38, name, 'strong') + text(X(i) + 50, 56, what, 'small') + (broken === id ? line(X(i) + 8, 20, X(i) + 92, 64, 'series look-second') + line(X(i) + 92, 20, X(i) + 8, 64, 'series look-second') : '') + (i < 2 ? arrow(X(i) + 102, 42, X(i) + 113, 42, broken ? 'look-faint' : 'look-main') : '')).join('') + text(170, 88, broken ? 'no risk' : 'a risk', 'strong'));
	}
	function pile({ cover }) {
		const top = [[60, 150], [120, 62], [220, 62], [280, 150]];
		return svg(340, 190, cover ? 'A waste rock pile with a cover. Rain runs off it' : 'A bare waste rock pile. Rain and air get in, and acid water runs out', path(top, 'fill-main', true) + (cover ? path([[52, 150], [116, 54], [224, 54], [288, 150], [280, 150], [220, 62], [120, 62], [60, 150]], 'fill-second', true) : '') + line(0, 150, 340, 150, 'axis') + [100, 150, 190, 240].map((x, i) => arrow(x, 8, x, cover ? 44 + (i % 3 ? 0 : 20) : 74 + (i % 3 ? 26 : 34), 'look-third')).join('') + text(170, 118, 'waste rock', 'on-colour') + (cover ? arrow(292, 138, 330, 144, 'look-third') + text(300, 172, 'clean water', 'small') + text(170, 172, 'covered', 'strong') : arrow(284, 146, 330, 158, 'look-second') + text(296, 178, 'acid and metals', 'small') + text(140, 178, 'bare', 'strong')));
	}
	return { ...Draw.figures, lid, layers, chain, pile };
})();
