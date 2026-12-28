# Dinosaurs Guide

For learning dinosaurs, practising them, and working things out the way palaeontologists do.

- **Learn:** short lessons, each with a question at the end, and most with something to play with
- **Practice:** a new problem every time, with wrong answers that come from real mistakes
- **Tools:** look one up, stand two side by side, who lived with whom, speed from tracks, weight from a leg bone, and what's from here

Live at **[raiwet.ca/guides/dinosaurs](https://raiwet.ca/guides/dinosaurs/)**.

## Files

| File | What it is |
| --- | --- |
| `docs/dinosaurs/index.html` | The page, and the Guide |
| `docs/dinosaurs/assets/css/style.css` | This guide's own colours |
| `docs/dinosaurs/assets/js/dinosaurs.js` | The dinosaurs, their sizes and dates, and the sums for weight, speed and growth. To add one, start here |
| `docs/dinosaurs/assets/js/outlines.js` | The outlines of each body shape |
| `docs/dinosaurs/assets/js/figures.js` | The other drawings |
| `docs/dinosaurs/assets/js/practice.js` | The kinds of practice problem |
| `docs/dinosaurs/assets/js/explorers.js` | What you play with in the lessons |
| `docs/dinosaurs/assets/js/lessons.js` | The lessons, in order |
| `docs/dinosaurs/assets/js/app.js` | The tools |

The lessons, practice and tabs work the same way in every guide. That part is shared, on the main site:
`learn.js` and `learn.css`, with `learn-parts.js` and `learn-parts.css`. The time chart is `docs/assets/js/time.js` and `docs/assets/css/time.css`, shared by the guides here.

## Before relying on it

- **Anything that isn't listed under its sources** was written from general knowledge, and wasn't checked one by one.

## Where it comes from

- **Sizes and dates:** rounded, for big adults, from standard references and recent papers. Estimates differ, often by a third for weight.
- **Weight from bones:** Campione and Evans (2012), *BMC Biology*, and Campione and others (2014) for two legs. The test checks them against Scotty (thigh bone 590 mm around, 8,870 kg) and Sue (580 mm, 8,460 kg), from Persons and others (2019).
- **Speed from tracks:** Alexander (1976), *Nature*. Hips are taken as 4 footprints high.
- **How T. rex grew:** full size at 35 to 40 years, from Woodward, Myhrvold and Horner (2026), *PeerJ*. Older studies said about 20 to 25.
- **Nanotyrannus:** a small kind of its own, not a young T. rex, from Zanno and Napoli (2025), *Nature*, and a second study of a throat bone the same year.
- **How many kinds:** 1,259 reliably known at the end of 2025: 428 ornithischians, 366 sauropods and their kin, and 465 theropods (Henderson, 2026, *PeerJ*).
- **Scotty's rib:** Mitchell and others (2025), *Scientific Reports*.
- **The asteroid's layer here:** Nichols and others (1986), *Science*.

## What it keeps

Lessons done, scores and what you type are kept on the device (localStorage, `dinosaurs-guide`). Lessons done and scores also go to your own Google Sheet, if you connect one. What you type is never sent.

## When changing it

- **A new dinosaur needs an entry in both `dinosaurs.js` and `outlines.js`,** with the same ID.
- **Check now and then:** sizes and dates, and the Nanotyrannus and T. rex growth findings (2025 and 2026).
