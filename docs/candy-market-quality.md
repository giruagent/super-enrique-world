# Candy Market · quality iteration

Status: authoring and verification in progress, not a completed quality pass. Work stays on the current feature branch and shared campaign map. This record applies the [creative level workflow](level-quality-workflow.md); the menu is not being redesigned.

## Baseline

The previous candidate uses two Workshop Winders, no power-ups, and a 1,064-pixel uninterrupted street deck. Its mandatory replay asks for several jumps but leaves the route visually and mechanically repetitive. Passing that replay does not resolve the player's feedback that the level is boring.

## Section scorecard

| Section                  | Player decision                                                                                | Introduction and escalation                                                                 | Recovery                                                                             | Optional reward                                                                                                       |
| ------------------------ | ---------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------ | --------------------------------------------------------------------------------------------------------------------- |
| Plaza de los Envoltorios | Control an automatic rebound, choose a low route or climb a stepped balcony                    | First gummy above safe ground, then land on a broad elevated platform before crossing a gap | Permanent entrance floor and a useful first lantern after the lesson                 | First stamp via an optional elevated path; a shield prepares for the first enemy without becoming mandatory           |
| Calle de los Puestos     | Move between platforms at different heights and read a candy enemy's warning before committing | Show the enemy on a wide deck before combining its movement with the next traversal         | A wide intermediate awning, lower recovery deck and second lantern                   | A spring pickup enables a distinct shortcut, while the ordinary platform path remains viable                          |
| Andén de Praliné         | Combine known rebounds and enemy timing, choose an upper detour then rejoin                    | Combine only taught rules and visible landing surfaces; avoid automatic launch chains       | Fixed reunion deck before the signal exchange, no enemy on the last recovery landing | Third stamp through the high route; an optional sail provides controlled descent with a normal unassisted alternative |

The authored layout now uses stepped awnings from the plaza into Calle, a low recovery street with short visible gaps, and an upper Andén detour that reunites before the signal exchange. The first gummy remains on broad safe ground. Guard sits above an early upper landing, spring rewards the Calle climb, and sail supports the late descent; none is placed as a mandatory gate. Candy enemies occupy broad permanent decks. The upper awnings now carry a sugar hopper on the 1100-pixel route and a lollipop sentry above the late gummy, so the optional line also has platform combat. The mandatory replay is unchanged; the all-stamp detour clears in 1,227 frames.

## Verification record

Measured on the merged content (version 0.13.0):

- Deterministic replays: mandatory 1,221 frames, 0 stamps, 0 retries, no power-ups; the all-stamp route banks exactly the three Candy stamp IDs with 0 retries; the powers route collects guard, spring and sail and clears. `npm run level -- validate/audit/replay candy-market` pass, and holding only Right stalls with retries and never clears.
- Original candy enemy behavior: the licorice roller alternates windup/roll/rest legs continuously (including floating-point cycle boundaries), and the sugar hopper compresses, double-hops and recovers within its patrol. Contact and stomp semantics match existing enemies, and the 11 pre-existing enemy kinds produce identical bounds output.
- Timing-jitter tolerance of the pinned scripted routes (400 perturbed runs each): main 0.568, detour 0.465, powers 0.825. `tests/candy-tolerance.test.ts` pins floors below those measurements as regression guards, not as a fun verdict.
- Campaign integration, sequential unlock after The Tidekeeper and v1 save compatibility were verified in Chromium and emulated WebKit earlier in this delivery; clean `npm ci`, `npm run check`, build and the production PWA offline regression pass on the merged content.

## Open gates

- Scripted full-run browser playback diverges from the fixed-step simulation because the app consumes real requestAnimationFrame deltas, so scripted input transitions land off the 60 Hz step grid. The deterministic CLI replays and campaign-integration browser checks stand; a scripted full-route browser clear of the recomposed Candy Market remains pending.
- Uncoached human playtesting on physical iPhone/iPad remains the decisive gate for enjoyment, pacing and comfort; the jitter floors above do not replace it.
- All five Candy World routes are now published; see the Cookie Ovens, Syrup Canals, Spun Sugar Tower, and Moldmaster quality records.
