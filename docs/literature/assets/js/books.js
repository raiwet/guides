// The devices, forms, ages and works. Nothing here touches the page. Every quote is short, and from something first
// published before 1929. Keep it that way: describe newer works, don't quote them.
//   DEVICES  { id, name, group, what, quote, from, why }     why is what it does in that line
//   FORMS    { id, name, shape, what, try }
//   METRES   { id, name, foot, feel, line, from, beats }     beats: [syllable, isStressed], with '|' between feet
//   AGES     { name, from, to, what, like }                  years, minus for BCE
//   WORKS    { name, by, at, kind, where, about, read }      read is its id in the Library, if it's there
//   VOICES   { id, name, looks, gives, hides, like }         who's telling
//   PLOT     the parts of a story: { id, name, what, like, at, up }   at and up place it on the curve, 0 to 100
const Books = (function () {
	const DEVICES = [
		['simile', 'Simile', 'Comparing', 'Says one thing is like another, with “like” or “as”', 'O my Luve’s like a red, red rose', 'Robert Burns, 1794', 'You get the rose’s colour, freshness and thorns, all at once.'],
		['metaphor', 'Metaphor', 'Comparing', 'Says one thing is another', '‘Hope’ is the thing with feathers', 'Emily Dickinson, published 1891', 'Hope isn’t like a bird. It is one, and it perches in you and sings.'],
		['personification', 'Personification', 'Comparing', 'Treats a thing or an idea as a person', 'Because I could not stop for Death – He kindly stopped for me', 'Emily Dickinson, published 1890', 'Death becomes a polite man with a carriage, which is odder than a monster.'],
		['metonymy', 'Metonymy', 'Comparing', 'Names a thing by something that goes with it', 'The pen is mightier than the sword', 'Edward Bulwer-Lytton, 1839', 'The pen is writing, and the sword is war.'],
		['synecdoche', 'Synecdoche', 'Comparing', 'Names a whole thing by one part of it', 'Was this the face that launch’d a thousand ships', 'Christopher Marlowe, about 1592', 'One face stands for all of Helen of Troy.'],
		['alliteration', 'Alliteration', 'Sound', 'The same sound starts words close together', 'Tyger Tyger, burning bright', 'William Blake, 1794', 'The b’s and t’s hit like a hammer, and the poem later asks about the hammer.'],
		['assonance', 'Assonance', 'Sound', 'The same vowel sound, inside words close together', 'Hear the mellow wedding bells', 'Edgar Allan Poe, 1849', 'One short e, over and over, rings like the bells.'],
		['sibilance', 'Sibilance', 'Sound', 'A run of s sounds', 'The only other sound’s the sweep of easy wind and downy flake', 'Robert Frost, 1923', 'You can hear the snow falling.'],
		['onomatopoeia', 'Onomatopoeia', 'Sound', 'A word that sounds like what it means', 'And murmuring of innumerable bees', 'Alfred Tennyson, 1847', 'All those m’s hum.'],
		['hyperbole', 'Hyperbole', 'Saying more or less', 'Exaggerates on purpose', 'Till a’ the seas gang dry, my dear', 'Robert Burns, 1794', 'He’ll love her until the seas dry up. Nobody takes it as a date.'],
		['understatement', 'Understatement', 'Saying more or less', 'Says much less than is true', 'the report of my death was an exaggeration', 'Mark Twain, 1897', 'He was, after all, alive.'],
		['irony', 'Irony', 'Saying more or less', 'What’s said, or expected, isn’t what’s meant, or what happens', 'It is a truth universally acknowledged, that a single man in possession of a good fortune, must be in want of a wife', 'Jane Austen, 1813', 'It’s really the neighbours who are in want of him.'],
		['oxymoron', 'Oxymoron', 'Opposites', 'Two words side by side that fight', 'Parting is such sweet sorrow', 'William Shakespeare, about 1595', 'It hurts, and she likes it.'],
		['paradox', 'Paradox', 'Opposites', 'Sounds impossible, and turns out to be true', 'The Child is father of the Man', 'William Wordsworth, 1807', 'Who you were as a child made who you are.'],
		['chiasmus', 'Chiasmus', 'Opposites', 'Says it, then says it again the other way around', 'Fair is foul, and foul is fair', 'William Shakespeare, about 1606', 'Right from the witches, nothing in the play is what it looks like.'],
		['anaphora', 'Anaphora', 'Pattern', 'Starts line after line with the same words', 'It was the best of times, it was the worst of times', 'Charles Dickens, 1859', 'It swings back and forth, like the age he’s describing.'],
		['question', 'Rhetorical question', 'Pattern', 'Asks something without wanting an answer', 'If Winter comes, can Spring be far behind?', 'Percy Bysshe Shelley, 1820', 'You answer it yourself, so you half believe it already.'],
		['apostrophe', 'Apostrophe', 'Pattern', 'Speaks to somebody absent, or to a thing', 'O wild West Wind, thou breath of Autumn’s being', 'Percy Bysshe Shelley, 1820', 'He’s asking the wind for help, as if it could hear.'],
		['enjambment', 'Enjambment', 'Pattern', 'A sentence runs over the end of a line', 'Its loveliness increases; it will never / Pass into nothingness', 'John Keats, 1818', 'For a moment you hang on “never”, and don’t know never what.'],
		['caesura', 'Caesura', 'Pattern', 'A pause in the middle of a line', 'To err is human, to forgive divine', 'Alexander Pope, 1711', 'The comma is a hinge, with a person on one side and a god on the other.'],
		['imagery', 'Imagery', 'Meaning', 'Words that work on the senses', 'Season of mists and mellow fruitfulness', 'John Keats, 1820', 'You can nearly smell it.'],
		['symbol', 'Symbol', 'Meaning', 'A real thing in the story that also means something bigger', 'Two roads diverged in a yellow wood', 'Robert Frost, 1915', 'They’re real roads. They’re also any choice you can’t take back.'],
		['foreshadowing', 'Foreshadowing', 'Meaning', 'Hints at what’s coming', 'A pair of star-cross’d lovers take their life', 'William Shakespeare, about 1595', 'It’s in the first few lines. You watch the rest hoping it’s wrong.'],
		['mood', 'Pathetic fallacy', 'Meaning', 'The weather or the land shares a person’s feelings', 'Blow, winds, and crack your cheeks! rage! blow!', 'William Shakespeare, about 1606', 'The storm outside is the one in King Lear’s head.'],
		['pun', 'Pun', 'Meaning', 'One word, two meanings, both meant', 'Ask for me to-morrow, and you shall find me a grave man', 'William Shakespeare, about 1595', 'He’s joking, and he’s dying.'],
	].map(([id, name, group, what, quote, from, why]) => ({ id, name, group, what, quote, from, why }));
	const FORMS = [
		['shakespeare', 'Shakespearean sonnet', '14 lines, 10 syllables each. ABAB CDCD EFEF GG', 'Three steps of an argument, then a couplet that turns it or sums it up.', 'sonnet-130'],
		['petrarch', 'Petrarchan sonnet', '14 lines, 10 syllables each. ABBAABBA, then CDCDCD or CDECDE', 'Eight lines set up a problem. Then comes the turn, and six lines answer it.', 'the-world-is-too-much-with-us'],
		['ballad', 'Ballad', 'Stanzas of 4 lines, 8 then 6 syllables. The 2nd and 4th rhyme', 'Tells a story, fast, often with a line that keeps coming back.', 'because-i-could-not-stop-for-death'],
		['villanelle', 'Villanelle', '19 lines, two rhymes, and two whole lines that keep coming back', 'Good for something you can’t stop thinking about.', ''],
		['haiku', 'Haiku', '3 lines. 5, 7 and 5 syllables in English, though many poets don’t count', 'One moment, usually with a season in it, and a gap you fill yourself.', ''],
		['limerick', 'Limerick', '5 lines, AABBA, with a skipping beat', 'For being silly. The last line is the joke.', ''],
		['ode', 'Ode', 'Any length, often in long, rich stanzas', 'Speaks to something, and thinks it through: an urn, a wind, a season.', 'ode-on-a-grecian-urn'],
		['elegy', 'Elegy', 'Any shape', 'Mourns someone, and looks for a way to go on.', ''],
		['epic', 'Epic', 'Very long, usually in one steady metre', 'A hero, a journey, gods, and a whole people’s idea of itself.', ''],
		['monologue', 'Dramatic monologue', 'Any shape, one speaker who isn’t the poet', 'You learn more about the speaker than they mean to tell you.', 'ulysses'],
		['blank', 'Blank verse', '10 syllables a line, da-DUM five times, with no rhyme', 'Close to talk, but lifted up. Shakespeare’s plays and Paradise Lost.', 'mending-wall'],
		['free', 'Free verse', 'No set beat, no set rhyme', 'The line breaks and the repeats do the work. It isn’t “no rules”: it’s new ones each time.', 'when-i-heard-the-learnd-astronomer'],
		['terza', 'Terza rima', 'Threes that lock together: ABA BCB CDC', 'It always pulls you forward. Dante made it up for the Divine Comedy.', 'ode-to-the-west-wind'],
	].map(([id, name, shape, what, read]) => ({ id, name, shape, what, read }));
	const beats = text => text.split(' ').map(one => one === '|' ? '|' : [one.replace('*', ''), one.endsWith('*')]);
	const METRES = [
		['iamb', 'Iambic', 'da-DUM', 'Like walking, or a heartbeat. The closest to plain talk', 'Shall I compare thee to a summer’s day?', 'Shakespeare, 1609', 'Shall I* | com- pare* | thee to* | a sum*- | mer’s day?*'],
		['trochee', 'Trochaic', 'DUM-da', 'Falling, and insistent. Good for spells and chants', 'Tyger Tyger, burning bright', 'Blake, 1794', 'Ty*- ger | Ty*- ger, | burn*- ing | bright*'],
		['anapest', 'Anapestic', 'da-da-DUM', 'Galloping', 'The Assyrian came down like the wolf on the fold', 'Byron, 1815', 'The As- syr*- | ian came down* | like the wolf* | on the fold*'],
		['dactyl', 'Dactylic', 'DUM-da-da', 'Rolling forward, like a waltz or hooves', 'Half a league, half a league', 'Tennyson, 1854', 'Half* a league, | half* a league'],
	].map(([id, name, foot, feel, line, from, shown]) => ({ id, name, foot, feel, line, from, beats: beats(shown.replace(/\*-/g, '-*')) }));
	const AGES = [
		['Ancient', -2100, 500, 'Epics, tragedies and poems sung or spoken aloud. Gods and heroes', 'Gilgamesh, Homer, Sophocles, Virgil'],
		['Medieval', 500, 1450, 'Copied by hand. Knights, saints and pilgrims, and the first great works in everyday languages', 'Beowulf, The Tale of Genji, Dante, Chaucer'],
		['Renaissance', 1450, 1660, 'The printing press, the theatre and the sonnet. People, not only God, at the centre', 'Shakespeare, Cervantes, Milton'],
		['Enlightenment', 1660, 1790, 'Reason, wit and satire. The novel gets going', 'Defoe, Swift, Voltaire'],
		['Romantic', 1790, 1837, 'Feeling, nature and the self, against factories and rules', 'Blake, Wordsworth, Keats, Mary Shelley, Pushkin'],
		['Victorian and realist', 1837, 1900, 'Big novels about real people, money, class and change', 'Dickens, the Brontës, George Eliot, Tolstoy, Dostoevsky'],
		['Modernist', 1900, 1945, 'The old ways of telling break up. Inside people’s heads, in pieces, out of order', 'Joyce, Woolf, Kafka, T. S. Eliot'],
		['Since 1945', 1945, 2026, 'Many voices, and stories that know they’re stories. Writers answer back to empires', 'Achebe, García Márquez, Morrison, Munro, Atwood'],
	].map(([name, from, to, what, like]) => ({ name, from, to, what, like }));
	const WORKS = [
		['The Epic of Gilgamesh', 'unknown', -1200, 'Poem', 'Mesopotamia', 'A king loses his friend, and goes looking for a way not to die. The oldest great story we have.'],
		['The Odyssey', 'Homer', -700, 'Poem', 'Greece', 'Ten years trying to get home from a war.'],
		['Oedipus Rex', 'Sophocles', -429, 'Play', 'Greece', 'A king hunts for a killer, and won’t stop asking.'],
		['The Aeneid', 'Virgil', -19, 'Poem', 'Rome', 'A refugee from Troy founds what will be Rome.'],
		['Beowulf', 'unknown', 1000, 'Poem', 'England', 'A hero, a monster, the monster’s mother, and a dragon.'],
		['The Tale of Genji', 'Murasaki Shikibu', 1010, 'Novel', 'Japan', 'Love and politics at court. Often called the first novel.'],
		['The Divine Comedy', 'Dante Alighieri', 1320, 'Poem', 'Italy', 'A walk down through hell, and back up to heaven.'],
		['The Canterbury Tales', 'Geoffrey Chaucer', 1392, 'Poem', 'England', 'Pilgrims swap stories, from holy to filthy.'],
		['Hamlet', 'William Shakespeare', 1601, 'Play', 'England', 'A ghost asks a thoughtful man for revenge.'],
		['Don Quixote', 'Miguel de Cervantes', 1605, 'Novel', 'Spain', 'A man reads too many tales of knights, and sets out to be one.'],
		['Paradise Lost', 'John Milton', 1667, 'Poem', 'England', 'The fall of Satan, then of Adam and Eve.'],
		['Robinson Crusoe', 'Daniel Defoe', 1719, 'Novel', 'England', 'One man, one island, 28 years.'],
		['Gulliver’s Travels', 'Jonathan Swift', 1726, 'Satire', 'Ireland', 'Tiny people, giants, and talking horses, all of them really us.'],
		['Candide', 'Voltaire', 1759, 'Satire', 'France', 'Everything goes wrong for a boy who’s been told it’s all for the best.'],
		['Songs of Innocence and of Experience', 'William Blake', 1794, 'Poem', 'England', 'Short, simple-looking poems that aren’t simple.', 'the-tyger'],
		['Pride and Prejudice', 'Jane Austen', 1813, 'Novel', 'England', 'Two clever people misjudge each other.'],
		['Frankenstein', 'Mary Shelley', 1818, 'Novel', 'England', 'He makes a man, and runs away from him. She was 18 when she began it.'],
		['Eugene Onegin', 'Alexander Pushkin', 1833, 'Poem', 'Russia', 'A bored young man turns down the wrong woman. A whole novel in rhyme.'],
		['A Christmas Carol', 'Charles Dickens', 1843, 'Novel', 'England', 'A miser gets three visitors in one night.', 'a-christmas-carol'],
		['Jane Eyre', 'Charlotte Brontë', 1847, 'Novel', 'England', 'A poor governess with a will of iron, and a house with a secret.'],
		['Wuthering Heights', 'Emily Brontë', 1847, 'Novel', 'England', 'Love as a kind of weather, on the moors.'],
		['David Copperfield', 'Charles Dickens', 1850, 'Novel', 'England', 'A boy grows up. The one Dickens liked best.', 'david-copperfield'],
		['Moby-Dick', 'Herman Melville', 1851, 'Novel', 'United States', 'A captain, a whale, and a great deal about whaling.'],
		['Walden', 'Henry David Thoreau', 1854, 'Essay', 'United States', 'Two years in a cabin, thinking about what we really need.', 'walden'],
		['Leaves of Grass', 'Walt Whitman', 1855, 'Poem', 'United States', 'Long free lines that try to hold everybody.', 'o-me-o-life'],
		['Madame Bovary', 'Gustave Flaubert', 1856, 'Novel', 'France', 'A doctor’s wife wants life to be like her books.'],
		['A Tale of Two Cities', 'Charles Dickens', 1859, 'Novel', 'England', 'London, Paris, and the Revolution.', 'a-tale-of-two-cities'],
		['Great Expectations', 'Charles Dickens', 1861, 'Novel', 'England', 'A blacksmith’s boy comes into money, and doesn’t know who sent it.', 'great-expectations'],
		['Notes from Underground', 'Fyodor Dostoevsky', 1864, 'Novel', 'Russia', 'A bitter clerk argues with everyone, mostly himself. Short, and sharp.', 'notes-from-underground'],
		['Crime and Punishment', 'Fyodor Dostoevsky', 1866, 'Novel', 'Russia', 'A student thinks he’s above the law, and finds out.', 'crime-and-punishment'],
		['War and Peace', 'Leo Tolstoy', 1869, 'Novel', 'Russia', 'Five families, and Napoleon.'],
		['Middlemarch', 'George Eliot', 1871, 'Novel', 'England', 'A whole town, and what becomes of high hopes.'],
		['A Doll’s House', 'Henrik Ibsen', 1879, 'Play', 'Norway', 'A happy marriage, until somebody looks at it.'],
		['The Brothers Karamazov', 'Fyodor Dostoevsky', 1880, 'Novel', 'Russia', 'A terrible father, his sons, a murder, and God on trial.', 'the-brothers-karamazov'],
		['Adventures of Huckleberry Finn', 'Mark Twain', 1884, 'Novel', 'United States', 'A boy and a man escaping slavery, on a raft.'],
		['Heart of Darkness', 'Joseph Conrad', 1899, 'Novel', 'England', 'Up a river in the Congo, into what an empire really is.'],
		['Anne of Green Gables', 'L. M. Montgomery', 1908, 'Novel', 'Canada', 'They sent for a boy. They got Anne.'],
		['Flint and Feather', 'E. Pauline Johnson (Tekahionwake)', 1912, 'Poem', 'Canada', 'Poems by a Mohawk and English writer who filled halls across the country.'],
		['Sunshine Sketches of a Little Town', 'Stephen Leacock', 1912, 'Stories', 'Canada', 'Gentle, funny stories of a town that takes itself seriously.'],
		['In Flanders Fields', 'John McCrae', 1915, 'Poem', 'Canada', 'Written by a Canadian doctor beside a friend’s grave, near Ypres.', 'in-flanders-fields'],
		['The Metamorphosis', 'Franz Kafka', 1915, 'Novel', 'Prague', 'A salesman wakes up as a huge insect, and worries about being late.'],
		['Ulysses', 'James Joyce', 1922, 'Novel', 'Ireland', 'One day in Dublin, inside people’s heads.'],
		['The Waste Land', 'T. S. Eliot', 1922, 'Poem', 'England', 'A broken world, in broken pieces.'],
		['Mrs Dalloway', 'Virginia Woolf', 1925, 'Novel', 'England', 'One day in London, and a party in the evening.'],
		['The Great Gatsby', 'F. Scott Fitzgerald', 1925, 'Novel', 'United States', 'A rich man gives huge parties, hoping one person will come.'],
		['As For Me and My House', 'Sinclair Ross', 1941, 'Novel', 'Saskatchewan', 'A preacher’s wife keeps a diary in a dusty Prairie town. What isn’t she saying?'],
		['Who Has Seen the Wind', 'W. O. Mitchell', 1947, 'Novel', 'Saskatchewan', 'A Prairie boy meets birth, death and the wind. Mitchell was from Weyburn.'],
		['Nineteen Eighty-Four', 'George Orwell', 1949, 'Novel', 'England', 'What happens when a state owns the past.'],
		['Things Fall Apart', 'Chinua Achebe', 1958, 'Novel', 'Nigeria', 'A proud man and his village, before and after the missionaries.'],
		['The Stone Angel', 'Margaret Laurence', 1964, 'Novel', 'Manitoba', 'A stubborn woman of 90 looks back.'],
		['One Hundred Years of Solitude', 'Gabriel García Márquez', 1967, 'Novel', 'Colombia', 'Seven generations of one family, with miracles told as plain fact.'],
		['Halfbreed', 'Maria Campbell', 1973, 'Memoir', 'Saskatchewan', 'Growing up Métis in Saskatchewan. It changed what could be said in print.'],
		['Obasan', 'Joy Kogawa', 1981, 'Novel', 'Canada', 'Japanese Canadians in the war, and a silence in one family.'],
		['The Handmaid’s Tale', 'Margaret Atwood', 1985, 'Novel', 'Canada', 'A woman in a state that owns women. Atwood used only things that had really happened somewhere.'],
		['Beloved', 'Toni Morrison', 1987, 'Novel', 'United States', 'A house is haunted by what slavery did.'],
		['Green Grass, Running Water', 'Thomas King', 1993, 'Novel', 'Canada', 'Coyote, John Wayne, and a dam in Alberta. Very funny, and not joking.'],
		['The Englishman’s Boy', 'Guy Vanderhaeghe', 1996, 'Novel', 'Saskatchewan', 'Old Hollywood, and what it leaves out about the Cypress Hills in 1873.'],
		['Indian Horse', 'Richard Wagamese', 2012, 'Novel', 'Canada', 'Hockey, residential school, and coming home.'],
		['Dear Life', 'Alice Munro', 2012, 'Stories', 'Canada', 'Whole lives in 20 pages. She won the Nobel Prize the next year.'],
	].map(([name, by, at, kind, where, about, read = '']) => ({ name, by, at, kind, where, about, read }));
	const VOICES = [
		['first', 'First person', '“I”: someone in the story', 'Closeness. You’re inside one head', 'Everything they don’t know, or won’t say', 'Great Expectations, Jane Eyre'],
		['unreliable', 'Unreliable narrator', '“I”, but you start to doubt them', 'Two stories: the one they tell, and the one you work out', 'The truth, for a while', 'Notes from Underground'],
		['limited', 'Third person, limited', '“She” or “he”, but only one person’s thoughts', 'Closeness, with room to step back', 'What everyone else is thinking', 'Crime and Punishment, mostly'],
		['free', 'Free indirect style', '“She”, in her own way of talking, with no “she thought”', 'You slide in and out of her head without noticing', 'Whose opinion it is. That’s the fun of it', 'Pride and Prejudice, Madame Bovary'],
		['all', 'Third person, all-knowing', 'Knows everyone’s thoughts, and may talk to you', 'The big picture, and jokes over the characters’ heads', 'Not much. So it has to choose when to tell', 'Middlemarch, A Tale of Two Cities'],
		['second', 'Second person', '“You”: you’re in it', 'Pressure. It feels like orders, or like memory', 'Who’s really talking', 'Rare in novels, common in songs and instructions'],
	].map(([id, name, looks, gives, hides, like]) => ({ id, name, looks, gives, hides, like }));
	const PLOT = [
		['start', 'The set-up', 'Who, where, and what’s normal here', 'Scrooge in his cold office on Christmas Eve', 6, 12], ['spark', 'The spark', 'Something happens that can’t be undone', 'Marley’s ghost comes to warn him', 22, 24], ['rise', 'Things get harder', 'Each step costs more, and there’s less room to turn back', 'He’s shown his past, and what he gave up. Then the present', 46, 58], ['peak', 'The turning point', 'The moment that decides it', 'He sees his own grave, and begs to change', 68, 92], ['fall', 'What follows', 'The dust settles, and the bill arrives', 'He wakes. It’s still Christmas morning', 82, 52], ['end', 'The new normal', 'What’s changed, and what it cost', 'He raises Bob’s pay, and helps Tiny Tim', 96, 30],
	].map(([id, name, what, like, at, up]) => ({ id, name, what, like, at, up }));
	const find = (list, id) => list.find(one => one.id === id), year = at => at < 0 ? `about ${-at} BCE` : at < 1500 ? `about ${at}` : String(at), age = at => AGES.find(({ from, to }) => at >= from && at < to) ?? AGES.at(-1);
	return { DEVICES, FORMS, METRES, AGES, WORKS, VOICES, PLOT, find, year, age, link: id => `/library/?r=${id}` };
})();
