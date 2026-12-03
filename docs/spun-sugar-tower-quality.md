# Spun Sugar Tower · quality iteration

Status: implemented and replay-verified in the fixed-step simulation; production browser and physical-device evidence still need a dedicated pass. This is Candy World's fourth route and the first published route for the second half of the candy enemy catalog.

## Baseline

Syrup Canals introduced the first five catalog enemies along a canal. Spun Sugar Tower uses the remaining five as a vertical readability lesson: lollipop sentries turn their face away, meringue puffers block a doorway until they deflate, wafer gliders and cotton drifters cross the air, and jawbreakers bounce along the decks. The low quay route is mandatory; two balcony and crown climbs carry the stamps. A meringue puffer patrols the 1,145 cooling step and a lollipop sentry the 2,130 crown step, adding upper-platform combat without changing the mandatory or all-stamp routes.

## Section scorecard

| Section          | Player decision                                                           | Introduction and escalation                                                                | Recovery                                                                      | Optional reward                                                    |
| ---------------- | ------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------ | ----------------------------------------------------------------------------- | ------------------------------------------------------------------ |
| Spun Landing     | Jump or stomp the first lollipop, then choose the low quay or the balcony | Lollipop rotation is taught alone on a broad deck; the gummy balcony lands on a safe perch | Wide entrance floor and the first lantern after the meringue                  | First stamp on the spun balcony; guard is visible but optional     |
| Meringue Gallery | Read the meringue inflation, then time the jawbreaker's bounce            | Meringue blocks a doorway; the jawbreaker patrols the next deck with a visible wind-up     | Wide deck and first lantern; the upper cooling step is a safe drop            | Second stamp on the first cooling step                             |
| Wafer Climb      | Cross beneath a wafer glider or take the upper gummy balcony              | The wafer's fold is telegraphed; the cotton drifter pauses over the gap                    | Second gummy lands before the recovery deck; second lantern at the tower base | Spring and the upper line give a safer approach to the third stamp |
| Tower Crown      | Climb the crown steps or cross the last gap low                           | The final meringue and jawbreaker combine only taught rules                                | Fixed lower quay before the exit                                              | Third stamp on the crown step; the low route still clears          |

## Enemy roles

- **Lollipop sentry:** face/edge rotation. Stomp only on the face; the edge is guarded and bounces.
- **Meringue puffer:** rest → inflate → puffed → deflate. Stomp only at rest; the inflated body blocks the doorway.
- **Wafer glider:** folded/gliding horizontal flyer. Its thin profile stays above the low route and folds on a visible cycle.
- **Cotton drifter:** slow aerial drift with a pause at each end. It guards the gap without becoming a mandatory platform.
- **Jawbreaker skipper:** wind → bounce → rest. It changes the low-route jump timing and can be stomped.

## Verification record

- `npm run level -- validate spun-sugar-tower` and `audit` pass: 14 platforms, elevations 152/184/200/248, two rebound pads, five enemy kinds, two lanterns, three stamps.
- Mandatory replay: 1,220 frames, 0 retries, 0 stamps, no power-ups, both lanterns, clear.
- All-stamp replay: 1,284 frames, 0 retries, exactly the three Spun Sugar Tower stamp IDs, clear.
- Holding Right alone retries against the first lollipop and never clears.
- `tests/spun-sugar-tower.test.ts` pins the validator contract, mandatory route, stamp route, and one-direction failure.
- Production Pages playback in Chromium with `tests/browser/spun-sugar-routes.mjs` reached the clear screen for the mandatory route with 0 stamps and 0 retries. Scripted all-stamp browser playback diverges from the fixed-step simulation at this route's precise climb and is pending; the deterministic CLI all-stamp replay is the authoritative record. Worker-controlled offline reload passed in Chromium and WebKit via `npm run test:pwa`.

## Open gates

- Scripted browser playback of the all-stamp route and phone/tablet screenshots for this route must be gathered.
- Timing-jitter tolerance has not been measured. The meringue window and jawbreaker arc need human playtesting.
- Physical iPhone/iPad readability and frame pacing remain release gates.
- The Moldmaster finale follows this route.
