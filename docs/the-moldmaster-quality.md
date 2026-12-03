# The Moldmaster · quality iteration

Status: implemented and replay-verified in the fixed-step simulation; production browser and physical-device evidence still need a dedicated pass. This is Candy World's fifth route and boss finale.

## Baseline

The first four Candy routes taught gummy launches, canal timing, and the full ordinary enemy catalog. The Moldmaster closes the arc with a short mold-press approach, two recovery lanterns, three optional stamps, and a six-hit gelatin guardian. The fight uses the same one-hit-per-cycle contract as the Tidekeeper, but its silhouette, cycle, spill wave, and mold-press arena are original. An arena-side ledge at 2,030 now carries a gumdrop sentry, adding upper-platform combat without changing either replay.

## Section scorecard

| Section       | Player decision                                                        | Introduction and escalation                                                       | Recovery                                                        | Optional reward                                                       |
| ------------- | ---------------------------------------------------------------------- | --------------------------------------------------------------------------------- | --------------------------------------------------------------- | --------------------------------------------------------------------- |
| Mold Press    | Jump the first gap and read the lollipop sentry                        | One ordinary enemy on a wide deck; both gaps are short and visible                | Entrance floor and first lantern                                | First stamp above the approach                                        |
| Recovery Deck | Decide whether to take the second stamp and guard before the arena     | No new enemy; the second lantern sits before the arena                            | Second lantern on permanent ground, 600+ pixels before the boss | Second stamp and guard                                                |
| Arena         | Wait on the safe perch, dodge the spill, and stomp only the open crown | Boss warning → charge/wave → 1.9-second open window → recovery; one hit per cycle | Arena-side perch above the spill and the second lantern         | Third stamp on the pre-boss deck; the fight is completable without it |

## Guardian contract

- **Name:** The Moldmaster. Original copper-and-gelatin mold guardian with a six-cell health display.
- **Health:** six stomps, one damaging hit per 5-second cycle.
- **Cycle:** 1.0 s warning, 1.1 s charge with an alternating spill wave, 1.9 s open crown, 1.0 s recovery.
- **Movement:** glides a short distance between alternating arena lanes; returns to center on recovery.
- **Attack:** a low caramel spill travels along the floor. The arena-side perch at x=1540 is above it; jumping also clears it.
- **Guarded state:** closed crown bounces a descending player without damage. Only the open crown accepts a stomp.
- **Persistence:** boss hits survive retries within the run; leaving the route resets the fight. The exit remains locked until the guardian is defeated, and `completion: "guardians"` clears the route on the sixth hit.
- **Caches:** the existing deterministic guardian supply caches work without new data and can grant a shield or pulse charges near the arena.

## Verification record

- `npm run level -- validate the-moldmaster` and `audit` pass: 9 platforms, elevations 190/200/248, two lanterns, three stamps, and one guardian.
- Mandatory replay: 2,534 frames, 0 retries, 0 stamps, no authored power-ups, six boss hits, clear.
- All-stamp replay: 2,541 frames, 0 retries, exactly the three Moldmaster stamp IDs, six boss hits, clear.
- The exit reports `exit-locked` before the guardian is defeated.
- `tests/moldmaster.test.ts` pins the phase/wave contract, guarded windows, exit lock, mandatory fight, and stamp fight.
- Production Pages playback in Chromium with `tests/browser/moldmaster-routes.mjs` cleared the mandatory fixture with 0 stamps/0 retries and six boss hits. Scripted all-stamp browser playback diverges from the fixed-step simulation at the dense fight inputs and is pending; the deterministic CLI all-stamp replay banks all three stamps and six hits. Worker-controlled offline reload passed in Chromium and WebKit via `npm run test:pwa`.

## Open gates

- Scripted browser playback of the all-stamp finale, phone/tablet screenshots, and uncoached visual review must be gathered; desktop mandatory playback and offline reload are recorded.
- Timing-jitter tolerance and human readability of the wave, crown opening, and safe perch remain unmeasured.
- The AI-authored fight inputs are deterministic but intentionally dense; a human-tuned control pass should confirm that the 1.9-second opening is comfortable.
- Physical iPhone/iPad readability, frame pacing, and uncoached playtesting remain release gates.
- The optional Moldling, Royal Jelly, Chocolate Whisk, and Sugar Glass Knight minions remain unimplemented.
