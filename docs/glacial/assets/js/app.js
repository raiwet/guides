(function () {
	const $ = id => document.getElementById(id);
	const el = (tag, set, ...inside) => { const made = Object.assign(document.createElement(tag), set); made.append(...inside); return made; };
	const { STRENGTH } = Clues;

	// ── What's been picked, kept for this browser tab so a refresh doesn't lose it ──
	const STORAGE_KEY = 'glacial-guide', START = { picks: {}, colour: '', rocks: '', at: 0 };
	let data = { ...START };
	try { data = { ...START, ...JSON.parse(sessionStorage.getItem(STORAGE_KEY)) }; } catch (e) {}
	const keep = () => { try { sessionStorage.setItem(STORAGE_KEY, JSON.stringify(data)); } catch (e) {} };

	// ── Look: one feature at a time ──────────────
	const features = () => Clues.featuresFor(data.picks);  // just the first question, until it's answered
	function showFeature() {
		const feature = features()[data.at], picked = Clues.pickedIn(feature, data.picks);
		$('feature-name').textContent = feature.name;
		$('feature-ask').textContent = feature.ask;
		$('feature-why').textContent = feature.why;
		$('feature-choices').setAttribute('aria-label', feature.ask);
		$('feature-choices').setAttribute('role', feature.many ? 'group' : 'radiogroup');
		$('feature-choices').toggleAttribute('data-unpick', !feature.many && data.at > 0);  // the first question needs an answer
		$('feature-choices').replaceChildren(...feature.choices.map(choice => {
			const drawing = el('div', { className: 'drawing-box' });
			drawing.innerHTML = Drawings.draw(choice.drawing);  // only ever this tool's own drawings
			return el('label', { className: 'look' }, el('input', { type: feature.many ? 'checkbox' : 'radio', name: `feature-${feature.id}`, value: choice.id, checked: picked.includes(choice) }), el('div', { className: 'look-card' }, drawing, el('b', { textContent: choice.name })));
		}));
		$('feature-back').disabled = data.at === 0;
		showMeaning();
	}
	function showMeaning() {
		const list = features(), feature = list[data.at], picked = Clues.pickedIn(feature, data.picks), last = data.at > 0 && data.at === list.length - 1;
		$('feature-meaning').replaceChildren(...picked.map(choice => el('div', { className: 'meaning' }, el('p', {}, ...(picked.length > 1 ? [el('b', { textContent: `${choice.name}. ` })] : []), choice.tells), ...(data.at ? [leanings(feature, choice)] : []))));
		$('feature-next').textContent = last ? 'See the evidence' : picked.length ? 'Next' : data.at ? 'Skip' : 'Pick one to go on';
		$('feature-next').disabled = !data.at && !picked.length;
		$('feature-next').classList.toggle('main', picked.length > 0 || last);
		$('feature-jump').replaceChildren(...list.map((feature, i) => el('option', { value: String(i), textContent: `${i + 1}. ${feature.name}${Clues.pickedIn(feature, data.picks).length ? ' \u2713' : ''}` })));
		$('feature-jump').value = String(data.at);
	}
	// "Fair sign of till. Weak sign against a debris flow."
	function leanings(feature, choice) {
		if (feature.describes) return el('p', { className: 'leaning muted', textContent: 'This describes it, but doesn\u2019t say how it formed.' });
		const origins = [...Clues.KINDS[data.picks.sorting].origins, { id: 'ice', name: 'Ice nearby' }];
		const parts = origins.map(origin => ({ origin, points: (choice.points || {})[origin.id] || 0 })).filter(({ points }) => points).sort((a, b) => b.points - a.points);
		if (!parts.length) return el('p', { className: 'leaning muted', textContent: 'It doesn\u2019t favour any of them.' });
		const named = { 'Debris flow': 'a debris flow', 'River': 'a river', 'Lake bed': 'a lake bed', 'Delta or beach': 'a delta or beach' };
		return el('ul', { className: 'leaning' }, ...parts.map(({ origin, points }) => el('li', { className: points > 0 ? 'fits' : 'against' }, `${STRENGTH[Math.abs(points)].replace(/^./, letter => letter.toUpperCase())} sign ${points > 0 ? 'of' : 'against'} ${named[origin.name] || origin.name.toLowerCase()}`)));
	}
	const goTo = at => { data.at = at; keep(); showFeature(); const top = $('view-look').getBoundingClientRect().top; if (top < 0) $('view-look').scrollIntoView(); };
	$('feature-choices').addEventListener('change', () => {
		const feature = features()[data.at], picked = [...$('feature-choices').querySelectorAll('input:checked')].map(input => input.value);
		if (picked.length) data.picks[feature.id] = feature.many ? picked : picked[0]; else delete data.picks[feature.id];
		keep();
		showMeaning();
		showEvidence();
		showDescription();
	});
	$('feature-jump').addEventListener('change', () => goTo(Number($('feature-jump').value)));
	$('feature-back').addEventListener('click', () => goTo(data.at - 1));
	$('feature-next').addEventListener('click', () => { if (data.at === features().length - 1) showView('weigh', true); else goTo(data.at + 1); });

	// ── Weigh it up ──────────────────────────────
	const VERDICTS = {
		early: () => 'Keep looking', open: () => 'It could go either way',
		leans: first => `Leans towards ${first.long}`, points: first => `Points to ${first.long}`,
	};
	function showEvidence() {
		const { origins, verdict, seen, notes, next, ice } = Clues.weigh(data.picks), [first, second] = origins;
		$('verdict').textContent = VERDICTS[verdict](first);
		$('verdict-note').textContent = verdict === 'early' ? `${seen === 0 ? 'Nothing' : seen === 1 ? 'One clue' : 'Two clues'} so far. Look at three or more things before you lean any way.` : verdict === 'open' ? `The clues for ${first.name.toLowerCase()} and ${second.name.toLowerCase()} are too close to call. That\u2019s a fair answer: plenty of deposits stay that way.` : verdict === 'leans' ? 'Not a lot in it. Another good clue could change this.' : 'Several clues agree. It\u2019s still an interpretation, not a fact.';
		$('verdict-notes').replaceChildren(...notes.map(text => el('li', { textContent: text })));
		$('check-next').hidden = !next;
		if (next) {
			$('check-next-why').textContent = `${next.name}. ${next.why}`;
			$('check-next-go').onclick = () => { showView('look'); goTo(features().indexOf(next)); };
		}
		$('ice').hidden = !ice;
		if (ice) $('ice').replaceChildren(section(ice, { points: 'The clues point to ice nearby, so it\u2019s glacial.', leans: 'There\u2019s some sign of ice nearby.', against: 'The clues lean away from ice.', open: 'Not enough to say either way.' }[ice.verdict]));
		$('origins').replaceChildren(...origins.map(origin => section(origin)));
		function section(origin, answer) {
			const row = ({ feature, choice, points }) => el('li', {}, el('button', { type: 'button', className: 'clue', onclick: () => { showView('look'); goTo(features().indexOf(feature)); } }, el('span', { textContent: `${feature.name}: ${choice.name.charAt(0).toLowerCase()}${choice.name.slice(1)}` }), el('span', { className: 'clue-strength', textContent: STRENGTH[Math.abs(points)] })));
			const list = (title, clues, name) => clues.length ? [el('h3', { textContent: title }), el('ul', { className: `clues ${name}` }, ...clues.map(row))] : [];
			const meter = el('div', { className: 'meter' }, el('span', {}));
			meter.firstChild.style.width = `${Math.min(100, Math.max(0, origin.score) * 100 / 14)}%`;
			return el('section', { className: 'origin' }, el('h2', { textContent: origin.name }), ...(answer ? [el('p', {}, el('b', { textContent: answer }))] : []), el('p', { className: 'muted', textContent: origin.about }), meter, ...list('For', origin.fits, 'fits'), ...list('Against', origin.against, 'against'), ...(origin.fits.length + origin.against.length ? [] : [el('p', { textContent: 'No clues either way yet.' })]));
		}
	}

	// ── Describe it ──────────────────────────────
	const written = () => [Clues.describe(data.picks, data), Clues.interpret(data.picks)].filter(Boolean).join('\n\n');
	function showDescription() {
		const code = Clues.codeFor(data.picks), text = written();
		const isSorted = data.picks.sorting === 'sorted';
		$('code').textContent = code ? code.code : '\u2013';
		$('code-parts').replaceChildren(...(code ? code.parts : []).map(([letters, meaning]) => el('div', {}, el('dt', { textContent: letters }), el('dd', { textContent: meaning }))));
		$('code-note').textContent = code && code.complete ? '' : code && code.clash ? 'That size and that layering don\u2019t usually go together, so there\u2019s no code for them. Check both again.' : isSorted ? 'Answer \u201cWhat it\u2019s made of\u201d and \u201cHow it\u2019s layered\u201d to finish the code.' : data.picks.sorting ? 'Answer \u201cWhat holds it up\u201d and \u201cLayering\u201d to finish the code.' : 'Start with the first question, under Look.';
		$('written').textContent = text || 'Pick some features under Look, and the description writes itself here.';
		$('written').classList.toggle('muted', !text);
		$('copy').disabled = !text;
	}
	for (const id of ['colour', 'rocks']) { $(id).value = data[id]; $(id).addEventListener('input', () => { data[id] = $(id).value; keep(); showDescription(); }); }
	$('copy').addEventListener('click', async () => {
		let said = 'Copied';
		try { await navigator.clipboard.writeText(written()); } catch (e) { said = 'Couldn\u2019t copy'; }
		$('copy').textContent = said;
		setTimeout(() => { $('copy').textContent = 'Copy'; }, 1500);
	});

	// ── Starting over, with a way back ───────────
	let before = null;
	const fill = saved => { data = saved; for (const id of ['colour', 'rocks']) $(id).value = data[id]; keep(); showFeature(); showEvidence(); showDescription(); };
	$('start-over').addEventListener('click', () => { before = data; fill({ ...START, picks: {} }); $('undo').hidden = false; showView('look'); });
	$('undo').addEventListener('click', () => { fill(before); $('undo').hidden = true; });
	$('feature-choices').addEventListener('change', () => { $('undo').hidden = true; });

	// ── Tabs ─────────────────────────────────────
	function showView(name, toTop) {
		const tab = document.querySelector(`[name="view"][value="${name}"]`);
		if (!tab.checked) { tab.checked = true; tab.dispatchEvent(new Event('change', { bubbles: true })); }
		if (toTop) scrollTo(0, 0);
	}
	const showTab = () => { const picked = document.querySelector('[name="view"]:checked').value; for (const name of ['look', 'weigh', 'describe']) $(`view-${name}`).hidden = name !== picked; };
	$('tabs').addEventListener('change', showTab);

	data.at = Math.min(Math.max(0, Number(data.at) || 0), features().length - 1);
	showTab();
	showFeature();
	showEvidence();
	showDescription();
})();
