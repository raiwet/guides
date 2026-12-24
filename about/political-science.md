# Political Science Guide

For learning political science from the start, practising it, and working things out.

- **Learn:** short lessons, each with a question at the end, and most with something to play with
- **Practice:** a new problem every time, with wrong answers that come from real mistakes
- **Tools:** votes into seats, ranked ballots, coalitions, polls, and games between two players

Live at **[raiwet.ca/political-science-guide](https://raiwet.ca/political-science-guide/)**, served by GitHub Pages from `docs/`.

## Files

| File | What it is |
| --- | --- |
| `docs/index.html` | The page, and the Guide |
| `docs/assets/css/style.css` | This tool's own colours |
| `docs/assets/js/votes.js` | Votes into seats, ranked ballots, polls, coalitions, games and districts |
| `docs/assets/js/ideas.js` | The ideologies, thinkers, countries and games |
| `docs/assets/js/figures.js` | The drawings |
| `docs/assets/js/practice.js` | The kinds of practice problem |
| `docs/assets/js/explorers.js` | What you play with in the lessons |
| `docs/assets/js/lessons.js` | The lessons, in order. To add or change one, start here |
| `docs/assets/js/app.js` | The tools |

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

## Tests

The tests check that it opens without errors, can be installed, works offline, opens its Guide, and does its job. They run on GitHub after every push.

To run them on your own computer (needs Node):

```
cd tests
git clone https://github.com/raiwet/raiwet.github.io .site
npm ci
npx playwright install chromium
npx playwright test
```

## Shared files

It also loads files shared by all the tools from the main site (raiwet.github.io), by
dated release. This one uses **2026-12-23**:

- `/projects/assets/css/2026-12-23/`: `tool.css` (the base look), `popup.css` (the Guide pop-up), `learn.css` and `learn-parts.css` (lessons, practice, tools and drawings) and `scroll.css` (scroll bars)
- `/projects/assets/js/2026-12-23/`: `look.js`, `remember.js`, `pin.js`, `guide.js`, `popup.js`, `learn.js`, `learn-parts.js`, `install.js` and `store.js`

To move it to a newer release, change `2026-12-23` in `docs/index.html` and `docs/sw.js`, and check
the tool still looks and works right. Details are in the main site's `docs/projects/assets/README.md`.

Lessons done, scores and what you type are kept on the device (localStorage, `political-science-guide`), and never sent.
