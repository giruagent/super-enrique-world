# Syrup Canals · quality iteration

Status: implemented and replay-verified in the fixed-step simulation; production browser playback and physical-device evidence remain to be gathered. This is Candy World's third route and the first published route to use the new candy enemy catalog.

## Baseline

Candy Market taught gummy rebounds in a market street. Cookie Ovens turned the gummy launch into an oven-rack rhythm. Syrup Canals keeps the candy launch vocabulary but makes the canal edge the main decision: wait for a taffy ribbon to retract, cross before a caramel drop becomes a puddle, read a gumdrop lid, or time a licorice eel's arc. The low quay route is mandatory; the catwalk and lock walk carry the three stamps. An optional service balcony at 1,440 now holds a gumdrop sentry, and the existing stamp route was re-timed to jump it. All-stamp remains 1,528 frames with 0 retries.

## Section scorecard

| Section       | Player decision                                                                                  | Introduction and escalation                                                                                    | Recovery                                                                   | Optional reward                                                                                |
| ------------- | ------------------------------------------------------------------------------------------------ | -------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------- |
| Sugar Quay    | Stomp or jump the first taffy puller, then choose the low quay or the catwalk                    | Taffy is introduced alone on a 440-pixel safe deck; its tense pose precedes the stretch                        | Wide entrance floor and the first lantern after the first gap              | First stamp and guard on the upper catwalk; the low route remains valid                        |
| Lock Gates    | Wait for the caramel puddle, jump the syrup gap while the eel is down, then pass the gumdrop lid | Caramel drip teaches the hanging/puddle cycle; the eel is visible over the gap; the gumdrop is a separate deck | First lantern, wide lock deck, and a lock pad that returns to the low quay | Second stamp and spring on the upper lock walk; the pad is a visible launch, not a hidden gate |
| Bottling Line | Climb the two final docks or cross the low gap, then time the last taffy and caramel             | Only taught kinds return; each patrol has its own deck and a fixed recovery before the exit                    | Second lantern, fixed lower quay, and a visible pad recovery               | Third stamp on the high bottling dock; the low route reaches the exit without it               |

## Enemy roles

- **Taffy puller:** the first and last ground patrol. Its 0.6-second tense pose precedes a 20→44-pixel stretch, so the player can read the ribbon before committing. Stompable at any phase.
- **Caramel drip:** hangs above head height, becomes a ground puddle, then rises. The safe response is to wait or jump the puddle, not to stomp it mid-fall.
- **Licorice eel:** flies over the canal gaps in a visible arc. The mandatory route waits at the quay edge for the eel to dive, then jumps.
- **Marshmallow bobber:** a soft head-height flyer in the long lock. The main route jumps over it; it is not a mandatory platform.
- **Gumdrop sentry:** a guarded ground enemy. Its lid opens for a short stomp window; the main route can jump over it or wait.

No enemy overlaps the spawn, lantern landings, or the exit deck. Grounded kinds have full deck support for their patrol reach, validated by `enemyPatrolReach`.

## Power-up purposes

- **Guard** on the first catwalk makes the upper stamp route forgiving against the first taffy contact.
- **Spring** on the lock walk makes the optional second-stamp approach and the final dock climb more forgiving.
- The mandatory route clears with neither power-up and collects no stamps.

## Verification record

- `npm run level -- validate syrup-canals` and `npm run level -- audit syrup-canals` pass: 11 platforms, elevations 152/184/200/248, one rebound pad, five candy enemy kinds, two lanterns, three stamps.
- Mandatory replay: 1,332 frames, 0 retries, 0 stamps, no power-ups, both lanterns, clear. The route defeats two taffy pullers and one caramel drip.
- All-stamp replay: 1,528 frames, 0 retries, exactly the three Syrup Canals stamp IDs, guard and spring collected, clear.
- Holding Right alone retries against the first taffy puller and never clears.
- `tests/syrup-canals.test.ts` pins the validator contract, the low route, the all-stamp route, the no-extras result, and the one-direction failure. Shared campaign tests cover the unlock after Cookie Ovens.
- Production Pages playback in Chromium with `tests/browser/syrup-routes.mjs` reached the clear screen for both fixtures: mandatory 0 stamps/0 retries, all-stamp 3 stamps banked/0 retries. A worker-controlled offline reload passed in Chromium and WebKit via `npm run test:pwa`.
- Inspected production-build screenshots at the entrance/catwalk, the caramel lock, and the eel/gumdrop deck in desktop Chromium. The taffy ribbon, caramel drop, eel arc, gumdrop lid, marshmallow bobber, lanterns, stamps, and canal pit remained readable; no page errors. These are emulator observations, not physical-device evidence.

## Open gates

- Production Chromium/WebKit playback, a worker-controlled offline reload, and phone/tablet screenshots must be exercised for this build.
- The main route includes a deliberate 60-frame wait for the eel. Human players may find the gap timing too tight or the wait too passive; uncoached playtesting is required.
- Timing-jitter tolerance has not been measured for these fixtures.
- Physical iPhone/iPad readability and frame pacing remain release gates.
- Candy World's remaining routes are now published: see [Spun Sugar Tower](spun-sugar-tower-quality.md) and [The Moldmaster](the-moldmaster-quality.md).
