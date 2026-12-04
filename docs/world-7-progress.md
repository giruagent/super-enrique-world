# World 7 · Ember Caldera — progress record

Milestone record for routes 31–35. Every number below comes from this repository's own tools.

## Length evidence

| Route                 | World 6 counterpart | World 6 width | Required (×1.25) | Authored | Delta   |
| --------------------- | ------------------- | ------------- | ---------------- | -------- | ------- |
| 31 · Cinder Slope     | Powder Pass         | 5720          | 7150             | 7300     | +27.6 % |
| 32 · Basalt Galleries | Icicle Hollow       | 5680          | 7100             | 7250     | +27.6 % |
| 33 · Fumarole Flats   | Whiteout Basin      | 5960          | 7450             | 7600     | +27.5 % |
| 34 · Slagworks        | Glacier Vault       | 5880          | 7350             | 7500     | +27.6 % |
| 35 · The Emberwright  | The Rimewarden      | 5340          | 6675             | 6820     | +27.7 % |

`npm run level -- catalog` for world 6 and the authored modules for world 7.

## Validator

`npm run level -- validate` is clean on all five routes: geometry, lava/belt/geyser bounds, enemy
patrol support, checkpoints on permanent decks, spawn and IDs.

## Mandatory replays (zero stamps, zero retries)

`npm run level -- replay <route> tests/fixtures/<route>-main.json`:

| Route            | Cleared | Frames | Retries | Stamps | Defeated                       |
| ---------------- | ------- | ------ | ------- | ------ | ------------------------------ |
| cinder-slope     | true    | 3897   | 0       | none   | —                              |
| basalt-galleries | true    | 3572   | 0       | none   | —                              |
| fumarole-flats   | true    | 4263   | 0       | none   | obsidian-hound, Forge Sentinel |
| slagworks        | true    | 4168   | 0       | none   | Slag Golem, ember-slug         |
| the-emberwright  | true    | 4252   | 0       | none   | The Emberwright (six hits)     |

`tests/levels.test.ts` replays all five fixtures inside `npm run check`.

## Mechanics are actually used

A simulator over each fixture reports the world-7 surfaces it touched:

| Route            | Belt ground frames | Geyser launches | Frames inside a lava zone | Closest lava gap |
| ---------------- | ------------------ | --------------- | ------------------------- | ---------------- |
| cinder-slope     | 143                | 2               | 142                       | 2.5 px           |
| basalt-galleries | 73                 | 1               | 13                        | 8.6 px           |
| fumarole-flats   | 142                | 6               | 79                        | 2.0 px           |
| slagworks        | 56                 | 0               | 111                       | 15.6 px          |
| the-emberwright  | 72                 | 0               | 175                       | 0.1 px           |

`tests/ember.test.ts` proves the mechanics are required: lava that reaches a low route retries the
run, a belt moves a standing player and nothing while airborne, and a geyser launches only inside
its eruption half.

## Optional stamps

Fifteen stamps, three per route, none on the mandatory arc (every replay above banks zero). Each sits
on a shelf 44 px above a deck, which is inside the stock jump envelope (51.7 px).

| Route            | Stamp 1 | Stamp 2 | Stamp 3 |
| ---------------- | ------- | ------- | ------- |
| cinder-slope     | reached | reached | reached |
| basalt-galleries | reached | reached | reached |
| fumarole-flats   | reached | reached | reached |
| slagworks        | reached | reached | reached |
| the-emberwright  | reached | reached | reached |

Each stamp was reached by a beam search that starts at the spawn, rewards the pickup and stops on
collection (`STAMP=<id> npm run … solve`), so the result is a played path, not a geometric estimate.
Two stamps that used to sit on the mandatory arc were moved to shelves in the middle of long decks
after the mandatory replay banked them.

## Visual review

Art was judged as pixels: a zone contact sheet rendered every route backdrop, deck, crevasse, lava
field at its low and high phase, belt, geyser in both phases, shockwave and every enemy/boss phase,
and each route was opened in Chromium at 1280×800 and 393×852.

The review found three defects and they were fixed:

1. The lava was not the brightest thing on screen: a 12 px glow at 8 % lost against the pale deck
   caps. It now has a 26 px bloom, a white-hot three-pixel lip and a brighter body gradient.
2. Belt chevrons were too small to read at gameplay scale. They are now five large chevrons per belt
   with a dark backing stroke under a pale one.
3. The forge backdrop competed with the play plane in the arena. The hall silhouette was darkened and
   the arena floor keeps its bright cap.

## Open gates

- Browser inspection of each route on the deployed build (the review above ran against the dev server).
- An all-three-stamp replay fixture per route; the world ships with the mandatory fixtures only.
- Physical-device playtest for touch comfort and frame pacing.
