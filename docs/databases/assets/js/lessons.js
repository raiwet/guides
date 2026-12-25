// The lessons, in order. A part is { text }, { heading }, { list } or { explore, start }: something to play with, from
// explorers.js. Each lesson ends with a question: check.choices are [answer, is it right, why].
// sql() is a piece of SQL to read. Try any of them in the first tool.
const Lessons = (function () {
	const sql = words => ({ text: `<code class="sql">${words.replace(/&/g, '&amp;').replace(/</g, '&lt;')}</code>` });
	const PARTS = [
		{ title: 'What a database is', lessons: [
			{ id: 'why', title: 'Why not just use a spreadsheet?', about: 'What each one’s good at', parts: [
				{ text: 'A spreadsheet is a sheet of paper that can do sums. You can put <b>anything</b>, <b>anywhere</b>. That’s why it’s easy, and it’s why it goes wrong.' },
				{ text: 'A <b>database</b> is a set of tables with <b>rules</b>. It’s slower to set up. Then it won’t let you put a rock name where a depth should be, or enter the same sample twice.' },
				{ explore: 'ways', start: { way: 'sheet' } },
				{ text: 'Canada’s exploration guidelines (CIM, 2018) say spreadsheets are fine for <b>early work</b>. Once you’re drilling out a discovery, they ask for a <b>relational database</b>, with control over who changes it.' },
				{ text: 'This guide starts from nothing. You’ll learn to plan tables, ask questions of them in <b>SQL</b>, and look after a drill hole database. You can run nearly every question here in the first tool.' },
			], check: { ask: 'What does a database do that a spreadsheet doesn’t?', choices: [['It refuses data that breaks the rules', true, 'A spreadsheet takes whatever you type.'], ['It does sums', false, 'Both do. A spreadsheet’s better at trying things out.'], ['It’s always faster to set up', false, 'It’s slower to start. It pays you back later.']] }, practice: ['terms', 'ways'], tool: 'pick' },
			{ id: 'rows', title: 'One row is one what?', about: 'The question that fixes most tables', parts: [
				{ text: 'Every table should be about <b>one kind of thing</b>. Finish this sentence: “One row is one ___.” If you need an “or”, it’s two tables.' },
				{ explore: 'onerow', start: { table: 'good' } },
				{ heading: 'A table that’s ready to use' },
				{ list: ['One line of headings, at the top', 'One kind of thing in each row', 'One fact in each cell', 'No blank rows, no totals, no merged cells', 'Nothing said with <b>colour</b>. A yellow row means nothing to a database. Add a column called “checked”'] },
				{ text: 'A sheet that’s made to be <b>printed</b> is a report. Keep the data in a plain table, and make the report from it.' },
			], check: { ask: 'A table has a row for each hole, and at the bottom, a row called “Total”. What’s wrong?', choices: [['The total isn’t a hole', true, 'Add up the column, and it’ll come out double.'], ['Nothing', false, 'It’ll be counted as a hole.'], ['It should be at the top', false, 'It shouldn’t be in the table at all.']] }, practice: ['rows'], tool: 'check' },
			{ id: 'types', title: 'Numbers, text and dates', about: 'Say what each column holds', parts: [
				{ text: 'In a database, each column has a <b>type</b>. Say it once, and nothing else can go in.' },
				{ explore: 'type', start: { value: '007' } },
				{ list: ['<b>Whole numbers:</b> counts, years', '<b>Decimals:</b> depths, grades', '<b>Text:</b> names, codes, and <b>every kind of ID</b>', '<b>Dates:</b> yyyy-mm-dd', '<b>Yes or no</b>'] },
				{ text: 'Money and assays need care. Some decimal types are <b>rounded</b> in the last place: 0.1 + 0.2 comes out as 0.30000000000000004. For money, use a type called <b>numeric</b> or decimal, or count in cents.' },
			], check: { ask: 'What type should a sample number like 0014523 be?', choices: [['Text', true, 'You’ll never add them up, and the zeros matter.'], ['Whole number', false, 'It’d become 14523, and stop matching the tag.'], ['Decimal', false, 'It’d lose the zeros, and may gain a “.0”.']] }, practice: ['types'], tool: 'dates' },
			{ id: 'blank', title: 'Nothing isn’t zero', about: 'What a blank means', parts: [
				{ text: 'A blank in a database is called <b>NULL</b>. It means “nobody knows”, or “it doesn’t apply”.' },
				{ explore: 'blank', start: { as: 'blank' } },
				{ text: 'Never use a <b>stand-in</b>: −999, 9999, “N/A”, or 0. Somebody will average it. If <b>why</b> it’s blank matters, add a column that says so: “lost”, “not sent”, “pending”.' },
				{ text: 'And an empty piece of text isn’t the same as NULL, though they look alike on the screen. Pick one, and it’s usually NULL.' },
			], check: { ask: 'Three samples: 4, 6, and one the lab lost. What’s the average?', choices: [['5, from the two you have', true, 'And say that one’s missing.'], ['3.3', false, 'That counts the lost one as zero.'], ['It can’t be done', false, 'You can average what you know. Just say how many that is.']] }, practice: ['blank'], tool: 'check' },
			{ id: 'codes', title: 'Lists of codes', about: 'So quartz vein is only spelled one way', parts: [
				{ text: 'Let four people type rock names, and you’ll get QV, qv, Q.V., Qtz vein, quartz vn and “vein (qtz)”. To a database, that’s <b>six rocks</b>.' },
				{ text: 'So make a <b>lookup table</b>: every code that’s allowed, with what it means. The logs point to it, and anything that’s not on it is refused.' },
				{ list: ['Short, and <b>obvious</b>: BSLT is better than B1', 'One meaning each. Not “QV or silicified”', 'With who added it, and when', '<b>Never reuse</b> a code for something else', 'Add “OTHER, see notes”, and look at what ends up in it. That’s your next code'] },
				{ text: 'Agree on it <b>before</b> the first hole, and keep it for the whole project. If you have to change it, keep a table that says which old code became which new one.' },
			], check: { ask: 'Someone wants to log a rock that isn’t on the list. What should happen?', choices: [['They ask, and it’s added with a meaning', true, 'It takes a minute, and everyone gets to use it.'], ['They type what they like', false, 'That’s how you got six kinds of quartz vein.'], ['They pick the closest one', false, 'Then nobody ever finds out about the new rock.']] }, practice: ['codes'], tool: 'check' },
		] },
		{ title: 'Planning tables', lessons: [
			{ id: 'things', title: 'Find the things', about: 'From a messy sheet to a list of tables', parts: [
				{ text: 'Take a sheet with these headings: hole, driller, driller’s phone, depth, sample, from, to, gold, lab, lab’s address.' },
				{ text: 'Now ask what <b>things</b> it’s about. There are four hiding in there:' },
				{ list: ['<b>Drillers:</b> name, phone', '<b>Holes:</b> name, depth, which driller', '<b>Samples:</b> number, which hole, from, to, gold, which lab', '<b>Labs:</b> name, address'] },
				{ text: 'The nouns in how people talk are your tables. The facts about each one are its columns. “Which” is a <b>link</b>.' },
				{ text: 'Do it on paper first. A box for each table, and a line for each link. Then try it out with five real rows, and the <b>oddest</b> thing you can think of: a hole that was drilled twice, or a sample that went to two labs.' },
			], check: { ask: 'The driller’s phone number is on every row of the samples sheet. Where does it belong?', choices: [['In a table of drillers', true, 'It’s a fact about the driller, and not about a sample.'], ['In the holes table', false, 'Then it’s repeated for every hole.'], ['Where it is', false, 'It’d be typed thousands of times.']] }, practice: ['things'], tool: 'create' },
			{ id: 'key', title: 'Keys', about: 'How to point at one row, and no other', parts: [
				{ text: 'A <b>primary key</b> is the column that tells one row from all the others. It’s never blank, never repeated, and it <b>never changes</b>.' },
				{ explore: 'key', start: { by: 'name' } },
				{ text: 'There are two kinds. A <b>natural</b> key means something: a hole’s name, or a sample tag. A <b>made-up</b> one is only a number. Natural ones are easier to read. Made-up ones don’t break when someone renames a hole.' },
				{ text: 'A key can be <b>two columns</b> together. For intervals, it’s hole and from: a hole can’t have two rocks starting at the same depth.' },
			], check: { ask: 'What’s a good key for a table of samples?', choices: [['The number on the tag', true, 'It’s printed once, and it’s on the bag.'], ['The hole', false, 'A hole has lots of samples.'], ['The gold grade', false, 'Two samples can have the same grade.']] }, practice: ['key'], tool: 'create' },
			{ id: 'link', title: 'Links', about: 'One table pointing to another', parts: [
				{ text: 'A sample comes from a hole. So the samples table has a column with the hole’s <b>key</b>. That’s a <b>foreign key</b>.' },
				{ explore: 'link', start: { try: 'ok' } },
				{ text: 'One hole has <b>many</b> samples, and each sample has <b>one</b> hole. The link always goes on the “many” side. You’d never put a list of samples in the hole’s row.' },
				{ text: 'Declare it, and the database will <b>guard</b> it. In SQLite, that’s switched off until you ask for it, each time you connect: <code>PRAGMA foreign_keys = ON;</code>' },
			], check: { ask: 'Clients have many jobs. Where does the link go?', choices: [['A client’s ID on each job', true, 'It goes on the side there’s many of.'], ['A list of jobs on each client', false, 'How long would the list be? One cell should hold one fact.'], ['Both', false, 'Then the two could disagree.']] }, practice: ['link'], tool: 'match' },
			{ id: 'once', title: 'Say it once', about: 'What “normal form” is really about', parts: [
				{ explore: 'repeat', start: { way: 'many', moved: 'no' } },
				{ text: 'That’s the whole idea. <b>Each fact lives in one place.</b> There’s a proper name for it, “normal form”, and it comes in steps:' },
				{ list: ['<b>First:</b> one value in each cell, and no repeated columns like sample1, sample2', '<b>Second:</b> if the key’s two columns, every fact’s about <b>both</b>', '<b>Third:</b> no facts about something that isn’t the key. The town’s about the client, and not about the invoice'] },
				{ text: 'You can break it <b>on purpose</b>. An invoice should keep the price <b>on the day</b>, even if the price list changes. That isn’t a repeat. It’s a different fact.' },
			], check: { ask: 'The holes table has the drill company’s name, phone and address. Which rule does it break?', choices: [['The phone’s a fact about the company, and not the hole', true, 'Give companies their own table, and point to it.'], ['None', false, 'When they move, you’d have to fix every hole.'], ['Holes can’t have companies', false, 'They can. Just keep which one, and look up the rest.']] }, practice: ['once'] },
			{ id: 'many', title: 'Many to many', about: 'The table in the middle', parts: [
				{ text: 'A geologist works on several projects. A project has several geologists. Neither side can hold the link.' },
				{ explore: 'many', start: { people: 2, way: 'columns' } },
				{ text: 'So there’s a <b>third table</b>, with a row for each pair. It’s often where the best facts live: when they started, and what they did there.' },
				{ text: 'If you ever number a column (photo1, photo2, photo3), you’ve found a missing table.' },
			], check: { ask: 'A sample can go to several labs, and a lab gets many samples. What do you need?', choices: [['A table with one row for each time a sample’s sent', true, 'With the date, the lab and the method.'], ['Columns lab1, lab2 and lab3', false, 'And when there’s a fourth?'], ['A lab column on samples', false, 'It only holds one.']] }, practice: ['many'] },
			{ id: 'wide', title: 'Wide or long', about: 'One column for each element, or one row?', parts: [
				{ explore: 'wide', start: { way: 'wide', more: 'no' } },
				{ list: ['<b>Keep it long.</b> Each result has its own unit, method, limit and certificate. British Columbia’s public drill hole database is built this way', '<b>Show it wide.</b> Maps, 3D programs and people want a column for each element'] },
				{ text: 'You can turn one into the other whenever you like. In a spreadsheet, that’s <b>unpivot</b>, and a <b>pivot table</b>. The “Reshape a table” tool here does both.' },
			], check: { ask: 'The lab sends 48 elements, by two methods. How do you store them?', choices: [['Long: one row for each result', true, 'With the element, method, value and unit.'], ['Wide: 96 columns', false, 'And another 48 when the method changes.'], ['Only the gold', false, 'You paid for the rest. Someone will want it.']] }, practice: ['wide'], tool: 'shape' },
			{ id: 'rules', title: 'Rules it can’t forget', about: 'Let the database say no', parts: [
				{ explore: 'rule', start: { what: 'back' } },
				{ text: 'Here’s a whole table, with its rules:' },
				sql("CREATE TABLE rocks (\n  hole    TEXT NOT NULL REFERENCES holes (hole),\n  from_m  REAL NOT NULL CHECK (from_m >= 0),\n  to_m    REAL NOT NULL,\n  rock    TEXT NOT NULL REFERENCES rock_codes (code),\n  notes   TEXT,\n  PRIMARY KEY (hole, from_m),\n  CHECK (to_m > from_m)\n);"),
				{ text: 'A rule in the database works <b>for everyone</b>: every person, every program, every import, at 2 in the morning. A rule in a manual works for people who read it.' },
				{ text: 'But don’t make rules so tight that people <b>lie</b> to get past them. If depth can’t be blank, and nobody knows it yet, someone will type 1.' },
			], check: { ask: 'Which mistake can’t a rule catch?', choices: [['5.2 typed as 2.5', true, 'Both are fair grades. Only checking against the source finds it.'], ['A depth of −40', false, 'CHECK (depth >= 0) stops it.'], ['A sample with no hole', false, 'NOT NULL, and a foreign key.']] }, practice: ['rules'], tool: 'create' },
			{ id: 'names', title: 'Names', about: 'Small habits that save years', parts: [
				{ list: ['<b>Lowercase, with underscores:</b> hole_id, from_m. No spaces, no accents, no %', '<b>Units in the name:</b> depth_m, gold_gpt', '<b>Not SQL’s own words:</b> from, to, order, group, date, table', '<b>The same thing, the same name</b> in every table. Not hole, BHID and hole_no', '<b>Whole words.</b> az is fine if everyone says it. azcorrmag isn’t', 'Pick one of “hole” or “holes” for tables, and stick to it'] },
				{ text: 'Drill data has a trap: everyone calls the columns <b>from</b> and <b>to</b>, and <b>FROM</b> is SQL’s own word. That’s why the tables here say from_m and to_m.' },
				{ heading: 'Then write them down' },
				{ text: 'A <b>data dictionary</b> has a line for each column: what it means, the unit, the codes, and where it comes from. “azimuth: degrees from <b>grid</b> north, corrected.” That one word has saved whole drill programs.' },
			], check: { ask: 'Which is the best name for a column?', choices: [['depth_m', true, 'Clear, no spaces, and it has its unit.'], ['Depth (m)', false, 'You’d have to put it in quotes, every time.'], ['d', false, 'Depth, dip, date or diameter?']] }, practice: ['names'], tool: 'create' },
			{ id: 'history', title: 'Don’t lose what was there', about: 'Who changed it, when, and from what', parts: [
				{ explore: 'history', start: { way: 'over' } },
				{ heading: 'Cheap ways to do it' },
				{ list: ['Every table has <b>entered_by</b>, <b>entered_on</b> and <b>source</b>', 'Don’t delete. Mark it <b>not in use</b>, and say why', 'Rename a hole? Keep the <b>old name</b> in its own column', '<b>Freeze a copy</b> each time you publish: “as of 2026-09-30, used for the September release”'] },
				{ text: 'That last one’s the most useful. When someone asks why the release says 12.4 m, and the database says 12.0, you can <b>open the one you used</b>.' },
			], check: { ask: 'You find a wrong assay in the database. What do you do?', choices: [['Fix it, and record what it was, why, and who', true, 'Then the change can be explained.'], ['Type over it', false, 'The old number may be in a report. Now nothing explains it.'], ['Leave it', false, 'People are using it.']] }, practice: ['history'], tool: 'compare' },
		] },
		{ title: 'Asking questions in SQL', lessons: [
			{ id: 'select', title: 'SELECT', about: 'Say what you want, and from where', parts: [
				{ text: '<b>SQL</b> is how you ask. It reads nearly like English: <code>SELECT</code> these columns, <code>FROM</code> this table.' },
				{ explore: 'select', start: { which: 'all' } },
				{ text: 'You say <b>what</b> you want, and not how to get it. SELECT only looks. You <b>can’t break anything</b> with it, so play.' },
				{ list: ['Capitals don’t matter. People write SQL’s words in capitals so they stand out', 'Neither do spaces or new lines', 'It ends with a semicolon'] },
				{ text: 'The tables are from a small, made-up drill program. The “SQL console” tool has them all, and you can paste in your own.' },
			], check: { ask: 'What does SELECT DISTINCT rock FROM rocks give you?', choices: [['Each rock code, once', true, 'However many times it’s been logged.'], ['Every row', false, 'That’s without DISTINCT.'], ['The rarest rock', false, 'You’d have to count them for that.']] }, practice: ['select'], tool: 'sql' },
			{ id: 'where', title: 'WHERE', about: 'Only the rows that pass', parts: [
				{ explore: 'where', start: { over: 1, and: '' } },
				{ list: ['<code>=</code>, <code>&lt;&gt;</code> (isn’t), <code>&lt;</code>, <code>&gt;</code>, <code>&lt;=</code>, <code>&gt;=</code>', '<code>BETWEEN 1 AND 5</code> has both ends in it', '<code>IN (\'ML-01\', \'ML-02\')</code>: any on the list', '<code>LIKE \'ML-0%\'</code>: starts with ML-0. <code>%</code> is anything, and <code>_</code> is one letter', '<b>Text goes in single quotes.</b> Double quotes are for names'] },
				{ text: 'Mix AND with OR, and use <b>brackets</b>. AND goes first, so <code>a OR b AND c</code> means <code>a OR (b AND c)</code>. That’s rarely what people meant.' },
			], check: { ask: 'What’s wrong with WHERE hole = ML-01?', choices: [['ML-01 needs single quotes', true, 'Without them, it looks for a column called ML, and takes 1 from it.'], ['It should be ==', false, 'One equals sign is right in SQL.'], ['Nothing', false, 'Try it, and see what it says.']] }, practice: ['where'], tool: 'sql' },
			{ id: 'nulls', title: 'The rows that go missing', about: 'How blanks behave in a test', parts: [
				{ explore: 'nulls', start: { which: 'equal' } },
				{ text: 'A test in SQL has <b>three</b> answers: yes, no, and <b>don’t know</b>. Only a yes gets through. Anything compared with a blank is a “don’t know”.' },
				{ list: ['Use <code>IS NULL</code> and <code>IS NOT NULL</code>. Never <code>= NULL</code>', '<code>COALESCE(notes, \'none\')</code> gives the first one that isn’t blank', '<code>NOT IN</code> with a blank <b>on the list</b> gives you no rows at all. Take the blanks out first'] },
				{ text: 'When you filter, count. <b>Yes + no + blank</b> should add up to everything.' },
			], check: { ask: '20 samples: 5 over 1 g/t, 12 under, and 3 blank. How many does WHERE gold < 1 give?', choices: [['12', true, 'The blanks don’t pass, and don’t fail. They just aren’t there.'], ['15', false, 'A blank isn’t under 1. Nobody knows what it is.'], ['20', false, 'Five of them are over.']] }, practice: ['nulls'], tool: 'sql' },
			{ id: 'order', title: 'ORDER BY and LIMIT', about: 'The best ten', parts: [
				{ explore: 'order', start: { way: 'gold DESC', most: 5 } },
				{ text: 'A table has <b>no order of its own</b>. If the order matters, ask for it.' },
				{ text: '“The best ten” is ORDER BY and LIMIT together. LIMIT alone gives you <b>any</b> ten.' },
				{ text: 'Text sorts letter by letter, so ML-10 comes <b>before</b> ML-2. That’s why holes are called ML-02.' },
			], check: { ask: 'How do you get the three deepest holes?', choices: [['ORDER BY depth DESC LIMIT 3', true, 'Deepest first, and then stop at three.'], ['LIMIT 3', false, 'That’s any three.'], ['ORDER BY depth LIMIT 3', false, 'Those are the three shallowest.']] }, practice: ['order'], tool: 'sql' },
			{ id: 'count', title: 'Counting and adding up', about: 'Many rows in, one number out', parts: [
				{ explore: 'count', start: { which: 'rows' } },
				{ text: 'COUNT, SUM, AVG, MIN and MAX turn a whole column into one number. They <b>skip blanks</b>. Only COUNT(*) doesn’t.' },
				{ heading: 'An average that’s wrong' },
				{ text: 'AVG(gold) counts a 0.3 m sample the same as a 3 m one. If the lengths differ, <b>weight them</b>:' },
				sql('SELECT SUM(gold * (to_m - from_m))\n     / SUM(to_m - from_m) AS mean\nFROM assays\nWHERE gold IS NOT NULL;'),
				{ text: 'Leave out the last line, and the lost samples still add their <b>length</b> underneath. The average comes out too low.' },
			], check: { ask: '21 rows, and 3 have no gold value. What’s COUNT(gold)?', choices: [['18', true, 'It counts values, and not rows.'], ['21', false, 'That’s COUNT(*).'], ['3', false, 'Those are the ones it skips.']] }, practice: ['count'], tool: 'sql' },
			{ id: 'group', title: 'GROUP BY', about: 'One answer for each', parts: [
				{ text: 'You want the best sample <b>in each hole</b>. So put the rows in piles, one for each hole, and take the best from each.' },
				{ explore: 'group', start: { by: 'hole', get: 'MAX(gold)' } },
				{ text: 'Whatever you SELECT has to be either <b>what you grouped by</b>, or a <b>summary</b> of the pile. If you ask for a pile’s “sample”, which one would it show? A good database refuses. SQLite and some others will just <b>pick one</b>, so watch for it.' },
			], check: { ask: 'SELECT hole, sample, MAX(gold) FROM assays GROUP BY hole. What’s the trouble?', choices: [['Each hole has many samples. Which should it show?', true, 'Sample isn’t grouped, and isn’t summed up.'], ['MAX can’t be used with GROUP BY', false, 'That’s just what it’s for.'], ['It needs ORDER BY', false, 'It’d be nice. It isn’t the trouble.']] }, practice: ['group'], tool: 'sql' },
			{ id: 'having', title: 'WHERE or HAVING?', about: 'Before the piles, or after', parts: [
				{ explore: 'having', start: { when: 'where', over: 3 } },
				{ text: 'The words go in this order:' },
				sql("SELECT hole, MAX(gold) AS best\nFROM assays\nWHERE batch = 'B1'\nGROUP BY hole\nHAVING MAX(gold) > 5\nORDER BY best DESC\nLIMIT 10;"),
				{ text: 'And it <b>works through them</b> like this: FROM, WHERE, GROUP BY, HAVING, SELECT, ORDER BY, LIMIT. That’s why WHERE can’t use MAX: there aren’t any piles yet.' },
			], check: { ask: 'You want holes that have more than ten samples. Which word?', choices: [['HAVING COUNT(*) > 10', true, 'It’s a test on the pile.'], ['WHERE COUNT(*) > 10', false, 'WHERE looks at one row at a time. It can’t count.'], ['LIMIT 10', false, 'That’s how many rows to show.']] }, practice: ['having'], tool: 'sql' },
			{ id: 'join', title: 'JOIN', about: 'Two tables, side by side', parts: [
				{ text: 'You split things into tables so each fact lives once. To see them together again, <b>join</b> them where the keys match.' },
				{ explore: 'join', start: { kind: 'JOIN', show: 'all' } },
				{ list: ['<b>JOIN</b> keeps only what matches', '<b>LEFT JOIN</b> keeps everything from the first table', '<b>AS c</b> gives a table a short name. Then <code>c.client</code> says which table a column’s from', 'Forget the <b>ON</b>, and every row meets every other: 6 holes and 21 samples make 126 rows'] },
				{ text: 'LEFT JOIN with <code>IS NULL</code> finds what <b>isn’t there</b>: holes with no survey, samples with no results, clients who’ve never paid. Learn that one by heart.' },
			], check: { ask: 'You want a list of every hole, and how many samples it has, even if it’s none. Which join?', choices: [['LEFT JOIN, from holes', true, 'It keeps holes that have no match.'], ['JOIN', false, 'It’d drop the holes with none.'], ['No join', false, 'The assays table doesn’t know about a hole with no samples.']] }, practice: ['join', 'left'], tool: 'sql' },
			{ id: 'fan', title: 'When a join lies', about: 'Rows that get counted twice', parts: [
				{ explore: 'fan', start: { with: 'one' } },
				{ text: 'If one row matches <b>three</b>, it comes out three times. That’s right, for a join. But then SUM adds it three times.' },
				{ heading: 'How to catch it' },
				{ list: ['<b>Count rows</b> before and after. Did 21 samples turn into 50?', 'Never join two “many” tables through the same parent, and then add up', 'Check the total against the table <b>by itself</b>', 'Is the key you’re joining on really <b>unique</b> on one side?'] },
				{ text: 'This is the most common wrong answer in all of SQL. It looks fine, and nothing complains.' },
			], check: { ask: 'You join invoices to payments. An invoice of $1,000 was paid in two parts. What does SUM(invoice amount) say?', choices: [['$2,000', true, 'The invoice is there twice, once beside each payment.'], ['$1,000', false, 'It’s matched two rows, so it’s in there twice.'], ['$500', false, 'A join doesn’t share things out.']] }, practice: ['fan'], tool: 'match' },
			{ id: 'inside', title: 'A question inside a question', about: 'SELECT in brackets', parts: [
				{ explore: 'inside', start: { which: 'mean' } },
				{ text: 'When there are several steps, give each one a name with <b>WITH</b>. Then it reads from top to bottom:' },
				sql('WITH best AS (\n  SELECT hole, MAX(gold) AS gold\n  FROM assays\n  GROUP BY hole\n)\nSELECT h.year, AVG(b.gold) AS mean_best\nFROM holes AS h\nJOIN best AS b ON b.hole = h.hole\nGROUP BY h.year;'),
				{ text: 'First, the best in each hole. Then, the average of those by year. Paste it into the tool, and try it.' },
			], check: { ask: 'WHERE gold > (SELECT AVG(gold) FROM assays). What’s worked out first?', choices: [['The average', true, 'Then each sample’s compared with it.'], ['The samples over it', false, 'Over what? It needs the average first.'], ['Both at once', false, 'The part in brackets has to be known.']] }, practice: ['inside'], tool: 'sql' },
			{ id: 'cases', title: 'Sorting into classes', about: 'CASE, and new columns', parts: [
				{ explore: 'cases', start: { high: 5 } },
				{ text: 'CASE makes a new column from tests. It doesn’t change the table.' },
				{ text: 'Save a useful question as a <b>view</b>, and use it like a table:' },
				sql("CREATE VIEW good_samples AS\nSELECT * FROM assays\nWHERE gold > 1;"),
				{ text: 'A view’s worked out <b>fresh each time</b>, so it’s never out of date. That’s better than a second table, which is out of date by lunch.' },
			], check: { ask: 'Why use a view, and not a copy of the rows?', choices: [['It always shows what’s there now', true, 'A copy stops being true the moment something changes.'], ['It’s smaller to print', false, 'It’s the same rows.'], ['It can’t be wrong', false, 'It’s as right as the question you wrote.']] }, practice: ['cases'], tool: 'recipes' },
			{ id: 'change', title: 'Changing things', about: 'INSERT, UPDATE, DELETE, and the missing WHERE', parts: [
				{ explore: 'change', start: { what: 'look' } },
				{ heading: 'Do it like this, every time' },
				{ list: ['<b>Back it up</b>', 'Write it as a <b>SELECT</b>, and count the rows', '<code>BEGIN;</code>', 'Turn it into the UPDATE, with <b>the same WHERE</b>', 'It says how many rows changed. Is it the same number?', '<code>COMMIT;</code> to keep it, or <code>ROLLBACK;</code> to undo'] },
				{ text: 'There’s <b>no undo</b> after COMMIT. And without BEGIN, most databases commit each line by themselves.' },
			], check: { ask: 'You expected 3 rows to change. It says 3,000. You’re in a transaction. What now?', choices: [['ROLLBACK', true, 'It never happened. Now find out what’s wrong with the WHERE.'], ['COMMIT, and fix it after', false, 'With what? The old values are gone.'], ['Run it again', false, 'It’d do the same thing.']] }, practice: ['change'], tool: 'sql' },
		] },
		{ title: 'How it works underneath', lessons: [
			{ id: 'index', title: 'Why it’s fast', about: 'Indexes, and when to add one', parts: [
				{ explore: 'index', start: { size: 5 } },
				{ text: 'An <b>index</b> is like the one at the back of a book: sorted, with a page number. The database cuts the list in half, and in half again, until it’s there.' },
				{ list: ['Keys get one <b>by themselves</b>', 'Add one to columns that you <b>join on</b> or filter by a lot: hole, batch', 'Not to everything. Each one has to be <b>kept up to date</b>, so adding rows gets slower', '<code>CREATE INDEX assays_hole ON assays (hole);</code>'] },
				{ text: 'Under a hundred thousand rows, you’ll hardly notice. When something’s slow, put <b>EXPLAIN</b> in front, and it’ll say how it means to do it.' },
			], check: { ask: 'A question that finds one hole’s assays, out of 5 million, takes ages. What helps most?', choices: [['An index on hole', true, 'It can go straight to them, and skip the rest.'], ['A faster screen', false, 'It’s the looking that’s slow.'], ['An index on every column', false, 'One’s enough. The others would slow down loading.']] }, practice: ['index'] },
			{ id: 'transaction', title: 'All, or nothing', about: 'Transactions', parts: [
				{ explore: 'transaction', start: { when: 'middle', way: 'no' } },
				{ text: 'It’s from banking. Take $100 from one account, and put it in another. <b>Both, or neither.</b>' },
				{ text: 'The full promise is called <b>ACID</b>: <b>all</b> of it or none (atomic), the <b>rules</b> still hold (consistent), people don’t see each other’s <b>half-done</b> work (isolated), and once it says it’s saved, <b>it’s saved</b> (durable).' },
				{ text: 'A spreadsheet promises none of that. If it crashes in the middle of a paste, you have what you have.' },
			], check: { ask: 'You’re loading 5,000 assays, and number 3,120 breaks a rule. What should happen?', choices: [['None go in, and you fix the file', true, 'Then you never have to work out which half made it.'], ['The first 3,119 go in', false, 'And next time you load the file, they’re in twice.'], ['It skips that one, and says nothing', false, 'You’d be missing a sample, and nobody would know.']] }, practice: ['transaction'] },
			{ id: 'together', title: 'Many people at once', about: 'A file, or a server', parts: [
				{ explore: 'together', start: { people: 4, way: 'copies' } },
				{ text: 'With a server, people get <b>their own login</b>, and only what they need: most can look, a few can add, and one or two can change or delete.' },
				{ list: ['Never share <b>one password</b>. You’d lose track of who did what', 'Take people off the day they leave', 'Don’t put a database <b>straight on the internet</b>', 'If it’s a file, one person <b>owns</b> it, and everyone else sends changes to them'] },
			], check: { ask: 'Three people need to log core at once, in two camps. What do they need?', choices: [['A server, or a system built on one', true, 'Everyone works on the same data, and it keeps them out of each other’s way.'], ['One file on a shared drive', false, 'It’d lock, or break. And the camps may not be on the same network.'], ['A spreadsheet each, joined up later', false, 'It can work, if someone’s job is to join them. It usually isn’t.']] }, practice: ['together'], tool: 'pick' },
			{ id: 'attack', title: 'Little Bobby’s trick', about: 'SQL injection, and how to stop it', parts: [
				{ text: 'If you ever write a program or a web page that uses a database, this is the one thing you <b>have</b> to know.' },
				{ explore: 'attack', start: { typed: 'bad', way: 'glue' } },
				{ text: 'Never <b>glue</b> what people type into SQL. Send it <b>apart</b>, with a <code>?</code> or a <code>$1</code> where it goes. Every language can do it. It’s called a <b>prepared statement</b>, or a query with parameters.' },
				{ text: 'Cleaning out the quotes by hand isn’t enough. People have been getting around that for more than 25 years. And it fixes honest names too: <b>O’Brien</b> has a quote in it.' },
			], check: { ask: 'What’s the right way to stop it?', choices: [['Send values apart from the SQL', true, 'Then they can never be read as commands.'], ['Take out the quotes', false, 'There are other ways in, and you’d break O’Brien.'], ['Hide the table names', false, 'They can be guessed.']] }, practice: ['attack'] },
		] },
		{ title: 'A drill hole database', lessons: [
			{ id: 'drill', title: 'The tables', about: 'Everything hangs from the collar', parts: [
				{ explore: 'drill', start: { one: 'holes' } },
				{ text: 'Every other table points at <b>holes</b>. So enter the hole first, and nothing else can be entered for a hole that isn’t there.' },
				{ text: 'British Columbia’s geological survey published one with about 6,000 holes in 2025, and it’s a good one to copy: holes, rocks, samples, results and certificates, and <b>a dozen code lists</b>.' },
				{ heading: 'Easy to forget' },
				{ list: ['The <b>grid and zone</b>, on every hole', 'How the location was measured: GPS, survey, or read off an old map', 'If azimuths are <b>true, grid or magnetic</b>', 'Planned holes, kept apart from drilled ones', 'Where the core is <b>now</b>'] },
			], check: { ask: 'Which table do you fill in first?', choices: [['Holes', true, 'All the others point to it.'], ['Assays', false, 'They need a sample, and the sample needs a hole.'], ['Surveys', false, 'Surveys of which hole?']] }, practice: ['drill'], tool: 'drill' },
			{ id: 'overlap', title: 'Joining by depth', about: 'Which rock is this sample in?', parts: [
				{ text: 'Samples and rocks don’t share a key. They share a <b>hole</b>, and a <b>stretch of depth</b>. So the ON has three parts.' },
				{ explore: 'overlap', start: { from: 43, way: 'in' } },
				{ text: 'Two pieces overlap if <b>each starts before the other ends</b>. That one line does most of the work in a drill database.' },
				{ text: 'It’s also a reason to <b>stop samples at contacts</b> when you log. The <a href="/guides/core-logging/">Core Logging Guide</a> says how.' },
			], check: { ask: 'A sample’s from 40 to 43 m. A vein’s from 42 to 51. Do they overlap?', choices: [['Yes. 40 is before 51, and 42 is before 43', true, 'Each starts before the other ends.'], ['No. The sample starts before the vein', false, 'It runs into it, by one metre.'], ['Only if the sample’s all inside', false, 'That’s “inside”. Overlap can be a sliver.']] }, practice: ['overlap'], tool: 'recipes' },
			{ id: 'limit', title: 'Less than', about: 'Results under the lab’s limit', parts: [
				{ text: 'The lab says <b>&lt;0.05</b>. There may be gold. It’s too little to see.' },
				{ explore: 'limit', start: { as: 'blank' } },
				{ text: 'Store <b>what the lab said</b>: the sign in one column, the number in another, and the limit in a third. Then make a view that turns it into half the limit, for averages. If you change your mind, nothing’s been lost.' },
				{ text: 'Do the same for <b>&gt;10</b>, which means it was too rich to read. That one needs to be run again by another method.' },
				{ text: 'When a sample has several results, add a column for <b>which one to use</b>, with a rule: screen fire assay beats fire assay, and a rerun beats a failed batch. Never average them together without deciding to.' },
			], check: { ask: 'Why not store “<0.05” as text in the gold column?', choices: [['The column can’t be averaged any more', true, 'One bit of text, and it stops being numbers.'], ['Labs don’t allow it', false, 'It’s how they write it. It’s your table that minds.'], ['It takes more space', false, 'Not enough to matter.']] }, practice: ['limit'] },
			{ id: 'load', title: 'Loading lab results', about: 'From the email to the table', parts: [
				{ explore: 'load', start: { step: '0' } },
				{ text: 'Do it the <b>same way</b> each time, and write the steps down. Better still, save them as SQL. Then the thousandth file gets the same care as the first.' },
				{ heading: 'What to check in the waiting table' },
				{ list: ['Samples you <b>didn’t send</b>, and ones you sent that <b>aren’t there</b>', 'Samples that are <b>already loaded</b>', 'Units: ppb this time, and ppm last time?', 'Standards, blanks and duplicates. The <a href="/guides/qaqc/">QA/QC Guide</a> has the rules', 'The <b>signed certificate</b> against the data file, for a few'] },
			], check: { ask: 'The lab’s file has 212 results. You sent 210. What’s most likely?', choices: [['The lab added its own checks, or there’s a mix-up', true, 'Find the two before you load anything.'], ['A bonus', false, 'They’re from somewhere. Which hole would you put them in?'], ['Nothing. Load it', false, 'You’d have two samples that don’t exist.']] }, practice: ['load'], tool: 'match' },
			{ id: 'checks', title: 'Checking a drill database', about: 'Find it before someone else does', parts: [
				{ text: 'There are two different jobs, and you need both:' },
				{ list: ['<b>Validating:</b> does it fit together? Overlaps, gaps, missing holes. A computer can do it all', '<b>Verifying:</b> is it <b>true</b>? Compare it with the certificates, the core and the ground. Only a person can'] },
				{ heading: 'Does it fit together?' },
				{ list: ['Holes that are there twice, or have no location', 'Surveys, rocks or samples for a hole that <b>isn’t in the table</b>', 'From after to, overlaps, and gaps', 'Anything <b>past the end</b> of the hole', 'Dips that are plus when the rest are minus', 'A hole that turns 30° in 10 m', 'Holes with <b>nothing</b> in them'] },
				{ text: 'Then <b>look at it</b>. Put the holes on a map, over a photo. A hole in the lake is easy to see, and very hard to find in a table.' },
				{ text: 'The “Check a drill database” tool does that whole list.' },
			], check: { ask: 'A database passes every check. Is it right?', choices: [['It fits together. It may still be wrong', true, 'If every grade was typed in the wrong row, it’d still pass.'], ['Yes', false, 'It’s tidy. That isn’t the same as true.'], ['No, checks are useless', false, 'They find most of the mistakes, for nearly nothing.']] }, practice: ['checks'], tool: 'drill' },
			{ id: 'old', title: 'Old data', about: 'Someone else’s holes, from 1986', parts: [
				{ text: 'It arrives as a box of paper, three spreadsheets and a file nobody can open. It’s often worth more than your whole program. It could also be <b>wrong</b>.' },
				{ list: ['<b>Keep the originals</b>, untouched', 'Load it into <b>its own tables</b>, or mark each row with its source', 'Keep the <b>old grid</b> and the new coordinates, both, and say how you turned one into the other', 'Feet to metres (× 0.3048), and ounces a short ton to grams a tonne (× 34.2857). Keep the old value as well', '<b>Translate the codes</b> in a table: old code, new code, who decided', 'A column for <b>how far you trust it</b>'] },
				{ text: 'And <b>don’t mix it in</b> until it’s been checked. CIM’s guidelines say the current company has to check old data before it joins the rest, and takes responsibility for it once it does.' },
			], check: { ask: 'Old logs use “D4” for a rock you call DIOR. What do you do?', choices: [['Keep D4, and add a table that says it means DIOR', true, 'If you were wrong, you can still go back.'], ['Find and replace', false, 'If D4 meant dacite, you’ve just lost it for good.'], ['Make up a new code', false, 'Then nobody knows what either meant.']] }, practice: ['old'], tool: 'compare' },
		] },
		{ title: 'Maintenance and tools', lessons: [
			{ id: 'csv', title: 'Moving data around', about: 'CSV, and what spreadsheets do to it', parts: [
				{ text: 'A <b>CSV</b> is plain text: a row on each line, with commas between. Anything can read it, now and in 50 years. The danger is <b>opening it by double-clicking</b>.' },
				{ explore: 'csv', start: { what: 'date' } },
				{ text: 'Newer versions of Excel let you turn some of that off, in <b>Options, Data, Automatic Data Conversion</b>. The person you send it to may not have.' },
				{ list: ['Say <b>UTF-8</b>', 'Quotes around any cell with a comma in it', 'Dates as <b>yyyy-mm-dd</b>', 'Send a note with it: what each column is, the units, and <b>how many rows</b>', 'Count the rows on the other side'] },
			], check: { ask: 'A sample column shows 5-Mar where it used to say 3-5. Can you fix it by changing the format?', choices: [['No. The original’s gone', true, 'It’s stored as a day now. Go back to the file you got.'], ['Yes, set it to text', false, 'You’d get 46086, or something like it.'], ['Yes, undo it', false, 'Only if you haven’t closed it.']] }, practice: ['csv'], tool: 'dates' },
			{ id: 'clean', title: 'Cleaning up', about: 'In what order, and without making it worse', parts: [
				{ list: ['<b>Copy it first.</b> Never clean the original', '<b>Look:</b> how many rows, how many blanks, what’s the biggest and smallest? What are all the different values?', '<b>Fix how it’s written:</b> spaces, capitals, dates, units', '<b>Fix repeats.</b> Are they really the same, or two things with one name?', '<b>Fix links:</b> what points to nothing?', '<b>Then</b> the values. Odd isn’t wrong: 45 g/t may be your best sample', '<b>Write down</b> every change'] },
				{ text: 'If you’ll ever get another file like it, clean it with <b>SQL or a script</b>, and not by hand. Then you can do it again, and anyone can see what you did.' },
				sql("UPDATE rocks\nSET rock = UPPER(TRIM(rock));"),
				{ text: 'If you don’t know what the right value is, <b>leave it blank and say so</b>. Don’t guess.' },
			], check: { ask: 'One sample runs 45 g/t, and the rest are under 5. What do you do?', choices: [['Check the certificate', true, 'It may be a slip, or it may be the reason you’re there.'], ['Delete it', false, 'You could be throwing away the discovery.'], ['Change it to 4.5', false, 'That’s making up data.']] }, practice: ['clean'], tool: 'check' },
			{ id: 'merge', title: 'Joining two databases', about: 'Without counting anything twice', parts: [
				{ text: 'Two companies merge, or two camps come home. Each has its own holes, codes and habits.' },
				{ list: ['<b>Match the holes</b> first. ML-1 and ML-01 are the same. Two holes called DDH-1 aren’t', 'Give each row a <b>source</b>, and don’t lose it', 'Make <b>one code list</b>, with a table for what each side called things', 'Check the <b>grids, units and limits</b> are the same', 'Where they disagree, a person decides, and writes down why', '<b>Count</b>: holes, metres, samples. Before and after'] },
				{ text: 'Changing programs is the same job. So is moving out of one: before you sign up for any system, ask <b>how you’d get everything out again</b>, and in what format.' },
			], check: { ask: 'A has 40 holes, B has 35, and 10 are in both. How many should there be after?', choices: [['65', true, '40 and 35 make 75. Take off the 10 that were counted twice.'], ['75', false, 'That has 10 of them twice.'], ['50', false, 'That’s only A and the shared ones.']] }, practice: ['merge'], tool: 'match' },
			{ id: 'backup', title: 'Backups', about: 'Three, two, one', parts: [
				{ explore: 'backup', start: { copies: 1, away: 'no', apart: 'no' } },
				{ list: ['<b>Three</b> copies, with the one you use', 'On <b>two</b> kinds of storage', '<b>One</b> somewhere else', 'And these days, one that <b>can’t be changed</b>, like a drive that’s unplugged'] },
				{ text: '<b>Syncing isn’t a backup.</b> Delete a table, and it’s deleted everywhere a few seconds later. You need to be able to go <b>back in time</b>.' },
				{ text: 'And <b>try it</b>. Once or twice a year, get a file back, open it, and count the rows. A backup that’s never been tested is a hope.' },
				{ text: 'Don’t copy a database file <b>while it’s being used</b>: you can catch it half-written. Use its own backup command, such as <code>.backup</code> in SQLite, or <code>pg_dump</code> for PostgreSQL.' },
			], check: { ask: 'Your folder syncs to the cloud. You empty a table by mistake on Monday, and notice on Friday. Is it a backup?', choices: [['Only if it keeps old versions', true, 'Otherwise the cloud has the same empty table that you do.'], ['Yes, it’s in the cloud', false, 'So is your mistake.'], ['Yes, it’s a second copy', false, 'It copies whatever you do, good or bad.']] }, practice: ['backup'], tool: 'backup' },
			{ id: 'choose', title: 'Picking one', about: 'The smallest that does the job', parts: [
				{ list: ['<b>One person, one table:</b> a spreadsheet, kept tidy', '<b>One person, linked tables:</b> SQLite. It’s free, it’s one file, and <b>DB Browser for SQLite</b> gives it windows and buttons', '<b>With maps:</b> a <b>GeoPackage</b>. It’s a SQLite file that QGIS opens straight away', '<b>Several people:</b> PostgreSQL, with PostGIS for maps. Someone has to look after it', '<b>A drill program with a budget:</b> a system made for it'] },
				{ text: 'You don’t need a big one to start. <b>Good tables move easily</b>. A bad design in an expensive system is still a bad design.' },
				{ text: 'SQLite handles more than people think: its file can grow to 281 terabytes. What it can’t do well is <b>many people writing at once</b>.' },
				{ text: 'Microsoft Access is still around, and many old drill databases are in it. It only runs on Windows, and a file can’t go past <b>2 GB</b>.' },
			], check: { ask: 'You’re one consultant, with 40 holes and five linked tables. What’s a good fit?', choices: [['SQLite', true, 'Free, one file, real rules, and you can hand it to the client.'], ['A PostgreSQL server', false, 'It’d work. But now you’re running a server for one person.'], ['A spreadsheet with five tabs', false, 'Nothing would keep the tabs in step.']] }, practice: ['choose'], tool: 'pick' },
			{ id: 'handover', title: 'Handing it over', about: 'So it’s still any use in 20 years', parts: [
				{ text: 'Programs die. Companies fold. The core gets rained on. The <b>data</b> may be all that’s left of a $10 million program.' },
				{ heading: 'What to hand over' },
				{ list: ['The database itself, and <b>every table as CSV</b>', 'The <b>data dictionary</b> and the code lists', 'Lab certificates, original logs and photos', 'A page that says what it is, the <b>grid</b>, the date, who made it, and what’s known to be wrong', 'How many rows are in each table'] },
				{ text: 'The US Library of Congress lists both <b>CSV</b> and <b>SQLite</b> among the formats it prefers for keeping data. Both are open, and neither needs the company that made it to still exist.' },
				{ text: 'Then get someone who <b>wasn’t there</b> to open it, and answer one question from it. If they can’t, it isn’t finished.' },
				{ text: 'What the province wants in an assessment report is in the <a href="/guides/reporting/">Reporting Guide</a>.' },
			], check: { ask: 'What’s the most useful thing to send with a database?', choices: [['What each column means, with its unit', true, 'Without that, it’s just numbers.'], ['A nice cover', false, 'It won’t help them read it.'], ['The program’s licence', false, 'It may not run in ten years. The CSVs will.']] }, practice: ['handover'] },
		] },
	];
	const LIST = PARTS.flatMap(({ lessons }) => lessons);
	return { PARTS, LIST, find: id => LIST.find(lesson => lesson.id === id) };
})();
