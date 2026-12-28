(function () {
	const { three } = Practice, whole = Math.round;

	const figures = (specs, turned) => specs.flatMap(spec => spec.block ? [figure(spec, turned), hint()] : [figure(spec)]);
	// The lessons, the problems and the tabs are the shared part of every guide: learn.js
	const learn = Learn({ key: 'structure-guide', more: { net: [] }, drawings: figures }), { $, el, data, keep, start, isIn, box, pasteBox, pills, result, problem, showTool, showAnswer } = learn;
	// ToolParts is in learn-parts.js, and Amounts in the guides' amounts.js. Map coordinates run to millions, so a comma is for thousands
	const { typed, pair, trio, note, table, select, example, UNREAD } = ToolParts(learn), { given: number, or, unread, needs, below } = Amounts(typed), { say } = Draw, metres = value => `${say(value, 3)} m`;

	// ── A drawing. A block can be turned, by dragging it or with the arrow keys ──
	function figure(spec, turned = {}) {
		turned.by ??= 335;  // the compass direction you're looking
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

	// ── Tools: typing planes and lines ──
	const byDirection = () => data.typed.format === 'direction';  // dip and dip direction, not strike and dip
	const readPlane = id => { const direction = number(`${id}-direction`), dip = number(`${id}-dip`); return isIn(direction, 0, 360) && isIn(dip, 0, 90) ? { strike: Geometry.around(byDirection() ? direction - 90 : direction), dip } : null; };
	const readLine = id => { const trend = number(`${id}-trend`), plunge = number(`${id}-plunge`); return isIn(trend, 0, 360) && isIn(plunge, -90, 90) ? { trend: Geometry.around(trend), plunge: Math.abs(plunge) } : null; };
	const rounded = plane => { const strike = whole(plane.strike) % 360; return { strike, dip: whole(plane.dip) }; };
	const sayPlane = plane => { const { strike, dip } = rounded(plane); return dip === 0 ? 'Flat' : `${three(strike)}/${Practice.two(dip)}${dip < 90 ? ` ${Practice.compass(strike + 90)}` : ''}`; };
	const sayBoth = plane => rounded(plane).dip === 0 ? 'It has no strike.' : `Strike ${three(rounded(plane).strike)}, dipping ${rounded(plane).dip}°${rounded(plane).dip < 90 ? ` towards ${three(rounded(plane).strike + 90)}` : ''}. As dip and dip direction: ${rounded(plane).dip}/${three(rounded(plane).strike + 90)}.`;
	const sayLine = ({ trend, plunge }) => Practice.lineText({ trend: whole(trend), plunge: whole(plunge) });
	const isBadPlane = id => [`${id}-direction`, `${id}-dip`].every(part => number(part) !== null) && !readPlane(id);
	const PLANE_RANGE = 'The direction goes from 0 to 360, and the dip from 0 to 90.', LINE_RANGE = 'The direction goes from 0 to 360, and the dip or plunge up to 90.';

	const planeBoxes = (id, name) => [el('h3', { textContent: name }), el('div', { className: 'pair' }, box(`${id}-direction`, byDirection() ? 'Dip direction' : 'Strike', byDirection() ? '135' : '045'), box(`${id}-dip`, 'Dip', '60'))];
	const lineBoxes = (id, name, [trend, plunge] = ['Trend', 'Plunge']) => [el('h3', { textContent: name }), el('div', { className: 'pair' }, box(`${id}-trend`, trend, '320'), box(`${id}-plunge`, plunge, '60'))];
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

	const sureOf = planes => { const { sure, kappa } = Geometry.spread(planes.map(Geometry.poleVector)); return Number.isFinite(kappa) ? `It’s good to about ${sure < 1 ? 'one degree' : `${whole(sure)}°`} either way, 19 times out of 20 (Fisher’s kappa is ${say(kappa, 2)}). That’s for scatter only: it can’t see a compass that’s off.` : ''; };
	const copyButton = rows => el('button', { type: 'button', textContent: 'Copy the table', async onclick() { let said = 'Copied'; try { await navigator.clipboard.writeText(rows.map(cells => cells.join('\t')).join('\n')); } catch (e) { said = 'Couldn’t copy'; } this.textContent = said; } });
	const netButton = planes => el('button', { type: 'button', textContent: `Add ${planes.length === 1 ? 'it' : `all ${planes.length}`} to the stereonet`, onclick() { data.net.push(...planes); keep(); this.textContent = 'Added'; this.disabled = true; } });
	const cells = line => line.trim().replace(/\u2212/g, '-').split(/[\s,;/→]+/).filter(Boolean);
	const TOOLS = {
		stereonet: { name: 'Stereonet', about: 'Plots planes and lines. With three planes or more, it also works out their average, and the axis if they’re folded.', fields: () => [formatPills(),
			pills('net-kind', 'Add a', [['plane', 'Plane'], ['line', 'Line']], () => showTool('stereonet')),
			...(data.typed['net-kind'] === 'line' ? lineBoxes('net', 'Line') : planeBoxes('net', 'Plane')),
			el('div', { className: 'row' }, el('button', { type: 'button', className: 'main', id: 'net-add', textContent: 'Add it', onclick: addOne })),
			el('details', {}, el('summary', { textContent: 'Paste a list' }), el('label', { htmlFor: 'net-paste', textContent: `One ${data.typed['net-kind'] === 'line' ? 'line on each row: plunge, then trend' : `plane on each row: ${byDirection() ? 'dip, then dip direction' : 'strike, then dip'}`}` }), el('textarea', { id: 'net-paste', rows: 5, placeholder: data.typed['net-kind'] === 'line' ? '35 120' : byDirection() ? '60 135' : '045 60' }), el('div', { className: 'row' }, el('button', { type: 'button', id: 'net-paste-add', textContent: 'Add them', onclick: addMany })), el('p', { id: 'net-paste-status', className: 'muted' })),
			pills('net-show', 'Show planes as', [['circles', 'Curves'], ['poles', 'Poles'], ['', 'Both']]), pills('net-crowd', 'Lines around crowded poles', [['', 'No'], ['yes', 'Yes']]), pills('net-angle', 'Net', [['', 'Equal area (Schmidt)'], ['equal', 'Equal angle (Wulff)']])],
			answer() {
				const planes = data.net.filter(({ strike }) => strike !== undefined), lines = data.net.filter(({ trend }) => trend !== undefined), show = data.typed['net-show'] ?? 'circles', equalAngle = Boolean(data.typed['net-angle']);
				const many = planes.length > 2 ? Geometry.summary(planes) : null, isFold = many && many.shape === 'girdle';
				const drawn = { equalAngle, ...(data.typed['net-crowd'] && planes.length > 2 ? { crowd: planes.map(Geometry.pole) } : {}), planes: [...(show === 'poles' ? [] : planes.map((plane, i) => planes.length > 2 ? { ...plane, look: 'many' } : { ...plane, look: `plane-${i + 1}` })), ...(isFold ? [{ ...Geometry.planeFromPole(Geometry.lineVector(many.axis)), look: 'girdle' }] : [])], poles: show === 'circles' ? [] : planes.map(Geometry.pole), lines: [...lines, ...(isFold ? [{ ...many.axis, look: 'axis' }] : [])] };
				const meets = planes.length === 2 ? Geometry.intersection(...planes) : null;
				if (meets) drawn.lines.push(meets);
				return [figure({ net: drawn }), ...(meets ? [result(`They meet at ${sayLine(meets)}`, `The planes are ${whole(Geometry.angleOfPlanes(...planes))}° apart.`)] : []),
					...(many ? [many.shape === 'cluster' ? result(`About ${sayPlane(many.mean)}`, `The average of ${planes.length} planes, and they’re close together. ${sayBoth(many.mean)}`, sureOf(planes)) : isFold ? result(`Fold axis ${sayLine(many.axis)}`, 'The poles spread along a curve (dashed), as they do in a fold. The triangle is the axis.') : result('No clear pattern', `They’re neither one cluster nor one band. They may be two or more sets, so plot each by itself. The average, for what it’s worth, is ${sayPlane(many.mean)}.`)] : []),
					...(data.net.length ? [el('ul', { className: 'net-list' }, ...data.net.map((entry, i) => { const words = entry.strike === undefined ? `Line ${sayLine(entry)}` : `Plane ${sayPlane(entry)}`, remove = el('button', { type: 'button', textContent: 'Remove', onclick: () => { data.net.splice(i, 1); keep(); showAnswer(); } }); remove.setAttribute('aria-label', `Remove ${words}`); return el('li', {}, el('span', { textContent: words }), remove); })), el('button', { type: 'button', id: 'net-clear', textContent: 'Remove them all', onclick: () => { removed = data.net; data.net = []; keep(); showAnswer(); } })] : removed.length ? [el('button', { type: 'button', id: 'net-undo', textContent: 'Put them back', onclick: () => { data.net = removed; removed = []; keep(); showAnswer(); } })] : [])];
			} },
		convert: { name: 'Convert a list', about: 'Fixes readings for declination, and writes them every way. It reads 045/60, 045/60 SE and N45E 60SE.', fields: () => [formatPills(), pasteBox('convert-list', `One on each row. Numbers alone are read as ${byDirection() ? 'dip, then dip direction' : 'strike, then dip'}.`, 'N45E 60SE\n045/60\n220/35 NW'), box('convert-off', 'Declination to add (east is above zero, west is below)', '0', 'text'), example('convert', { 'convert-list': 'N45E 60SE\n045/60\n220/35 NW\n135 80', 'convert-off': '9', format: 'strike' })],
			answer() {
				const off = number('convert-off') ?? 0, rows = String(typed('convert-list')).split('\n').filter(row => /\d/.test(row)).map(row => ({ row: row.trim(), plane: Geometry.planeFromText(row, byDirection()) }));
				if (!isIn(off, -180, 180)) return problem('Declination goes from −180 to 180.');
				if (!rows.length) return [];
				const good = rows.filter(({ plane }) => plane).map(({ row, plane }) => ({ row, plane: { strike: Geometry.around(plane.strike + off), dip: plane.dip } })), bad = rows.filter(({ plane }) => !plane), heads = ['Typed', 'Strike / dip', 'Dip / direction', 'Quadrant'], lines = good.map(({ row, plane }) => [row, sayPlane(plane), `${Practice.two(plane.dip)}/${three(whole(plane.strike + 90))}`, Geometry.inQuarters(plane)]);
				return [...(good.length ? [result(`${good.length} converted`, off ? `${say(Math.abs(off), 3)}° ${off > 0 ? 'added to' : 'taken from'} each direction.` : 'Nothing added for declination.'), table(heads, lines), el('div', { className: 'row' }, copyButton([heads, ...lines]), netButton(good.map(({ plane }) => plane)))] : []), ...(bad.length ? [note(`Can’t read: ${bad.map(({ row }) => row).join('; ')}. The letters after the dip have to point across the strike, not along it.`)] : [])];
			} },
		core: { name: 'Core angles', about: 'Alpha and beta from oriented core, turned into a real strike and dip.', fields: () => [formatPills(), ...lineBoxes('hole', 'The hole, at that depth', ['Azimuth', 'Dip, down']), el('h3', { textContent: 'The structure' }), el('div', { className: 'pair' }, box('alpha', 'Alpha', '40'), box('beta', 'Beta', '60')), el('div', { className: 'pair' }, box('gamma', 'Gamma, for a line on it', '30'), box('length', 'Length in the core', '12.5')), note('The last two are only if you want them. Gamma is measured on the plane, clockwise looking down the hole, from the down-hole end of the ellipse. The length gives you the true thickness.'), conventions(),
			el('details', {}, el('summary', { textContent: 'Do a whole list' }), el('label', { htmlFor: 'core-paste', textContent: 'On each row: azimuth, dip, alpha, beta. A depth or a name can go first.' }), Object.assign(el('textarea', { id: 'core-paste', rows: 5, placeholder: '101.4 320 -60 40 60', value: data.typed['core-paste'] ?? '' }), { oninput() { data.typed['core-paste'] = this.value; keep(); showCoreList(); } }), el('div', { id: 'core-list' }))],
			answer() {
				const hole = readLine('hole'), alpha = number('alpha'), beta = number('beta'), gamma = number('gamma'), length = number('length');
				if (alpha !== null && !isIn(alpha, 0, 90)) return problem('Alpha goes from 0 to 90.');
				if (beta !== null && !isIn(beta, 0, 360)) return problem('Beta goes from 0 to 360.');
				if (gamma !== null && !isIn(gamma, -360, 360)) return problem('Gamma goes from 0 to 360.');
				if (!hole && number('hole-trend') !== null && number('hole-plunge') !== null) return problem(LINE_RANGE);
				const thick = alpha !== null && length > 0 ? `True thickness: ${Geometry.trueThickness(length, alpha).toFixed(2)}, from ${length} in the core.` : '';
				if (!hole || alpha === null || beta === null) return thick ? [result('', thick)] : [];
				const plane = Geometry.planeFromCore(hole, alpha, betaIn(beta)), line = gamma === null ? null : Geometry.lineInCore(hole, alpha, betaIn(beta), gamma);
				return [result(sayPlane(plane), sayBoth(plane), line ? `The line on it points ${sayLine(line)}, a rake of ${whole(Geometry.rakeOf(plane, line))}° from the ${three(whole(plane.strike))} end.` : '', thick, alpha > 65 ? 'Alpha is high, so the tip of the ellipse is hard to find and beta may be well off. Here that changes the answer less than you’d think.' : '', hole.plunge > 85 ? VERTICAL : ''), el('button', { type: 'button', textContent: 'Add to the stereonet', onclick() { data.net.push({ strike: plane.strike, dip: plane.dip }, ...(line ? [line] : [])); keep(); this.textContent = 'Added'; this.disabled = true; } }), figure({ core: { alpha: Math.max(alpha, 8), beta: betaIn(beta) } }), ...figures([{ block: { planes: [rounded(plane)], line: hole } }])];
			}, after: () => showCoreList() },
		rings: { name: 'Unoriented core', about: 'How a structure lies, from alpha alone, in two or more holes that go in different directions.', fields: () => [formatPills(), pasteBox('rings-list', 'On each row: the hole’s azimuth and dip at that depth, then alpha. A name can go first.', 'H1 060 -60 50\nH2 330 -55 35'), example('rings', { 'rings-list': 'H1 060 -60 42\nH2 330 -55 64\nH3 200 -70 17' })],
			answer() {
				const rows = String(typed('rings-list')).split('\n').filter(row => /\d/.test(row)).map(row => { const all = cells(row), [trend, plunge, alpha] = all.slice(-3).map(Number), isGood = all.length >= 3 && isIn(trend, 0, 360) && isIn(plunge, -90, 90) && isIn(alpha, 0, 90); return isGood ? { name: all.slice(0, -3).join(' '), hole: { trend: Geometry.around(trend), plunge: Math.abs(plunge) }, alpha } : { bad: row.trim() }; }), bad = rows.find(row => row.bad);
				if (bad) return problem(`Can’t read “${bad.bad}”. It needs three numbers: azimuth, dip and alpha.`);
				if (!rows.length) return [];
				if (rows.length < 2) return problem('It needs at least two holes.');
				const found = Geometry.planesFromAlphas(rows), best = found.filter(({ off }) => off < (found[0]?.off ?? 0) + 3).slice(0, 4), drawn = figure({ net: { cones: rows.map(({ hole, alpha }) => ({ hole, alpha: Math.min(alpha, 89.5) })), lines: rows.map(({ hole }) => hole), poles: best.map(Geometry.pole) } }), isAlike = rows.every(({ hole }) => Geometry.angleBetween(Geometry.lineVector(hole), Geometry.lineVector(rows[0].hole)) < 10);
				if (isAlike) return [result('No answer', 'These holes all go nearly the same way, so their rings lie on top of each other. You need one in another direction.'), drawn];
				if (!found.length || found[0].off > 12) return [result('Nothing fits', 'No one plane gives all those alphas. One may be wrong, or the structure bends, or they’re not the same structure.'), drawn];
				return [result(best.length === 1 ? sayPlane(best[0]) : `${best.length} planes fit`, best.length === 1 ? sayBoth(best[0]) : `They’re ${best.map(sayPlane).join(', ')}. Use an outcrop, a section or another hole to choose.`, rows.length > 2 ? `The worst alpha is off by ${whole(best[0].off)}°.${best[0].off > 6 ? ' That’s a lot, so check them.' : ''}` : ''), drawn, note('Rings are every pole that fits one hole. The squares are the holes, and the dots are the answers.'), el('div', { className: 'row' }, netButton(best.map(({ strike, dip }) => ({ strike, dip }))))];
			} },
		plan: { name: 'Plan a hole', about: 'What a hole should show when it cuts a structure you already know, and how squarely it cuts it.', fields: () => [formatPills(), ...planeBoxes('target', 'The structure'), ...lineBoxes('plan', 'The hole', ['Azimuth', 'Dip, down']), conventions()],
			answer() {
				const plane = readPlane('target'), hole = readLine('plan');
				if (isBadPlane('target')) return problem(PLANE_RANGE);
				if (!plane) return [];
				const best = Geometry.lineFrom(Geometry.poleVector(plane)), square = best.plunge < 0.5 ? `A level hole towards ${three(whole(best.trend))} would cut it dead square.` : `A hole towards ${three(whole(best.trend))} at ${whole(best.plunge)}° would cut it dead square.`;
				if (!hole) return [result('', square)];
				const { alpha, beta } = Geometry.coreFromPlane(hole, plane), part = Geometry.sin(alpha);
				return [result(`Alpha ${whole(alpha)}°, beta ${beta === null ? 'any' : `${whole(betaOut(beta)) % 360}°`}`, alpha < 1 ? 'The hole runs along it, and may never cut it.' : `The true thickness is ${whole(part * 100)}% of the length in the core.`, alpha >= 1 && alpha < 30 ? 'That’s a poor angle. The hole runs down the structure more than through it.' : '', square, hole.plunge > 85 ? VERTICAL : ''), figure({ core: { alpha: Math.max(alpha, 8), beta: beta ?? 0 } }), ...figures([{ block: { planes: [plane], line: hole } }])];
			} },
		planes: { name: 'Intersection of planes', about: 'Where two planes meet, and the angle between them.', fields: () => [formatPills(), ...planeBoxes('one', 'First plane'), ...planeBoxes('two', 'Second plane')],
			answer() {
				const one = readPlane('one'), two = readPlane('two');
				if (isBadPlane('one') || isBadPlane('two')) return problem(PLANE_RANGE);
				if (!one || !two) return [];
				const line = Geometry.intersection(one, two), apart = Geometry.angleOfPlanes(one, two);
				return [line ? result(sayLine(line), `They meet along a line plunging ${whole(line.plunge)}° towards ${three(whole(line.trend))}, and are ${whole(apart)}° apart.`, apart < 15 ? 'They’re nearly parallel, so a small error in either one moves this line a long way.' : '') : result('Parallel', 'They never meet.'), figure({ net: { planes: [one, two], lines: line ? [line] : [] } }), ...figures([{ block: { planes: [one, two] } }])];
			} },
		limbs: { name: 'Describe a fold', about: 'Its axis, tightness and lean, from one strike and dip on each limb.', fields: () => [formatPills(), ...planeBoxes('limb1', 'First limb'), ...planeBoxes('limb2', 'Second limb'), pills('limb-over', 'Upside down', [['', 'Neither'], ['1', 'The first'], ['2', 'The second']]), example('limbs', { 'limb1-direction': '010', 'limb1-dip': '40', 'limb2-direction': '215', 'limb2-dip': '65', 'limb-over': '', format: 'strike' })],
			answer() {
				const one = readPlane('limb1'), two = readPlane('limb2');
				if (isBadPlane('limb1') || isBadPlane('limb2')) return problem(PLANE_RANGE);
				if (!one || !two) return [];
				const { axis, between, axial } = Geometry.foldFrom(one, two, Number(typed('limb-over', '')) || undefined);
				if (!axis || !axial) return [result('No axis', 'The two limbs are parallel. Either it’s not a fold, or it’s isoclinal, and you’ll have to find the hinge.')];
				const lean = Facts.called(Facts.LEANS, axial.dip), plunge = Facts.called(Facts.PLUNGES, axis.plunge);
				return [result(`${Facts.called(Facts.TIGHT, between)}, ${lean}, ${plunge}`, `The axis is ${sayLine(axis)}, and the limbs are ${whole(between)}° apart.`, `The axial surface, halfway between them, is ${sayPlane(axial)}. A cleavage from the same folding should lie close to that.`, between > 150 ? 'It’s so gentle that small errors swing the axis a long way.' : ''), figure({ net: { planes: [one, two, { ...axial, look: 'girdle' }], lines: [{ ...axis, look: 'axis' }] } }), note('The triangle is the axis, and the dashed curve is the axial surface. It’s only as good as those two readings: with more, use Stereonet.')];
			} },
		apparent: { name: 'Apparent dip', about: 'How steep a plane looks on a vertical section that isn’t square to its strike.', fields: () => [formatPills(), ...planeBoxes('bed', 'The plane'), box('section', 'The section runs towards', '100'), box('section-times', 'Stretched upward, times (if it is)', '1')],
			answer() {
				const plane = readPlane('bed'), section = number('section'), times = number('section-times') ?? 1;
				if (isBadPlane('bed') || (section !== null && !isIn(section, 0, 360))) return problem(PLANE_RANGE);
				if (!plane || section === null) return [];
				if (!(times > 0 && times <= 1000)) return problem('It has to be stretched by something above zero.');
				const seen = Geometry.apparentDip(plane, section);
				if (!seen) return [result('Not a line', 'The section runs along this vertical plane.')];
				return [result(`${whole(seen.plunge)}°`, seen.plunge < 0.5 ? 'It looks flat on this section.' : `Going down towards ${three(whole(seen.trend))}. The true dip is ${whole(plane.dip)}°.`, times !== 1 && seen.plunge >= 0.5 ? `On a section stretched ${say(times, 3)} times, draw it at ${whole(Forces.stretched(seen.plunge, times))}°.` : ''), ...figures([{ block: { planes: [plane], section } }])];
			} },
		rake: { name: 'Rake', about: 'A line that lies in a plane, such as scratches on a fault. Type its rake, or its trend and plunge.', fields: () => [formatPills(), ...planeBoxes('fault', 'The plane'), pills('rake-from', 'You have', [['', 'The rake'], ['line', 'Trend and plunge']], () => showTool('rake')), ...(data.typed['rake-from'] ? lineBoxes('scratch', 'The line') : [box('rake', 'Rake, down from the strike end you face by the right-hand rule', '40')])],
			answer() {
				const plane = readPlane('fault'), typed = data.typed['rake-from'] ? readLine('scratch') : null, rake = typed && plane ? Geometry.rakeOf(plane, typed) : number('rake');
				if (isBadPlane('fault')) return problem(PLANE_RANGE);
				if (!plane || rake === null || (data.typed['rake-from'] && !typed)) return [];
				if (!isIn(rake, 0, 180)) return problem('The rake goes from 0 to 180.');
				const line = Geometry.lineFromRake(plane, rake), off = typed ? 90 - Geometry.angleBetween(Geometry.poleVector(plane), Geometry.lineVector(typed)) : 0;
				const steep = rake > 90 ? 180 - rake : rake, moved = steep <= 20 ? 'If these are fault scratches, it moved mostly sideways.' : steep >= 70 ? 'If these are fault scratches, it moved mostly up and down.' : 'If these are fault scratches, it moved both sideways and up and down.';
				return [typed ? result(`Rake ${whole(rake)}°`, `Measured from the ${three(whole(plane.strike))} end.`, off > 3 ? `But that line isn’t in the plane: it’s ${whole(off)}° off. Check the measurements.` : '', moved) : result(sayLine(line), `Plunging ${whole(line.plunge)}° towards ${three(whole(line.trend))}. The rake is from the ${three(whole(plane.strike))} end.`, moved), ...figures([{ block: { planes: [plane], line: typed || line, rake } }])];
			} },
		points: { name: 'Three points', about: 'The strike and dip of a surface from three places that hit it, such as three drill holes or three outcrops.', fields: () => [...['A', 'B', 'C'].flatMap(name => [el('h3', { textContent: `Point ${name}` }), el('div', { className: 'pair pair-3' }, ...['East', 'North', 'Elevation'].map(part => box(`${name}-${part.toLowerCase()}`, part, '', part === 'Elevation' ? 'text' : 'decimal')))]), el('p', { className: 'muted', textContent: 'Use the same unit for all of them. For a depth, put a minus in front.' })],
			answer() {
				const points = ['A', 'B', 'C'].map(name => ({ east: number(`${name}-east`), north: number(`${name}-north`), up: number(`${name}-elevation`) }));
				if (points.some(point => Object.values(point).some(Number.isNaN))) return problem('Type numbers only.');
				if (points.some(point => Object.values(point).includes(null))) return [];
				const plane = Geometry.threePoints(...points);
				return plane ? [result(sayPlane(plane), sayBoth(plane), 'This is only right if all three points are on one flat surface, with no fault or fold between them.'), ...figures([{ block: { planes: [rounded(plane)] } }])] : [result('No answer', 'The points are in a straight line, or two are the same. Any number of planes fit.')];
			} },
		ground: { name: 'Outcrop trace', about: 'How thick a bed is from a walk across it, or how deep it is over there.', fields: () => [formatPills(), pills('ground-what', 'Find', [['', 'How thick'], ['deep', 'How deep']], () => showTool('ground')), ...planeBoxes('ground', 'The bed or vein'), ...(typed('ground-what') ? [pair(box('ground-towards', 'You go towards', '135'), box('ground-far', 'How far, on the map', '100')), box('ground-rise', 'How much you climb (below zero for down)', '0', 'text')] : [pair(box('ground-towards', 'You walk towards', '135'), box('ground-far', 'Edge to edge, along the ground', '40')), box('ground-slope', 'The ground climbs, degrees (below zero for down)', '0', 'text')]), example('ground', { 'ground-direction': '045', 'ground-dip': '50', 'ground-towards': '120', 'ground-far': '85', 'ground-slope': '-10', 'ground-rise': '-15', format: 'strike' })],
			answer() {
				const plane = readPlane('ground'), towards = number('ground-towards'), far = number('ground-far'), isDeep = Boolean(typed('ground-what')), slope = or('ground-slope'), rise = or('ground-rise');
				if (isBadPlane('ground') || (towards !== null && !isIn(towards, 0, 360))) return problem(PLANE_RANGE);
				if (unread(['ground-far', 'ground-slope', 'ground-rise'])) return problem(UNREAD);
				if (!plane || towards === null || far === null) return [];
				if (!(far > 0)) return problem('How far? It has to be above zero.');
				if (!isDeep) {
					if (!isIn(slope, -89, 89)) return problem('The slope goes from −89 to 89.');
					const thick = Forces.acrossBed(plane, { far, towards, slope }), share = thick / far;
					return [result(`${say(thick, 3)} thick`, `In the same unit as your ${say(far, 4)} along the ground: ${whole(share * 100)}% of it.`, share < 0.17 ? 'You walked nearly along it, so a small error makes a big difference. Try to cross it more squarely.' : '')];
				}
				if (plane.dip > 89.5) return [result('Straight down', 'It’s vertical, so it’s below where it comes up, and nowhere else.')];
				const deep = Forces.depthTo(plane, { far, towards, rise });
				return [result(deep > 0 ? `${say(deep, 3)} below you` : deep < 0 ? 'It’s gone' : 'Right at your feet', deep > 0 ? 'Straight down, in the same unit as your distance.' : deep < 0 ? `It would have been ${say(-deep, 3)} above you, and has worn away.` : '', 'That’s if it keeps the same dip all the way.')];
			} },
		untilt: { name: 'Bed restoration', about: 'How something lay before the beds around it were tilted.', fields: () => [formatPills(), ...planeBoxes('tilt', 'The beds'), pills('tilt-over', 'The beds are', [['', 'The right way up'], ['yes', 'Overturned']]), pills('tilt-kind', 'What’s in them is a', [['', 'Plane'], ['line', 'Line']], () => showTool('untilt')), ...(typed('tilt-kind') ? lineBoxes('inside', 'The line') : planeBoxes('inside', 'The plane')), example('untilt', { 'tilt-direction': '120', 'tilt-dip': '50', 'tilt-over': '', 'tilt-kind': '', 'inside-direction': '110', 'inside-dip': '66', format: 'strike' })],
			answer() {
				const bed = readPlane('tilt'), isLine = Boolean(typed('tilt-kind')), thing = isLine ? readLine('inside') : readPlane('inside'), isOver = Boolean(typed('tilt-over'));
				if (isBadPlane('tilt') || (!isLine && isBadPlane('inside'))) return problem(PLANE_RANGE);
				if (!bed || !thing) return [];
				if (isLine) { const vector = Geometry.layFlat(bed, Geometry.lineVector(thing), isOver), up = Math.asin(Math.max(-1, Math.min(1, vector[2]))) * 180 / Math.PI, trend = Geometry.around(Math.atan2(vector[0], vector[1]) * 180 / Math.PI); return [result(Math.abs(up) > 89.5 ? 'Straight up and down' : `Towards ${three(whole(trend))}`, Math.abs(up) < 0.5 ? 'It was level.' : `That end pointed ${whole(Math.abs(up))}° ${up < 0 ? 'down' : 'up'}.`), figure({ net: { planes: [bed], lines: [thing] } }), note('That’s how they lie now. The curve is the beds.')]; }
				const flat = Geometry.planeFromPole(Geometry.layFlat(bed, Geometry.poleVector(thing), isOver));
				return [result(sayPlane(flat), sayBoth(flat), rounded(flat).dip ? `If it’s a cross-bed, the water or wind went towards ${three(whole(flat.strike + 90))}.` : 'It was parallel to the beds.', bed.dip > 40 && !isOver ? 'With this much tilt, make sure the fold’s own plunge isn’t part of it.' : ''), figure({ net: { planes: [thing, flat] } }), note('The first curve is how it lies now, and the second is before the tilt.')];
			} },
		slip: { name: 'Fault slip', about: 'Real slip, from how far a bed looks shifted along the fault on a map, and the scratches.', fields: () => [formatPills(), ...planeBoxes('slipped', 'The fault'), ...planeBoxes('marker', 'The bed or vein it shifted'), pair(box('slip-shift', 'Shift along the fault, on the map', '50'), box('slip-rake', 'Rake of the scratches', '40')), example('slip', { 'slipped-direction': '090', 'slipped-dip': '60', 'marker-direction': '010', 'marker-dip': '45', 'slip-shift': '50', 'slip-rake': '60', format: 'strike' }), note('The rake is from the strike end you face by the right-hand rule. This takes the ground as level.')],
			answer() {
				const fault = readPlane('slipped'), bed = readPlane('marker'), shift = number('slip-shift'), rake = number('slip-rake');
				if (isBadPlane('slipped') || isBadPlane('marker')) return problem(PLANE_RANGE);
				if (unread(['slip-shift', 'slip-rake'])) return problem(UNREAD);
				if (!fault || !bed || shift === null || rake === null) return [];
				if (!isIn(rake, 0, 180)) return problem('The rake goes from 0 to 180.');
				if (!shift) return problem('If it isn’t shifted, either it didn’t move, or it slid along the bed. This can’t tell which.');
				const made = Forces.slipFrom({ fault, bed, shift, rake });
				if (!made) return [result('The bed can’t tell you', 'The scratches lie almost in the bed, so it could have slid any distance and looked the same. Use a bed or dyke that lies differently.')];
				return [result(`${say(made.slip, 3)} of slip`, `In the same unit as your shift. It looks like ${say(Math.abs(shift), 3)} on the map.`, made.slip > Math.abs(shift) * 10 ? 'That’s far more than it looks, because the scratches lie close to the bed. A small error changes it a lot.' : ''), table(['Part', 'How much'], [['Sideways', say(made.sideways, 3)], ['Along the dip', say(made.dip, 3)], ['Straight up or down (throw)', say(made.up, 3)], ['Level, across the fault (heave)', say(made.heave, 3)]]), ...figures([{ block: { planes: [fault, bed], line: Geometry.lineFromRake(fault, rake), rake } }]), note('Scratches show only the last movement. If a line, such as a fold hinge, is cut on both sides, trust that instead.')];
			} },
		riedel: { name: 'Fault strain', about: 'Which way the small faults, veins and folds beside a strike-slip fault should run.', fields: () => [box('riedel-strike', 'The big fault’s strike', '070'), pills('riedel-way', 'It’s', [['right', 'Right-lateral'], ['left', 'Left-lateral']]), example('riedel', { 'riedel-strike': '070', 'riedel-way': 'right' })],
			answer() {
				const strike = number('riedel-strike'), isRight = typed('riedel-way', 'right') === 'right';
				if (strike === null) return [];
				if (!isIn(strike, 0, 360)) return problem('The strike goes from 0 to 360.');
				const all = Forces.beside(strike, isRight), push = all.find(({ id }) => id === 'T').strike;
				return [result(`Look for veins near ${three(whole(push))}`, `The hardest push was close to ${three(whole(push))}–${three(whole(push) + 180)}.`), table(['Structure', 'Strike', 'It’s'], all.map(({ name, strike, what }) => [name, three(whole(strike)), `${what}.`])), figure({ riedel: { isRight } }), note('The drawing has the big fault running east, so match the angles, not the directions. These are where things start. They turn as the fault moves, and older cracks get used too.')];
			} },
		stress: { name: 'Slip tendency', about: 'How close a fault is to slipping, and which way it would go, for a push from above and two from the sides.', fields: () => [formatPills(), ...planeBoxes('loaded', 'The fault'), el('h3', { textContent: 'The push, in MPa' }), trio(box('stress-up', 'From above', '50'), box('stress-big', 'Most, level', '60'), box('stress-small', 'Least, level', '36')), trio(box('stress-towards', 'The most is towards', '045'), box('stress-water', 'Fluid pressure', '20'), box('stress-mu', 'Friction', '0.6')), example('stress', { 'loaded-direction': '075', 'loaded-dip': '80', 'stress-up': '50', 'stress-big': '60', 'stress-small': '36', 'stress-towards': '045', 'stress-water': '20', 'stress-mu': '0.6', format: 'strike' }), note('Rock weighs about 25 MPa for each km, and water about 10. Friction is 0.6 to 0.85 for most rock, and 0.2 to 0.4 for clay or graphite.')],
			answer() {
				const plane = readPlane('loaded'), ids = ['stress-up', 'stress-big', 'stress-small', 'stress-towards'], [up, big, small, towards] = ids.map(number), water = or('stress-water'), mu = number('stress-mu') ?? 0.6;
				if (isBadPlane('loaded')) return problem(PLANE_RANGE);
				if (unread([...ids, 'stress-water', 'stress-mu'])) return problem(UNREAD);
				if (!plane || [up, big, small, towards].includes(null)) return [];
				if (below(['stress-up', 'stress-big', 'stress-small', 'stress-water']) || !(mu > 0 && mu < 2)) return problem('The pushes can’t be below zero, and friction is usually from 0.2 to 0.85.');
				if (!isIn(towards, 0, 360)) return problem('The direction goes from 0 to 360.');
				if (small > big) return problem('The least level push is more than the most. Swap them.');
				const made = Forces.onFault(plane, { up, big, small, towards, water }), kind = up >= big ? 'normal faulting' : up <= small ? 'thrusting' : 'strike-slip faulting', share = made.tendency / mu, named = made.way && made.shear > 0.05 ? Forces.nameSlip(plane, made.way) : null, extra = mu > 0 ? made.normal - made.shear / mu : 0;
				return [result(made.opens ? 'It would open' : share >= 1 ? 'It would slip' : `${whole(share * 100)}% of the way to slipping`, made.opens ? 'The fluid’s pressure is more than the push that holds it shut.' : `It’s clamped at ${say(made.normal - water, 3)} MPa after the fluid, and pushed sideways at ${say(made.shear, 3)} MPa.`, named ? `If it goes, the movement is ${named.name}, with a rake of ${whole(named.rake)}°.` : 'Nothing’s pushing it either way.', !made.opens && share < 1 ? `It would slip if the fluid got to about ${say(Math.max(0, extra), 3)} MPa.` : '', `These three pushes favour ${kind}.`), ...figures([{ block: { planes: [plane], ...(named ? { line: Geometry.lineFrom(made.way) } : {}) } }]), note('It’s a sketch for understanding, with one push straight down and no cement in the fault. It’s not for deciding whether an injection is safe.')];
			} },
		mohr: { name: 'Mohr’s circle', about: 'Whether rock breaks, and what each surface in it feels.', fields: () => [pair(box('mohr-most', 'Hardest push, σ1, MPa', '110'), box('mohr-least', 'Weakest push, σ3, MPa', '25')), pair(box('mohr-water', 'Fluid pressure, MPa', '10'), box('mohr-angle', 'A surface, degrees from σ1', '30')), pair(box('mohr-mu', 'Friction', '0.6'), box('mohr-grip', 'Strength with no push (cohesion), MPa', '20')), example('mohr', { 'mohr-most': '110', 'mohr-least': '25', 'mohr-water': '10', 'mohr-angle': '30', 'mohr-mu': '0.6', 'mohr-grip': '20' })],
			answer() {
				const ids = ['mohr-most', 'mohr-least', 'mohr-water', 'mohr-angle', 'mohr-mu', 'mohr-grip'];
				if (unread(ids)) return problem(UNREAD);
				if (needs(['mohr-most']) || number('mohr-least') === null) return [];
				if (below(ids)) return problem('Those can’t be below zero here.');
				const [most, least] = [number('mohr-most'), number('mohr-least')], water = or('mohr-water'), angle = number('mohr-angle'), mu = number('mohr-mu') ?? 0.6, grip = number('mohr-grip') ?? 20;
				if (least > most) return problem('The weakest push is more than the hardest. Swap them.');
				if (angle !== null && angle > 90) return problem('The angle goes from 0 to 90.');
				if (!(mu > 0 && mu < 2)) return problem('Friction is usually from 0.2 to 0.85.');
				const { share, needed } = Forces.strength({ most, least, water, mu, grip }), one = angle === null ? null : Forces.onPlane(most, least, angle), old = one ? one.normal - water <= 0 ? Infinity : one.shear / (one.normal - water) : 0;
				return [result(share >= 1 ? 'It breaks' : `It holds, at ${whole(Math.max(0, share) * 100)}%`, share >= 1 ? `New breaks would form about ${whole(Forces.breaksAt(mu))}° from the hardest push.` : `Unbroken rock like this would take a push of about ${say(needed, 3)} MPa.`, one ? `The surface at ${say(angle, 3)}° is clamped at ${say(one.normal - water, 3)} MPa and pushed sideways at ${say(one.shear, 3)} MPa. ${old >= mu ? 'If it’s an old break with no cement, it slips.' : 'Even with no cement, friction holds it.'}` : '', water > least ? 'The fluid’s pressure is more than the weakest push, so a crack could open.' : ''), figure({ mohr: { most, least, water, mu, grip, ...(angle === null ? {} : { angle }) } }), note(water ? 'The pale curve is before the fluid is taken off.' : 'Add fluid pressure, and the circle slides left.')];
			} },
		shear: { name: 'Shear zone', about: 'How much it sheared and how far it moved, from the angle of its foliation.', fields: () => [pair(box('shear-angle', 'Foliation to the zone, degrees', '20'), box('shear-wide', 'How wide the zone is, m', '30')), example('shear', { 'shear-angle': '20', 'shear-wide': '30' })],
			answer() {
				if (unread(['shear-angle', 'shear-wide'])) return problem(UNREAD);
				const angle = number('shear-angle'), wide = number('shear-wide');
				if (angle === null) return [];
				if (!(angle > 0 && angle <= 45)) return problem('It goes from just above 0 up to 45. New foliation starts at 45°, and flattens. If yours is steeper than that, it was there before, or the zone was squashed as well.');
				if (angle > 44.9) return [result('No shear yet', 'New foliation starts at 45°, and flattens as the zone moves.')];
				const shear = Forces.shearFrom(angle), { long } = Forces.stretchOf(shear);
				return [result(`A shear strain of ${say(shear, 2)}`, `A circle would now be ${say(long, 2)} times as long as it was, and ${say(1 / long, 2)} times as wide.`, wide > 0 ? `If it’s the same right across, one side moved about ${metres(shear * wide)} past the other.` : '', angle < 5 ? 'Below about 5°, a degree either way changes this enormously. Call it “a lot”.' : ''), figure({ shear: { strain: Math.min(shear, 6), show: 'foliation' } }), note('Real zones shear most in the middle. Measure the angle every metre or so across, work out each piece, and add them up. It’s for simple shear, with no squashing.')];
			} },
		sense: { name: 'Shear sense', about: 'Turns “top to the right” into a compass direction and a kind of movement.', fields() {
			const isCore = Boolean(typed('sense-from'));
			return [pills('sense-from', 'You saw it', [['', 'On an outcrop'], ['core', 'In oriented core']], () => showTool('sense')), ...(isCore ? [formatPills(), ...lineBoxes('drilled', 'The hole, at that depth', ['Azimuth', 'Dip']), trio(box('sense-alpha', 'Alpha', '50'), box('sense-beta', 'Beta', '120'), box('sense-gamma', 'Gamma', '40')), conventions(), pills('sense-along', 'The up-hole side went', [['', 'The way gamma points'], ['back', 'The other way']]), note('Gamma is the lineation’s, measured clockwise looking down the hole, from the down-hole end of the ellipse. The arrow you measured to is the way gamma points.')]
				: [formatPills(), ...planeBoxes('sheared', 'The foliation, or the fault'), ...lineBoxes('streak', 'The line on it'), box('sense-looking', 'You were looking towards', '000'), pills('sense-went', 'The upper side went', [['', 'Right'], ['left', 'Left'], ['up', 'Up'], ['down', 'Down']])]), example('sense', isCore ? { 'drilled-trend': '315', 'drilled-plunge': '60', 'sense-alpha': '60', 'sense-beta': '10', 'sense-gamma': '170', 'sense-along': '' } : { 'sheared-direction': '045', 'sheared-dip': '60', 'streak-trend': '135', 'streak-plunge': '60', 'sense-looking': '045', 'sense-went': 'up', format: 'strike' })];
			},
			answer() {
				const isCore = Boolean(typed('sense-from')); let plane, way, extra = '';
				if (isCore) {
					const hole = readLine('drilled'), [alpha, beta, gamma] = ['alpha', 'beta', 'gamma'].map(id => number(`sense-${id}`));
					if (unread(['drilled-trend', 'drilled-plunge', 'sense-alpha', 'sense-beta', 'sense-gamma'])) return problem(UNREAD);
					if (!hole || alpha === null || beta === null || gamma === null) return [];
					if (!isIn(alpha, 1, 89) || !isIn(beta, 0, 360) || !isIn(gamma, 0, 360)) return problem('Alpha goes from 1 to 89 here, and beta and gamma from 0 to 360.');
					({ plane, way } = Forces.seenInCore({ hole, alpha, beta: betaIn(beta), gamma, isAlong: !typed('sense-along') }));
					if (hole.plunge > 85) extra = VERTICAL;
				} else {
					const line = readLine('streak'), looking = number('sense-looking'); plane = readPlane('sheared');
					if (isBadPlane('sheared')) return problem(PLANE_RANGE);
					if (unread(['streak-trend', 'streak-plunge', 'sense-looking'])) return problem(UNREAD);
					if (!plane || !line || looking === null) return [];
					if (!isIn(looking, 0, 360)) return problem('The direction you were looking goes from 0 to 360.');
					const off = 90 - Geometry.angleBetween(Geometry.lineVector(line), Geometry.poleVector(plane));
					if (off > 15) return problem(`That line is ${whole(off)}° away from the plane, so it can’t lie on it. Check both.`);
					way = Forces.seenOn({ plane, line, looking: Geometry.around(looking), went: typed('sense-went') || 'right' });
					if (!way) return problem(['up', 'down'].includes(typed('sense-went')) ? 'That line’s nearly level, so up and down don’t work. Use right or left.' : 'Looking that way, the line runs almost towards you or straight up. Use up or down, or look along the strike of something else.');
					const best = Geometry.cross(Geometry.poleVector(plane), Geometry.lineVector(line)), flat = Math.hypot(best[0], best[1]), view = Geometry.lineVector({ trend: looking, plunge: 0 }), askew = flat < 0.35 ? 0 : Geometry.angleBetween(view, [best[0], best[1], 0]);
					if (flat < 0.35) extra = 'The best face here is close to level: look straight down on it.'; else if (askew > 30) extra = `You were looking ${whole(askew)}° away from square to the best face, so check it on a better one.`;
				}
				const { trend, plunge } = Geometry.lineFrom(way), isUp = way[2] > 0, heading = whole(isUp ? trend + 180 : trend), made = Forces.nameSlip(plane, way), isSteep = plunge > 75, upper = plane.dip > 85 ? `It’s close to vertical, so “upper” means the side to the ${Practice.compass(plane.strike + 90)}.` : '';
				return [result(plane.dip < 5 ? `Top to the ${three(heading)}` : `${made.name.charAt(0).toUpperCase()}${made.name.slice(1)}`, plane.dip < 5 ? '' : isSteep ? `The upper side went nearly straight ${isUp ? 'up' : 'down'}.` : `Top to the ${three(heading)} (${Practice.compass(heading)})${plunge < 1 ? ', level' : `, going ${isUp ? 'up' : 'down'} at ${whole(plunge)}°`}.`, `${isCore ? `The plane is ${sayPlane(plane)}, and the line is ${sayLine(Geometry.lineFrom(way))}. ` : ''}The line’s rake is ${whole(Geometry.rakeOf(plane, Geometry.lineFrom(way)))}°, from the strike end you face by the right-hand rule.`, upper, extra), ...figures([{ block: { planes: [plane], line: Geometry.lineFrom(way) } }]), note('The arrow is the line, drawn pointing down, whichever way the rock went. This is only as good as the indicator you read, so get several that agree.')];
			} },
		slope: { name: 'Rock slope stability', about: 'Whether joints could let blocks slide or topple out of a rock face, by direction alone.', fields: () => [formatPills(), ...planeBoxes('slope', 'The rock face'), ...planeBoxes('joint1', 'A joint set'), ...planeBoxes('joint2', 'Another, if there is one'), box('slope-grip', 'Friction angle', '30'), example('slope', { 'slope-direction': '000', 'slope-dip': '70', 'joint1-direction': '320', 'joint1-dip': '60', 'joint2-direction': '045', 'joint2-dip': '55', 'slope-grip': '30', format: 'strike' })],
			answer() {
				const face = readPlane('slope'), joints = ['joint1', 'joint2'].map(readPlane), grip = number('slope-grip') ?? 30;
				if (['slope', 'joint1', 'joint2'].some(isBadPlane)) return problem(PLANE_RANGE);
				if (!face || !joints.some(Boolean)) return [];
				if (!isIn(grip, 0, 60)) return problem('Friction angles go from about 10 for wet clay to 45 for rough rock.');
				const rows = [], drawn = joints.filter(Boolean);
				joints.forEach((joint, i) => { if (!joint) return; const name = i ? 'The second set' : 'The first set', slide = Forces.slides(face, joint, grip), topple = Forces.topples(face, joint, grip); rows.push([`${name}, sliding`, slide.could ? 'Could' : 'No', slide.could ? 'It comes out of the face, and it’s steeper than friction.' : !slide.near ? `It faces ${whole(slide.off)}° away from the way the face does.` : !slide.daylights ? 'It’s as steep as the face or steeper, so it never comes out.' : 'Friction holds it.'], [`${name}, toppling`, topple.could ? 'Could' : 'No', topple.could ? 'Steep, and leaning into the face.' : 'It would have to be steep, and lean into the face.']); });
				if (joints.every(Boolean)) { const wedge = Forces.wedge(face, ...joints, grip); if (wedge) rows.push(['Both, as a wedge', wedge.could ? 'Could' : 'No', `They meet at ${sayLine(wedge.line)}. ${wedge.could ? 'That comes out of the face, and it’s steeper than friction.' : !wedge.daylights ? 'That never comes out of the face.' : 'Friction holds it.'}`]); }
				const could = rows.filter(row => row[1] === 'Could').length;
				return [result(could ? 'It could move' : 'Not by these joints', could ? 'By direction alone. How strong, how long and how wet the joints are decides the rest.' : 'That’s not the same as safe. Other joints, water, blasting and frost can all bring rock down.'), table(['How', 'Could it?', 'Why'], rows), figure({ net: { planes: drawn, lines: joints.every(Boolean) && Geometry.intersection(...joints) ? [Geometry.intersection(...joints)] : [] } }), note('Never use this to decide whether a face is safe to work under. That takes a geotechnical engineer.')];
			} },
		cases: Places.tool({ el, box, result, problem, typed, select }),

		terms: { name: 'Glossary', about: 'What it means, and why it matters. Search, or pick a subject.', fields: () => [box('terms-find', 'Look for', 'pitch, dextral, boudin…', 'search'), select('terms-group', 'Or pick a subject', [...Facts.GROUPS.map(name => [name, name]), ['all', 'All of them']])],
			answer() {
				const wanted = String(typed('terms-find')).trim().toLowerCase(), group = typed('terms-group', Facts.GROUPS[0]), all = Facts.TERMS.filter(one => (wanted || group === 'all' || one.group === group) && (!wanted || `${one.name} ${one.means} ${one.note}`.toLowerCase().includes(wanted))).sort((a, b) => (wanted ? b.name.toLowerCase().includes(wanted) - a.name.toLowerCase().includes(wanted) : 0) || a.name.localeCompare(b.name));
				if (!all.length) return problem('That word isn’t here. Try a shorter piece of it.');
				return [...(all.length === 1 ? [] : [note(`${all.length} words`)]), ...all.map(one => el('div', { className: 'found-item' }, el('h3', { textContent: one.name }), el('p', { textContent: `${one.means}.` }), note(one.note)))];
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
		$('net-paste-status').textContent = `Added ${rows.length - bad.length}.${bad.length ? ` ${bad.length} couldn’t be read, and ${bad.length === 1 ? 'is' : 'are'} still in the box.` : ''}`;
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
		$('core-list').replaceChildren(...(rows.length ? [el('div', { className: 'table-wrap' }, el('table', {}, el('thead', {}, el('tr', {}, ...heads.map(textContent => el('th', { textContent })))), el('tbody', {}, ...rows.map(({ name, alpha, beta, plane, row }) => plane ? el('tr', {}, ...[name, alpha, beta, ...both(plane)].map(value => el('td', { textContent: String(value) }))) : el('tr', {}, el('td', { colSpan: 5, textContent: `Can’t read “${row.trim()}”` })))))),
			...(good.length ? [el('div', { className: 'row' }, copyButton([heads, ...good.map(({ name, alpha, beta, plane }) => [name, alpha, beta, ...both(plane)])]), netButton(good.map(({ plane }) => plane)))] : [])] : []));
	}
	start(TOOLS);
})();
