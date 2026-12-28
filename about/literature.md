# Literature Guide

For learning to read literature closely, practising it, and looking at poems and pages of your own.

- **Learn:** short lessons, each with a question at the end, and most with something to play with
- **Practice:** a new problem every time, with wrong answers that come from real mistakes
- **Tools:** a poem's syllables, rhymes and repeated sounds, how hard a page is to read, devices, forms of poem, what was written when, and what to read next

Live at **[raiwet.ca/guides/literature](https://raiwet.ca/guides/literature/)**.

## Files

| File | What it is |
| --- | --- |
| `docs/literature/index.html` | The page, and the Guide |
| `docs/literature/assets/css/style.css` | This guide's own colours |
| `docs/literature/assets/js/books.js` | The devices, forms, ages, works and quotes. To add one, start here |
| `docs/literature/assets/js/verse.js` | Syllables, rhymes, repeated sounds and reading level |
| `docs/literature/assets/js/figures.js` | The drawings |
| `docs/literature/assets/js/practice.js` | The kinds of practice problem |
| `docs/literature/assets/js/explorers.js` | What you play with in the lessons |
| `docs/literature/assets/js/lessons.js` | The lessons, in order |
| `docs/literature/assets/js/app.js` | The tools |

The lessons, practice and tabs work the same way in every guide. That part is shared, on the main site:
`learn.js` and `learn.css`, with `learn-parts.js` and `learn-parts.css`. 

## Before relying on it

- **Anything that isn't listed under its sources** was written from general knowledge, and wasn't checked one by one.

## Where it comes from

- **Quotes:** only from works first published before 1929, and short. Anything newer is described, not quoted. Keep it that way when adding to it.
- **Rhymes and syllables:** worked out from spelling, with a list of common odd words. The tests check the rhyme schemes of poems in the Library, and sonnets.
- **Reading level:** Flesch reading ease (1948) and the Flesch-Kincaid grade (1975).
- **Library links:** the ids in `books.js` have to match raiwet.ca/library. The tests check the ones they can see.

## What it keeps

Lessons done, scores and what you type are kept on the device (localStorage, `literature-guide`). Lessons done and scores also go to your own Google Sheet, if you connect one. What you type is never sent.

## When changing it

- **It quotes only works first published before 1929,** and briefly. Newer ones are described.
- **It links to the Library by ID** (`?r=`), so don't rename those.
- **Syllables and rhymes are worked out from spelling** (`verse.js`), so they're right most of the time, not always. Add odd words to its lists.
