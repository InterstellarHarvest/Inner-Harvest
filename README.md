# Inner Harvest

A retro-pixel detective game played inside living plants, from the makers of
[Space Sprout Sleuth](https://github.com/InterstellarHarvest/Space-Sprout-Sleuth) and
[Hunger, Harvest, & History](https://github.com/InterstellarHarvest/Hunger-Harvest-History).

**Status: engine base.** The game runs from start to finish with one placeholder case.
All story text, names and gray artwork are stand-ins.

To play, open `index.html` in a browser. There is nothing to install or build.

## What is where

| Path | What it holds |
|---|---|
| `data/cases.js` | Cases, ranks, tips and other wording. The comments list every setting a case can use. |
| `js/engine.js` | Game rules, dialogue, saving and screens |
| `js/effects.js` | Scene effects: breathing scenes, glow, water, drifting specks, stars, travel flash |
| `css/style.css` | Layout and looks. The color palette is at the top. |
| `index.html` | Page layout and handbook text |
| `art/` | Scenes (240×280), portraits (96×96 frames), icons and badges |
| `fonts/` | Press Start 2P and VT323, both under the SIL Open Font License |

## Notes

- The engine comes from Hunger, Harvest, & History at commit `de81fad`.
- Saves use `inner_harvest_*` names in browser storage. The three games share storage on
  GitHub Pages, so keep these names different from the other games.
- Developer mode makes every case in the case menu clickable. Type `god` in the name box
  and click the title icon 10 times. Click the icon once more to turn it off.
