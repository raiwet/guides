(function () {
	const $ = id => document.getElementById(id);
	const el = (tag, set, ...inside) => { const made = Object.assign(document.createElement(tag), set); made.append(...inside); return made; };
	const html = (tag, className, words) => el(tag, { className, innerHTML: words });  // only ever this tool's own words
	const { three } = Practice, whole = Math.round;

	// ── What's kept on this device: lessons done, problems tried, and what's typed into the tools ──
	const STORAGE_KEY = 'structure-guide', START = { v: 1, lesson: '', done: {}, tried: {}, kind: '', typed: {}, net: [] };
	let data = { ...START };
	try { data = { ...START, ...JSON.parse(localStorage.getItem(STORAGE_KEY)) }; } catch (e) {}
	const keep = () => { try { localStorage.setItem(STORAGE_KEY, JSON.stringify(data)); } catch (e) {} };

	// ── A drawing. A block can be turned, by dragging it or with the arrow keys ──
	function figure(spec, turned = { by: 335 }) {
		const [kind] = Object.keys(spec), made = el('figure', { className: 'figure' });
		const draw = () => { made.innerHTML = Figures[kind](kind === 'block' ? { ...spec.block, turn: turned.by } : spec[kind]); };
		draw();
		if (kind !== 'block') return made;
		made.classList.add('figure-turns');
		made.tabIndex = 0;
		made.setAttribute('role', 'group');
		made.setAttribute('aria-label', 'A block of ground. The left and right arrow keys turn it.');
		const turn = by => { turned.by = Geometry.around(turned.by + by); draw(); };
		let from = null;
		made.addEventListener('pointerdown', e => { from = e.clientX; made.setPointerCapture(e.pointerId); });
		made.addEventListener('pointermove', e => { if (from === null) return; turn((from - e.clientX) * -0.6); from = e.clientX; });
		for (const name of ['pointerup', 'pointercancel']) made.addEventListener(name, () => { from = null; });
		made.addEventListener('keydown', e => { const by = { ArrowLeft: -15, ArrowRight: 15 }[e.key]; if (by) { e.preventDefault(); turn(by); } });
		return made;
	}
	const hint = () => el('p', { className: 'figure-hint muted', textContent: 'Drag the block to turn it.' });
	const figures = specs => specs.flatMap(spec => spec.block ? [figure(spec), hint()] : [figure(spec)]);

	// ── Something to play with, in a lesson ──────
	let explorers = 0;
	function explorer({ explore, start }) {
		const { controls, show } = Explorers[explore], values = Object.fromEntries(controls.map(({ id, options, from }) => [id, start[id] ?? (options ? options[0][0] : from)])), number = ++explorers;
		const pictures = el('div', { className: 'explorer-figures' }), words = el('p', { className: 'explorer-words' }), turned = { by: 335 };
		words.setAttribute('role', 'status');
		const draw = () => { const made = show(values); pictures.replaceChildren(...made.figures.flatMap(spec => spec.block ? [figure(spec, turned), hint()] : [figure(spec)])); words.innerHTML = made.words; };
		const boxes = controls.map(({ id, name, from, to, step, options, show = value => `${value}\u00b0` }) => {
			if (options) return el('div', { className: 'explorer-pick' }, el('b', { textContent: name }), el('div', { className: 'choices' }, ...options.map(([value, label]) => el('label', {}, el('input', { type: 'radio', name: `explorer-${number}-${id}`, value, checked: values[id] === value, onchange: () => { values[id] = value; draw(); } }), el('span', { textContent: label })))));
			const said = el('output', { textContent: show(values[id]) }), slider = el('input', { type: 'range', min: from, max: to, step, value: values[id] });
			slider.addEventListener('input', () => { values[id] = Number(slider.value); said.textContent = show(values[id]); draw(); });
			return el('label', { className: 'slider' }, el('span', {}, name, said), slider);
		});
		draw();
		return el('div', { className: 'explorer' }, pictures, words, el('div', { className: 'sliders' }, ...boxes));
	}

	// ── A question with answers to pick from. done(right) is called once, for the first pick ──
	function question(choices, done, after = () => []) {
		const answer = el('div', { className: 'answer' });
		answer.setAttribute('aria-live', 'polite');
		const buttons = choices.map(({ text, right, why }) => el('button', { type: 'button', className: 'answer-choice', textContent: text, onclick() {
			buttons.forEach((button, i) => { button.disabled = true; if (choices[i].right) button.classList.add('answer-right'); });
			if (!right) this.classList.add('answer-wrong');
			answer.replaceChildren(el('p', {}, el('b', { textContent: right ? 'Yes. ' : 'Not quite. ' }), why), ...after(right));
			done(right);
		} }));
		return [el('div', { className: 'answer-choices' }, ...buttons), answer];
	}

	// ── Learn ────────────────────────────────────
	function showLessons() {
		const lesson = Lessons.find(data.lesson);
		$('lesson-list').hidden = Boolean(lesson);
		$('lesson').hidden = !lesson;
		if (lesson) return showLesson(lesson);
		const count = Lessons.LIST.filter(({ id }) => data.done[id]).length, next = Lessons.LIST.find(({ id }) => !data.done[id]);
		$('lesson-list').replaceChildren(el('p', { textContent: count === 0 ? 'Start at the top and assume you know nothing. Each lesson takes a few minutes and has something to play with.' : count === Lessons.LIST.length ? 'That\u2019s all of them. Keep them fresh with Practice.' : `${count} of ${Lessons.LIST.length} done.` }),
			...(next && count ? [el('button', { type: 'button', className: 'main', textContent: `Next: ${next.title}`, onclick: () => openLesson(next.id) })] : []),
			...Lessons.PARTS.map(({ title, lessons }) => el('section', {}, el('h2', { textContent: title }), el('ol', { className: 'lessons' }, ...lessons.map(({ id, title, about }) => el('li', {}, el('button', { type: 'button', className: `lesson-row${data.done[id] ? ' lesson-done' : ''}`, onclick: () => openLesson(id) }, el('b', { textContent: `${title}${data.done[id] ? ' \u2713' : ''}` }), el('span', { className: 'muted', textContent: about }))))))),
			el('section', {}, el('h2', { textContent: 'Still to come' }), el('ul', { className: 'lessons-next muted' }, ...Lessons.NEXT.map(textContent => el('li', { textContent })))));
	}
	function openLesson(id) { data.lesson = id; keep(); showView('learn'); showLessons(); scrollTo(0, 0); }
	function showLesson(lesson) {
		const { title, parts, check, practice = [], tool } = lesson, at = Lessons.LIST.indexOf(lesson), next = Lessons.LIST[at + 1];
		const piece = part => part.explore ? explorer(part) : part.heading ? el('h3', { textContent: part.heading }) : part.list ? el('ul', {}, ...part.list.map(words => html('li', '', words))) : html('p', '', part.text);
		const more = [...practice.map(id => el('button', { type: 'button', textContent: `Practise: ${Practice.KINDS.find(kind => kind.id === id).name}`, onclick: () => { data.kind = id; keep(); newProblem(); showView('practice'); scrollTo(0, 0); } })), ...(tool ? [el('button', { type: 'button', textContent: 'Open the tool', onclick: () => { showTool(tool); showView('tools'); scrollTo(0, 0); } })] : [])];
		$('lesson').replaceChildren(el('button', { type: 'button', className: 'link', textContent: '\u2190 All lessons', onclick: () => openLesson('') }), el('h2', { className: 'lesson-title', textContent: title }), ...parts.map(piece),
			el('section', { className: 'panel' }, el('h3', { textContent: 'Check yourself' }), el('p', { textContent: check.ask }), ...question(check.choices.map(([text, right, why]) => ({ text, right, why })), right => { if (right) { data.done[lesson.id] = true; keep(); } }, right => right ? [] : [el('button', { type: 'button', textContent: 'Try again', onclick: () => { const top = scrollY; showLesson(lesson); scrollTo(0, top); } })])),
			el('div', { className: 'row lesson-more' }, ...more), ...(next ? [el('button', { type: 'button', className: 'main', id: 'lesson-next', textContent: `Next: ${next.title}`, onclick: () => openLesson(next.id) })] : []));
	}

	// ── Practice ─────────────────────────────────
	const { KINDS } = Practice, triedOf = id => data.tried[id] || (data.tried[id] = { right: 0, tried: 0 });
	function showKinds() {
		$('practice-kind').replaceChildren(el('option', { value: '', textContent: 'A mix of everything' }), ...KINDS.map(({ id, name }) => { const { right, tried } = triedOf(id); return el('option', { value: id, textContent: tried ? `${name} (${right} of ${tried})` : name }); }));
		$('practice-kind').value = data.kind;
	}
	function newProblem() {
		// In a mix, what you've tried least or got wrong most comes up more often
		const weight = ({ id }) => { const { right, tried } = triedOf(id); return 1 + 3 * (tried ? (tried - right) / tried : 0.6); };
		let at = Math.random() * KINDS.reduce((sum, kind) => sum + weight(kind), 0);
		const kind = KINDS.find(({ id }) => id === data.kind) || KINDS.find(kind => (at -= weight(kind)) <= 0) || KINDS[0];
		const made = kind.make(Math.random), again = () => el('button', { type: 'button', className: 'main', id: 'practice-next', textContent: 'Next problem', onclick: () => { newProblem(); scrollTo(0, 0); } });
		$('problem').replaceChildren(el('p', { className: 'problem-ask', textContent: made.ask }), ...(made.figure ? figures([made.figure]) : []),
			...question(made.choices, right => { const count = triedOf(kind.id); count.tried++; if (right) count.right++; keep(); showKinds(); }, () => [el('p', { textContent: made.worked }), ...(made.after ? figures([made.after]) : []), el('div', { className: 'row' }, again(), el('button', { type: 'button', textContent: 'Read the lesson', onclick: () => openLesson(kind.lesson) }))]));
		showKinds();
	}
	$('practice-kind').addEventListener('change', () => { data.kind = $('practice-kind').value; keep(); newProblem(); });

	// ── Tools: typing planes, lines and numbers ──
	const byDirection = () => data.typed.format === 'direction';  // dip and dip direction, not strike and dip
	const number = id => { const text = String(data.typed[id] ?? '').trim().replace(',', '.').replace('\u2212', '-'); return text === '' ? null : Number(text); };
	const isIn = (value, from, to) => value !== null && value >= from && value <= to;
	const readPlane = id => { const direction = number(`${id}-direction`), dip = number(`${id}-dip`); return isIn(direction, 0, 360) && isIn(dip, 0, 90) ? { strike: Geometry.around(byDirection() ? direction - 90 : direction), dip } : null; };
	const readLine = id => { const trend = number(`${id}-trend`), plunge = number(`${id}-plunge`); return isIn(trend, 0, 360) && isIn(plunge, -90, 90) ? { trend: Geometry.around(trend), plunge: Math.abs(plunge) } : null; };
	const rounded = plane => { const strike = whole(plane.strike) % 360; return { strike, dip: whole(plane.dip) }; };
	const sayPlane = plane => { const { strike, dip } = rounded(plane); return dip === 0 ? 'Flat' : `${three(strike)}/${Practice.two(dip)}${dip < 90 ? ` ${Practice.compass(strike + 90)}` : ''}`; };
	const sayBoth = plane => rounded(plane).dip === 0 ? 'It has no strike.' : `Strike ${three(rounded(plane).strike)}, dipping ${rounded(plane).dip}\u00b0${rounded(plane).dip < 90 ? ` towards ${three(rounded(plane).strike + 90)}` : ''}. As dip and dip direction: ${rounded(plane).dip}/${three(rounded(plane).strike + 90)}.`;
	const sayLine = ({ trend, plunge }) => Practice.lineText({ trend: whole(trend), plunge: whole(plunge) });
	const isBadPlane = id => [`${id}-direction`, `${id}-dip`].every(part => number(part) !== null) && !readPlane(id);
	const PLANE_RANGE = 'The direction goes from 0 to 360, and the dip from 0 to 90.', LINE_RANGE = 'The direction goes from 0 to 360, and the dip or plunge up to 90.';

	const box = (id, name, place = '') => el('div', {}, el('label', { htmlFor: `box-${id}`, textContent: name }), Object.assign(el('input', { type: 'text', id: `box-${id}`, inputMode: /elevation/.test(id) ? 'text' : 'decimal', autocomplete: 'off', placeholder: place, value: data.typed[id] ?? '' }), { oninput() { data.typed[id] = this.value; keep(); showAnswer(); } }));
	const planeBoxes = (id, name) => [el('h3', { textContent: name }), el('div', { className: 'pair' }, box(`${id}-direction`, byDirection() ? 'Dip direction' : 'Strike', byDirection() ? '135' : '045'), box(`${id}-dip`, 'Dip', '60'))];
	const lineBoxes = (id, name, [trend, plunge] = ['Trend', 'Plunge']) => [el('h3', { textContent: name }), el('div', { className: 'pair' }, box(`${id}-trend`, trend, '320'), box(`${id}-plunge`, plunge, '60'))];
	const pills = (id, name, options, changed = showAnswer) => el('div', { className: 'pill-row' }, el('b', { textContent: name }), el('div', { className: 'choices' }, ...options.map(([value, label], i) => el('label', {}, el('input', { type: 'radio', name: `pick-${id}`, value, checked: (data.typed[id] ?? options[0][0]) === value, onchange() { data.typed[id] = value; keep(); changed(); } }), el('span', { textContent: label })))));
	const result = (big, ...small) => el('div', { className: 'panel' }, ...(big ? [el('p', { className: 'result', textContent: big })] : []), ...small.filter(Boolean).map(textContent => el('p', { textContent })));
	const problem = text => [result('', text)];
	const formatPills = () => pills('format', 'Write planes as', [['strike', 'Strike / dip'], ['direction', 'Dip / dip direction']], () => { data.typed.format === undefined || swapFormat(); showTool(data.typed.tool); });
	// Changing how planes are written changes the numbers already typed, so they're still the same planes
	function swapFormat() {
		for (const id of Object.keys(data.typed)) if (/-direction$/.test(id) && number(id) !== null && !Number.isNaN(number(id))) data.typed[id] = three(number(id) + (byDirection() ? 90 : -90));
		keep();
	}

	// How beta was measured, turned into this tool's way: clockwise, from the bottom, to the down-hole end
	const conventions = () => el('details', { className: 'conventions', open: ['line', 'tip', 'turning'].some(id => data.typed[`beta-${id}`]) }, el('summary', { textContent: 'How beta was measured' }), pills('beta-line', 'The line is on the', [['', 'Bottom of the core'], ['top', 'Top']]), pills('beta-tip', 'Measured to the', [['', 'Down-hole end'], ['up', 'Up-hole end']]), pills('beta-turning', 'Looking down the hole, turning', [['', 'Clockwise'], ['anti', 'Anticlockwise']]));
	const extra = () => (data.typed['beta-line'] ? 180 : 0) + (data.typed['beta-tip'] ? 180 : 0), sign = () => data.typed['beta-turning'] ? -1 : 1;
	const betaIn = beta => Geometry.around(sign() * beta + extra()), betaOut = beta => Geometry.around(sign() * (beta - extra()));
	const VERTICAL = 'This hole is vertical, or close to it, so its bottom side is poorly known. This takes the line as facing directly away from the azimuth.';

	const cells = line => line.trim().replace(/\u2212/g, '-').split(/[\s,;/\u2192]+/).filter(Boolean);
	const TOOLS = {
		stereonet: { name: 'Stereonet', about: 'Plots planes and lines. With three planes or more, it also works out their average, and the axis if they\u2019re folded.', fields: () => [formatPills(),
			pills('net-kind', 'Add a', [['plane', 'Plane'], ['line', 'Line']], () => showTool('stereonet')),
			...(data.typed['net-kind'] === 'line' ? lineBoxes('net', 'Line') : planeBoxes('net', 'Plane')),
			el('div', { className: 'row' }, el('button', { type: 'button', className: 'main', id: 'net-add', textContent: 'Add it', onclick: addOne })),
			el('details', {}, el('summary', { textContent: 'Paste a list' }), el('label', { htmlFor: 'net-paste', textContent: `One ${data.typed['net-kind'] === 'line' ? 'line on each row: plunge, then trend' : `plane on each row: ${byDirection() ? 'dip, then dip direction' : 'strike, then dip'}`}` }), el('textarea', { id: 'net-paste', rows: 5, placeholder: data.typed['net-kind'] === 'line' ? '35 120' : byDirection() ? '60 135' : '045 60' }), el('div', { className: 'row' }, el('button', { type: 'button', id: 'net-paste-add', textContent: 'Add them', onclick: addMany })), el('p', { id: 'net-paste-status', className: 'muted' })),
			pills('net-show', 'Show planes as', [['circles', 'Curves'], ['poles', 'Poles'], ['', 'Both']]), pills('net-angle', 'Net', [['', 'Equal area (Schmidt)'], ['equal', 'Equal angle (Wulff)']])],
			answer() {
				const planes = data.net.filter(({ strike }) => strike !== undefined), lines = data.net.filter(({ trend }) => trend !== undefined), show = data.typed['net-show'] ?? 'circles', equalAngle = Boolean(data.typed['net-angle']);
				const many = planes.length > 2 ? Geometry.summary(planes) : null, isFold = many && many.shape === 'girdle';
				const drawn = { equalAngle, planes: [...(show === 'poles' ? [] : planes.map((plane, i) => planes.length > 2 ? { ...plane, look: 'many' } : { ...plane, look: `plane-${i + 1}` })), ...(isFold ? [{ ...Geometry.planeFromPole(Geometry.lineVector(many.axis)), look: 'girdle' }] : [])], poles: show === 'circles' ? [] : planes.map(Geometry.pole), lines: [...lines, ...(isFold ? [{ ...many.axis, look: 'axis' }] : [])] };
				const meets = planes.length === 2 ? Geometry.intersection(...planes) : null;
				if (meets) drawn.lines.push(meets);
				return [figure({ net: drawn }), ...(meets ? [result(`They meet at ${sayLine(meets)}`, `The planes are ${whole(Geometry.angleOfPlanes(...planes))}\u00b0 apart.`)] : []),
					...(many ? [many.shape === 'cluster' ? result(`About ${sayPlane(many.mean)}`, `The average of ${planes.length} planes, and they\u2019re close together. ${sayBoth(many.mean)}`) : isFold ? result(`Fold axis ${sayLine(many.axis)}`, 'The poles spread along a curve (dashed), as they do in a fold. The triangle is the axis.') : result('No clear pattern', `They\u2019re neither one cluster nor one band. They may be two or more sets, so plot each by itself. The average, for what it\u2019s worth, is ${sayPlane(many.mean)}.`)] : []),
					...(data.net.length ? [el('ul', { className: 'net-list' }, ...data.net.map((entry, i) => { const words = entry.strike === undefined ? `Line ${sayLine(entry)}` : `Plane ${sayPlane(entry)}`, remove = el('button', { type: 'button', textContent: 'Remove', onclick: () => { data.net.splice(i, 1); keep(); showAnswer(); } }); remove.setAttribute('aria-label', `Remove ${words}`); return el('li', {}, el('span', { textContent: words }), remove); })), el('button', { type: 'button', id: 'net-clear', textContent: 'Remove them all', onclick: () => { removed = data.net; data.net = []; keep(); showAnswer(); } })] : removed.length ? [el('button', { type: 'button', id: 'net-undo', textContent: 'Put them back', onclick: () => { data.net = removed; removed = []; keep(); showAnswer(); } })] : [])];
			} },
		core: { name: 'Core angles', about: 'Alpha and beta from oriented core, turned into a real strike and dip.', fields: () => [formatPills(), ...lineBoxes('hole', 'The hole, at that depth', ['Azimuth', 'Dip, down']), el('h3', { textContent: 'The structure' }), el('div', { className: 'pair' }, box('alpha', 'Alpha', '40'), box('beta', 'Beta', '60')), box('length', 'Length in the core, if you want its true thickness', '12.5'), conventions(),
			el('details', {}, el('summary', { textContent: 'Do a whole list' }), el('label', { htmlFor: 'core-paste', textContent: 'On each row: azimuth, dip, alpha, beta. A depth or a name can go first.' }), Object.assign(el('textarea', { id: 'core-paste', rows: 5, placeholder: '101.4 320 -60 40 60', value: data.typed['core-paste'] ?? '' }), { oninput() { data.typed['core-paste'] = this.value; keep(); showCoreList(); } }), el('div', { id: 'core-list' }))],
			answer() {
				const hole = readLine('hole'), alpha = number('alpha'), beta = number('beta'), length = number('length');
				if (alpha !== null && !isIn(alpha, 0, 90)) return problem('Alpha goes from 0 to 90.');
				if (beta !== null && !isIn(beta, 0, 360)) return problem('Beta goes from 0 to 360.');
				if (!hole && number('hole-trend') !== null && number('hole-plunge') !== null) return problem(LINE_RANGE);
				const thick = alpha !== null && length > 0 ? `True thickness: ${Geometry.trueThickness(length, alpha).toFixed(2)}, from ${length} in the core.` : '';
				if (!hole || alpha === null || beta === null) return thick ? [result('', thick)] : [];
				const plane = Geometry.planeFromCore(hole, alpha, betaIn(beta));
				return [result(sayPlane(plane), sayBoth(plane), thick, alpha > 65 ? 'Alpha is high, so the tip of the ellipse is hard to find and beta may be well off. Here that changes the answer less than you\u2019d think.' : '', hole.plunge > 85 ? VERTICAL : ''), el('button', { type: 'button', textContent: 'Add to the stereonet', onclick() { data.net.push({ strike: plane.strike, dip: plane.dip }); keep(); this.textContent = 'Added'; this.disabled = true; } }), figure({ core: { alpha: Math.max(alpha, 8), beta: betaIn(beta) } }), ...figures([{ block: { planes: [rounded(plane)], line: hole } }])];
			}, after: () => showCoreList() },
		plan: { name: 'Plan a hole', about: 'What a hole should show when it cuts a structure you already know, and how squarely it cuts it.', fields: () => [formatPills(), ...planeBoxes('target', 'The structure'), ...lineBoxes('plan', 'The hole', ['Azimuth', 'Dip, down']), conventions()],
			answer() {
				const plane = readPlane('target'), hole = readLine('plan');
				if (isBadPlane('target')) return problem(PLANE_RANGE);
				if (!plane) return [];
				const best = Geometry.lineFrom(Geometry.poleVector(plane)), square = best.plunge < 0.5 ? `A level hole towards ${three(whole(best.trend))} would cut it dead square.` : `A hole towards ${three(whole(best.trend))} at ${whole(best.plunge)}\u00b0 would cut it dead square.`;
				if (!hole) return [result('', square)];
				const { alpha, beta } = Geometry.coreFromPlane(hole, plane), part = Geometry.sin(alpha);
				return [result(`Alpha ${whole(alpha)}\u00b0, beta ${beta === null ? 'any' : `${whole(betaOut(beta)) % 360}\u00b0`}`, alpha < 1 ? 'The hole runs along it, and may never cut it.' : `The true thickness is ${whole(part * 100)}% of the length in the core.`, alpha >= 1 && alpha < 30 ? 'That\u2019s a poor angle. The hole runs down the structure more than through it.' : '', square, hole.plunge > 85 ? VERTICAL : ''), figure({ core: { alpha: Math.max(alpha, 8), beta: beta ?? 0 } }), ...figures([{ block: { planes: [plane], line: hole } }])];
			} },
		planes: { name: 'Two planes', about: 'Where two planes meet, and the angle between them.', fields: () => [formatPills(), ...planeBoxes('one', 'First plane'), ...planeBoxes('two', 'Second plane')],
			answer() {
				const one = readPlane('one'), two = readPlane('two');
				if (isBadPlane('one') || isBadPlane('two')) return problem(PLANE_RANGE);
				if (!one || !two) return [];
				const line = Geometry.intersection(one, two), apart = Geometry.angleOfPlanes(one, two);
				return [line ? result(sayLine(line), `They meet along a line plunging ${whole(line.plunge)}\u00b0 towards ${three(whole(line.trend))}, and are ${whole(apart)}\u00b0 apart.`, apart < 15 ? 'They\u2019re nearly parallel, so a small error in either one moves this line a long way.' : '') : result('Parallel', 'They never meet.'), figure({ net: { planes: [one, two], lines: line ? [line] : [] } }), ...figures([{ block: { planes: [one, two] } }])];
			} },
		apparent: { name: 'Apparent dip', about: 'How steep a plane looks on a vertical section that isn\u2019t square to its strike.', fields: () => [formatPills(), ...planeBoxes('bed', 'The plane'), box('section', 'The section runs towards', '100')],
			answer() {
				const plane = readPlane('bed'), section = number('section');
				if (isBadPlane('bed') || (section !== null && !isIn(section, 0, 360))) return problem(PLANE_RANGE);
				if (!plane || section === null) return [];
				const seen = Geometry.apparentDip(plane, section);
				if (!seen) return [result('Not a line', 'The section runs along this vertical plane.')];
				return [result(`${whole(seen.plunge)}\u00b0`, seen.plunge < 0.5 ? 'It looks flat on this section.' : `Going down towards ${three(whole(seen.trend))}. The true dip is ${whole(plane.dip)}\u00b0.`), ...figures([{ block: { planes: [plane], section } }])];
			} },
		rake: { name: 'Rake', about: 'A line that lies in a plane, such as scratches on a fault. Type its rake, or its trend and plunge.', fields: () => [formatPills(), ...planeBoxes('fault', 'The plane'), pills('rake-from', 'You have', [['', 'The rake'], ['line', 'Trend and plunge']], () => showTool('rake')), ...(data.typed['rake-from'] ? lineBoxes('scratch', 'The line') : [box('rake', 'Rake, down from the strike end you face by the right-hand rule', '40')])],
			answer() {
				const plane = readPlane('fault'), typed = data.typed['rake-from'] ? readLine('scratch') : null, rake = typed && plane ? Geometry.rakeOf(plane, typed) : number('rake');
				if (isBadPlane('fault')) return problem(PLANE_RANGE);
				if (!plane || rake === null || (data.typed['rake-from'] && !typed)) return [];
				if (!isIn(rake, 0, 180)) return problem('The rake goes from 0 to 180.');
				const line = Geometry.lineFromRake(plane, rake), off = typed ? 90 - Geometry.angleBetween(Geometry.poleVector(plane), Geometry.lineVector(typed)) : 0;
				const steep = rake > 90 ? 180 - rake : rake, moved = steep <= 20 ? 'If these are fault scratches, it moved mostly sideways.' : steep >= 70 ? 'If these are fault scratches, it moved mostly up and down.' : 'If these are fault scratches, it moved both sideways and up and down.';
				return [typed ? result(`Rake ${whole(rake)}\u00b0`, `Measured from the ${three(whole(plane.strike))} end.`, off > 3 ? `But that line isn\u2019t in the plane: it\u2019s ${whole(off)}\u00b0 off. Check the measurements.` : '', moved) : result(sayLine(line), `Plunging ${whole(line.plunge)}\u00b0 towards ${three(whole(line.trend))}. The rake is from the ${three(whole(plane.strike))} end.`, moved), ...figures([{ block: { planes: [plane], line: typed || line, rake } }])];
			} },
		points: { name: 'Three points', about: 'The strike and dip of a surface from three places that hit it, such as three drill holes or three outcrops.', fields: () => [...['A', 'B', 'C'].flatMap(name => [el('h3', { textContent: `Point ${name}` }), el('div', { className: 'pair pair-3' }, ...['East', 'North', 'Elevation'].map(part => box(`${name}-${part.toLowerCase()}`, part)))]), el('p', { className: 'muted', textContent: 'Use the same unit for all of them. For a depth, put a minus in front.' })],
			answer() {
				const points = ['A', 'B', 'C'].map(name => ({ east: number(`${name}-east`), north: number(`${name}-north`), up: number(`${name}-elevation`) }));
				if (points.some(point => Object.values(point).some(Number.isNaN))) return problem('Type numbers only.');
				if (points.some(point => Object.values(point).includes(null))) return [];
				const plane = Geometry.threePoints(...points);
				return plane ? [result(sayPlane(plane), sayBoth(plane), 'This is only right if all three points are on one flat surface, with no fault or fold between them.'), ...figures([{ block: { planes: [rounded(plane)] } }])] : [result('No answer', 'The points are in a straight line, or two are the same. Any number of planes fit.')];
			} },
	};
	let removed = [];
	function addOne() {
		const isLine = data.typed['net-kind'] === 'line', made = isLine ? readLine('net') : readPlane('net');
		if (!made) { $('tool-answer').prepend(result('', isLine ? LINE_RANGE : PLANE_RANGE)); return; }
		data.net.push(made);
		for (const id of ['net-direction', 'net-dip', 'net-trend', 'net-plunge']) { delete data.typed[id]; if ($(`box-${id}`)) $(`box-${id}`).value = ''; }
		keep();
		showAnswer();
	}
	function addMany() {
		const isLine = data.typed['net-kind'] === 'line', rows = $('net-paste').value.split('\n').filter(row => /\d/.test(row)), bad = [];
		for (const row of rows) {
			const [first, second] = cells(row).map(parseFloat), [direction, dip] = isLine || byDirection() ? [second, first] : [first, second];
			if (!(direction >= 0 && direction <= 360 && Math.abs(dip) <= 90)) { bad.push(row); continue; }
			data.net.push(isLine ? { trend: Geometry.around(direction), plunge: Math.abs(dip) } : { strike: Geometry.around(byDirection() ? direction - 90 : direction), dip: Math.abs(dip) });
		}
		$('net-paste').value = bad.join('\n');
		$('net-paste-status').textContent = `Added ${rows.length - bad.length}.${bad.length ? ` ${bad.length} couldn\u2019t be read, and ${bad.length === 1 ? 'is' : 'are'} still in the box.` : ''}`;
		keep();
		showAnswer();
	}
	function showCoreList() {
		const rows = String(data.typed['core-paste'] ?? '').split('\n').filter(row => /\d/.test(row)).map(row => {
			const all = cells(row), [trend, plunge, alpha, beta] = all.slice(-4).map(Number), name = all.slice(0, -4).join(' ');
			const isGood = all.length >= 4 && isIn(trend, 0, 360) && isIn(plunge, -90, 90) && isIn(alpha, 0, 90) && isIn(beta, 0, 360);
			return { name, alpha, beta, plane: isGood ? Geometry.planeFromCore({ trend: Geometry.around(trend), plunge: Math.abs(plunge) }, alpha, betaIn(beta)) : null, row };
		}), good = rows.filter(({ plane }) => plane);
		if (!$('core-list')) return;
		const both = plane => byDirection() ? [rounded(plane).dip, three(rounded(plane).strike + 90)] : [three(rounded(plane).strike), rounded(plane).dip], heads = ['', 'Alpha', 'Beta', ...(byDirection() ? ['Dip', 'Dip direction'] : ['Strike', 'Dip'])];
		$('core-list').replaceChildren(...(rows.length ? [el('div', { className: 'table-wrap' }, el('table', {}, el('thead', {}, el('tr', {}, ...heads.map(textContent => el('th', { textContent })))), el('tbody', {}, ...rows.map(({ name, alpha, beta, plane, row }) => plane ? el('tr', {}, ...[name, alpha, beta, ...both(plane)].map(value => el('td', { textContent: String(value) }))) : el('tr', {}, el('td', { colSpan: 5, textContent: `Can\u2019t read \u201c${row.trim()}\u201d` })))))),
			...(good.length ? [el('div', { className: 'row' }, el('button', { type: 'button', textContent: 'Copy the table', async onclick() { let said = 'Copied'; try { await navigator.clipboard.writeText([heads, ...good.map(({ name, alpha, beta, plane }) => [name, alpha, beta, ...both(plane)])].map(cells => cells.join('\t')).join('\n')); } catch (e) { said = 'Couldn\u2019t copy'; } this.textContent = said; } }), el('button', { type: 'button', textContent: `Add ${good.length === 1 ? 'it' : `all ${good.length}`} to the stereonet`, onclick() { data.net.push(...good.map(({ plane }) => plane)); keep(); this.textContent = 'Added'; this.disabled = true; } }))] : [])] : []));
	}
	for (const [id, { name }] of Object.entries(TOOLS)) $('tool-names').append(el('label', {}, el('input', { type: 'radio', name: 'tool', value: id }), el('span', { textContent: name })));
	$('tool-names').addEventListener('change', e => showTool(e.target.value));
	function showTool(id) {
		data.typed.tool = TOOLS[id] ? id : 'stereonet';
		keep();
		document.querySelector(`[name="tool"][value="${data.typed.tool}"]`).checked = true;
		const { about, fields } = TOOLS[data.typed.tool];
		$('tool-about').textContent = about;
		$('tool-fields').replaceChildren(...fields());
		showAnswer();
	}
	function showAnswer() {
		const { answer, after } = TOOLS[data.typed.tool];
		$('tool-answer').replaceChildren(...answer());
		if (after) after();
	}

	// ── Tabs ─────────────────────────────────────
	function showView(name) { const tab = document.querySelector(`[name="view"][value="${name}"]`); if (!tab.checked) { tab.checked = true; showTab(); tab.dispatchEvent(new Event('change', { bubbles: true })); } }
	function showTab() { const picked = document.querySelector('[name="view"]:checked').value; for (const name of ['learn', 'practice', 'tools']) $(`view-${name}`).hidden = name !== picked; }
	$('tabs').addEventListener('change', showTab);

	showLessons();
	newProblem();
	showTool(data.typed.tool);
	showTab();
})();
