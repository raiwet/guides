# Ancient Civilizations Guide

The first cities and empires, from nothing: how we find out, how people lived, what they built it from, why it ended, and what's left. It leans toward the ground, the metals and the stone, as a geologist would want.

- **Learn:** short lessons, each with a question at the end, and most with something to play with
- **Practice:** a new problem every time, with wrong answers that come from real mistakes
- **Tools:** look one up, who was around when, two side by side, old numbers, Roman dates, Maya dates, how long a journey took, plan a pyramid, measure the Earth, how many people land can feed, old measures, your name in hieroglyphs, Caesar's cipher, and the words

It links to other guides rather than repeating them: what came after to History, First Nations to Indigenous History, Greek thinkers to Philosophy, ore to the Deposit Guide.

Live at **[raiwet.ca/guides/ancient-civilizations](https://raiwet.ca/guides/ancient-civilizations/)**.

## Files

| File | What it is |
| --- | --- |
| `docs/ancient-civilizations/index.html` | The page, and the Guide |
| `docs/ancient-civilizations/assets/css/style.css` | This guide's own colours |
| `docs/ancient-civilizations/assets/js/reckon.js` | The sums: old numbers, calendars, journeys, pyramids, the size of the Earth, harvests, ciphers and measures |
| `docs/ancient-civilizations/assets/js/realms.js` | The civilizations, events, scripts, places and words, with their dates |
| `docs/ancient-civilizations/assets/js/figures.js` | The drawings: wedges, bars and dots, a pyramid from the side, two shadows |
| `docs/ancient-civilizations/assets/js/practice.js` | The kinds of practice problem |
| `docs/ancient-civilizations/assets/js/explorers.js` | What you play with in the lessons |
| `docs/ancient-civilizations/assets/js/lessons.js` | The lessons, in order |
| `docs/ancient-civilizations/assets/js/app.js` | The tools |

The lessons, practice and tabs work the same way in every guide. That part is shared, on the main site:
`learn.js` and `learn.css`, with `learn-parts.js` and `learn-parts.css`. Years, calendars, timelines and stretches of time are in `docs/assets/js/years.js`, shared with the History Guide. Big typed numbers are read by `docs/assets/js/amounts.js`.

## Where it comes from

Looked up in December 2026:

- **Göbekli Tepe and Karahan Tepe:** over 30 houses at Karahan Tepe (Taş Tepeler project, reported February 2026), likely houses at Göbekli Tepe (August 2026), and the first whole burials there (*PLOS One*, September 2026).
- **Indus script:** not read. A November 2026 claim made with an AI's help hasn't been reviewed, and was challenged with a test on Japanese (National Geographic and Greek Reporter, December 2026).
- **Indus droughts:** Solanki and others, "River drought forcing of the Harappan metamorphosis", *Communications Earth & Environment* 6, 926 (2025): four between about 4,450 and 3,400 years ago, each over 85 years. The last (3,531 to 3,418) and the longest (about 164 years) are from the reports of it. Where the first three sit in explorer `dry` is approximate.
- **Tin:** Williams and others, *Antiquity* (May 2025).
- **The Kekova wreck:** 4,400 to 4,700 years old, from its jars (Akdeniz University, October 2026). The date's from pottery, not radiocarbon.
- **Thera:** Bruins and van der Plicht, *PLOS One* (September 2025): before Ahmose.
- **Maya population:** Estrada-Belli and others (2025): 9.5 to 16 million, 600 to 900 CE.
- **Sak Tahn Waax:** Rossi and others, *Antiquity* (July 2026).
- **Caral and Peñico:** Ruth Shady's team, 2025.
- **Roman concrete:** Vaserman and others, *Nature Communications* 16, 10847 (December 2025).
- **Herculaneum:** the Vesuvius Challenge (June 2026): PHerc. 1667 read from end to end.
- **Sahure's burial chamber:** Khaled, *Journal of Egyptian Archaeology* (November 2026).
- **The Parthenon sculptures:** The Art Newspaper (September and October 2026). Another paper has said that the talks stalled.
- **Moving wheat:** Scheidel, *Journal of Roman Archaeology* (2014): 0.00067 denarii for each kg and km by sea, 0.0034 down a river, and 0.035 by wagon. Wheat's price is taken as about 10.6 denarii a kg.

Sums checked against known answers: Pakal's death, 9.12.11.5.18 is 6 Etz'nab' 11 Yax; December 21, 2012 is 13.0.0.0.0, 4 Ajaw 3 K'ank'in; the Great Pyramid's seked of 5½; the year Rome counted for Caesar's murder (710).

**Common knowledge, not looked up one by one:** most of the rest, including dates of kings, sizes of buildings, and the stories. Lead in Greenland's ice (explorer `ice`) is a rough reading of a published graph (McConnell and others, 2018). The silk prices in explorer `silk` are made up, and say so. Athens' share of citizens and slaves is a guess that historians argue about.

## Keeping it current

- **Each year:** *Archaeology* magazine's top 10 discoveries, in December
- **Now and then:** Göbekli Tepe (lesson `before`), the Indus script (`scripts`), Herculaneum's scrolls (`life`), the Parthenon sculptures (`whose`), and the Great Pyramid's hidden spaces (`pyramids`)

## What it keeps

Lessons done, scores and what you type are kept on the device (localStorage, `ancient-civilizations-guide`). Lessons done and scores also go to your own Google Sheet, if you connect one. What you type is never sent.

## When changing it

- **It stops at about 900 CE.** What came after is in the History Guide.
- **"Civilization" isn't a grade in it.** Use a people's own name where it's known, and don't say that a people vanished when they're still there.
