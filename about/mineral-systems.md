# Mineral Systems Guide

How a whole ore system works: where the metal comes from, what carries it, what makes it move, how it gets through, why it stops, and whether it's still there. Then how to turn that into a map, and choose a district.

- **Learn:** short lessons, each with a question at the end, and most with something to play with
- **Practice:** a new problem every time, with wrong answers that come from real mistakes
- **Tools:** look up a system, compare two, what could be here, a targeting table, score six links, one belt with many targets, metals, how much rock, how much water and how long, fertile magma, is it still there, what's the right age for, what's a clue worth, add up clues, is a map any good, Saskatchewan's belts, and the words

It links to other guides rather than repeating them: each deposit's looks to the Deposit Guide, choosing holes to Drill Planning and Targeting, layers to Maps and GIS, reactions to Metamorphic, and halos to Geochemistry.

Live at **[raiwet.ca/guides/mineral-systems](https://raiwet.ca/guides/mineral-systems/)**.

## Files

| File | What it is |
| --- | --- |
| `docs/mineral-systems/index.html` | The page, and the Guide |
| `docs/mineral-systems/assets/css/style.css` | This guide's own colours |
| `docs/mineral-systems/assets/js/flow.js` | The sums: rock, water, time, wear, chances and weights of evidence |
| `docs/mineral-systems/assets/js/systems.js` | The systems, metals, settings, Saskatchewan belts and words |
| `docs/mineral-systems/assets/js/figures.js` | The drawings: the crust cut in half, the lithosphere’s edge, what’s worn off, maps in squares, and ages |
| `docs/mineral-systems/assets/js/practice.js` | The kinds of practice problem |
| `docs/mineral-systems/assets/js/explorers.js` | What you play with in the lessons |
| `docs/mineral-systems/assets/js/lessons.js` | The lessons, in order |
| `docs/mineral-systems/assets/js/app.js` | The tools |

The lessons, practice and tabs work the same way in every guide. That part is shared, on the main site:
`learn.js` and `learn.css`, with `learn-parts.js` and `learn-parts.css`. Big typed numbers are read by `docs/assets/js/amounts.js`, and the time chart is `docs/assets/js/time.js`.

## Before relying on it

- **It isn't advice on what to stake, buy or drill.**
- **Anything that isn't listed under its sources** was written from general knowledge, and wasn't checked one by one.

## Where it comes from

Looked up in December 2026:

- **The idea:** Wyborn, Heinrich and Jaques (1994). The critical elements are from McCuaig and Hronsky (2014), and going from process to mappable clue is from McCuaig, Beresford and Hronsky (2010).
- **Multiplying the links:** Kreuzer and others (2008).
- **Lithosphere edges:** Hoggard and others, *Nature Geoscience*, 2020: 85% of sediment-hosted base metals within 200 km, and all the giants.
- **Gold source:** Pitcairn and others, Otago: about 2 t of gold and 24,000 t of arsenic from each cubic km.
- **Porphyries:** over 125,000 formed (Kesler and Wilkinson, 2008). Size goes with magma volume and time (Chelle-Michou and others, 2017). Chuquicamata took more than 2.5 million years (Virmond and others, 2024). Copper drops from about 425 to 350 °C at Bingham (Landtwing and others, 2005).
- **Fertility:** zircon cut-offs found 73% of the fertile, and passed 10% of the barren (Carrasco Godoy and others).
- **Athabasca brines:** 25 to 40% salt, pH 2.5 to 4.5, and up to about 600 ppm uranium.
- **Olympic Dam:** the 1969 idea, the 1975 and 1976 holes, and the deep conductors (Heinson and others, 2018).
- **Discoveries:** Schodde, *SEG Discovery*, 2025: average cover for 2010 to 2019 of 56 m for gold and 193 m for base metals.
- **Saskatchewan:** Seabee's mica dates (1,769 and 1,728 Ma, University of Saskatchewan), Star Lake's gold (1,807 to about 1,750 Ma, University of Waterloo), Fort à la Corne (104 to 95 Ma), and the Saskatchewan Mineral Deposit Index. Eldorado Gold closed its purchase of Foran on April 14, 2026.
- **Average crust:** Rudnick and Gao (2003).

The curves for gold lost on heating, copper on cooling, and porphyries found by age are sketches, with the right shape and rough numbers. The nickel and platinum one uses the usual R-factor sum, with 400 and 50,000 for how much sulphide takes in.

To check again:

- **McIlvenna Bay** (`systems.js`), once it's in commercial production, and the first lithium brine plant
- **The Athabasca's** newest finds
- **Prospectivity maps** (`learn`), which change quickly

## What it keeps

Lessons done, scores and what you type are kept on the device (localStorage, `mineral-systems-guide`). Lessons done and scores also go to your own Google Sheet, if you connect one. What you type is never sent.

## When changing it

- **It's about choosing a district.** What a deposit looks like stays in the Deposit Guide (linked by ID), and placing holes in Drill Planning and Targeting.
- **Three of its curves are sketches,** and say so. Where geologists still disagree, the lesson says that too.
- **Saskatchewan's belts are short versions of what's in Geologic Domains,** with some older names (Lloyd, Virgin River). If a fact changes in one, check the other.
