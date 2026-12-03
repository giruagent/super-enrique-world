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

## Guardian contract · Moldmaster Ascendente

- **Name:** The Moldmaster. Original copper-and-gelatin mold guardian with a six-cell health display, steam jets, mold wings, and a crown that opens only after each attack.
- **Health:** six stomps, one damaging hit per 6-second cycle.
- **Stage 0 · Leap (hits 0–1):** warning, a high leap to alternating arena lanes, a landing spill, then an open crown that slides back to center.
- **Stage 1 · Flight (hits 2–3):** warning, a steam-assisted ascent above an arena ledge, a visible hover, a dive back to center, then the open crown. The airborne body is safe to pass under; the dive shadow is the warning.
- **Stage 2 · Press (hits 4–5):** a faster, longer leap, a landing spill, a quicker slide to center, and the open crown.
- **Open windows:** 2.6 s in stage 0, 1.4 s in stage 1, and 2.2 s in stage 2. Only one stomp counts per cycle.
- **Guarded state:** the closed crown bounces a descending player. Airborne side contact is intentionally harmless for this gelatin guardian; its damage comes from the landing spill.
- **Safe space:** the central perch at x=1540 stays above the floor spill and outside the ground body; the arena ledges are recovery perches.
- **Persistence:** boss hits survive retries; leaving the route resets the fight. The exit remains locked and `completion: "guardians"` clears on the sixth hit.
- **Caches:** existing deterministic guardian supply caches still work.

## Verification record

- `npm run level -- validate the-moldmaster` and `audit` pass: 9 platforms, elevations 190/200/248, two lanterns, three stamps, and one guardian.
- Mandatory replay: 2,719 frames, 0 retries, 0 stamps, no authored power-ups, six boss hits, clear. The replay visibly teaches the leap, flight, and press stages.
- All-stamp replay: 2,719 frames, 0 retries, exactly the three Moldmaster stamp IDs, six boss hits, clear.
- The exit reports `exit-locked` before the guardian is defeated.
- `tests/moldmaster.test.ts` pins the phase/wave contract, guarded windows, exit lock, mandatory fight, and stamp fight.
- Production Pages playback in Chromium with `tests/browser/moldmaster-routes.mjs` cleared both fixtures: mandatory 0 stamps/0 retries and all-stamp 3 stamps banked/0 retries, each with six boss hits. Worker-controlled offline reload passed in Chromium and WebKit via `npm run test:pwa`.

## Open gates

- Phone/tablet screenshots and uncoached visual review of the Ascendente fight must be gathered; desktop main/all-stamp playback and offline reload are recorded.
- Timing-jitter tolerance and human readability of the wave, crown opening, and safe perch remain unmeasured.
- The AI-authored fight inputs are deterministic but intentionally dense; a human-tuned control pass should confirm that the 1.9-second opening is comfortable.
- Physical iPhone/iPad readability, frame pacing, and uncoached playtesting remain release gates.
- The optional Moldling, Royal Jelly, Chocolate Whisk, and Sugar Glass Knight minions remain unimplemented.
