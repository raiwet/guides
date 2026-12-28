# Indigenous History Guide

For learning the history of First Nations, Métis and Inuit in what’s now Canada, from the first people to today.

- **Learn:** short lessons, each with a question at the end, and most with something to play with
- **Practice:** a new problem every time, with wrong answers that come from real mistakes
- **Tools:** whose land a place is on, nations, what was happening when, court cases, and words

Live at **[raiwet.ca/guides/indigenous-history](https://raiwet.ca/guides/indigenous-history/)**.

## Files

| File | What it is |
| --- | --- |
| `docs/indigenous-history/index.html` | The page, and the Guide |
| `docs/indigenous-history/assets/css/style.css` | This guide's own colours |
| `docs/indigenous-history/assets/js/nations.js` | The facts: nations, treaties, places, dates, court cases and words, with when they were looked up |
| `docs/indigenous-history/assets/js/figures.js` | The drawings |
| `docs/indigenous-history/assets/js/practice.js` | The kinds of practice problem |
| `docs/indigenous-history/assets/js/explorers.js` | What you play with in the lessons |
| `docs/indigenous-history/assets/js/lessons.js` | The lessons, in order. To add or change one, start here |
| `docs/indigenous-history/assets/js/app.js` | The tools |

The lessons, practice and tabs work the same way in every guide. That part is shared, on the main site:
`learn.js` and `learn.css`, with `learn-parts.js` and `learn-parts.css` for graphs, problems and the pieces tools are built from.

## Before relying on it

- **No Indigenous person or community wrote it.** A correction from one comes before anything in it.
- **It isn't legal advice.**

## Where it comes from

**Looked up December 2026:**

- **Population:** the 2021 Census, Statistics Canada: 1,807,250 Indigenous people: 1,048,405 First Nations, 624,220 Métis and 70,545 Inuit. Over 70 languages. Cree languages 87,875 speakers, Inuktitut 41,675, Ojibway languages 26,165.
- **Âsowanânihk, near Prince Albert:** the University of Saskatchewan and Sturgeon Lake First Nation, 2025. **Bluefish Caves:** Bourgeon and others, 2017.
- **The Numbered Treaties:** the Government of Canada and *The Canadian Encyclopedia*. **In Saskatchewan:** the Office of the Treaty Commissioner and the province.
- **The Indian Act:** *The Canadian Encyclopedia*'s timeline.
- **Residential schools:** the National Centre for Truth and Reconciliation. 4,135 deaths named, then 1,143 names added in September 2025.
- **Calls to action:** the federal government (over 85% of its 76 finished or well under way), Indigenous Watchdog (14 of 94 finished, September 2025) and the Assembly of First Nations (about 13).
- **Drinking water:** Indigenous Services Canada: 40 long-term advisories in 37 communities on November 30, 2026, and 158 lifted since November 2015.
- **Child welfare:** the $23.3 billion settlement, and the $8.5 billion Ontario agreement approved March 30, 2026: Indigenous Services Canada and the Canadian Human Rights Tribunal.
- **Haida title:** agreements in April and December 2024, and the court's declaration, September 5, 2025.
- **Title and private land:** *Cowichan Tribes* (BC Supreme Court, August 7, 2025, under appeal, may be heard in 2027), and *Wolastoqey Nation* (New Brunswick Court of Appeal, 2025; the Supreme Court of Canada declined to hear it on May 28, 2026).
- **BC's declaration law:** *Gitxaała* (BC Court of Appeal, December 2025). The Supreme Court of Canada agreed to hear BC's appeal, then put the hearing off in December 2026, as BC planned to repeal the law.
- **Restoule** (Supreme Court of Canada, July 26, 2024) and the $10 billion Robinson Huron settlement.
- **Dakota and Lakota apology** (July 15, 2024), **Whitecap Dakota's treaty** (2023), **Poundmaker's exoneration** (2019) and the **Nunavik dog slaughter apology** (November 23, 2024): the federal government.

**Everything else** was written from general knowledge, and not looked up one by one.

## Keeping it current

- **`NOW` in `nations.js`** holds the numbers that change, each with its date. The 2026 Census comes out from 2027.
- **`CASES`:** the Cowichan appeal, the Gitxaała appeal, and BC's law.
- **Listen first.** If someone from a nation says a name or a fact here is wrong, change it.

## What it keeps

Lessons done, scores and what you type are kept on the device (localStorage, `indigenous-history-guide`). Lessons done and scores also go to your own Google Sheet, if you connect one. What you type is never sent.

## When changing it

- **Use the names nations use for themselves.**
- **It says plainly that no Indigenous person or community wrote it.** Corrections from one come before anything in it.
- **Keep event names to 35 letters,** so they fit the timeline.
- **Look up now and then:** the Cowichan and Gitxaała cases, BC's declaration law, and the 2026 Census.
