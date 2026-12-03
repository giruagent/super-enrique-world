# World 5 · Jade Canopy

Status: design and milestone record for routes 21–25. Routes unlock in order after The Saltwarden. The world is five routes long, ends with a six-hit guardian, and is authored to be **at least 25% longer than its Sunspray Coast counterpart** while adding two new traversal mechanics and five original enemies.

## World identity

The restored signal leads inland, into a temple complex the jungle has swallowed: mossy basalt terraces, black mud flats, buttress roots, hanging lianas, and a buried shrine whose beacon still blinks under the vines. Everything vertical is green, everything horizontal is wet stone, and the light comes through the canopy in shafts.

The Strangler — a stone idol wrapped in a living strangler fig — has grown over the last relay. Cutting the vines is not enough; the crown bloom has to be struck while it is open.

Original artwork and sound only. Backgrounds stay darker and quieter than playable surfaces: playable stone carries a continuous bright top edge, mud and standing water read as hazards by depth and edge, and the canopy shafts never create a false landing line.

Music is an original marimba-and-bamboo motif over hand percussion, one arrangement per route; the boss adds a low slit-drum pulse. Music never carries information required to survive.

## Length targets

Sunspray Coast is the comparison baseline. Every route here is longer than 1.25× its counterpart, and each adds a section rather than stretching existing ones.

| Route              | World 4 counterpart  | World 4 width | Required (+25%) | Authored width | Delta vs World 4 |
| ------------------ | -------------------- | ------------- | --------------- | -------------- | ---------------- |
| 5-1 Rootfall Trail | Foamstep Beach       | 3400          | 4250            | 4450           | +31%             |
| 5-2 Fern Gully     | Driftwood Row        | 3380          | 4225            | 4420           | +31%             |
| 5-3 Thorn Terrace  | Tidepool Terrace     | 3520          | 4400            | 4620           | +31%             |
| 5-4 Sunken Shrine  | Saltglass Lighthouse | 3480          | 4350            | 4560           | +31%             |
| 5-5 The Strangler  | The Saltwarden       | 3120          | 3900            | 4100           | +31%             |

## Five-level progression

| Level    | Name           | Visual setting                  | Main mechanic and teaching                                                       | New encounter                  | Optional exploration               |
| -------- | -------------- | ------------------------------- | -------------------------------------------------------------------------------- | ------------------------------ | ---------------------------------- |
| 21 · 5-1 | Rootfall Trail | Root shelves above a wet gully  | Mud flats drag movement; the first vine column is taught between two safe ledges | Beetle charger on a wide shelf | Three stamps on root shelves       |
| 22 · 5-2 | Fern Gully     | Fern banks and shallow water    | Muds combine with gaps; vines carry the upper line                               | Frog leaper and spore moth     | Upper fern walk with a sail pickup |
| 23 · 5-3 | Thorn Terrace  | Terraced thorn beds             | Thorn pods close lanes; vine lashes sweep platforms                              | Thorn pod and vine lash        | Spring-powered stamp terrace       |
| 24 · 5-4 | Sunken Shrine  | Flooded temple stairs           | Mud, vines and lifts in separate rooms, then combined                            | All five kinds, no new rule    | Shrine ledges and a hidden stamp   |
| 25 · 5-5 | The Strangler  | The idol court under the beacon | Approach with a recovery lantern, then a wide arena                              | Boss: The Strangler            | Three stamps on court ledges       |

Each route defines exactly three optional stamps and at least two checkpoints on permanent terrain. Stamps never gate progression. The mandatory route must clear with no power-up, no stamp and no retry.

## New traversal mechanics

### Mud (`Level.muds`)

Rectangular zones that drag ground movement. While a player is grounded inside a mud zone their horizontal velocity is damped to 55% each step and a jump is capped at 78% of its normal impulse; airborne travel is unaffected.

- Zones are at least 60 px wide and never cover a landing the player is required to reach in one jump.
- The first mud flat is wide, shallow and ends on dry stone with the next landing visible.
- Visual rule: two-tone browns with a wet highlight along the top edge and ripple rings, readable in silhouette as "lower than the deck".

### Vines (`Level.vines`)

Climbable columns. While a player overlaps a vine column and is airborne, fall speed is clamped to 55 px/s and holding Jump climbs at 90 px/s; releasing Jump stops the climb and resumes the slow fall.

- Columns are at least 44 px wide and tall enough to reach the next ledge from the ledge below.
- The first column sits between two wide ledges with dry stone underneath, so a missed climb costs a retry at worst from a safe floor.
- Visual rule: two braided strands with leaf nodes; the column's core is lighter than the canopy behind it.

## Enemy catalog

- **Beetle Charger** (`beetle-charger`): a low, wide beetle with a horn. Winds up with its horn lowered, then scuttles twice as fast for 0.9 s, pauses, and repeats in the other direction. Stompable at any phase; side contact damages.
- **Frog Leaper** (`frog-leaper`): a squat frog that leaps on a 2.8 s cycle, arcing 26 px up and one deck-forward, landing with a visible squat. Stompable in flight and on the ground; contact damages.
- **Vine Lash** (`vine-lash`): a rooted plant whose arm sweeps horizontally across the deck on a 3.4 s cycle. Contact damages; stompable only while the arm is retracted.
- **Spore Moth** (`spore-moth`): a slow drifting flyer that bobs on a sine over a fixed lane. Always stompable; contact damages.
- **Thorn Pod** (`thorn-pod`): a stationary pod that opens its petals on a 4.0 s cycle. Stompable only while open; closed it is a spiked ball that bounces the player off harmlessly.

## Power-ups

Existing kinds only — `guard`, `spring`, `sail`, `overdrive` — with jungle presentations (thorn shield, vine spring, leaf sail, sun charge). Persisted kinds and durations are unchanged.

- `spring` reaches the Thorn Terrace stamp terrace.
- `sail` supports the upper fern walk in Fern Gully.
- `overdrive` makes the first Vine Lash chain forgiving in Rootfall Trail.
- `guard` is the boss-approach pickup.

## Boss · The Strangler

A stone idol torso wrapped in a living fig, with a lamp-bloom crown where the relay sits. Anchored at the arena centre: it coils, sweeps a vine across the floor, returns, and opens the bloom.

Six successful crown stomps win. Cycle: 6.0 s — 0.8 coil, 1.6 lash (vine sweeps the floor), 2.0 open (bloom exposed at centre), 1.6 root. A vine sheet travels the floor at the start of the lash; jump it.

1. **Hits 0–1:** one sweep and one vine sheet per cycle, long coil.
2. **Hits 2–3:** the sweep starts 0.15 s earlier; the open window is unchanged.
3. **Hits 4–5:** a second vine sheet follows 0.8 s later from the other side; both are individually jumpable and never overlap the open bloom.

Patrol reach stays at 8 px so the crown does not slide out from under a bouncing player — the same contract The Saltwarden needed.

## Implementation order and gates

1. **Engine:** `Level.muds`, `Level.vines`, validation bounds, terrain damping and climb, five enemy kinds, `strangler` boss cycle and vine sheets, catalog/audit reporting.
2. **Routes:** author 21–25, register in `worlds.ts` and the ordered campaign, keep save compatibility.
3. **Art and audio:** `jungle-art.ts`, `jungle-enemy-art.ts`, five local score tracks, one jungle palette family per route.
4. **Verification:** validator, zero-retry mandatory replay per route with zero stamps, `npm run check`, `npm run build`, production subpath in desktop and 393×852 touch emulation.
5. **Docs:** this plan, a jungle enemy catalog, asset provenance, README and roadmap, version bump (minor: new campaign content).

## Completion criteria

World 5 ships when all five routes are replayable through the map; every mandatory path clears without optional items; all fifteen stamps are reachable; the Strangler's attacks are readable and its six hits reliable; World 1–4 saves still load; and everything works offline. Physical-device playtesting remains the release gate for comfort and frame pacing.

## Section scorecards

### 21 · Rootfall Trail

| Section                 | Learn / decide                      | Taught on                           | Variation next                      | Recovery           | Explore                   | Theme          |
| ----------------------- | ----------------------------------- | ----------------------------------- | ----------------------------------- | ------------------ | ------------------------- | -------------- |
| Root shelf (0–620)      | Read a beetle's wind-up and jump it | Wide shelf, one beetle              | Two beetles on offset lanes         | Full shelf behind  | Stamp over a root arc     | Wet stone      |
| First mud (620–1320)    | Mud slows the run; jump earlier     | Wide shallow flat, dry exit visible | Flat narrows beside a 60 px gap     | Dry stone mid-flat | Sun stamp on a dry island | Black mud      |
| Vine column (1320–2020) | Hold Jump on a vine to climb        | Two wide ledges, vine between       | Column beside a drop with dry floor | Ledges both ends   | Stamp at the column top   | Lianas         |
| Gully run (2020–3100)   | Combine mud and gaps                | Long flat before the first pairing  | Two mud flats with a vine shortcut  | Lantern mid-gully  | Side cove with a guard    | Buttress roots |
| Trail end (3100–4450)   | No new rule; hold the rhythm        | Wide final shelf                    | Beetle plus a gap                   | Wide landing       | Exit cove                 | Beacon light   |

### 22 · Fern Gully

| Section                 | Learn / decide                          | Taught on                    | Variation next            | Recovery                    | Explore                | Theme         |
| ----------------------- | --------------------------------------- | ---------------------------- | ------------------------- | --------------------------- | ---------------------- | ------------- |
| Fern bank (0–700)       | Read a frog's squat before it leaps     | Wide bank, one frog          | Two frogs out of phase    | Full bank                   | Stamp on a fern shelf  | Ferns         |
| Shallows (700–1500)     | Cross mud with a landing you can see    | Wide flat, one gap           | Two gaps with mud between | Dry island                  | Sail on the upper walk | Shallow water |
| Upper walk (1500–2300)  | Use a vine to reach the high line       | Vine from a safe ledge       | Column mid-gap            | High ledge, low ledge below | Stamp on the walk      | Canopy light  |
| Moth lane (2300–3200)   | Cross a drifting flyer without stopping | One moth, wide deck          | Two moths on offset lanes | Lantern at 3100             | Stamp behind the lane  | Spore drift   |
| Gully mouth (3200–4420) | Combine frog and moth                   | Long deck before the pairing | Frog beside a moth lane   | Wide landing                | Exit cove              | Gully mouth   |

### 23 · Thorn Terrace

| Section                  | Learn / decide                   | Taught on                      | Variation next            | Recovery           | Explore               | Theme            |
| ------------------------ | -------------------------------- | ------------------------------ | ------------------------- | ------------------ | --------------------- | ---------------- |
| Terrace steps (0–800)    | Stomp a thorn pod only when open | Wide terrace, single pod       | Two pods out of phase     | Full terrace       | Spring stamp terrace  | Thorn beds       |
| Lash wall (800–1600)     | Wait out a vine lash             | Wide deck with room to retreat | Lash over a narrower deck | Mid-deck lantern   | Stamp behind the lash | Root walls       |
| Climb (1600–2500)        | Climb vines between terraces     | Two terraces, safe floor       | Column beside a mud flat  | Landings both ends | Stamp at the top      | Hanging vines    |
| Pod corridor (2500–3400) | Pods and lashes together         | Wide corridor                  | Three pods, one lash      | Lantern at 3300    | Side cove             | Thorn corridor   |
| Terrace gate (3400–4620) | Hold the rhythm with no new rule | Wide gate deck                 | Pod beside a gap          | Wide landing       | Exit cove             | Terrace overlook |

### 24 · Sunken Shrine

| Section                 | Learn / decide                    | Taught on               | Variation next                | Recovery          | Explore                | Theme          |
| ----------------------- | --------------------------------- | ----------------------- | ----------------------------- | ----------------- | ---------------------- | -------------- |
| Flooded stair (0–800)   | Mud on stairs changes your jump   | Wide stair, dry landing | Stair narrows                 | Base lantern      | Shrine niche stamp     | Flooded steps  |
| Vine shaft (800–1600)   | Climb a long column               | Wide shaft floor        | Column with a lash at the top | Floor is safe     | Stamp on a shaft ledge | Root shaft     |
| Idol hall (1600–2500)   | Beetles and pods in a closed room | Wide hall               | Two pods, one beetle          | Mid-hall lantern  | Hall stamp             | Broken idol    |
| Descent (2500–3500)     | Drop with control past lashes     | Wide ledges             | Lashes on two levels          | Ledges each level | Hidden stamp           | Sunken archive |
| Beacon door (3500–4560) | No new rule                       | Wide approach           | Mud before the door           | Wide landing      | Exit cove              | Beacon door    |

### 25 · The Strangler

| Section                      | Learn / decide                            | Taught on                      | Variation next                    | Recovery                 | Explore      | Theme        |
| ---------------------------- | ----------------------------------------- | ------------------------------ | --------------------------------- | ------------------------ | ------------ | ------------ |
| Idol court (0–1100)          | Read a beetle and a pod one last time     | Wide court                     | Pod on the upper ledge            | Full court behind        | Court stamps | Idol court   |
| Recovery lantern (1100–1400) | Reset before the fight                    | Wide deck                      | —                                 | Lantern before the arena | Guard pickup | Vine curtain |
| Arena (1400–4100)            | Jump the vine sheet, stomp the open bloom | Six-hit cycle with a long coil | Sweep timing tightens at hits 2–3 | Arena-side ledges        | Arena stamp  | Bloom crown  |
