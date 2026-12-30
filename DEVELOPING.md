# Developing Inner Harvest

How the game is put together, and how to add art, effects and cases. For what the game is, see the [README](README.md).

To run it, open `index.html` in a browser. There is nothing to install or build. Whatever is merged into `main` is
published to [the public game](https://interstellarharvest.github.io/Inner-Harvest/) by GitHub Pages.

## What is where

| Path | What it holds |
|---|---|
| `data/cases.js` | Cases, ranks, tips and other wording. The comments list every setting a case can use. |
| `data/manners.js` | Rudeness: each character's comebacks, what they say when annoyed or not talking, and the apology. Every character needs an entry. |
| `js/engine.js` | Game rules, dialogue, saving and screens |
| `js/saves.js` | Save snapshots, conflict detection, backup and storage warnings |
| `js/effects.js` | Placeholder scenes, travel and shrinking animations, the scale strip, and scene effects such as glow and water |
| `data/live.js` | What moves in each picture |
| `js/live.js` | The moving effects themselves: lamps, bubbles, swaying crops, drips, steam and so on |
| `js/ladybug.js`, `data/ladybug.js` | The ladybug on the title menu's window sill, and its frame-by-frame timing |
| `js/lamp.js` | The light of the lamp on the title menu |
| `js/route.js` | The delivery map between cases: the road, the stops, the places and the van |
| `css/transitions.css` | Looks of the way in from the title menu, the score, rank up, delivery map and final screens |
| `css/style.css` | Layout and looks. The color palette is at the top. |
| `index.html` | Page layout and handbook text |
| `sprites/` | All pictures. See "Adding art" below. |
| `css/menu.css` | Looks of the title menu on the painted vending machine |
| `docs/readme/` | Screenshots and GIFs for the README. The game doesn't load them. |
| `fonts/` | Press Start 2P, VT323 and Workbench (the orientation tape), and for the title menu Righteous, Oswald and Special Elite. All under the SIL Open Font License, except Special Elite (Apache License 2.0). |

## Adding art

| Folder | What goes in it | Size (px) |
|---|---|---|
| `sprites/scene/<chapter>/` | Scenes, one folder per chapter: `prologue`, `ch1`, `ch2` and so on | 240×266 |
| `sprites/object/<chapter>/` | Pictures of things and places shown beside the text, in the same chapter folders | 96×96 |
| `sprites/npc/` | Everyone who speaks, people and cells | 96×96, or a 384×288 talking sheet |
| `sprites/tool/` | Test tools | 96×96 |
| `sprites/map/` | Plant maps, plus a `_lit` layer for each part that lights up | 238×278 |
| `sprites/map/route.png` | The paper delivery map between cases | 240×266 |
| `sprites/map/van.png` | The van on that map, shown at 1x | 80×48 |
| `sprites/map/` | The places on it (`bureau`, `greenhouse`, `rooftop`, `florist`, `cornfield`, `plaza`), before and after side by side, 16 px apart | See `PLACES` in `js/route.js` |
| `sprites/fx/` | Stencils that keep an effect inside one part of a picture, and a few patches of bare background | 240×266 |
| `sprites/ui/` | Icons, badges and the opening poster (`poster.jpg`, shown at 432×576) | |
| `sprites/ui/menu/` | The title menu: the painted break room (1536×1024, shown at 960×640), the leaf badge and the ladybug's two sheets of 272×176 cells. WebP, because the PNGs were seven times the size | |

File names are lowercase with underscores, no spaces, and use the names from the game: `gerald.png`,
not `Peace-Lily.png`.

In `data/cases.js`, replace a scene's `{ label, note, color }` with a picture path, and give a
character `sprites: { sheet: 'sprites/npc/name.png' }`. A sheet is one 96×96 portrait, or a 384×288
sheet laid out as in HHH: nine talking frames in the left three columns and the resting portrait
at the top right. The engine reads the layout from the size, so no JSON file is needed.
Anything without art keeps its labeled box.
A placeholder can also carry a `name`, such as `'ch6/office'`: the name its picture will have. Its effects in
`data/live.js` then play over the box before the art exists.

## Adding live effects

Light and movement are drawn over the art while the game runs, not painted into copies of it.

**For a picture.** Add its path to `data/live.js` with a list of effects, and it moves that way wherever it is
shown: as a place, in a cutscene or as a test result. The effects and their settings are listed in `js/live.js`.
To keep an effect inside one part of a picture, add a stencil to `sprites/fx/`: white where the effect may show,
see-through elsewhere.

**For a story moment.** A step can send a `cue` (or `cueAfter`, once its words are out), and an effect can wait for
that cue or stop at it. Dot's slips on the rug and the lights going out are examples. `windup` plays a cue in the
old picture before the scene changes, and `move: 'slow'` turns one picture into the next.

**For the translator's light.** Give a place `livingBg` (breathing glow, light falling on the picture) or `ambientFx`
(motes, drips, rippling water, a flickering lamp). A cutscene step takes the same settings in `sceneFx`; they last
until the next picture or the next `sceneFx`, and `sceneFx: {}` switches them off. `sceneFxAfter` waits until the
step's words are out. These are listed in `js/effects.js`. They lie under the effects from `data/live.js`, so use one
or the other for a picture.

Some pictures are still on purpose, because the stillness is a clue. The top of `data/live.js` lists them. Players who
turn motion off in their system settings get still pictures.

## Adding a case to the delivery map

Give the case a `stop` (the place's name, and a line about how things turned out there) and a
`drive` cutscene, which plays while the van is on the way. Take its place out of `laterStops`.
After the newest case the van drives home, using that case's `home` cutscene. With `homeFirst: true`
that drive plays before the epilogue, for a case that ends back at the Bureau.

## Notes

- The engine comes from Hunger, Harvest, & History at commit `de81fad`.
- Saves use `inner_harvest_*` names in browser storage. The three games share storage on
  GitHub Pages, so keep these names different from the other games.
- Developer mode makes every case in the case menu clickable. Type `god` in the name box
  and click the title icon (the leaf badge over the title) 10 times within a few seconds. The badge then glows and
  the small panel shows a key for every case. Click the badge once more to turn it off.
- Clicking the ladybug on the title menu shows the credits (`#title-credits` in `index.html`).

## Saves and tool results

The game reads unversioned saves and writes version 1. Each successful write
checks the previously loaded snapshot and increments its revision. A stale tab
pauses writes until a reload, except on the title screen, which loads the newer save. The previous valid snapshot is kept in
`inner_harvest_save_backup` when storage permits. Developer mode uses the
separate `inner_harvest_dev_save` slot and best score. Only developer mode
exposes `IH.jumpToCase(id)`.

A tool with clues gets its checkmark when all its clues have been found.
A tool without clues gets it on a result with an effect. Set `resultStep` on
that source when only one specific step counts, such as tagging sugar.

## Regression tests

From the repository root, run the rules suite with Node.js and the browser
suite with Python 3.10 or later in a virtual environment.

```sh
node tests/rules.js
python -m pip install playwright
python -m playwright install chromium firefox webkit
python tests/run.py
```

The browser suite serves a temporary loopback site with fresh browser profiles.
It never reads a player's saves. Pass browser names to select engines, for
example `python tests/run.py firefox`. Set `IH_TEST=storage,keyboard` to run
only those checks. Other groups are `tabs`, `portrait`, `transitions` and `campaign`.
The runner also accepts local browser paths in `IH_CHROMIUM`, `IH_FIREFOX`
and `IH_WEBKIT` for compatible Playwright builds.

The campaign shortens cinematic timers and uses the controls to collect all
clues and check both score screens. The transitions test keeps normal motion
and deliberately fails the poster and training picture requests. Network
errors for these two assets are expected in that test.
