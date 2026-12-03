# World 4 · Sunspray Coast

Status: design and milestone record for routes 16–20. Routes unlock in order after The Moldmaster. The world is five routes long, ends with a six-hit guardian, and is authored to be **at least 25% longer than its Candy World counterpart** in horizontal span while adding two new traversal mechanics and five original enemies.

## World identity

Enrique follows the restored signal out of the candy works and onto an open tropical coast at low tide. Sun-bleached coral rock, white sand, turquoise shallows, black basalt, driftwood boardwalks, canvas parasols and a striped lighthouse replace sugar glass and ovens. The signal is trapped in the lamp room of the Saltglass Lighthouse, and the Saltwarden — a hermit guardian wearing the lamp housing as a shell — refuses to release it.

Original artwork and sound only. Backgrounds stay quieter and darker than playable surfaces: coral decks carry a continuous bright top edge, hazards are deep turquoise with dark depth bands, and decorative surf never reads as a safe landing. There is no swimming: falling into surf uses the existing checkpoint retry.

Music is an original marimba-and-ukulele motif over soft brushed percussion. Each route develops the motif; the boss arrangement adds a low shell-drum pulse. Music never carries information required to survive.

## Length targets

Candy World is the comparison baseline. Every route here is longer than 1.25× its Candy counterpart, and each adds a section rather than stretching existing ones.

| Route                    | Candy counterpart | Candy width | Required (+25%) | Authored width | Delta vs candy |
| ------------------------ | ----------------- | ----------- | --------------- | -------------- | -------------- |
| 4-1 Foamstep Beach       | Candy Market      | 2530        | 3163            | 3400           | +34%           |
| 4-2 Driftwood Row        | Cookie Ovens      | 2480        | 3100            | 3380           | +36%           |
| 4-3 Tidepool Terrace     | Syrup Canals      | 2620        | 3275            | 3520           | +34%           |
| 4-4 Saltglass Lighthouse | Spun Sugar Tower  | 2520        | 3150            | 3480           | +38%           |
| 4-5 The Saltwarden       | The Moldmaster    | 2320        | 2900            | 3120           | +34%           |

## Five-level progression

| Level    | Name                 | Visual setting                                 | Main mechanic and teaching sequence                                                                                        | New encounter                                        | Optional exploration                                                      |
| -------- | -------------------- | ---------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------- | ------------------------------------------------------------------------- |
| 16 · 4-1 | Foamstep Beach       | Low-tide shore, coral terraces, first parasols | Fixed coral decks and short surf gaps; the tide-drift plank is taught alone on a wide deck before it is placed over water. | Sand Crab on a broad deck, then one Gull Diver       | Three dune-top stamps; one upper terrace reached with ordinary jumps      |
| 17 · 4-2 | Driftwood Row        | Boardwalk piers, rafts, moored hulls           | Tide drift chains: a drifting plank hands off to a second plank; drift direction is readable from the plank's chevrons.    | Gull Divers on the piers, Shell Spinner on the turn  | Upper parasol line with a stamp and a sail pickup                         |
| 18 · 4-3 | Tidepool Terrace     | Basalt steps between tide pools                | Shore surges push an airborne player sideways; taught in a wide room with a safe floor before a gap.                       | Urchin Warden (guarded stomp) and Jelly Drifter      | Three-stamp detour across the upper pools                                 |
| 19 · 4-4 | Saltglass Lighthouse | Lantern stair, rock arches, lamp room          | Combines drift, surge and sea-spray updrafts in separate rooms that each end on safe ground.                               | Shell Spinner and Gull Diver mixed; no surprise kind | Stamp ledges on the outer stair                                           |
| 20 · 4-5 | The Saltwarden       | Lighthouse lamp court above the surf           | Short approach with a recovery lantern, then a wide arena: jump the foam sheet, stomp the open shell.                      | Boss: The Saltwarden                                 | Three stamps on approach and arena ledges, collected before the final hit |

Each route defines exactly three optional stamps and at least two useful checkpoints on permanent terrain. Stamps never gate progression. A mandatory route must clear with no power-up, no stamp and no retry.

## New traversal mechanics

### Tide drift (conveyor decks)

A platform may carry a signed `drift` value in logical pixels per second. While a player stands on that platform, the deck carries them horizontally at that rate before the normal step, and a solid wall stops the carry instead of pushing through it.

- Positive drift moves right, negative moves left; magnitude is capped at 60 px/s so a player can always run against it.
- The first plank appears on a wide deck with the far side visible and no hazard underneath.
- A drifting plank must never be the only landing above a hazard: pair it with a fixed deck at both ends.
- Visual rule: chevrons on the plank surface plus a subtle surf streak, readable without color.

### Shore surge (horizontal push zones)

A level may define surge zones (`x`, `y`, `w`, `h`, `strength`, `period`). While the player is airborne inside a zone, the surge adds `strength` px/s horizontally, easing in and out on `period`; the push never applies while grounded.

- Strength is capped at 240 px/s; period must be at least 2 seconds.
- Teach a surge in a room with a full-width safe floor and a visible landing on both sides.
- A surge may never be placed directly over a mandatory gap at full strength; combine only after a dry teaching room.
- Visual rule: slanted foam streaks that lengthen with the current push; reduced motion keeps the streaks static but still directional.

## Enemy catalog

- **Sand Crab** (`sand-crab`): a low, wide crab with raised claws. Scuttles sideways in two quick bursts, pauses with claws up, then reverses. Stompable at any phase; side contact damages. Readable by its claw pose, not by color.
- **Gull Diver** (`gull-diver`): a broad white gull. Holds a horizontal glide, then folds its wings and dives vertically through a fixed lane before climbing back. Stompable; the wing fold is the warning. Never patrols across a landing used to teach another mechanic.
- **Urchin Warden** (`urchin-warden`): a stationary urchin that extends and retracts spines on a 3.6-second cycle. Only the retracted window can be stomped; a spined stomp bounces without damage. Side contact always damages. Introduced on a wide deck with room to wait.
- **Jelly Drifter** (`jelly-drifter`): a translucent bell that compresses and expands while drifting on a slow sine. Stompable only while compressed; contact otherwise damages. Its bell pulse is visible in silhouette.
- **Shell Spinner** (`shell-spinner`): a spiral shell that rolls along a deck, spins in place at each turn with its opening exposed, then retracts and rolls back. Stompable only during the spin window.

Guard rules are deterministic and driven by `beachEnemyPhase`, so replays exercise the same windows. Every guardian in a boss route must be defeated to complete it.

## Power-ups

Existing kinds only — `guard`, `spring`, `sail`, `overdrive` — with beach presentations (coconut shield, sand-spring, canvas sail, sun-charge). Persisted power kinds are unchanged.

- `sail` supports the optional high parasol line in Driftwood Row.
- `spring` supports a dune hop to a stamp in Tidepool Terrace.
- `overdrive` makes the first Shell Spinner chain forgiving in Foamstep Beach.
- `guard` is the boss-approach pickup; supply caches keep working through the existing deterministic rules.

## Boss · The Saltwarden

A hermit guardian whose shell is the lighthouse lamp housing: black basalt body, brass claw, striped lens shell with a visible crown opening. It anchors at the arena centre and lunges along the deck instead of charging a full lap.

Six successful crown stomps win. Cycle: 6.4 seconds — 1.2 warning (claws brace, shell tilts), 1.6 lunge (slides to the opposite lane, guarded), 2.2 open (lens crown exposed and stationary), 1.4 recover. A foam sheet leaves the shell at the start of the lunge and travels the arena floor; jump it. Only one damaging stomp counts per opening. Boss damage survives checkpoint retries, matching Worlds 1–3.

1. **Hits 0–1:** one lunge and one foam sheet per cycle with a long warning and a clear safe lane.
2. **Hits 2–3:** the lunge starts 0.2s earlier; the open window is unchanged.
3. **Hits 4–5:** a second foam sheet follows the first after a safe beat; both are jumpable individually and never overlap the open crown.

Defeat folds the shell closed, fades the lens and launches the restored signal; the clear screen waits for the defeat sequence. No mandatory rapid flashing.

## Implementation order and gates

1. **Engine:** `Platform.drift`, `Level.surges`, validation, terrain carry, surge push, five enemy kinds, `saltwarden` boss cycle and foam wave, catalog and audit reporting.
2. **Routes:** author 16–20, register in `src/game/worlds.ts` and the ordered campaign, keep save compatibility (route IDs and stamp IDs are new; existing IDs untouched).
3. **Art and audio:** `beach-art.ts`, `beach-enemy-art.ts`, five local score tracks, one beach palette family per route.
4. **Verification:** validator, zero-retry mandatory replays, all-stamp replays, boss replay, `npm run check`, `npm run build`, production Pages subpath smoke test in phone portrait/landscape and desktop, worker-controlled offline reload.
5. **Docs:** this plan, an enemy catalog with guarded windows, asset provenance, README and roadmap updates, version bump (minor: new campaign content).

## Completion criteria

World 4 ships when all five routes are replayable through the map; every mandatory path clears without optional items; all fifteen stamps are reachable; the Saltwarden's attacks are readable and its six hits are reliable; World 1–3 saves still load; and all gameplay, audio, art and progression work offline. Physical iPhone/iPad playtesting remains the release gate for comfort and frame pacing.

## Section scorecards

Each section must answer the creative workflow questions. The authored geometry is measured by `npm run level -- audit`, and the clear evidence is a zero-retry replay fixture.

### 16 · Foamstep Beach

| Section                  | Learn / decide                                    | Taught on                               | Variation next                                     | Recovery                | Explore                        | Theme                    |
| ------------------------ | ------------------------------------------------- | --------------------------------------- | -------------------------------------------------- | ----------------------- | ------------------------------ | ------------------------ |
| Arrival (0–560)          | Run the sand line and read a crab's claw pose     | Wide coral deck, no hazard              | Crab patrol narrows the safe lane                  | Full-width deck behind  | Dune bump to stamp 1           | Coral rock and foam line |
| Surf line (560–1060)     | Jump three short surf gaps on alternating heights | 48–60 px gaps, visible landings         | Gaps widen to 78 px with a crab between            | Lantern 1 at 720        | Upper rock shelf               | Tide pools between decks |
| Drift walk (1060–1660)   | Tide drift carries you across a wide gap          | Wide deck, then a plank over 96 px surf | Second plank drifts back left with a gull overhead | Fixed deck at both ends | Stamp 2 above the return plank | Chevroned driftwood      |
| Dune climb (1660–2500)   | Climb stepped dunes without losing the line       | 248→132 in five readable steps          | Jelly Drifter crosses the third step               | Lantern 2 at 1960       | Stamp 3 on the top dune        | Wind-shaped sand         |
| Saltwash run (2500–3400) | Combine drift, crab and gull under pressure       | Overdrive sits before the first pairing | Two 70 px gaps with a gull lane                    | Wide deck at 3040       | Side cove with a guard pickup  | Wet sand and spray       |

### 17 · Driftwood Row

| Section                  | Learn / decide                                       | Taught on                               | Variation next                               | Recovery               | Explore                            | Theme                |
| ------------------------ | ---------------------------------------------------- | --------------------------------------- | -------------------------------------------- | ---------------------- | ---------------------------------- | -------------------- |
| Pier head (0–620)        | Board a raft ferry and ride it to the next pier      | Calm water, wide pier, slow ferry       | Ferry period shortens by one second          | Pier deck behind       | Parasol stamp above the pier       | Moored hulls         |
| Plank chain (620–1400)   | Hand off between two drifting planks                 | Two planks with a fixed landing between | Second chain reverses direction              | Fixed mid-deck at 1180 | Sail pickup opens the parasol line | Sagging boardwalk    |
| Gull row (1400–2200)     | Cross a gull lane without stopping the run           | One gull at a time, wide decks          | Two gulls on offset lanes                    | Lantern 2 at 1900      | Stamp on the outer buoy            | Open water and gulls |
| Spinner turn (2200–2760) | Wait for the spinner's opening instead of forcing it | Wide L-turn with room to retreat        | Spinner on a narrower deck with a gap behind | Fixed deck at 2500     | Stamp above the turn               | Spiral shells        |
| Lampward (2760–3380)     | Combine drift and gull with no new rules             | Long deck before the final gap          | Drift carries into a gull lane               | Wide landing at 3200   | Exit-side cove                     | Distant lighthouse   |

### 18 · Tidepool Terrace

| Section                   | Learn / decide                              | Taught on                             | Variation next                           | Recovery                 | Explore              | Theme            |
| ------------------------- | ------------------------------------------- | ------------------------------------- | ---------------------------------------- | ------------------------ | -------------------- | ---------------- |
| Pool shelf (0–700)        | Read an Urchin Warden's spines and wait     | Wide basalt shelf, single urchin      | Second urchin on a shorter shelf         | Full shelf behind        | Spring-powered stamp | Tide pools       |
| Surge room (700–1500)     | Ride or resist a shore surge while airborne | Wide room, safe floor, visible ledges | Surge alternates sides across three hops | Floor is safe throughout | Upper pool stamp     | Foam streaks     |
| Basalt steps (1500–2350)  | Keep footing on narrow steps                | 60 px steps with short gaps           | Steps narrow to 46 px beside a jelly     | Lantern 2 at 2100        | Side pool detour     | Black rock       |
| Pool crossing (2350–3050) | Jelly Drifter timing over water             | Wide deck, one jelly                  | Two jellies with one safe island         | Island deck at 2700      | Stamp on the island  | Deep pools       |
| Terrace gate (3050–3520)  | Combine urchin and surge without a new rule | Long shelf before the final gap       | Urchin beside a mild surge               | Wide deck at 3400        | Exit cove            | Terrace overlook |

### 19 · Saltglass Lighthouse

| Section                   | Learn / decide                                     | Taught on                           | Variation next                    | Recovery             | Explore               | Theme         |
| ------------------------- | -------------------------------------------------- | ----------------------------------- | --------------------------------- | -------------------- | --------------------- | ------------- |
| Lamp stair (0–700)        | Ride a lift to the first lantern landing           | Wide base, slow lift                | Second lift is shorter and offset | Base deck            | Outer stair stamp     | Brass stairs  |
| Spray arch (700–1500)     | Use a sea-spray updraft to cross an arch           | Wide ledge, updraft over safe water | Updraft followed by a drift plank | Ledge at 1300        | Arch-top stamp        | Rock arches   |
| Surge gallery (1500–2250) | Cross a surge gallery while chasing a moving plank | Full-width floor under the gallery  | Surge reverses halfway            | Mid gallery deck     | Gallery stamp         | Salt spray    |
| Spinner stair (2250–2900) | Time a Shell Spinner on a narrow landing           | Wide landing, single spinner        | Second spinner with a gull above  | Landing at 2700      | Cove behind the stair | Lamp glass    |
| Lamp room (2900–3480)     | Reach the beacon with no new mechanic              | Long final deck                     | Drift plank before the door       | Wide landing at 3300 | Beacon-side stamp     | The lamp room |

### 20 · The Saltwarden

| Section                     | Learn / decide                            | Taught on                         | Variation next                    | Recovery                 | Explore                 | Theme              |
| --------------------------- | ----------------------------------------- | --------------------------------- | --------------------------------- | ------------------------ | ----------------------- | ------------------ |
| Court approach (0–900)      | Read a crab and a gull one last time      | Wide court                        | Gull lane above the crab          | Full court behind        | Approach stamps         | Lamp court         |
| Recovery lantern (900–1080) | Reset before the fight                    | Wide deck                         | —                                 | Lantern before the arena | Guard pickup            | Doorway light      |
| Arena (1080–3120)           | Jump the foam sheet, stomp the open shell | Six-hit cycle with a long warning | Lunge timing tightens at hits 2–3 | Arena-side ledges        | Three arena-side stamps | Lamp housing shell |
