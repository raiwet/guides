// The lessons, in order. Nothing here touches the page. Quotes are all from works first published before 1929.
//   id, title, about     about is the line under its name in the list
//   parts                what's in it, top to bottom: { text }, { heading }, { list } or
//                        { explore, start }: something to play with, from explorers.js
//   check                a question at the end: ask, and choices as [text, isRight, why]
//   practice, tool       the kinds of problem, and the tool, that go with it
const Lessons = (function () {
	const PARTS = [
		{ title: 'Close reading', lessons: [
			{ id: 'close', title: 'Reading closely', about: 'Slow down, and ask why', parts: [
				{ text: 'You already know how to read a story for what happens. Reading <b>closely</b> means asking a second question: <b>why like this?</b> A writer could have said it a hundred ways, and picked this one.' },
				{ list: ['<b>Read it once</b> just to enjoy it', '<b>Mark what’s odd:</b> a strange word, a repeat, a thing left out', '<b>Ask why it’s there.</b> What would be lost without it?', '<b>Find what else fits.</b> One odd thing is a detail. Three are a pattern'] },
				{ text: 'There’s more than one good reading. But <b>it has to fit the words</b>. “Where does it say that?” is the fairest question there is.' },
				{ text: 'And keep the voices apart. The <b>narrator</b> isn’t the author, and the <b>speaker</b> of a poem isn’t the poet. They’re made up too.' },
			], check: { ask: 'What makes one reading better than another?', choices: [['More of the words back it up', true, 'You can point to them.'], ['It’s what the author said it means', false, 'Useful to know, but the words are what we have.'], ['It’s the most surprising', false, 'Fun, but it still has to fit.']] }, practice: ['close'], tool: 'device' },
			{ id: 'theme', title: 'What it’s really about', about: 'Subject, plot and theme', parts: [
				{ text: 'Three things get mixed up all the time:' },
				{ list: ['<b>Plot:</b> what happens. A miser gets three ghosts', '<b>Subject:</b> what it’s about, in a word. Money', '<b>Theme:</b> what it says about that, in a sentence. You can be rich and have nothing'] },
				{ text: 'To find a theme, ask what the main character <b>learns, or fails to learn</b>, and what it <b>costs</b>.' },
				{ text: 'A good book rarely has just one, and rarely says it out loud. If a character does announce the message, be a bit suspicious. Ask who’s talking.' },
				{ text: 'Avoid the ones off a poster. “Love conquers all” is hardly ever what a great book thinks.' },
			], check: { ask: 'Which one is a theme?', choices: [['Revenge destroys the one who takes it', true, 'It’s a whole sentence, and you could argue with it.'], ['Revenge', false, 'That’s a subject.'], ['A captain hunts a whale', false, 'That’s the plot of Moby-Dick.']] }, practice: ['close'], tool: 'next' },
		] },
		{ title: 'Fiction', lessons: [
			{ id: 'plot', title: 'The shape of a story', about: 'From “once” to “after that”', parts: [
				{ text: 'Somebody wants something, and something’s in the way. Most stories rise from there to a point where it’s <b>decided</b>, then come down.' },
				{ explore: 'plot', start: { part: 'spark' } },
				{ text: '<b>Story</b> is what happened. <b>Plot</b> is how it’s told. The same story can start at the end, jump about, or run backwards.' },
				{ list: ['<b>Starting in the middle:</b> the Odyssey opens near the end of the ten years', '<b>Subplot:</b> a second story that echoes the first', '<b>Foreshadowing:</b> a hint you’ll only get later', '<b>Dramatic irony:</b> you know, and they don’t'] },
				{ text: 'Plenty of good stories break this shape, and Chekhov’s often just stop. Notice what they do in its place.' },
			], check: { ask: 'What’s the turning point?', choices: [['Where things are decided, and can’t go back', true, 'Everything after it follows from it.'], ['The first exciting thing', false, 'That’s the spark.'], ['The last page', false, 'By then it’s settled.']] }, practice: ['plot'], tool: 'next' },
			{ id: 'people', title: 'People who aren’t real', about: 'How characters come alive', parts: [
				{ text: 'You get to know a character the way you get to know anybody: by what they <b>do</b>, what they <b>say</b>, what others say <b>about</b> them, and, in a book, what they <b>think</b>.' },
				{ explore: 'showing', start: { how: 'plain' } },
				{ list: ['<b>Round:</b> can surprise you, and you still believe it', '<b>Flat:</b> one strong trait. Not a fault: Dickens’s are unforgettable', '<b>Foil:</b> someone set beside another to show them up, like Watson beside Holmes'] },
				{ text: 'The best single question: <b>what do they want, and what will they do to get it?</b> The second best: what won’t they admit?' },
				{ text: 'You don’t have to like them. You have to be interested.' },
			], check: { ask: '“He was a kind man.” Is that showing or telling?', choices: [['Telling', true, 'You have to take the narrator’s word for it.'], ['Showing', false, 'Showing would be what he did.'], ['Neither', false, 'It’s telling, and sometimes that’s fine. It’s quick.']] }, practice: ['people'], tool: 'next' },
			{ id: 'voice', title: 'Who’s telling?', about: 'The most important choice a writer makes', parts: [
				{ text: 'Every story is told by <b>someone, from somewhere</b>. Change the teller, and you change the story.' },
				{ explore: 'voice', start: { id: 'first' } },
				{ text: 'Watch for the <b>unreliable</b> ones. When what they say doesn’t fit what happens, there are two stories: the one you’re told, and the one you work out.' },
				{ text: 'And <b>free indirect style</b> is worth the trouble. It’s Jane Austen’s great trick. A sentence looks like the narrator’s, and it’s really the character’s opinion, dressed up as fact.' },
				{ text: 'Ask of any page: <b>who sees this, and who’s speaking?</b> They aren’t always the same.' },
			], check: { ask: '“She closed the book. What rubbish. Who read such things?” Whose opinion is “what rubbish”?', choices: [['Hers', true, 'It’s in her voice, with no “she thought”. That’s free indirect style.'], ['The narrator’s', false, 'It looks like it. That’s the trick.'], ['The author’s', false, 'Never assume that.']] }, practice: ['voice'], tool: 'next' },
			{ id: 'place', title: 'Places, moods and symbols', about: 'When a house isn’t just a house', parts: [
				{ text: 'Setting is where and when. It’s also a <b>mood</b>, a <b>limit</b> on what people can do, and sometimes nearly a character. On Sinclair Ross’s Prairie, dust gets into the house, and into the marriage.' },
				{ explore: 'meaning', start: { id: 'mood' } },
				{ text: 'A <b>symbol</b> is a real thing in the story that also means something bigger. There’s no code book. A thing becomes one when the writer <b>keeps coming back to it</b>, or puts it somewhere that matters.' },
				{ text: 'If you can’t say how the story itself points to it, let it be a thing. Moby-Dick is about God, and nature, and madness. It’s also about a whale.' },
			], check: { ask: 'A clock is mentioned once, on page 40. Is it a symbol of death?', choices: [['Likely not', true, 'Once isn’t a pattern. If it stops when someone dies, look again.'], ['Yes, clocks always are', false, 'There’s no code book.'], ['Yes, all objects are symbols', false, 'Then none would be.']] }, practice: ['place'], tool: 'device' },
		] },
		{ title: 'Figurative language', lessons: [
			{ id: 'figures', title: 'Saying it another way', about: 'Metaphor and its cousins', parts: [
				{ text: 'A <b>figure of speech</b> says something that isn’t literally so, because it’s the best way to say it.' },
				{ explore: 'comparing', start: { id: 'metaphor' } },
				{ text: 'To unpack one, ask <b>what the two things share, and what comes along uninvited</b>. If love is a rose, you’ve been warned about thorns.' },
				{ explore: 'opposites', start: { id: 'paradox' } },
				{ text: 'Spotting one is only the start. “This is a metaphor” earns nothing. <b>What does it do here?</b> is the question.' },
				{ text: 'You use them all day without noticing. You’re over the moon, time flies, and prices climb. Those are <b>dead metaphors</b>, and good writers wake them up or leave them alone.' },
			], check: { ask: '“The classroom was a zoo.” What is it?', choices: [['A metaphor', true, 'It says one thing is another.'], ['A simile', false, 'That needs “like” or “as”.'], ['Personification', false, 'Nothing here is made into a person.']] }, practice: ['compare'], tool: 'device' },
			{ id: 'sound', title: 'Words you can hear', about: 'Sound and pattern', parts: [
				{ text: 'Say it out loud. Most of this can’t be seen.' },
				{ explore: 'sounds', start: { id: 'onomatopoeia' } },
				{ text: 'Sound <b>backs up</b> what’s being said. It can’t say it alone: a run of s’s can be snow, a snake or a secret. The words tell you which.' },
				{ explore: 'patterns', start: { id: 'anaphora' } },
				{ text: 'It’s about <b>sound, not spelling</b>. “Photo” and “fish” start alike, and “city” and “cat” don’t.' },
			], check: { ask: 'Which pair alliterates?', choices: [['Knee and nose', true, 'Both start with an n sound.'], ['Knee and king', false, 'The k in knee is silent.'], ['Chair and choir', false, 'Same letters, different sounds.']] }, practice: ['sound'], tool: 'poem' },
			{ id: 'irony', title: 'Irony and tone', about: 'When the words don’t mean what they say', parts: [
				{ text: '<b>Irony</b> is a gap, between what’s said and what’s meant, or what’s expected and what happens.' },
				{ list: ['<b>Verbal:</b> saying one thing, meaning another. “Lovely weather”, in a storm', '<b>Of situation:</b> it turns out backwards. A fire station burns down', '<b>Dramatic:</b> you know what the character doesn’t. Oedipus, hunting himself'] },
				{ text: 'The first line of Pride and Prejudice says that every rich single man must want a wife. Read on, and it’s <b>the mothers</b> who want him to. The whole book’s voice is in that gap.' },
				{ text: '<b>Tone</b> is the writer’s attitude, and you hear it in the choice of words. “Slim”, “thin” and “scrawny” could be one person. <b>Satire</b> uses irony as a weapon, to make you see something as ridiculous, or shameful.' },
			], check: { ask: 'In a play, a woman tells her husband’s lover how much she trusts her husband. She doesn’t know. What is it?', choices: [['Dramatic irony', true, 'You and the lover know. She doesn’t.'], ['Verbal irony', false, 'She means what she says.'], ['Satire', false, 'It could be part of one, but the gap in what they know is the irony.']] }, practice: ['ironies'], tool: 'device' },
		] },
		{ title: 'Poetry', lessons: [
			{ id: 'poem', title: 'How to read a poem', about: 'Three times, once out loud', parts: [
				{ text: 'Poems aren’t riddles with an answer at the back. They’re more like songs without the music, or with the music built in.' },
				{ list: ['<b>First time:</b> just let it go by. Don’t stop', '<b>Second time: out loud.</b> Follow the full stops, not the ends of lines', '<b>Third time:</b> who’s speaking, to whom, and what’s happened just before?'] },
				{ text: 'Then look for the <b>turn</b>. Nearly every short poem changes its mind somewhere. Look for “but”, “yet”, “then”, or a space. What’s different after it?' },
				{ text: 'Notice <b>where the lines break</b>. The last word of a line gets a small spotlight. If the sentence runs on past it, that’s <b>enjambment</b>, and for a moment you’re left hanging.' },
				{ text: 'A good place to start: <a href="/library/?r=ozymandias">Ozymandias</a>. It’s 14 lines. Who’s speaking? How many voices are there? (At least three.)' },
			], check: { ask: 'Reading a poem out loud, where should you pause?', choices: [['Where the sentence does', true, 'At commas and full stops. The line break gets only a flicker.'], ['At the end of every line', false, 'That turns it into a list.'], ['Nowhere', false, 'Punctuation is there to help.']] }, practice: ['sound'], tool: 'poem' },
			{ id: 'metre', title: 'The beat', about: 'da-DUM, da-DUM', parts: [
				{ text: 'English has <b>strong and weak</b> beats. Say “today”: da-DUM. Say “monkey”: DUM-da. Set them in a pattern and you have <b>metre</b>. One unit of it is a <b>foot</b>.' },
				{ explore: 'beat', start: { id: 'iamb' } },
				{ text: 'Then count the feet: <b>tri</b>meter, 3. <b>Tetra</b>meter, 4. <b>Penta</b>meter, 5. So <b>iambic pentameter</b> is five da-DUMs, and it’s most of Shakespeare.' },
				{ text: 'Nobody reads it like a drum machine. The fun is in the <b>pull between the beat and the talking voice</b>. When a poet breaks the beat, look at the word that got hit.' },
			], check: { ask: 'da-DUM da-DUM da-DUM da-DUM. What is it?', choices: [['Iambic tetrameter', true, 'Da-DUM is iambic, and tetra is four.'], ['Iambic pentameter', false, 'Penta is five.'], ['Trochaic tetrameter', false, 'Trochaic is DUM-da.']] }, practice: ['beat', 'lines'], tool: 'poem' },
			{ id: 'rhyme', title: 'Rhyme', about: 'Letters for sounds, and what each pattern feels like', parts: [
				{ text: 'To write down a rhyme scheme, call the first sound <b>A</b>. Each new sound gets the next letter, and a rhyme gets the letter it had before.' },
				{ explore: 'rhyme', start: { kind: 'ABAB' } },
				{ list: ['<b>Full:</b> night, light', '<b>Slant,</b> or near: soul, all. A little uneasy, on purpose', '<b>Eye:</b> love, move. It looks right and sounds wrong', '<b>Internal:</b> inside one line'] },
				{ text: 'Rhyme helps you remember, and it <b>ties two words together</b>. When a poet rhymes “womb” with “tomb”, that’s an idea, not only a sound.' },
				{ text: 'The Poem tool finds the scheme of anything you paste in.' },
			], check: { ask: 'Line endings: snow, tree, go, free. What’s the scheme?', choices: [['ABAB', true, 'Snow and go, tree and free.'], ['AABB', false, 'Snow and tree don’t rhyme.'], ['ABCD', false, 'Say them out loud.']] }, practice: ['scheme', 'rhymes'], tool: 'poem' },
			{ id: 'forms', title: 'Shapes of poem', about: 'Sonnets, ballads, haiku and free verse', parts: [
				{ text: 'A <b>form</b> is a set of rules that others have used before. Picking one is saying something already.' },
				{ explore: 'forms', start: { id: 'shakespeare' } },
				{ text: 'The one worth learning well is the <b>sonnet</b>: 14 lines, with a <b>turn</b> in it. In the Italian kind it comes after line 8. In Shakespeare’s it often waits for the last two lines.' },
				{ text: '<b>Free verse</b> isn’t lazy. With no beat or rhyme to lean on, everything rests on where the lines break, and what’s repeated.' },
				{ text: 'When a poem uses an old form, ask how it’s <b>keeping the rules, and where it breaks them</b>.' },
			], check: { ask: 'A poem has 14 lines of about 10 syllables, and ends with two lines that rhyme. What is it?', choices: [['A Shakespearean sonnet', true, 'The closing couplet gives it away.'], ['A Petrarchan sonnet', false, 'It’s 14 lines too, but rarely ends in a couplet.'], ['A villanelle', false, 'That’s 19 lines, with two that keep coming back.']] }, practice: ['forms'], tool: 'form' },
		] },
		{ title: 'Drama', lessons: [
			{ id: 'plays', title: 'On the stage', about: 'Tragedy, comedy and Shakespeare', parts: [
				{ text: 'A play is a set of <b>instructions for a performance</b>. There’s no narrator to tell you what people think, so listen to what they say, what they <b>don’t</b>, and what they do meanwhile.' },
				{ list: ['<b>Tragedy:</b> someone great falls, partly through their own doing', '<b>Comedy:</b> a muddle gets sorted out, traditionally with a wedding', '<b>Soliloquy:</b> alone, thinking aloud. They’re telling the truth as they see it', '<b>Aside:</b> a quick word to us that the others don’t hear'] },
				{ heading: 'Shakespeare without fear' },
				{ list: ['<b>Thou</b> is for friends, children and people you look down on. <b>You</b> is polite. A switch means something', '<b>Turn the sentence around.</b> “Powerful is the king” is just “The king is powerful”', '<b>Read to the full stop,</b> not the end of the line', '<b>Verse or prose?</b> Verse is for high moments and high people. Watch for changes', '<b>See it.</b> A good film first is not cheating'] },
				{ text: 'And <b>wherefore means why</b>. Juliet isn’t looking for Romeo. She’s asking why he has to be a Montague.' },
			], check: { ask: 'A lord who always says “you” to his servant suddenly says “thou”. What’s up?', choices: [['His feelings have shifted', true, 'Closer, or angrier. The rest of the scene will tell you which.'], ['It’s an old spelling', false, 'They were two different words, with different uses.'], ['Nothing', false, 'Shakespeare’s audience would have heard it at once.']] }, practice: ['plays'], tool: 'next' },
		] },
		{ title: 'Literary history', lessons: [
			{ id: 'ages', title: 'Four thousand years in one go', about: 'From Gilgamesh to now', parts: [
				{ text: 'Writers talk to the ones before them. Knowing roughly who came when makes everything easier.' },
				{ explore: 'ages', start: { name: 'Romantic' } },
				{ text: 'Each age tends to <b>argue with the last</b>. Romantics wanted feeling after all that reason. Realists wanted facts after all that feeling. Modernists broke the mirror.' },
				{ text: 'The labels came later, are mostly European, and leak at the edges. The first great novel may be <b>Japanese</b>, from about 1010. The oldest epic is from what’s now <b>Iraq</b>.' },
			], check: { ask: 'Feeling, wild nature and the lone self, in answer to factories and rules. Which age?', choices: [['Romantic', true, 'Wordsworth, Keats, and Frankenstein too.'], ['Enlightenment', false, 'That’s the reason and wit they were answering.'], ['Modernist', false, 'That’s broken pieces, a century later.']] }, practice: ['first', 'age'], tool: 'when' },
			{ id: 'novel', title: 'The novel', about: 'How everyday life got into books', parts: [
				{ text: 'For most of history, stories were about gods and kings. The <b>novel</b> is about people who have to pay rent.' },
				{ list: ['<b>1605:</b> Don Quixote. A man who believes his books meets the world', '<b>1700s:</b> made-up letters, journals and life stories that pretend to be real', '<b>1800s:</b> the big realist novels. They came out in parts, with cliffhangers, and whole families waited for the next one', '<b>1900s:</b> inside the head. Woolf and Joyce follow thoughts as they come', '<b>Now:</b> all of these at once, from everywhere'] },
				{ text: 'If a big one scares you, start with a <b>short one by the same writer</b>. For Dickens, <a href="/library/?r=a-christmas-carol">A Christmas Carol</a>. For Dostoevsky, <a href="/library/?r=notes-from-underground">Notes from Underground</a>.' },
				{ text: 'And with a Russian novel, write down the names. Everybody has three, and all of them get used.' },
			], check: { ask: 'Why do Victorian novels have so many cliffhangers?', choices: [['They came out in parts, and readers had to want the next one', true, 'Like a television series.'], ['Readers were easily bored', false, 'They read 800 pages.'], ['It was the law', false, 'It was business.']] }, practice: ['novels', 'who'], tool: 'next' },
			{ id: 'canada', title: 'Canada’s own', about: 'And Saskatchewan’s', parts: [
				{ text: 'The oldest literature here isn’t written down. <b>Indigenous peoples</b> have told stories on this land for thousands of years. Some are for certain seasons, or certain people, and aren’t anyone else’s to print.' },
				{ explore: 'canada', start: { name: 'As For Me and My House' } },
				{ text: 'People used to say that Canadian books were all about <b>survival</b>: hanging on against cold and distance. Margaret Atwood wrote a book arguing it, in 1972. Now it’s just as likely to be about <b>who gets to tell the story</b>.' },
				{ text: 'Saskatchewan does well for its size: Sinclair Ross, W. O. Mitchell, Maria Campbell, Guy Vanderhaeghe, and the poet Louise Bernice Halfe, also called Sky Dancer, who was Canada’s Parliamentary Poet Laureate and writes in Cree and English.' },
			], check: { ask: 'What’s the oldest literature in what’s now Canada?', choices: [['Indigenous stories and songs', true, 'Thousands of years older than anything printed here.'], ['Explorers’ journals', false, 'From the 1500s on.'], ['Settlers’ poems', false, 'Later still.']] }, practice: ['canada'], tool: 'when' },
		] },
		{ title: 'Writing about literature', lessons: [
			{ id: 'essay', title: 'Writing about it', about: 'Claim, quote, so what', parts: [
				{ text: 'An essay isn’t a summary. It’s an <b>argument</b> about how something works, and the text is your evidence.' },
				{ list: ['<b>Claim:</b> something a sensible person could disagree with', '<b>Quote:</b> short. A few words are often enough', '<b>So what:</b> what those words do, and how they back you up. This is the part that counts'] },
				{ text: 'Say the claim is that <b>in “Ozymandias”, the artist beats the king</b>. The king’s boast is still there, on a broken stone: “Look on my Works, ye Mighty, and despair!” He meant his cities. All that’s left is sand, and the sneer that the sculptor saw and carved. The king is remembered only as the artist wanted him to be.' },
				{ list: ['Write about the book in the <b>present:</b> Hamlet hesitates', 'Mark a line break with a <b>slash</b>', '<b>Say where it’s from:</b> a page, or a line number', 'Cut “I think”, “very” and “the author uses”'] },
				{ text: 'Stuck? Write down the one thing that <b>bothered</b> you. That’s usually your essay.' },
			], check: { ask: 'Which could start an essay?', choices: [['In “Ozymandias”, the desert is the only honest speaker', true, 'You’d want to hear more, and you could argue.'], ['Shelley was born in 1792', false, 'True, and there’s nothing to argue.'], ['This poem has 14 lines', false, 'A fact. What does it do with them?']] }, practice: ['essay'], tool: 'level' },
		] },
	];
	const LIST = PARTS.flatMap(({ lessons }) => lessons);
	return { PARTS, LIST, find: id => LIST.find(lesson => lesson.id === id) };
})();
