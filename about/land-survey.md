# Land Survey Guide

For learning how the Prairies are divided into townships, sections and LSDs, how to read and write a land location, and why the grid is the way it is.

- **Learn:** short lessons, each with a question at the end, and most with something to play with
- **Practice:** a new problem every time, with wrong answers that come from real mistakes
- **Tools:** reading a land location or UWI, distance between two, rural road numbers, correction line jogs, who a section was for, survey units, one place in several systems, comparing systems, notable places and a glossary
- **Covers:** 59 lessons: the pieces, wells and claims and titles, why it isn't a perfect grid, how it was made, who the land went to, and how it compares with UTM, NTS, BC's systems, river lots and the American survey

Michael asked for this in detail (2026-12-28): what they are, how they were made, and the differences. He'd thought DLS and LSD were the same, so the second lesson is on that.

Live at **[raiwet.ca/guides/land-survey](https://raiwet.ca/guides/land-survey/)**.

## Files

| File | What it is |
| --- | --- |
| `docs/land-survey/index.html` | The page, and the Guide |
| `docs/land-survey/assets/css/style.css` | This guide's own colours |
| `docs/land-survey/assets/js/survey.js` | Reading a location, where it is, jogs, road numbers, who each section was for, and units. To fix how a location is read, start here |
| `docs/maps/assets/js/place.js` | The Maps Guide's sums, which this loads for UTM, map sheets and back-and-forth numbers. **Changing it changes both** |
| `docs/land-survey/assets/js/facts.js` | Sets of facts to flip through (`SETS`), histories in order (`TALES`), and the glossary |
| `docs/land-survey/assets/js/places.js` | Places in Saskatchewan, Canada and the world, for the shared `cases.js` |
| `docs/land-survey/assets/js/figures.js` | The drawings |
| `docs/land-survey/assets/js/practice.js` | The kinds of practice problem |
| `docs/land-survey/assets/js/explorers.js` | What you play with in the lessons |
| `docs/land-survey/assets/js/lessons.js` | The lessons, in order |
| `docs/land-survey/assets/js/app.js` | The tools |

The lessons, practice and tabs are shared, on the main site: `learn.js`, `learn-parts.js` and their styles.

## Before relying on it

- **It isn't a legal survey.**
- **Coordinates come from the survey's rules,** not the real grid. In southern Saskatchewan they're usually within about 200 m, and sometimes much further off. The Coordinate Converter uses real grids when it can.
- **It doesn't know what's on the ground.** It will describe an LSD in a lake, a reserve, river lots or a cut-off range.
- **First-system townships** (`isFirst`) and how far each meridian is from where it was meant to be (`off`) are copied from the Coordinate Converter's `math.js`. Change both together.
- **Who a section was for** is the plan by number, not a record.
- **Road numbers** are for each road allowance. Municipalities can differ, and the pattern was checked against only a few real roads.
- **No land surveyor has gone over it,** and nobody from the First Nations or Métis Nation has checked the lessons on their history.

## Where it comes from

Looked up on 2026-12-31:

- **Rules for the grid, road allowances, posts and leftovers:** [Saskatchewan's Land Surveys Regulations](https://faolex.fao.org/docs/pdf/sk81365.pdf), sections 54 to 75 (a copy from 2006 or later: check for changes)
- **Base and correction lines, widths, and the jogs the tests use:** [Alberta Land Surveyors' Association](https://www.alsa.ab.ca/Surveys-in-Alberta/Albertas-Township-System)
- **History:** the [Alberta Land Surveyors' history site](https://albertalandsurveyhistory.ca/?p=1403), the [Encyclopedia of Saskatchewan](https://esask.uregina.ca/entry/legal_land_survey.html), [ISC](https://www.isc.ca/About/History/LandSurveys/Pages/default.aspx), and Wikipedia's Dominion Land Survey for the systems and land grants
- **The Special Survey:** [Manitoba Historical Society](https://mhs.mb.ca/docs/pageant/03/specialsurvey.shtml)
- **Monuments:** [ISC](https://www.isc.ca/About/History/LandSurveys/SurveyMonuments/Pages/Types.aspx)
- **Well identifiers:** the Alberta Energy Regulator, Manitoba and the BC Energy Regulator. CWI: PPDM
- **MARS:** the [Government of Saskatchewan](https://www.saskatchewan.ca/business/agriculture-natural-resources-and-industry/mineral-exploration-and-mining/mineral-tenure/mineral-administration-registry-saskatchewan-mars)
- **1869 and 1885:** Manitoba's heritage plaques, the Dictionary of Canadian Biography, and the University of Saskatchewan's Gladue database

General knowledge, not one source, **so check before quoting:** the second, fourth and fifth systems' details, how fast crews worked, instruments, drainage units, letters for parts of an LSD, homestead rules and how many gave up, railway totals, treaty and reserve details, 40-acre lots on reserves, scrip, BC's and the American system, land grids elsewhere, and most places' stories.

### Look up now and then

- Saskatchewan's surveying regulations, drainage unit rules, and how MARS makes claims

## What it keeps

Lessons done, scores and what you type are kept on the device (localStorage, `land-survey-guide`). Lessons done and scores also go to your own Google Sheet, if you connect one. What you type is never sent.

## When changing it

- **UTM, and datums and geodesy, have guides of their own** (`about/utm.md`, `about/geodesy.md`), so this only compares them. Converting is the Coordinate Converter's job: link to it.
- **Follow `about/indigenous-history.md`** for the lessons on treaties, reserves and the Métis.
- **A set or a history** has to be used in a lesson. A test checks. `uwi` is used by the `well` explorer.
