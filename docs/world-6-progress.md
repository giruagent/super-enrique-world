# World 6 · Frostfall Range — progress record

Milestone record for routes 26–30. Everything below is measured with this repository's own tools;
nothing is inferred from a screenshot or from reading draw code.

## Length evidence

| Route               | World 5 counterpart | World 5 width | Required (×1.25) | Authored | Delta   |
| ------------------- | ------------------- | ------------- | ---------------- | -------- | ------- |
| 26 · Powder Pass    | Rootfall Trail      | 4450          | 5562.5           | 5720     | +28.5 % |
| 27 · Icicle Hollow  | Fern Gully          | 4420          | 5525             | 5680     | +28.5 % |
| 28 · Whiteout Basin | Thorn Terrace       | 4620          | 5775             | 5960     | +29.0 % |
| 29 · Glacier Vault  | Sunken Shrine       | 4560          | 5700             | 5880     | +28.9 % |
| 30 · The Rimewarden | The Strangler       | 4100          | 5125             | 5340     | +30.2 % |

Widths come from `npm run level -- catalog` for world 5 and from the authored modules for world 6;
each route adds a section instead of stretching its counterpart.

## Validator

`npm run level -- validate` is clean on all five routes (no geometry, enemy-support, checkpoint,
spawn, or ID errors). Enemy patrols, lanterns and the arena perches were placed on permanent decks;
the two flyers (`icicle-bat`, `blizzard-wisp`) need no support and are validated as flyers.

## Mandatory replays (zero stamps, zero retries, enemies active)

`npm run level -- replay <route> tests/fixtures/<route>-main.json`:

| Route          | Cleared | Frames | Retries | Stamps banked | Defeated                                |
| -------------- | ------- | ------ | ------- | ------------- | --------------------------------------- |
| powder-pass    | true    | 2918   | 0       | none          | —                                       |
| icicle-hollow  | true    | 2824   | 0       | none          | —                                       |
| whiteout-basin | true    | 3253   | 0       | none          | rime-ram, blizzard-wisp, Frost Sentinel |
| glacier-vault  | true    | 3303   | 0       | none          | Glacier Golem                           |
| the-rimewarden | true    | 3749   | 0       | none          | The Rimewarden (six hits)               |

`tests/levels.test.ts` replays all five fixtures again inside `npm run check`, so a geometry or
physics regression fails the suite.

## Mechanics are actually used

A simulator over each fixture reports the mechanics it touched (grounded frames inside a zone,
jumps pressed from a zone, airborne frames inside a gust while it blows, peak carry):

| Route          | Ice ground frames | Ice jumps | Powder jumps | Gust push frames | Peak carry |
| -------------- | ----------------- | --------- | ------------ | ---------------- | ---------- |
| powder-pass    | 139               | 0         | 3            | 80               | 40.1 px/s  |
| icicle-hollow  | 121               | 2         | 2            | 17               | 40.1 px/s  |
| whiteout-basin | 128               | 0         | 1            | 73               | 40.1 px/s  |
| glacier-vault  | 74                | 2         | 3            | 31               | 40.1 px/s  |
| the-rimewarden | 85                | 0         | 2            | 0                | 40.1 px/s  |

`src/snow.test.ts` proves the mechanics are required rather than decorative: a 108 px gap clears
with an ice runway and kills the same run with `ice: []`; a 60 px step-up is reached with powder and
not without it; a gust channel is crossable only when the jump is timed to the lull, and shifting
the period by half a period makes the same input die.

## Optional stamps

Fifteen stamps, three per route, none on the mandatory arc (every replay above banks zero). Each one
sits on a visible shelf 44 px above a deck. Reachability was checked per stamp with a beam search that
stops on collection, and the two that the heuristic could not finish were confirmed with a direct
jump simulation instead:

| Route          | Stamp 1 | Stamp 2 | Stamp 3 |
| -------------- | ------- | ------- | ------- |
| powder-pass    | probe   | probe   | probe   |
| icicle-hollow  | probe   | probe   | probe   |
| whiteout-basin | probe   | direct  | direct  |
| glacier-vault  | probe   | probe   | direct  |
| the-rimewarden | probe   | probe   | probe   |

“direct” means a scripted jump from the deck below collected the stamp in simulation (whiteout-basin
3 in 8 frames, whiteout-basin 2 in 17 frames, glacier-vault 3 in 11 frames).

## Visual review

Art was inspected as pixels, not as draw code: a contact sheet rendered every route backdrop, every
surface and every enemy/boss phase, and each route was then opened in Chromium at 1280×800 and
393×852 with no console errors. The review found four defects and they were fixed before this
record:

1. The pit rendered as a hard-edged black rectangle. It now has a snow lip on both rims, stepped ice
   walls and a depth gradient, and reads as a crevasse in game.
2. Deep powder was indistinguishable from a snow-dusted deck. It is now a taller matte drift with a
   clumped crest, a cold shadow and a boundary haze, while the plain deck keeps its flat bright cap.
3. The gust channel was nearly invisible. It now draws a wind vane in both phases, a wind wall and
   thirteen slanted streaks while blowing (two faint ones in the lull).
4. Four backdrops read as the same ridge. Each route now has its own silhouette family: pines,
   ice spires, a flat whiteout horizon, vault arches, and the summit bell with a rim light.

The ice glaze was also re-cut: it overpaints the deck cap with an opaque cold-blue slab, specular
line and travelling reflections, so the slick surface reads at 1× instead of blending into the snow.

## Frost Hare follow-up · 0.27.1

The hare previously moved from `-range` to `+range` during its two-hop bound, stayed at `+range` for
the rest of the 2.9 s cycle, then wrapped to `-range` in one simulation step. The regression in
`tests/snow.test.ts` checks the rendered/collision bounds on adjacent 60 Hz frames at the crouch,
bound, retreat, and cycle boundaries. The hare now preserves the authored outbound timing and uses
the final second of its existing cycle to return continuously to takeoff; the collision width,
patrol envelope, stomp rule, route IDs, and saved progress do not change.

The original Canvas sprite was redrawn with long ears, a continuous body silhouette, visible haunch
and paws, a pale chest and face, and posture-specific crouch, two-hop, and left-facing retreat poses.
The decorative stride and snow puffs stop under reduced motion, while the gameplay retreat and its
direction cue remain. `tests/snow-art.test.ts` asserts distinct bound/retreat phases and retreat
facing. A browser-rendered three-pose contact sheet was visually inspected.

All five Frostfall routes still pass `validate`, `audit`, and their mandatory zero-stamp replays with
zero retries; the existing route fixtures did not need retiming.

For this 0.27.1 change, `npm run check` passes all 361 tests (including typecheck, lint, and
formatting); `npm run build` passes; and `npm run test:pwa` passes offline reload and route controls
in Chromium and WebKit. A clean `npm ci` and `npm audit --audit-level=low` report zero vulnerabilities
after the inherited dev-tool `minimatch` lock entry advanced to 11.0.10. The Nightbell desktop/touch
browser regression also passes. Live production smoke on `/super-enrique-world/` verified version
0.27.1, World 6 → Powder Pass, and the Frost Hare's retreat pose. The service worker reports cache
`0.27.1`; all eight precache assets return HTTP 200; and an offline reload renders the release.

## Open gates

- Production-subpath walks for the remaining four Frostfall routes; Powder Pass was verified live on
  0.27.1 (the art review also ran against the dev server at 1280×800 and 393×852).
- An all-three-stamp replay fixture per route; the world ships with the mandatory fixtures only, the
  same gate world 5 carried.
- Physical-device playtest for touch comfort and frame pacing on the iPad.
