# Political Science Guide

For learning political science from the start, practising it, and working things out.

- **Learn:** short lessons, each with a question at the end, and most with something to play with
- **Practice:** a new problem every time, with wrong answers that come from real mistakes
- **Tools:** votes into seats, ranked ballots, coalitions, polls, and games between two players

Live at **[raiwet.ca/guides/political-science](https://raiwet.ca/guides/political-science/)**.

## Files

| File | What it is |
| --- | --- |
| `docs/political-science/index.html` | The page, and the Guide |
| `docs/political-science/assets/css/style.css` | This tool's own colours |
| `docs/political-science/assets/js/votes.js` | Votes into seats, ranked ballots, polls, coalitions, games and districts |
| `docs/political-science/assets/js/ideas.js` | The ideologies, thinkers, countries and games |
| `docs/political-science/assets/js/figures.js` | The drawings |
| `docs/political-science/assets/js/practice.js` | The kinds of practice problem |
| `docs/political-science/assets/js/explorers.js` | What you play with in the lessons |
| `docs/political-science/assets/js/lessons.js` | The lessons, in order. To add or change one, start here |
| `docs/political-science/assets/js/app.js` | The tools |

The lessons, practice and tabs work the same way in every guide. That part is shared, on the main site:
`learn.js` and `learn.css`, with `learn-parts.js` and `learn-parts.css` for graphs, problems and the pieces tools are built from.

## Where it comes from

- **Kinds of rule:** V-Dem Institute, *Democracy Report 2026*: 31 liberal democracies, 56 electoral democracies, 57 electoral autocracies and 35 closed ones, at the end of 2025.
- **Sharing out seats:** the usual methods (D'Hondt, Sainte-Laguë, largest remainder with Hare's quota). The tests check them against worked examples.
- **How uneven:** Gallagher's least squares index. **Parties that count:** Laakso and Taagepera's effective number.
- **Coalitions:** the Banzhaf power index.
- **Polls:** 1.96 standard errors, for a simple random sample. That real misses are about twice as big is from Shirani-Mehr and others, 2018.
- **Ideas:** written from general knowledge, and not looked up one by one: Weber, Hobbes, Locke, Rousseau, Duverger, Downs, Olson, Ostrom, Arrow and Linz, as they're usually taught.
- **Canada's votes:** Elections Canada, 2025.

The four-party example, the campus vote, the 25 voters, and the comparison of revolutions are made up, to show the ideas. It's meant to be fair to every side. If something isn't, that's a mistake to fix.

## What it keeps

Lessons done, scores and what you type are kept on the device (localStorage, `political-science-guide`). Lessons done and scores also go to your own Google Sheet, if you connect one. What you type is never sent.

## When changing it

- **It doesn't take sides.** Each view gets the best case its own supporters would make, then the usual worry about it.
- **Facts that change carry a date.** Look them up before changing them.
