# Level creator

Start with the repository [agent instructions](../AGENTS.md), [game design](game-design.md), [architecture](architecture.md), and [asset provenance](asset-provenance.md). This workflow uses Node 24 and needs no credentials or services.

For new characters, enemies, guardians, and power-ups, follow the canonical [Field guide authoring checklist](field-guide.md) for catalog data, story, art and preview, unlock mapping, provenance, and tests.

## Plan, generate, and verify

Use the [creative level workflow](level-quality-workflow.md) to define distinct encounters, platform decisions, themed enemies and purposeful power-ups before writing coordinates. Its scorecard and playtest record complement the validator; automated clears alone do not establish level quality.

1. Sketch the intended route as ordered sections. For each section, name its teaching moment, safe landing, optional reward, and recovery point. Introduce a new mechanic on forgiving ground before combining it with a gap or an enemy. Use [Dye Steps](../src/game/levels/dye-steps.ts) as a teaching example and [Ember Terminal](../src/game/levels/ember-terminal.ts) as a guardian example.
2. Run `npm run level -- catalog` for supported kinds and the current campaign. Run `npm run level -- audit <route-id-or-json>` for composition evidence: platform elevations, longest fixed deck, and enemy/power-up variety. These metrics support the creative worksheet; they do not score fun. Run `npm run level -- new lantern-harbor /tmp/lantern-harbor.json` for an editable draft. The generator copies proven starter geometry and assigns new save IDs. Replace the draft geometry, text, and encounter placements with your authored design.
3. Run `npm run level -- validate /tmp/lantern-harbor.json`. The command checks runtime rules and ID conflicts, then emits terrain, gaps, and guardians for review.
4. Author a JSON array of input segments such as `[{"frames":30,"right":true},{"frames":24,"right":true,"jump":true}]`. Unspecified buttons default to released. Run `npm run level -- replay /tmp/lantern-harbor.json /tmp/inputs.json`. A successful run must reach the actual clear event. The tool reports retries, stamps, and defeated enemies. See the [Ember replay](../tests/fixtures/ember-terminal-replay.json) for a full working example. Keep a replay for the main route and check optional branches separately.
5. Add a typed module under [levels](../src/game/levels), register it in [the ordered campaign](../src/game/levels/index.ts), and rerun validation using its route ID. The map reads that order automatically. Add the replay to the campaign regression suite and check the built game in a narrow touch viewport and offline.

All additions must meet the [game quality standards](quality-standards.md). The world catalog in src/game/worlds.ts defines exactly five slots per world; register only verified playable routes in LEVELS.

## Candy Market and gummy platforms

Candy Market is the first route of Candy World and unlocks after The Tidekeeper; Cookie Ovens, Syrup Canals, Spun Sugar Tower, and The Moldmaster follow in order. All five routes are published. Use `npm run level -- validate <route-id>` to inspect terrain and gaps, then run the main and all-stamp replays in `tests/fixtures/` with `npm run level -- replay <route-id> <replay.json>`.

Cookie Ovens keeps gummy rebounds but raises the route into an oven gallery. Follow a launch with exactly one readable decision, and keep optional cooling racks at jump-step heights that still leave a floor recovery. Syrup Canals turns the quay edge into the decision: wait for a caramel puddle or an eel dive, read the taffy ribbon's tense pose, and keep every lantern on permanent ground. Spun Sugar Tower uses the remaining five catalog enemies and two gummy balconies. The high routes carry stamp and power rewards; verify a low clear without either. The Moldmaster is a six-hit guardian finale with an alternating floor spill, a safe arena perch, and `completion: "guardians"`.

The [candy enemy catalog](candy-enemy-catalog.md) documents the twelve ordinary Candy kinds, their guarded windows, patrol reaches, and intended placement order. Grounded kinds need a deck covering their full `enemyPatrolReach`; flyers need open space. New kinds are validated by `npm run level -- validate` like any other enemy.

A platform's optional positive `rebound` sets its fixed upward launch speed when Enrique lands on it from above. The gummy keeps horizontal control and does not react to holding or releasing Jump during ascent. Introduce the first pad on safe ground, then ask for a deliberate move to another pad or a visible landing. Test a clear without stamps or power-ups, and verify that holding one direction alone cannot clear a route built around jumps.

## Authoring rules

- Coordinates are logical pixels, with positive Y downward. The world floor is Y=270 and the retry threshold is Y=300. Physics steps at 60 Hz. Player dimensions and movement values come from the catalog.
- `solid: true` gives a platform blocking sides. A platform without that flag can be crossed from below. Keep safe space around the spawn and lanterns. Place each lantern on a deck and mark actual gaps in `hazards`.
- Give a route exactly three optional stamps and unique, route-prefixed IDs. Ship at least two useful lanterns. Preserve every previously published route and stamp ID. Unlocks follow campaign order.
- Each ground enemy needs a deck for its full patrol envelope. Skitters change direction quickly, hoppers bob above the deck, and drones dip in the air. Furnace and Sentinel take three stomps. Furnace and Sentinel have open crowns. The Colossus is guarded outside its open phase. Every guardian in a route must be defeated to unlock the goal. With `completion: "guardians"`, the final defeat completes the stage, so place optional rewards before that fight. Place the recovery lantern before the guardian sequence.
- A silk sail slows descent while Jump is held for up to seven seconds. Overdrive blocks enemy contact damage for five seconds. Keep the mandatory route traversable without collecting a power-up. Falls still trigger a retry.
- Check landings at phone scale. Make the silhouette and shape of pickups, enemies, doors, and surfaces readable without color or sound alone.

## Adding a mechanic or asset

Trace enemy and pickup kinds through [encounters.ts](../src/game/encounters.ts), rules through [run.ts](../src/game/run.ts), and drawing through [workshop-art.ts](../src/game/workshop-art.ts). Add matching validation and a replay or targeted regression. Surface gameplay events through the existing HUD and status region in [app.ts](../src/game/app.ts). Keep art and audio original, record their provenance, and package any new files on the same origin so the production build can cache them offline.

Storm Crown adds the `colossus` enemy. Use a broad deck with at least 38 logical pixels plus the patrol range clear on either side of its center. Its six-hit encounter has warning, charge, a 1.2-second open phase, and recovery. Guardian hit totals survive retry during a run. Use [the Storm Crown replay](../tests/fixtures/storm-crown-replay.json) to verify the complete encounter.

## Glasswater ferries and enemies

Optional ferries define x/y/w/h plus positive travel and a period of at least two seconds. They are one-way horizontal platforms with eased endpoint rests. Vertical lifts use x/y/w/h, positive `travelY`, and a period of at least two seconds; reserve the full vertical envelope and enough headroom for the rider. Keep checkpoints and enemy patrols on permanent terrain. The terrain adapter carries grounded riders without changing jump input.

Updrafts use x/y/w/h and positive `strength`. They push only airborne players upward; holding Jump still uses the existing sail rule. Place a forgiving landing on each side of a vent, and make its direction visible without requiring color or sound. Validate every new route and replay a mandatory no-power path before adding the ID to the ordered campaign. Use Lantern Landing for ferry patterns, Turning Gardens for lifts, and Rainbell Canopy for updrafts.

The level catalog reports the route's mechanic and enemy kinds. Use it before authoring so new mechanics are introduced alone before a later route combines them. The Tidekeeper is the boss reference: a warning, a moving charge and floor wave, a long open-crown window, six hits total, and one valid hit per cycle. Give the wave room to be jumped; boss contact and wave contact are separate collision surfaces.

All living guardians can trigger fixed-step supply caches while Enrique is within 340 logical pixels. Their side and type are seeded from route ID, guardian kind, and drop index, preserving deterministic replays without requiring authored level data. Cache placement uses the nearest deck at the guardian's floor height. Pulse ammunition targets a nearby guardian only during its damageable phase and shares the one-hit-per-cycle guard with stomps. Test changes with the focused simulation suite and recorded campaign replays.
