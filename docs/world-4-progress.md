# Sunspray Coast progress · World 4

Status: routes 16–20 implemented, validated, and replayed. Milestone record for
[the World 4 plan](world-4-plan.md). App version 0.20.0.

## Implemented

| Route                | Width | Sections | Enemies                                             | Stamps | Lanterns | Mandatory replay                              |
| -------------------- | ----- | -------- | --------------------------------------------------- | ------ | -------- | --------------------------------------------- |
| Foamstep Beach       | 3400  | 5        | sand crab, gull diver, shell spinner, jelly drifter | 3      | 3        | 1760 frames, 0 retries, 0 stamps, 0 power-ups |
| Driftwood Row        | 3380  | 5        | sand crab, gull diver, shell spinner                | 3      | 3        | 1704 frames, 0 retries, 0 stamps              |
| Tidepool Terrace     | 3520  | 5        | urchin warden, jelly drifter                        | 3      | 3        | 1630 frames, 0 retries, 0 stamps              |
| Saltglass Lighthouse | 3480  | 5        | shell spinner, gull diver                           | 3      | 4        | 1959 frames, 0 retries, 0 stamps              |
| The Saltwarden       | 3120  | 3        | sand crab, gull diver, Saltwarden                   | 3      | 2        | 3310 frames, 0 retries, 6 hits                |

Every route is at least 1.25× the width of its Candy World counterpart; the
smallest margin is +34%. Replays are `tests/fixtures/<route>-main.json` and are
executed by `tests/levels.test.ts` and `tests/beach.test.ts`.

## New engine contract

- `Platform.drift` — signed carry in px/s while standing, capped at ±60, blocked
  by solid walls, applied before the player step in `terrain.ts`.
- `Level.surges` — `{x, y, w, h, strength, period}` eased horizontal push that
  only applies while airborne; strength capped at ±240, period ≥ 2s.
- `beachEnemyPhase`, `beachEnemyMotion`, `beachStompGuarded` — deterministic
  posture/state for the five new kinds.
- `saltwardenPhase`-equivalent cycle in `bossPhase`, plus `saltwardenMotion`
  (anchor → lunge → hold → return → open at centre) and `saltwardenWaves`
  (one sheet per cycle, a second in stage three).

## Verification evidence

- `npm run level -- validate` — no errors on all five routes.
- `npm run level -- replay <route> tests/fixtures/<route>-main.json` — all five
  report `cleared: true`, `retries: 0`, `stamps: []`.
- `npm run level -- audit <route>` — records platform counts, landing
  elevations, drift decks, surge zones, enemy kinds, stamps, and lanterns.
- `npm test` — 177 tests pass, including eight new Sunspray Coast rule tests and
  the five replay clears.
- `npm run typecheck`, `npm run lint`, `npm run format:check` — clean.
- Production build inspected in Chromium at the `/super-enrique-world/` subpath:
  the campaign map lists four worlds and twenty routes, and each Sunspray Coast
  route boots with the coral decks, surf hazard, and coastal backdrop.

## Deliberate design decisions and open gates

- **The Saltwarden keeps its distance.** Its patrol reach is 8px, not the 150px
  first authored. With a 150px lunge the crowned shell slides out from under a
  bouncing player, who then falls into the foam sheet; the fight became
  frame-precise rather than readable. The lunge is now a brace-and-shove that
  reads in silhouette, with the travelling foam sheet as the real threat.
- **Stamps sit off the mandatory arc.** Anything within 19px of a jump the route
  already requires is collected automatically. The three stamps per route were
  placed on optional shelves or a second, deliberate jump; the mandatory replays
  therefore bank zero stamps, matching Worlds 1–3.
- Still pending: physical iPhone/iPad playtesting (comfort, frame pacing, audio
  fatigue), an all-stamp replay fixture per route, and a `test:pwa` offline pass
  on WebKit. Emulation evidence is supporting evidence only.
