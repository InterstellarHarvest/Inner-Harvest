# Inner Harvest

A retro-pixel detective game played inside living plants, from the makers of
[Space Sprout Sleuth](https://github.com/InterstellarHarvest/Space-Sprout-Sleuth) and
[Hunger, Harvest, & History](https://github.com/InterstellarHarvest/Hunger-Harvest-History).

**Status: playable test build.** The prologue and Case 1 run from start to finish with the
draft script. The prologue and the test tools have artwork. Case 1's scenes, new characters and plant map are still labeled boxes.

To play, open `index.html` in a browser. There is nothing to install or build.

## What is where

| Path | What it holds |
|---|---|
| `data/cases.js` | Cases, ranks, tips and other wording. The comments list every setting a case can use. |
| `js/engine.js` | Game rules, dialogue, saving and screens |
| `js/effects.js` | Placeholder scenes, travel and shrinking animations, the scale strip, and scene effects such as glow and water |
| `css/style.css` | Layout and looks. The color palette is at the top. |
| `index.html` | Page layout and handbook text |
| `sprites/` | All pictures. See "Adding art" below. |
| `fonts/` | Press Start 2P, VT323 and Workbench (the orientation tape), all under the SIL Open Font License |

## Adding art

| Folder | What goes in it | Size (px) |
|---|---|---|
| `sprites/scene/<case>/` | Scenes, one folder per case, such as `prologue` | 240×266 |
| `sprites/object/<case>/` | Pictures of things and places shown beside the text | 96×96 |
| `sprites/npc/` | Everyone who speaks, people and cells | 96×96, or a 384×288 talking sheet |
| `sprites/tool/` | Test tools | 96×96 |
| `sprites/map/` | Plant maps, plus a `_lit` layer for each part that lights up | 238×278 |
| `sprites/ui/` | Icons and badges | |

File names are lowercase with underscores, no spaces, and use the names from the game: `gerald.png`,
not `Peace-Lily.png`.

In `data/cases.js`, replace a scene's `{ label, note, color }` with a picture path, and give a
character `sprites: { sheet: 'sprites/npc/name.png' }`. A sheet is one 96×96 portrait, or a 384×288
sheet laid out as in HHH: nine talking frames in the left three columns and the resting portrait
at the top right. The engine reads the layout from the size, so no JSON file is needed.
Anything without art keeps its labeled box.

## Notes

- The engine comes from Hunger, Harvest, & History at commit `de81fad`.
- Saves use `inner_harvest_*` names in browser storage. The three games share storage on
  GitHub Pages, so keep these names different from the other games.
- Developer mode makes every case in the case menu clickable. Type `god` in the name box
  and click the title icon 10 times. Click the icon once more to turn it off.
