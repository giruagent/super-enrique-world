# Jade Canopy enemy catalog

Five original enemies support World 5. Each changes what the player decides, not only
what the route looks like. Phases are deterministic functions of time in
`src/game/encounters.ts` (`jungleEnemyPhase`), so replays exercise the same windows a
player sees.

| Enemy                             | Body    | Movement                                                                      | Threat                                                | Stomp window                    | Telegraph                                                   |
| --------------------------------- | ------- | ----------------------------------------------------------------------------- | ----------------------------------------------------- | ------------------------------- | ----------------------------------------------------------- |
| Beetle Charger (`beetle-charger`) | 26 × 14 | Braces, then scuttles twice as fast for ~1s, pauses, reverses each 3.2s cycle | Side contact damages                                  | Always stompable                | Horn lowers and the body compresses before the burst        |
| Frog Leaper (`frog-leaper`)       | 24 × 14 | Arcs 26px up and one deck forward on a 2.8s cycle, landing in a squat         | Contact damages                                       | Always stompable                | Legs fold and the body flattens in the squat                |
| Vine Lash (`vine-lash`)           | 24 × 14 | Rooted; a thorned arm sweeps horizontally on a 3.4s cycle                     | Contact damages; arm-out stomps bounce without damage | Only while `retracted` (0–1.4s) | Arm coils tight to the bulb, then extends with three thorns |
| Spore Moth (`spore-moth`)         | 22 × 14 | Slow drift over a fixed lane with a vertical bob                              | Contact damages                                       | Always stompable                | Wing posture (open vs half-closed)                          |
| Thorn Pod (`thorn-pod`)           | 24 × 14 | Stationary pod opening on a 4.0s cycle                                        | Closed pod bounces the player; petals never damage    | Only while `open` (2.5–3.3s)    | Petals spread flat and a pale centre appears                |

## Behaviour contract

- Every kind is deterministic from `time`; a recorded replay reproduces the same windows.
- Guarded stomps bounce without damage and never count as a hit or consume a boss charge.
- `jungleStompGuarded` is the single source of truth and is covered by `tests/jungle.test.ts`.
- Collision bodies come from `enemyBounds`; decorative horn, arm and petals may overhang by
  up to 4px, which `tests/enemy-art.test.ts` pins.

## New traversal

### Mud (`Level.muds`)

While grounded inside a mud zone the player keeps 55% of each horizontal step and the jump
impulse is capped at 78% (−191 instead of −245). Airborne movement is untouched, so mud
changes _where you take off_, not how you fly.

- Minimum 60px wide; validation rejects anything narrower.
- Never end a mud flat at a takeoff edge — leave at least 90px of dry run-up or the
  mandatory jump stops being reachable. This cost one route a solver failure and a
  re-author in this milestone.

### Vines (`Level.vines`)

While airborne inside a vine column, fall speed is clamped to 55px/s and holding Jump
climbs at 90px/s; releasing Jump resumes the slow fall.

- Minimum 44 × 40px; validation enforces it.
- The first column sits between two wide ledges over dry stone, so a missed climb costs a
  walk back, not a retry.

## Boss · The Strangler (`strangler`)

Six hits. 6.0-second cycle, anchored at the arena centre:

| Phase            | Window                          | Behaviour                                                | Player response                       |
| ---------------- | ------------------------------- | -------------------------------------------------------- | ------------------------------------- |
| Coil (`warning`) | 0.0–0.8s                        | Fig tightens, bloom closes and dims, body compresses 2px | Hold the perch; the bloom is shut     |
| Lash (`charge`)  | 0.8–2.25s                       | Arm sweeps out; a vine sheet leaves the body at 0.8s     | Jump the sheet                        |
| Bloom (`open`)   | 2.25–4.25s (2.0s) · 1.9s · 1.8s | Petals flat, lamp core exposed at centre                 | Drop from a side perch onto the bloom |
| Root (`recover`) | end of bloom → 6.0s             | Petals half close                                        | Reposition                            |

- Final stage adds a second sheet at 1.6s travelling the other way; each is individually
  jumpable and neither overlaps the open bloom.
- Patrol reach is 8px: a wide lunge slides the crown out from under a bouncing player, which
  is the failure mode The Saltwarden already hit.
- One damaging stomp per cycle; extra stomps bounce harmlessly. Boss damage survives retries.
