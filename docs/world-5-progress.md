# Jade Canopy progress · World 5

Status: routes 21–25 implemented, validated, and replayed. Milestone record for
[the World 5 plan](world-5-plan.md). App version 0.21.0.

## Implemented

| Route          | Width | Sections | Enemies                  | Mud | Vines | Stamps | Lanterns | Mandatory replay                         |
| -------------- | ----- | -------- | ------------------------ | --- | ----- | ------ | -------- | ---------------------------------------- |
| Rootfall Trail | 4450  | 5        | beetle, frog, spore moth | 2   | 1     | 3      | 3        | 2346 frames, 0 retries, 0 stamps         |
| Fern Gully     | 4420  | 5        | frog, spore moth         | 1   | 1     | 3      | 3        | 2296 frames, 0 retries, 0 stamps         |
| Thorn Terrace  | 4620  | 5        | thorn pod, vine lash     | 0   | 1     | 3      | 2        | 2280 frames, 0 retries, 0 stamps         |
| Sunken Shrine  | 4560  | 5        | pod, beetle, lash        | 4   | 1     | 3      | 2        | 2382 frames, 0 retries, 0 stamps         |
| The Strangler  | 4100  | 3        | beetle, pod, Strangler   | 0   | 0     | 3      | 2        | 3022 frames, 0 retries, 0 stamps, 6 hits |

Every route is at least 1.25× the width of its Sunspray Coast counterpart; the margin is
+31% on all five. Replays are `tests/fixtures/<route>-main.json`.

## New engine contract

- `Level.muds` — ground drag: 55% of each step while standing inside, jump impulse capped at
  78%. Validated at ≥ 60px wide.
- `Level.vines` — fall clamped to 55px/s inside the column, held Jump climbs at 90px/s.
  Validated at ≥ 44 × 40px.
- `jungleEnemyPhase` / `jungleEnemyMotion` / `jungleStompGuarded` — deterministic phases for
  the five new kinds.
- `stranglerMotion` / `stranglerWaves` and a `strangler` branch in `bossPhase`: 6.0s cycle,
  open window 2.0/1.9/1.8s, one vine sheet per cycle and a second in the final stage.

## Verification evidence

- `npm run level -- validate` — clean on all five routes.
- `npm run level -- replay <route> tests/fixtures/<route>-main.json` — all five report
  `cleared: true`, `retries: 0`, `stamps: []`, with enemies active and the boss defeated.
- `npm run level -- audit` — reports mud zones and vine columns alongside platforms,
  elevations, drift decks and surge zones.
- `npm test` — 191 tests pass, including eight new Jade Canopy rule tests.
- `npm run typecheck`, `npm run lint`, `npm run format:check` — clean.

## Design corrections made during the milestone

- **Mud at a takeoff edge breaks the route.** Sunken Shrine was initially unsolvable: mud
  ran to the lip of a 60px gap, the shortened jump could not clear it, and the solver emptied
  its frontier at that ledge. Mud now always leaves ≥ 90px of dry run-up.
- **A 40px drop with a 60px gap is a trap.** The idol-hall entry dropped 40px across 60px;
  running off the edge put the player under the landing. Widened the landing to 40px and
  raised the hall 20px so the hop reads.
- **Stamps on a jump arc get banked automatically.** Sunken Shrine's descent stamp sat 17px
  from the apex of a required jump; moving it 30px higher keeps the mandatory replay at
  zero stamps while a deliberate second jump still collects it.
- **Boss displacement stays at 8px.** Same lesson as The Saltwarden: a wide patrol reach
  slides the crown out from under a bouncing player, and the fight stops being readable.

## Open gates

- All-stamp replay fixture per route.
- Physical iPhone/iPad playtesting (touch comfort, frame pacing, audio fatigue).
- `npm run test:pwa` offline pass on WebKit for the new routes.
