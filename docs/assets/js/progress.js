// Progress in every guide, kept the same on every device through one Google Sheet (or a file on a computer).
// Connect it in any guide's Settings and it's connected in all of them, because they share this browser's storage.
//
// Load it after sync.js and tracker.js, and before learn.js, which uses it by itself. It adds what the page
// needs: the Settings button and pop-up, the line that says how syncing is going, and the steps in the Guide.
//
// What goes to the Sheet:
//   Guide lessons     a row for each lesson that's been done, and whether it still is (Done is Yes or No, and blank means Yes)
//   Guide practice    a row for each kind of problem, for each device, with how many were right and tried
// What's typed in the tools isn't sent, and neither is which lesson is open.
//
// Nothing can be lost by syncing:
//   A lesson that's done on any device is done on all of them. If it's marked not done, the newest change wins.
//   A device only ever writes its own practice rows, so two can't overwrite each other. The total is all of them added up.
//   What's here and not in the Sheet is sent again, so a row deleted in the Sheet comes back.
//
// Each guide still keeps its own progress on this device under its own name (learn.js), and works with no Sheet.
// This keeps what the Sheet has under 'guides-progress', and its address and key under 'guides-sheet'.
// Neither name can change, and nor can a guide's own, a lesson's ID or a kind of problem's ID: they make up each row's ID.
const GuideProgress = (function () {
	'use strict';
	const { $, el, newId, saved, savedConnection, saveRows, connectionSettings, keepSyncing, catchUp } = Tracker;
	const KEY = 'guides-progress', LESSONS = 'Guide lessons', PRACTICE = 'Guide practice';

	// ── What the page needs ──────────────────────
	const GEAR = '<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"/></svg>';
	const SETTINGS = `<div class="dialog-head"><h2 id="settings-title">Settings</h2><button type="button" data-close>Done</button></div>
		<div class="dialog-body">
			<section class="part">
				<h3 style="margin-top: 0">Sync</h3>
				<p class="muted">Keeps the lessons you’ve done and your practice scores the same on all your devices. Set it up in one guide and it works in every guide. The <button type="button" class="link" data-open-guide>Guide</button> shows how.</p>
				<p class="sheet-state" id="sheet-state"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg><span id="sheet-state-text"></span></p>
				<div><label for="sheet-url">Script address</label><input id="sheet-url" data-copy type="url" placeholder="https://script.google.com/macros/s/…/exec" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false"></div>
				<div><label for="sheet-key">Key</label><input id="sheet-key" data-copy type="text" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false"></div>
				<div class="row"><button type="button" class="main" id="connect">Save</button><button type="button" id="edit-sheet">Edit</button></div>
				<div class="row" id="disconnect-row"><button type="button" class="quiet" id="disconnect" hidden>Disconnect this device</button></div>
				<p class="muted" id="connect-status" role="status"></p>
			</section>
		</div>`;
	// The steps are the same as in every tracker (the Journal's Guide)
	const SETUP = `<h3 id="guide-setup">Syncing your progress</h3>
		<p>This keeps the lessons you’ve done and your practice scores in a Google Sheet in your own Drive, backed up and the same on all your devices. One Sheet covers every guide. It takes about five minutes, once, and is easiest on a computer. Each other device then just needs one link.</p>
		<p><b>In short</b>, if you know Apps Script: paste the script into the Sheet’s Apps Script project, run <b>setup</b>, deploy it as a web app (execute as you, access for Anyone), and paste the <code>/exec</code> address into the Sheet’s <b>Connect</b> tab. It gives you a link that connects each device.</p>
		<ol class="setup-steps">
			<li><b>Make the Sheet.</b> Open <a href="https://sheets.new" target="_blank" rel="noopener">sheets.new</a>. Click <b>Untitled spreadsheet</b> at the top left and name it something you’ll recognise, like <b>Guides</b>. Leave it empty: the guides add their own tabs.</li>
			<li><b>Open Apps Script.</b> In the Sheet’s menu, choose <b>Extensions → Apps Script</b>. A code editor opens in a new tab. Click <b>Untitled project</b> at the top and name it too, like <b>Guides sync</b>; that’s the name Google shows when it asks for permission.</li>
			<li><b>Paste in the script.</b> Select everything in the editor (Ctrl+A, or ⌘A on a Mac), delete it, and paste this in. Then save: the disk icon, or Ctrl+S (⌘S). <button type="button" id="copy-script" style="display: flex; width: fit-content; min-height: 36px; margin-top: 0.5rem">Copy the script</button></li>
			<li><b>Run setup.</b> In the toolbar above the code, the menu beside <b>Run</b> should say <b>setup</b>; pick it if not. Click <b>Run</b>. The first time, Google asks for permission:
				<ul>
					<li>Click <b>Review permissions</b> and choose your account.</li>
					<li>Google warns that it hasn’t verified the app. That’s expected for a script of your own. Click <b>Advanced</b>, then <b>Go to Guides sync (unsafe)</b>.</li>
					<li>Click <b>Allow</b>. It asks for your spreadsheets, so it can use this Sheet (it only touches the Sheet it’s in), and your Drive, which the guides don’t use. Other tools on this site keep pictures there.</li>
				</ul>
				When it finishes, your Sheet has a new tab called <b>Connect</b>.</li>
			<li><b>Deploy it as a web app.</b> This gives the script an address the guides can reach.
				<ul>
					<li>Click the blue <b>Deploy</b> button at the top right, then <b>New deployment</b>.</li>
					<li>Next to <b>Select type</b>, click the gear and choose <b>Web app</b>.</li>
					<li><b>Description</b>: anything, or leave it blank.</li>
					<li><b>Execute as</b>: <b>Me</b>. The script then works with your access to your own Sheet.</li>
					<li><b>Who has access</b>: <b>Anyone</b>. This lets the guides reach the script from your browser. Your key is what keeps everyone else out. (No <b>Anyone</b> option? Some work accounts turn it off; use a personal Google account.)</li>
					<li>Click <b>Deploy</b>. If Google asks for permission again, allow it as in step 4.</li>
					<li>Copy the <b>Web app</b> URL with its <b>Copy</b> button. It starts with <code>https://script.google.com/macros/s/</code> and ends with <code>/exec</code>. (Not the Deployment ID, and not an address ending in <code>/dev</code>.)</li>
				</ul></li>
			<li><b>Get your connection link.</b> Back in your Sheet, open the <b>Connect</b> tab and paste that address into the yellow box. Your <b>connection link</b> appears below it.</li>
			<li><b>Connect the guides.</b> Click the link, then <b>Connect</b>. In a moment it says <b>Connected</b>, and two tabs appear in your Sheet: <b>Guide lessons</b> and <b>Guide practice</b>.</li>
		</ol>
		<p><b>On your other devices</b>, you only need the link. In Settings on a device that’s connected, tap <b>Copy connection link</b>, send it to the other device, and open it there. The same link is in the Sheet’s <b>Connect</b> tab. Once is enough for every guide in that browser.</p>
		<p><b>If you added a guide to an iPhone’s Home Screen</b>, it keeps its own separate copy, so connect it there too. Copy the link instead of tapping it, open the guide from the Home Screen, paste the link into <b>Connection link</b> in Settings, and tap <b>Connect</b>. Do that once for each guide you’ve added.</p>
		<p><b>What’s synced:</b> lessons done and practice scores. Scores from all your devices are added together. What you type in the tools, and which lesson is open, stay on each device.</p>
		<p><b>To mark a lesson not done,</b> tap the tick beside it in the list of lessons. It changes on your other devices too. Deleting its row in the Sheet doesn’t work: the next device to sync puts it back.</p>
		<p><b>Keep the link and the Sheet to yourself.</b> The link has your key in it, and so does the Connect tab. Anyone with either can read and change what’s in the Sheet.</p>
		<p><b>If something’s not right:</b></p>
		<ul>
			<li><b>No Connect tab</b>: run <b>setup</b> again. It keeps the same key.</li>
			<li><b>“The key is wrong”</b>: open the link from the Connect tab again.</li>
			<li><b>“Sent back a web page”</b>: the address must end in <code>/exec</code>, and <b>Who has access</b> must be <b>Anyone</b>. To check, use <b>Deploy → Manage deployments</b>.</li>
			<li><b>Your link got out</b>: pick <b>newKey</b> beside <b>Run</b> and run it. The Connect tab gets a new link to open on each device, and the old one stops working.</li>
			<li><b>Pasting in a newer script later</b>: save, then use <b>Deploy → Manage deployments</b>, click the pencil, set <b>Version</b> to <b>New version</b>, and click <b>Deploy</b>. The address stays the same. (A <b>New deployment</b> would give you a new address, and a new link.)</li>
		</ul>
		<p><b>A file instead:</b> on a computer that can’t reach Google, choose <b>File</b> in Settings to save to a file there. It needs Chrome or Edge. Keep the file in a Koofr, OneDrive or Google Drive folder and it reaches your other computers too. Phones use the Sheet.</p>`;
	const main = document.querySelector('main'), foot = main.querySelector('.foot'), openGuide = $('open-guide');
	const button = el('button', { type: 'button', id: 'open-settings', innerHTML: `${GEAR}<span>Settings</span>` });
	foot.before(el('div', { className: 'sync-bar', id: 'sync-bar', hidden: true, innerHTML: '<p class="sync-status muted" id="sync-status" role="status"></p>' }));
	foot.insertBefore(el('div', { id: 'toast-home', innerHTML: '<div class="toast" id="toast" role="status" aria-live="polite"><span id="toast-text"></span><button type="button" id="toast-undo" hidden>Undo</button></div>' }), foot.firstChild);
	openGuide.before(el('div', { className: 'nudge-row', innerHTML: '<div class="nudge" id="nudge" role="note" hidden><p>Connect a Google Sheet to keep your progress on all your devices. Set it up here and it works in every guide.</p><p><button type="button" class="link" id="nudge-settings">Open Settings</button> · <button type="button" class="link" data-open-guide>How to set it up</button></p><button type="button" class="nudge-close" id="nudge-close" aria-label="Hide this">×</button></div>' }), button);
	const popup = el('dialog', { id: 'settings', innerHTML: SETTINGS });
	popup.setAttribute('aria-labelledby', 'settings-title');
	$('guide').before(popup);
	const setup = el('section', { className: 'part', innerHTML: SETUP }), topics = $('guide').querySelector('.dialog-body'), privacy = [...topics.querySelectorAll('h3')].find(({ textContent }) => textContent === 'Privacy');
	if (privacy) privacy.closest('.part').before(setup); else topics.append(setup);

	// ── What's kept on this device ───────────────
	// lessons: { [row ID]: { guide, lesson, done, at } }, at being when that last changed ('' if it was before this kept track).
	// practice: { [row ID]: { guide, problem, right, tried, device } }, every device's
	const { data: kept, keep } = saved(KEY, { device: '', lessons: {}, practice: {}, queue: [], lastSync: 0, nudged: false });
	addEventListener('storage', event => { if (event.key === KEY) dispatchEvent(new CustomEvent('store-changed', { detail: KEY })); });  // another tab saved
	if (!kept.device) { kept.device = newId().slice(0, 8); keep(); }
	const agent = navigator.userAgent, DEVICE = `${/iPhone/.test(agent) ? 'iPhone' : /iPad/.test(agent) || (/Macintosh/.test(agent) && navigator.maxTouchPoints > 1) ? 'iPad' : /Android/.test(agent) ? 'Android' : /Macintosh/.test(agent) ? 'Mac' : /Windows/.test(agent) ? 'Windows' : 'Computer'} ${kept.device}`;
	const lessonRow = (guide, id) => `${guide}/lesson/${id}`, practiceRow = (guide, id) => `${guide}/practice/${id}/${kept.device}`;
	// 'core-logging-guide' is Core Logging, until that guide's opened and gives its own name
	const nameFrom = key => ({ 'cs-guide': 'Computer Science', 'qaqc-guide': 'QA/QC' })[key] || key.replace(/-guide$/, '').split('-').map(word => word[0].toUpperCase() + word.slice(1)).join(' ');

	// ── As rows, and back ────────────────────────
	const LESSON_COLUMNS = [['ID', '@'], ['Guide', '@'], ['Lesson', '@'], ['Done', '@']], PRACTICE_COLUMNS = [['ID', '@'], ['Guide', '@'], ['Problem', '@'], ['Right', '0'], ['Tried', '0'], ['Device', '@']];
	const records = ({ headers = [], rows = [] } = {}) => rows.map(cells => Object.fromEntries(headers.map((name, i) => [name, cells[i]]))).filter(({ ID }) => /^[\w-]+\/(lesson|practice)\/[\w-]+/.test(ID));
	const toOps = ({ id }) => {
		if (kept.lessons[id]) { const { guide, lesson, done } = kept.lessons[id]; return saveRows(LESSONS, LESSON_COLUMNS, [[id, guide, lesson, done === false ? 'No' : 'Yes']]); }
		if (kept.practice[id]) { const { guide, problem, right, tried, device } = kept.practice[id]; return saveRows(PRACTICE, PRACTICE_COLUMNS, [[id, guide, problem, right, tried, device]]); }
	};
	const everyRow = () => [...Object.keys(kept.lessons), ...Object.keys(kept.practice)];
	// moved: if another device has already said the same, there's nothing to tell the person
	// A lesson goes with the time it was marked, so the newest wins. With no time, it never replaces a row that's there.
	// unsure: the same for practice, so a row with a proper title isn't replaced by one that only has an ID
	const send = (id, unsure) => syncer.queue({ type: 'save', id, moved: true, ...(kept.lessons[id] ? { at: kept.lessons[id].at || '' } : unsure ? { at: '' } : {}) }, true);

	// What came back is added to what's here, never instead of it. What the Sheet doesn't have yet is sent
	function apply(tables) {
		const there = new Set(), waiting = new Set(kept.queue.map(({ id }) => id));
		for (const { ID, Guide, Lesson, Done, Changed } of records(tables[LESSONS])) {
			const at = String(Changed ?? ''), mine = kept.lessons[ID];
			there.add(ID);
			if (mine && (mine.at || '') > at) { if (!waiting.has(ID)) send(ID); continue; }  // marked here since
			kept.lessons[ID] = { guide: String(Guide), lesson: String(Lesson), done: !/^(no|false)$/i.test(String(Done ?? '').trim()), at };
		}
		for (const { ID, Guide, Problem, Right, Tried, Device } of records(tables[PRACTICE])) {
			const right = Number(Right) || 0, tried = Number(Tried) || 0, mine = kept.practice[ID];
			there.add(ID);
			if (mine && mine.tried > tried) { if (!waiting.has(ID)) send(ID); continue; }  // counts only go up
			if (!waiting.has(ID) || !mine || tried > mine.tried) kept.practice[ID] = { guide: String(Guide), problem: String(Problem), right, tried, device: String(Device) };
		}
		if (open) { markAgain(); note(open.key, open.data, open.names); }
		for (const id of everyRow()) if (!there.has(id) && !waiting.has(id)) send(id);
		if (open) takeIn();
	}

	// ── From a guide to here ─────────────────────
	// Notes what's new in one guide's progress. names has its own name, and its lessons' and problems' titles, if it's open
	function note(key, { done = {}, tried = {} }, names) {
		const guide = names ? names.guide : nameFrom(key);
		for (const id of Object.keys(done)) {
			const row = lessonRow(key, id), was = kept.lessons[row], lesson = names && names.lessons[id] || (was ? was.lesson : id);
			// Whether it's done is only taken from the guide if there's nothing here yet: what's here has a time, and may be newer
			if (was ? names && (was.lesson !== lesson || was.guide !== guide) : done[id]) { kept.lessons[row] = { done: true, at: '', ...was, guide, lesson }; send(row); }
		}
		for (const [id, count] of Object.entries(tried)) {
			const row = practiceRow(key, id), was = kept.practice[row], problem = names && names.problems[id] || (was ? was.problem : id);
			if (count && count.tried > 0 && (!was || count.tried > was.tried || (names && (was.problem !== problem || was.guide !== guide)))) { kept.practice[row] = { guide, problem, right: Math.max(count.right, was ? was.right : 0), tried: Math.max(count.tried, was ? was.tried : 0), device: DEVICE }; send(row, !names); }
		}
	}
	// Marks a lesson done or not done, now or at the time given
	function mark(id, done, at) {
		const row = lessonRow(open.key, id), was = kept.lessons[row];
		if (was && (at ? (was.at || '') >= at : (was.done !== false) === done)) return;
		if (!was && !done) return;
		at ||= new Date(Math.max(Date.now(), was && was.at ? Date.parse(was.at) + 1 : 0)).toISOString();  // newer than what it replaces, even if this device's clock is slow
		open.marked[id] = { done, at };
		kept.lessons[row] = { guide: open.names.guide, lesson: open.names.lessons[id] || id, done, at };
		send(row);
	}
	// Anything marked since the page opened that another tab's save has replaced
	const markAgain = () => { for (const [id, { done, at }] of Object.entries(open.marked)) mark(id, done, at); };
	// Every guide used on this device, so connecting in one brings them all along
	function gather() {
		catchUp(kept);
		for (let i = 0; i < localStorage.length; i++) {
			const key = localStorage.key(i);
			if (!/^[\w-]+-guide$/.test(key)) continue;
			try { const progress = JSON.parse(localStorage.getItem(key)); if (progress && progress.done) note(key, open && open.key === key ? open.data : progress, open && open.key === key ? open.names : undefined); } catch (e) {}
		}
		keep();
	}

	// ── From here to the guide that's open ───────
	let open = null;
	function takeIn() {
		const { key, data, changed } = open, elsewhere = {}, before = JSON.stringify([data.done, data.tried, open.elsewhere]);
		for (const [row, { done }] of Object.entries(kept.lessons)) if (row.startsWith(`${key}/lesson/`)) { const id = row.slice(key.length + 8); if (Boolean(data.done[id]) !== (done !== false)) data.done[id] = done !== false; }
		for (const [row, { right, tried }] of Object.entries(kept.practice)) {
			if (!row.startsWith(`${key}/practice/`)) continue;
			const [, , id, device] = row.split('/');
			if (device !== kept.device) { const sum = elsewhere[id] || (elsewhere[id] = { right: 0, tried: 0 }); sum.right += right; sum.tried += tried; }
			else if (tried > (data.tried[id] ? data.tried[id].tried : 0)) data.tried[id] = { right, tried };  // this device lost some, and the Sheet still had them
		}
		open.elsewhere = elsewhere;
		if (JSON.stringify([data.done, data.tried, elsewhere]) === before) return;
		open.keep();
		if (changed) changed();
	}

	// ── Syncing ──────────────────────────────────
	const place = savedConnection('guides-sheet');
	const connection = { get: place.get, set(where) { place.set(where); if (where.url) gather(); } };
	const syncer = ToolSync({
		tool: 'guides', name: 'Guides',
		data: () => kept, keep,
		conn: connection,
		toOps, apply,
		pull: () => [LESSONS, PRACTICE],
		everything: () => { gather(); return everyRow().map(id => ({ type: 'save', id })); },
		formats: { json: { about: 'A file on this computer, saved after every change. Before each save it’s read, so nothing in it is lost. Keep it in a Koofr, OneDrive or Google Drive folder and it reaches your other computers too. Works in Chrome or Edge on a computer.' } },
		shown() {
			$('sync-bar').hidden = !syncer.connected();
			// Asks once there's something worth keeping, and never again once it's closed
			$('nudge').hidden = syncer.connected() || kept.nudged || !open || Object.values(open.data.done).filter(Boolean).length < 3;
		},
	});
	const settings = connectionSettings({ syncer, ...connection, syncing: 'Your progress in every guide is syncing', staying: 'Your progress stays here' });
	button.addEventListener('click', () => { syncer.show(); settings.fill(); popup.showModal(); });
	$('nudge-close').addEventListener('click', () => { catchUp(kept); kept.nudged = true; keep(); });

	// A few answers in a row go together
	let soon;
	const syncSoon = () => { clearTimeout(soon); soon = setTimeout(() => { noteOpen(); syncer.run(); }, 2000); };
	// Two guides open at once can both save at the same moment, and one's note then replaces the other's. Each guide still
	// has its own progress under its own name, so whenever the other one saves, this one checks that what it has is noted
	// It's noted with no Sheet connected too, so that once one is, the newest change wins
	function noteOpen(id) {
		if (!open) return false;
		catchUp(kept);
		const waiting = JSON.stringify(kept.queue);
		markAgain();
		if (id) mark(id, Boolean(open.data.done[id]));
		note(open.key, open.data, open.names);
		if (JSON.stringify(kept.queue) === waiting) return false;
		keep();
		return true;
	}
	addEventListener('saved-elsewhere', () => { if (!open) return; const isNew = noteOpen(); takeIn(); if (isNew) syncSoon(); });

	return {
		// learn.js calls this as a guide opens. changed() shows what came from another device
		follow({ key, data, keep, guide, lessons, problems, changed }) {
			open = { key, data, keep, names: { guide, lessons, problems }, elsewhere: {}, marked: {} };
			takeIn();
			open.changed = changed;
			keepSyncing(syncer, () => kept.lastSync || 0);
			if (syncer.connected()) gather(); else noteOpen();
			syncer.show();
			syncer.run();
			return {
				elsewhere: id => open.elsewhere[id] || { right: 0, tried: 0 },  // what other devices got right and tried
				// after a problem's answered, or a lesson's marked done or not done (its ID)
				noticed(id) {
					if (noteOpen(id)) syncSoon();
					syncer.show();
				},
			};
		},
	};
})();
