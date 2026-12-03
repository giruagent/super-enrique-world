# Enemy art quality · polish pass

Status: implemented and visually inspected in the production build; physical-device and uncoached-player evidence remain open. This pass changes presentation only: collision bodies, patrol timing, stomp rules, and replay fixtures are untouched.

## Goal

The ordinary enemies read as small colored blocks at phone scale. Each kind now has a distinct silhouette, a readable warning or movement posture, and a darker rim so it separates from its district background without relying on color alone. Bosses, which already have dedicated larger art, were left unchanged.

## What changed by enemy

| Enemy           | New silhouette and cues                                                                                      |
| --------------- | ------------------------------------------------------------------------------------------------------------ |
| Winder          | Copper riveted shell, visible wind-up key, three stepping legs, bright eye, and a turning key cap.           |
| Latch drone     | Rotor mast and spinning blade, enamel bell, single latch lens, hanging claw, and a warning lamp.             |
| Skitter         | Low segmented teal carapace, four spring legs, alert antennae, and a bright eye.                             |
| Hopper          | Pink coil body, pale belly, spring base, sugar tuft, and alternating cheek sparkle.                          |
| Reedling        | Deep leaf mantle over a warm body, leaf legs, paper satchel, seed antenna, and a clear eye.                  |
| Pollen moth     | Two patterned wing pairs with a resting silhouette under reduced motion, fuzzy body, and curled antennae.    |
| Shellbud        | Closed shell has visible seams and a leaf hood; open petals expose a pale core with a readable face.         |
| Licorice roller | Coiled wheel with cream and red bands, rope tail, gloss, warning ticks, and motion streaks while rolling.    |
| Sugar hopper    | Faceted crystal body, shell/core color split, spring feet, bracing ticks while compressed, and hop sparkles. |

All enemies now face their travel direction where the behavior has a direction. Decorative motion stops under reduced motion while state cues (winding braces, compression ticks, open shell, rotor pose) remain.

## Verification

- `tests/enemy-art.test.ts` records draw commands for every non-boss enemy kind across six times and asserts the art stays inside the collision body (with a small allowance for decorative moth wings). A reduced-motion pass asserts a complete silhouette remains.
- `tests/candy-enemies.test.ts` continues to pin candy phase behavior and candy-art bounds.
- `npm run check`, `npm run build`, and `npm run test:pwa` pass.
- Inspected a 6× contact sheet of every ordinary enemy at three animation times, plus production-build screenshots of Dye Steps, Lantern Landing, Candy Market, and Cookie Ovens in Chromium at 1366×768. Silhouettes, rims, and phase cues were visible at game scale with no page errors.

## Open gates

- Emulated desktop inspection is not physical-device evidence. iPhone/iPad readability, sustained frame pacing, and thumb comfort remain release gates.
- Human playtesting has not yet judged whether the new silhouettes change recognition or difficulty in motion.
- The enemy art is procedural Canvas art; a future raster/vector asset kit could add higher-resolution material detail, but must preserve the collision bodies and provenance rules.
