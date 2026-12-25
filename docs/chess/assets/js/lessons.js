// The lessons, in order. Nothing here touches the page.
//   id, title, about     about is the line under its name in the list
//   parts                what's in it, top to bottom: { text }, { heading }, { list } or
//                        { explore, start }: something to play with, from explorers.js
//   check                a question at the end: ask, and choices as [text, isRight, why]
//   practice, tool       the kinds of problem, and the tool, that go with it
const Lessons = (function () {
	const PARTS = [
		{ title: 'The rules', lessons: [
			{ id: 'board', title: 'The board', about: 'Sixty-four squares, each with a name', parts: [
				{ text: 'Chess is two armies of 16. White moves first, then you take turns, one piece at a time. <b>You win by trapping the other king.</b>' },
				{ text: 'Set the board so that each player has a <b>light square in the right-hand corner</b>. Every square has a name: a letter across, then a number up from White’s side.' },
				{ explore: 'board', start: { file: 3, row: 1 } },
				{ list: ['Rooks in the corners, then knights, then bishops', '<b>The queen goes on her own colour:</b> white queen on light, black queen on dark', 'The king takes the last square', 'Pawns stand in front of them all'] },
				{ text: 'Rows are called <b>ranks</b>, and columns <b>files</b>. It’s worth learning the names well. It’s how chess players talk, and how every game since the 1800s has been written down.' },
			], check: { ask: 'Where does the white queen start?', choices: [['d1', true, 'It’s a light square, and she matches it.'], ['e1', false, 'That’s the king.'], ['d8', false, 'That’s the black queen.']] }, practice: ['squares', 'colour'] },
			{ id: 'pieces', title: 'How they move', about: 'Rook, bishop, queen, knight and king', parts: [
				{ explore: 'pieces', start: { piece: 'N', where: 'e4' } },
				{ text: 'You <b>take</b> an enemy piece by landing on its square, and it comes off the board. You can’t land on your own. All but the knight have to stop at whatever’s in their way.' },
				{ text: 'You never have to take, unless it’s the only way out of check. And you can’t pass: <b>you must move</b>, even if every move is bad.' },
				{ text: 'Notice how much a knight loses at the edge. “A knight on the rim is dim” is one of the oldest sayings in chess.' },
			], check: { ask: 'Which piece can never reach half of the squares?', choices: [['The bishop', true, 'It moves on slants, so it stays on one colour for good. That’s why you get two.'], ['The knight', false, 'It changes colour with every move, so it can reach them all.'], ['The king', false, 'He’s slow, but he can walk anywhere.']] }, practice: ['reach'] },
			{ id: 'pawns', title: 'Pawns, and castling', about: 'The small print', parts: [
				{ text: 'Pawns are the weakest piece, and the trickiest.' },
				{ explore: 'pawns', start: { what: 'start' } },
				{ text: 'They’re the only piece that can’t go back. So every pawn move is for good. Think twice.' },
				{ heading: 'Castling' },
				{ explore: 'castle', start: { what: 'yes' } },
				{ text: 'It’s only allowed if neither the king nor that rook <b>has moved yet</b>. Do it early in nearly every game: the king gets safe, and a rook gets out.' },
			], check: { ask: 'Your king moved out of check, then back to its first square. Can you castle now?', choices: [['No, never again in this game', true, 'Once he’s moved, it’s gone, even if he goes home.'], ['Yes, he’s back', false, 'It’s whether he’s moved at all that counts.'], ['Only on the queen’s side', false, 'Both sides are lost.']] }, practice: ['special'] },
			{ id: 'ends', title: 'How it ends', about: 'Check, checkmate and draws', parts: [
				{ explore: 'ends', start: { what: 'mate' } },
				{ text: 'You never actually take the king. When he can’t escape, that’s <b>checkmate</b>, and it’s over. You also lose if you resign, or run out of time.' },
				{ heading: 'Ways to draw' },
				{ list: ['<b>Stalemate:</b> no legal move, but not in check', '<b>Not enough left</b> to mate with, like a king and one bishop', '<b>The same position three times</b>', '<b>Fifty moves each</b> with nothing taken and no pawn moved', '<b>You agree</b> to one'] },
				{ text: 'When you’re winning easily, watch for stalemate. When you’re losing badly, <b>hope for it</b>.' },
			], check: { ask: 'You have a king and queen against a lone king, and he can’t move, but isn’t in check. It’s his turn. Who wins?', choices: [['Nobody: it’s a draw', true, 'Stalemate. Always leave him a square until you’re ready to mate.'], ['You do', false, 'He has to be in check for it to be mate.'], ['He does', false, 'He’s only saved half a point.']] }, practice: ['status'] },
			{ id: 'writing', title: 'Writing it down', about: 'What Nxf7+ means', parts: [
				{ text: 'Chess has its own shorthand. Once you can read it, you can replay any game ever written down.' },
				{ list: ['<b>First the piece:</b> K, Q, R, B, or N for knight. No letter means a pawn.', '<b>Then where it lands:</b> Nf3', '<b>x</b> means it takes: Nxf7. A pawn gives its file: exd5.', '<b>+</b> is check, and <b>#</b> is mate', '<b>O-O</b> castles short, and <b>O-O-O</b> castles long', '<b>e8=Q</b>: a pawn becomes a queen'] },
				{ text: 'If two pieces could go there, add which one: <b>Nbd2</b> is the knight from the b-file. You’ll also see <b>!</b> for a good move and <b>?</b> for a bad one. <b>??</b> is a disaster.' },
				{ text: 'Write your own games down. Going over a loss, slowly, will teach you more than ten new games. The <b>Replay</b> tool plays back anything you paste in.' },
			], check: { ask: 'What’s Bxc6+?', choices: [['A bishop takes on c6, with check', true, 'B is bishop, x is takes, and + is check.'], ['A pawn on b takes on c6', false, 'That would be a small b: bxc6.'], ['A bishop moves to c6, and it’s mate', false, 'Mate is #, and the x means it takes.']] }, practice: ['reading'], tool: 'read' },
		] },
		{ title: 'Winning things', lessons: [
			{ id: 'values', title: 'What they’re worth', about: 'Counting before you trade', parts: [
				{ list: ['Pawn: <b>1</b>', 'Knight: <b>3</b>', 'Bishop: <b>3</b>, or a bit more', 'Rook: <b>5</b>', 'Queen: <b>9</b>', 'King: the whole game'] },
				{ explore: 'values', start: { trade: 'q', gets: 'rb' } },
				{ text: 'These aren’t in the rules. They’re what centuries of play have found. Two bishops together are worth a little extra, since they cover both colours.' },
				{ heading: 'Hanging pieces' },
				{ text: 'If something can be taken for free, it’s <b>hanging</b>. Before every move, ask what of yours is hanging, and what of theirs. That one habit will win you more games than any opening.' },
				{ heading: 'Counting' },
				{ text: 'When a square is fought over, count <b>your attackers</b> and <b>their defenders</b>. To win something, you usually need more attackers, and to <b>take with the cheapest first</b>.' },
			], check: { ask: 'A black pawn is guarded once. You attack it with your queen and a rook. Should you take?', choices: [['With the rook, no: you’d lose 5 for 1, then get back only what took it', true, 'It depends on the guard. If a pawn guards it, rook takes, pawn takes, queen takes: you’ve lost 5 and won 2.'], ['Yes, two attackers beat one guard', false, 'You win the count, but you pay a rook for two pawns.'], ['Yes, with the queen first', false, 'That’s worse: you’d lose her.']] }, practice: ['material', 'trade'], tool: 'look' },
			{ id: 'forks', title: 'Forks', about: 'One piece, two targets', parts: [
				{ text: 'You only get one move at a time. So if you make <b>two threats at once</b>, the other side can only answer one. That’s behind nearly every trick in chess.' },
				{ explore: 'tactics', start: { what: 'fork', step: 0 } },
				{ text: 'Any piece can fork, even the king. Knights are best at it, because they hit pieces that can’t hit back. The square c7 (or f7) is where they do the most damage early on.' },
				{ heading: 'How to spot one' },
				{ list: ['Look for pieces that are <b>unguarded</b>. Loose pieces drop off.', 'Look at squares <b>a knight’s jump</b> from both the king and something big', 'Knights hit pieces on <b>the same colour as each other</b>. If the king and queen are both on dark, beware.'] },
			], check: { ask: 'Your knight forks a king and a rook. Why is it even better than forking two rooks?', choices: [['The king has to move', true, 'Check leaves no choice. With two rooks, one might move away with a threat of its own.'], ['The king is worth more points', false, 'He can’t be traded. It’s that he must be answered.'], ['It isn’t', false, 'Check is the strongest kind of threat.']] }, practice: ['fork'] },
			{ id: 'pins', title: 'Pins, skewers and surprises', about: 'What’s behind what', parts: [
				{ text: 'Bishops, rooks and queens work in lines. So look at what’s <b>behind</b> the piece they’re aiming at.' },
				{ explore: 'lines', start: { what: 'pin', step: 0 } },
				{ list: ['<b>Pin:</b> the smaller piece is in front, and can’t move', '<b>Skewer:</b> the bigger piece is in front, and has to', '<b>Discovered attack:</b> your own piece moves out of the way, with a threat of its own', '<b>Removing the guard:</b> take or chase what’s protecting your target', '<b>Overloaded:</b> one piece is guarding two things. Take one, and it can’t hold the other.'] },
				{ text: 'When you see your king and queen on one line, or your rook and king, get nervous. There may not be anything there yet.' },
			], check: { ask: 'Your knight is pinned to your king by a bishop. What’s the danger?', choices: [['They’ll attack it again, with a pawn', true, 'It can’t run, so it’ll be lost. Break the pin: block it, chase the bishop, or move the king.'], ['None, it’s guarded', false, 'A pawn can take it, and one for three is a bad trade.'], ['The bishop will take your king', false, 'The knight is in the way, and it isn’t allowed to leave.']] }, practice: ['tactics'] },
			{ id: 'mates', title: 'Mates to know', about: 'Five patterns that win games', parts: [
				{ text: 'You don’t work out most mates. You <b>recognize</b> them. Start with these.' },
				{ explore: 'mates', start: { what: 'back', step: 0 } },
				{ text: 'For a mate, count the king’s squares. Every one next to him has to be attacked, or blocked by his own pieces. Then see that the check can’t be blocked, and that you can’t be taken.' },
				{ text: 'And the habit that finds them: <b>look at every check</b>. There are rarely more than four or five. You’ll be surprised how often one of them wins.' },
			], check: { ask: 'How do you stop a back-rank mate before it happens?', choices: [['Move a pawn in front of your king', true, 'It’s called making luft, German for “air”.'], ['Move your king to the middle', false, 'There are worse things waiting there.'], ['Keep your queen on the back rank for ever', false, 'It works, but it’s a poor use of a queen.']] }, practice: ['mate'], tool: 'look' },
		] },
		{ title: 'Endings', lessons: [
			{ id: 'queenmates', title: 'Finishing the job', about: 'Mate with a queen, or a rook', parts: [
				{ text: 'You’re a queen up, and he has only a king. Can you finish? Many beginners can’t, and it’s easy to learn.' },
				{ explore: 'queenmate', start: { step: 0 } },
				{ text: 'The queen <b>can’t mate alone</b>. She shuts him in, then your king walks up to help. It takes ten moves or fewer.' },
				{ heading: 'With a rook' },
				{ text: 'Use the rook as a <b>fence</b>. The king can’t cross its row. Walk your own king up until the two kings face each other with one square between, then check from the side. He has to step back a row. Move the fence up, and do it again. At the edge, it’s mate.' },
				{ text: 'Two rooks are simpler: they climb like a ladder, and your king can stay home.' },
				{ text: 'You have fifty moves before he can claim a draw. Try it on the <b>Play</b> tool: start from “King and queen” or “King and rook”.' },
			], check: { ask: 'His king is in the corner. Yours is far away, and you have a queen. What’s the biggest risk?', choices: [['Stalemate', true, 'A queen covers so much that it’s easy to leave him no move at all.'], ['Losing your queen', false, 'It could happen, but it’s easy to avoid.'], ['Running out of pieces', false, 'One queen is plenty.']] }, practice: ['status'], tool: 'play' },
			{ id: 'pawnends', title: 'Kings and pawns', about: 'Where one square decides it', parts: [
				{ text: 'When the big pieces are gone, one pawn can win the game by becoming a queen. And your king turns from a coward into a <b>fighter</b>.' },
				{ heading: 'Can he catch it?' },
				{ text: 'You don’t have to count moves. Draw a square, with the pawn’s path as one side.' },
				{ explore: 'square', start: { king: 5, first: 'b' } },
				{ heading: 'With kings nearby' },
				{ text: 'With a king and one pawn against a king, get your king <b>in front of the pawn</b>. If he trails behind, it can come down to whose turn it is:' },
				{ explore: 'stale', start: { turn: 'b' } },
				{ text: 'When kings face off with one square between, whoever has to move gives way. The one who doesn’t has the <b>opposition</b>. So count, and try to make it his turn.' },
				{ text: 'One warning: a pawn on the <b>edge</b> (a or h) is often only a draw. The other king sits in the corner, and there’s no way to get him out.' },
			], check: { ask: 'You’re ahead by one pawn, with a rook and knight each. Should you trade pieces?', choices: [['Yes, if the pawn ending is won', true, 'With fewer pieces, the extra pawn counts for more. Check the ending first, though.'], ['No, never trade when ahead', false, 'It’s the usual way to win.'], ['Trade pawns instead', false, 'You need one to become a queen.']] }, practice: ['race', 'endings'] },
			{ id: 'rooks', title: 'Rook endings', about: 'The ones you’ll meet most', parts: [
				{ text: 'About half of all endings have rooks in them. Three ideas cover most of it.' },
				{ list: ['<b>Rooks belong behind passed pawns</b>, yours and theirs', '<b>Keep your rook busy.</b> One that attacks is worth more than one that sits and guards.', '<b>Cut off the king.</b> A rook on the file between him and the pawn is like a wall.'] },
				{ heading: 'Two positions with names' },
				{ text: '<b>Lucena</b> is how you win with an extra pawn: your king is on the last rank in front of it, and you bring your rook to the fourth row as a shield against checks. It’s called <b>building a bridge</b>.' },
				{ text: '<b>Philidor</b> is how you hold without one: keep your rook on the third row from your side, so his king can’t come forward. When the pawn moves up to hide him, drop your rook to the far end, and check from behind for ever.' },
				{ text: 'If you’re a pawn down in a rook ending, don’t give up. “All rook endings are drawn” is a joke, but only just.' },
			], check: { ask: 'Their pawn is running, and you have a rook. Where do you want it?', choices: [['Behind the pawn', true, 'It attacks the pawn all the way up, and has more room with each step.'], ['In front of it', false, 'It can block there, but it loses room with each step.'], ['Beside your king', false, 'It isn’t helping there.']] }, practice: ['endings'] },
		] },
		{ title: 'The whole game', lessons: [
			{ id: 'start', title: 'The first ten moves', about: 'Four things to do, and four not to', parts: [
				{ heading: 'Do' },
				{ list: ['<b>Put a pawn in the middle</b>: e4 or d4', '<b>Get your knights and bishops out</b>, toward the middle', '<b>Castle</b>, usually by move 8 or so', '<b>Join up your rooks</b>, by clearing what’s between them'] },
				{ heading: 'Don’t' },
				{ list: ['Move the same piece twice for no reason', 'Bring the queen out early. She’ll be chased.', 'Push pawns on the edge while your pieces are at home', 'Go hunting for a pawn when your king is still in the middle'] },
				{ text: 'Behind all of these is one idea: <b>time</b>. If you have five pieces working and they have two, you’ll win nearly any fight.' },
				{ text: 'And watch <b>f7 and f2</b>. At the start, only the king guards them, so that’s where the early tricks land.' },
			], check: { ask: 'White has moved e4, Qh5 and Bc4, all aimed at f7. What should Black make sure of?', choices: [['That f7 is guarded', true, 'With g6 or Qe7, say. Then the white queen has to run, and Black gains time.'], ['That the queen is taken', false, 'You usually can’t. Stop the mate first.'], ['That Black castles at once', false, 'There are pieces in the way, and the mate comes first.']] }, practice: ['opening'] },
			{ id: 'openings', title: 'Openings by name', about: 'Ten to know when you see them', parts: [
				{ explore: 'openings', start: { what: 'italian', step: 5 } },
				{ text: 'You don’t need to learn these by heart. Pick <b>one for White</b>, and <b>one answer each to e4 and d4</b> as Black. Learn the first five or six moves, and <b>why</b> each is played.' },
				{ text: 'A good first set: the <b>Italian</b> for White, and e5 against e4, d5 against d4 as Black. They follow the four rules, so you’ll learn how chess works, not just what to play.' },
				{ text: 'When your opponent plays something you’ve never seen, that’s fine. Get your pieces out and castle.' },
			], check: { ask: 'How much opening study does a new player need?', choices: [['A few moves each, and the ideas behind them', true, 'Games at that level are decided later, by who hangs a piece.'], ['Twenty moves deep', false, 'Your opponent will leave the book on move 4.'], ['None. Any move will do', false, 'A bad start is a hard way to play.']] }, practice: ['names'], tool: 'read' },
			{ id: 'plans', title: 'What to do in the middle', about: 'When there’s nothing to take', parts: [
				{ text: 'Your pieces are out. Nobody’s hanging anything. Now what? Look at the <b>pawns</b>: they’re the bones of the position, and they change slowly.' },
				{ explore: 'pawnshapes', start: { what: 'passed' } },
				{ heading: 'Ask yourself' },
				{ list: ['<b>Which is my worst piece?</b> Move that one somewhere better. It’s the best plan there is when you have no plan.', '<b>Whose king is less safe?</b> That’s where to look for an attack.', '<b>Is there an open file?</b> Put a rook on it.', '<b>Is there a square their pawns can’t guard any more?</b> Put a knight there.'] },
				{ text: 'If you’re ahead, <b>trade pieces</b>. If you’re behind, trade pawns, and keep things messy.' },
			], check: { ask: 'You’re a knight ahead. Your opponent offers to trade queens. What should you do?', choices: [['Trade', true, 'It takes away their best attacker, and your extra knight counts for more.'], ['Refuse, queens are fun', false, 'They are. Winning is, too.'], ['Offer a draw', false, 'You’re winning!']] }, practice: ['plans'] },
			{ id: 'habits', title: 'How to think', about: 'A checklist, and why you blunder', parts: [
				{ text: 'Strong players aren’t stronger because they see further. They <b>look at the right things</b>. Here’s a routine to run each move.' },
				{ list: ['<b>What did that move do?</b> What does it threaten? What did it stop guarding?', '<b>Checks, captures and threats.</b> Yours, then theirs.', '<b>Pick two or three moves</b>, and look at the best answer to each', '<b>Before you let go:</b> does this hang anything? Is there a check I missed?'] },
				{ text: 'The last one is the blunder check. It takes five seconds. If you did only that, you’d likely gain a few hundred rating points.' },
				{ heading: 'Getting better' },
				{ list: ['<b>Easy puzzles, every day.</b> Ten minutes. Speed comes from having seen the pattern before.', '<b>Slow games.</b> At least 10 or 15 minutes each, so you have time to think.', '<b>Go over your losses.</b> Find the moment it went wrong before you ask a computer.', '<b>Learn basic endings.</b> They never go out of date.'] },
			], check: { ask: 'You see a move that wins a pawn. What do you do before playing it?', choices: [['Check what they can do back', true, 'Free pawns are often bait.'], ['Play it before they notice', false, 'They notice when you play it.'], ['Look for a way to win two', false, 'Fine, but first be sure the one is safe.']] }, practice: ['thinking'], tool: 'play' },
		] },
		{ title: 'The world of chess', lessons: [
			{ id: 'ratings', title: 'Clocks and ratings', about: 'What 1,200 means', parts: [
				{ text: 'In serious games, each player has a clock. Run out of time, and you lose, unless the other side has nothing left to mate with. “10+5” means 10 minutes each, plus 5 seconds for every move.' },
				{ list: ['<b>Bullet:</b> under 3 minutes each', '<b>Blitz:</b> 3 to 10', '<b>Rapid:</b> 10 to 60', '<b>Classical:</b> longer. World title games can last six hours.'] },
				{ heading: 'Ratings' },
				{ text: 'A <b>rating</b> predicts who’ll win. Arpad Elo, a physics professor, worked it out in the 1950s, and it’s used now for football, video games and even AI.' },
				{ explore: 'ratings', start: { gap: 200 } },
				{ text: 'Under 1,000 is a beginner. Around 1,500 is a good club player. A <b>grandmaster</b> has 2,500 or more. The highest ever was Magnus Carlsen’s 2,882, in 2014. Numbers on websites run higher than official ones, so you can’t compare them directly.' },
			], check: { ask: 'You’re rated 1,200, and draw with someone rated 1,600. What happens to your rating?', choices: [['It goes up', true, 'You were expected to score only about 9%, and you got 50%.'], ['It stays the same', false, 'Only a draw between equals does that.'], ['It goes down', false, 'You did better than expected.']] }, practice: ['rating'], tool: 'elo' },
			{ id: 'history', title: 'A short history', about: 'From India, by way of Persia, to your phone', parts: [
				{ text: 'Chess began in <b>India</b>, around the year 600, as a game called chaturanga. It spread to Persia, where <i>shah mat</i>, “the king is helpless”, gave us “checkmate”. Muslim traders and scholars carried it to Spain and Sicily by about 1000.' },
				{ text: 'For centuries, the queen was a feeble piece that moved one square on a slant. Around <b>1475</b>, in Spain or Italy, she became the strongest on the board. The game got so much faster that some called it “mad queen’s chess”. It’s hardly changed since.' },
				{ explore: 'champions', start: { when: 'new' } },
				{ text: `In December 2026, <b>Javokhir Sindarov</b> of Uzbekistan beat India’s Gukesh Dommaraju, 7½ to 5½, to become the 19th world champion. The women’s champion was <b>${Positions.WOMEN.name}</b> of ${Positions.WOMEN.from}, with a match to come against ${Positions.WOMEN.next}.` },
				{ heading: 'Machines' },
				{ text: 'In 1997, IBM’s <b>Deep Blue</b> beat Garry Kasparov. Now a phone can beat any human alive. In 2017, <b>AlphaZero</b> taught itself from only the rules, in hours, and played with a daring that changed how people play.' },
				{ text: 'It didn’t kill the game. More people play now than ever, many of them online, for free.' },
			], check: { ask: 'What changed in chess around 1475?', choices: [['The queen became the strongest piece', true, 'Before that, she moved one square on a slant.'], ['The board got bigger', false, 'It’s been 8 by 8 since India.'], ['Computers arrived', false, 'You’re 500 years early.']] }, practice: ['champions'] },
		] },
	];
	const LIST = PARTS.flatMap(({ lessons }) => lessons);
	return { PARTS, LIST, find: id => LIST.find(lesson => lesson.id === id) };
})();
