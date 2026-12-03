# Sunspray Coast enemy catalog

Five original enemies support World 4. Each one changes what the player decides,
not only what the route looks like. Phases are deterministic functions of time in
`src/game/encounters.ts` (`beachEnemyPhase`), so replays exercise the same windows
a player sees.

| Enemy                           | Body    | Movement                                                                                                | Threat                                                           | Stomp window                         | Telegraph                                                             |
| ------------------------------- | ------- | ------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------- | ------------------------------------ | --------------------------------------------------------------------- |
| Sand Crab (`sand-crab`)         | 24 × 14 | Two bursts across the deck, then a pause at each end, reversing every 3s cycle                          | Side contact damages                                             | Always stompable                     | Claws raise above the shell before a burst and lower during the pause |
| Gull Diver (`gull-diver`)       | 24 × 14 | Horizontal glide across a fixed lane, then folds and dives vertically before climbing back (4.6s cycle) | Side contact damages                                             | Always stompable                     | Wings snap to the body during `fold`; silhouette narrows to a wedge   |
| Urchin Warden (`urchin-warden`) | 22 × 14 | Stationary in a tide pool; spines extend and retract on a 3.6s cycle                                    | Side contact always damages; spined stomp bounces without damage | Only during `retracted` (1.7s–2.9s)  | Spine length and the exposed face plate                               |
| Jelly Drifter (`jelly-drifter`) | 20 × 14 | Slow horizontal sine at 14–17px above the deck                                                          | Contact damages unless stomped while compressed                  | Only during `compressed` (1.3s–2.3s) | Bell flattens and widens; fronds pull in                              |
| Shell Spinner (`shell-spinner`) | 22 × 14 | Rolls along the deck, spins in place at the turn, then rolls back (3.8s cycle)                          | Contact damages unless stomped during the turn                   | Only during `spin` (2.0s–2.8s)       | Shell opening rotates up and out with a bright ridge                  |

## Behaviour contract

- Every kind is deterministic from `time`, so a recorded replay reproduces the
  same stomp windows.
- Guarded stomps bounce without damage and keep the player alive; they never
  count as a hit and never consume a per-cycle boss charge.
- `beachStompGuarded` is the single source of truth for the guarded windows and
  is covered by `tests/beach.test.ts`.
- Collision bodies are `enemyBounds`; decorative claws, spines, wings, and fins
  may overhang by up to 4px, which `tests/enemy-art.test.ts` pins.
- Reduced motion removes travel, wobble, and rotation while keeping posture, so
  phase information never depends on animation.

## Boss · The Saltwarden (`saltwarden`)

Six hits. 6.4-second cycle, anchored at the arena centre:

| Phase   | Window                         | Behaviour                                          | Player response                                   |
| ------- | ------------------------------ | -------------------------------------------------- | ------------------------------------------------- |
| Warning | 0.0s–1.0s                      | Shell tilts back, claw braces, body compresses 2px | Stay on a perch; the crown is closed              |
| Charge  | 1.0s–3.4s                      | Shoves to one side, holds, returns to centre       | Jump the foam sheet that leaves the shell at 2.2s |
| Open    | 3.4s–5.4s (2.0s) · 1.8s · 1.5s | Crown exposed at the centre                        | Drop from a side perch onto the crown             |
| Recover | end of open → 6.4s             | Crown hoods again                                  | Reposition for the next cycle                     |

- Stage boundaries are `hits < 2`, `hits < 4`, else the final stage; only the
  open window shortens, and it never drops below the 1.2s fairness floor.
- The final stage emits a second foam sheet 0.85s after the first, travelling
  the other way; each sheet is individually jumpable and neither overlaps the
  open crown.
- One damaging stomp per cycle; extra stomps bounce harmlessly.
- Boss damage survives checkpoint retries, matching Worlds 1–3.
- Art: basalt body, brass claw, striped lens shell in `beach-enemy-art.ts`; the
  crown is a raised circular lens with a red band so the opening reads in
  silhouette.
