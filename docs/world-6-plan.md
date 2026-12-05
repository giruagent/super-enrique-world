# World 6 · Frostfall Range

Status: design record for routes 26–30. Routes unlock in order after The Strangler. The world is
five routes long, ends with a six-hit guardian, and is authored to be **at least 25% longer than its
Jade Canopy counterpart** while adding three new traversal mechanics, five original enemies, two
three-hit semi-bosses and one six-hit finale.

## World identity

The relay signal climbs above the cloud line. Past the canopy the jungle gives way to a frozen
range: wind-scoured passes, blue ice shelves, buried pine, a glacier vault hollowed by meltwater,
and a bell tower of clear ice at the summit where the last relay is entombed.

Everything horizontal is wind-packed snow or slick blue ice; everything vertical is black rock
with a snow cap. Light is low and cold, with an aurora band that widens as the routes climb. Snow
streaks travel with the wind and always show its direction before a gust reaches the player.

The Rimewarden — a bell-ice giant with a crown of hanging icicles — has rung the summit bell so
often that the relay froze inside it. The crown opens between tolls; that is the only place to
strike.

Original artwork and sound only. Playable decks carry a continuous bright top edge; every hazard
reads by depth and edge, never by colour alone. Snowfall and aurora stay behind the play plane and
never create a false landing line.

Music is an original glass-bell and low-string motif over a slow hand drum, one arrangement per
route; the boss adds a deep bell toll. Music never carries information required to survive.

## Length targets

Jade Canopy is the comparison baseline (`npm run level -- catalog` verified). Every route is longer
than 1.25× its counterpart, and each adds a section rather than stretching existing ones.

| Route                   | World 5 counterpart | World 5 width | Required (×1.25) | Authored width | Delta vs World 5 |
| ----------------------- | ------------------- | ------------- | ---------------- | -------------- | ---------------- |
| 26 · 6-1 Powder Pass    | Rootfall Trail      | 4450          | 5562.5           | 5720           | +28.5%           |
| 27 · 6-2 Icicle Hollow  | Fern Gully          | 4420          | 5525             | 5680           | +28.5%           |
| 28 · 6-3 Whiteout Basin | Thorn Terrace       | 4620          | 5775             | 5960           | +29.0%           |
| 29 · 6-4 Glacier Vault  | Sunken Shrine       | 4560          | 5700             | 5880           | +28.9%           |
| 30 · 6-5 The Rimewarden | The Strangler       | 4100          | 5125             | 5340           | +30.2%           |

## Five-level progression

| Level    | Name           | Visual setting                       | Main mechanic and teaching                                                       | New encounter                                       | Optional exploration               |
| -------- | -------------- | ------------------------------------ | -------------------------------------------------------------------------------- | --------------------------------------------------- | ---------------------------------- |
| 26 · 6-1 | Powder Pass    | Wind-packed pass above the tree line | Ice carry (fast, longer jumps), powder drag (slow, higher jump), one gust window | Frost hare                                          | Three stamps on snow shelves       |
| 27 · 6-2 | Icicle Hollow  | Blue-ice tiers inside a sinkhole     | Powder step-ups and ice ledges combined; first vertical climb                    | Icicle bat, snow burrower                           | Sail pickup on the upper walk      |
| 28 · 6-3 | Whiteout Basin | Open basin under a blizzard          | Gust timing becomes the decision; ram stampedes on wide plateaus                 | Rime ram, blizzard wisp, Frost Sentinel (semi-boss) | Spring-powered stamp shelf         |
| 29 · 6-4 | Glacier Vault  | Vaulted meltwater rooms in the ice   | All three surfaces in separate rooms, then combined; Glacier Golem (semi-boss)   | All five kinds, no new rule                         | Hidden stamp behind the vault arch |
| 30 · 6-5 | The Rimewarden | Bell tower court on the summit       | Approach with a recovery lantern, then a wide arena                              | Boss: The Rimewarden                                | Three stamps on court ledges       |

Each route defines exactly three optional stamps and at least two recovery lanterns on permanent
terrain. Stamps never gate progression. The mandatory route must clear with no power-up, no stamp
and no retry.

## New traversal mechanics

All three are validated data (`model.ts`), physics in `terrain.ts` **after** `stepPlayer`, and
reported by `scripts/level.ts` (catalog, validate, audit). All are deterministic functions of
input and time, so the replay solver inherits them.

### Ice (`Level.ice`) — carry

Slick decks. While grounded inside an ice zone the player builds a signed `carry` toward 34% of run
speed (40 px/s) at 180 px/s²; input direction reverses it. Airborne, `carry` decays at 260 px/s².
Displacement is `(direction * speed + carry) * dt`, clamped to the route.

- Zones are at least 60 px wide and never cover a landing required in one jump from dry ground.
- Reference jump: dry takeoff crosses ~99 px; a full-carry ice takeoff crosses ~133 px. The
  teaching ice jump is **108 px**, which is impossible from dry deck and comfortable from ice.
- Visual rule: pale blue deck with a bright glazed top edge and long reflection streaks; the deck
  silhouette is flatter than a snow deck.

### Powder (`Level.powders`) — deep snow

Wading zones. While grounded inside a powder zone horizontal step is 70% and a jump impulse is 118%
of normal (higher, not shorter).

- Zones are at least 60 px wide and end on dry deck with the next landing visible.
- Reference jump: powder reaches a **60 px** step-up that a normal jump (48 px) cannot, while its
  flat gap coverage drops to ~82 px.
- Visual rule: soft two-tone white with a blurred, rounded top edge and no reflection; footprint
  dents mark the surface.

### Gust (`Level.gusts`) — blizzard crosswind

Timed wind channels. While airborne inside a gust zone, horizontal displacement gains
`direction * strength` only during the first half of its period (the gust); the second half is a
lull with no push.

- `strength` 20–140 px/s, `period` ≥ 2.6 s, `direction` exactly ±1, zone ≥ 80 px wide.
- Teaching: a single channel over a wide deck, against the run, so the lull is required and the
  push is survivable; the second channel alternates direction.
- Visual rule: slanted snow streaks whose angle matches the push, with a wind vane at the mouth;
  during a lull the streaks thin out. Reduced motion keeps the vane, drops the streaks.

## Enemy catalog

Deterministic phases, original silhouettes, colour only supports shape.

- **Frost hare** (`frost-hare`): long-eared hare with heavy hindquarters and a pale chest. Cycle
  2.9 s — crouch 0.5, double bound 1.4 (two arcs, 22 px and 14 px), retreat 1.0 back to takeoff.
  Stompable in every phase; contact damages.
- **Icicle bat** (`icicle-bat`): a bat with a spiked ice crown hanging from a crevice. Cycle 3.8 s —
  hang 1.2, crack 0.4 (warning), drop 0.7, climb 1.5. Guarded while the crown is spiked (drop);
  stompable while hanging or climbing.
- **Snow burrower** (`snow-burrower`): a mound that becomes a spike column. Cycle 3.6 s — settled
  1.6, rumble 0.5 (warning), erupt 1.0, sink 0.5. Stompable only while settled; guarded while
  erupted.
- **Rime ram** (`rime-ram`): broad-shouldered ram with ice horns. Cycle 4.2 s — paw 0.9, charge 1.6
  across its full patrol, winded 1.7. Guarded while charging; stompable while winded.
- **Blizzard wisp** (`blizzard-wisp`): a swirl with a calm core. Cycle 3.0 s — calm 1.8, flare 1.2.
  Stompable while calm; guarded while flared. Drifts on a sine lane, 14 px lift.

### Semi-bosses

- **Frost Sentinel** (`frost-sentinel`, 3 hits, route 28): tall ice watchman with a lantern chest.
  Cycle 4.4 s — brace 0.7, sweep 1.5 (guarded; one snow sheet travels the floor), open 1.4, recover
  0.8. Patrol reach 8 px so the crown stays under a bouncing player.
- **Glacier Golem** (`glacier-golem`, 3 hits, route 29): boulder body in an ice shell. Cycle 5.0 s —
  brace 0.9, slam 1.9 (guarded; two sheets, 0.8 s apart from opposite sides), open 1.3, recover 0.9.
  Patrol reach 8 px.

## Boss · The Rimewarden

A bell-ice giant with a crown of hanging icicles where the relay is frozen. Anchored at the arena
centre: it tolls, sweeps the floor with a rime sheet, returns, and opens the crown.

Six successful crown stomps win. Cycle 6.6 s — 0.9 toll (warning), 1.8 sweep (guarded, one floor
sheet leaves at 1.4), open, then recover.

| Hits | Sweep start | Open window | Floor sheets                  |
| ---- | ----------- | ----------- | ----------------------------- |
| 0–1  | 0.9         | 2.2 s       | one, away from the boss       |
| 2–3  | 0.78        | 2.0 s       | one, away from the boss       |
| 4–5  | 0.78        | 1.7 s       | two, 0.8 s apart, alternating |

The patrol reach stays at 8 px and the open window never drops below 1.7 s. Boss contact and sheet
contact are separate collision surfaces.

## Power-ups

Existing kinds only — `guard`, `spring`, `sail`, `overdrive` — with snow presentations (rime shield,
powder spring, frost sail, hearth charge). Persisted kinds and durations are unchanged.

- `spring` reaches the Whiteout Basin stamp shelf.
- `sail` supports the upper Icicle Hollow walk.
- `overdrive` makes the first ram stampede in Whiteout Basin forgiving.
- `guard` is the boss-approach pickup.

## Implementation order and gates

1. **Engine:** `Level.ice`, `Level.powders`, `Level.gusts`, `MotionState.carry`, validation bounds,
   terrain physics, five enemy kinds, two semi-bosses and the `rimewarden` cycle, catalog/audit
   reporting, guarded-window wiring in `run.ts`.
2. **Routes:** author 26–30 as literal modules, register in `worlds.ts` and the ordered campaign,
   keep save compatibility.
3. **Art and audio:** `snow-art.ts`, `snow-enemy-art.ts`, five local score tracks, one cold palette
   family per route, renderer dispatch in `app.ts`.
4. **Verification:** validator clean, zero-retry mandatory replay per route with zero stamps,
   `npm run check`, `npm run build`, production subpath in desktop and 393×852 touch emulation.
5. **Docs:** this plan, a snow enemy catalog, asset provenance, README and roadmap, version bump
   (minor: new campaign content).

## Completion criteria

World 6 ships when all five routes are replayable through the map; every mandatory path clears
without optional items; all fifteen stamps are reachable; the Rimewarden's attack is readable and
its six hits reliable; World 1–5 saves still load; and everything works offline. Physical-device
playtesting remains the release gate for comfort and frame pacing.

## Section scorecards

### 26 · Powder Pass (5720)

| Section                | Learn / decide                        | Taught on                     | Variation next                 | Recovery            | Explore                 | Theme        |
| ---------------------- | ------------------------------------- | ----------------------------- | ------------------------------ | ------------------- | ----------------------- | ------------ |
| Pass mouth (0–760)     | Read a hare's crouch before it bounds | Wide packed deck, one hare    | Two hares out of phase         | Full deck behind    | Stamp on a snow shelf   | Packed snow  |
| Powder flat (760–1640) | Powder slows you but jumps higher     | Wide flat, dry exit visible   | Powder under a 60 px shelf     | Dry island mid-flat | Stamp on the high shelf | Deep powder  |
| First ice (1640–2540)  | Ice carry crosses a wider gap         | Wide ice pond, 108 px gap     | Two ice gaps, one with a hare  | Dry deck between    | Stamp over the ice arc  | Blue ice     |
| Ram shelf (2540–3560)  | Wait out a ram charge, then stomp     | Wide shelf, one ram           | Ram beside an ice strip        | Lantern mid-shelf   | Stamp behind the charge | Wind-scoured |
| Gust mouth (3560–4700) | Jump only during the lull             | One channel, wide decks, vane | Channel reversed, two hops     | Wide deck each side | Stamp above the vane    | Blizzard     |
| Summit run (4700–5720) | Hold the rhythm with no new rule      | Wide final deck               | Hare plus powder plus one gust | Wide landing        | Exit cove               | Summit light |

### 27 · Icicle Hollow (5680)

| Section                      | Learn / decide                        | Taught on                    | Variation next              | Recovery          | Explore                | Theme        |
| ---------------------------- | ------------------------------------- | ---------------------------- | --------------------------- | ----------------- | ---------------------- | ------------ |
| Hollow lip (0–740)           | Read a bat's crack before it drops    | Wide lip, one bat            | Two bats out of phase       | Full lip          | Stamp on the lip       | Crevice      |
| Powder shelf (740–1580)      | Powder jump reaches a taller shelf    | Wide flat, 60 px shelf       | Two shelves, one narrow     | Shelf and floor   | Sail on the upper walk | Powder shelf |
| Ice ledges (1580–2480)       | Carry between ledges without stopping | Wide ledge, one gap          | Three ledges, two gaps      | Ledges each level | Stamp mid-climb        | Blue ledges  |
| Burrower gallery (2480–3520) | Wait for the mound to settle          | Wide gallery, one burrower   | Burrower under a bat lane   | Lantern at 3400   | Stamp behind gallery   | Frozen floor |
| Upper walk (3520–4620)       | Gust lull plus a wisp lane            | One channel, one wisp        | Reversed channel, two wisps | Wide ledge        | Stamp on the walk      | Walk         |
| Hollow mouth (4620–5680)     | Combine bat, burrower and ice         | Long deck before the pairing | Bat over a 108 px ice gap   | Wide landing      | Exit cove              | Mouth        |

### 28 · Whiteout Basin (5960)

| Section                     | Learn / decide                         | Taught on                | Variation next                    | Recovery             | Explore                | Theme       |
| --------------------------- | -------------------------------------- | ------------------------ | --------------------------------- | -------------------- | ---------------------- | ----------- |
| Basin rim (0–820)           | Read a wisp's flare                    | Wide rim, one wisp       | Two wisps on offset lanes         | Full rim             | Stamp on the rim       | Basin rim   |
| Gust corridor (820–1700)    | Cross two gust channels on the lull    | Wide deck, one channel   | Two channels, opposite directions | Dry deck between     | Stamp over the vane    | Whiteout    |
| Ram plateau (1700–2700)     | Stomp a ram only after its charge      | Wide plateau, one ram    | Ram with a wisp overhead          | Lantern at 2600      | Spring stamp shelf     | Plateau     |
| Powder climb (2700–3800)    | Powder step-ups under a gust           | Wide flat, one shelf     | Two shelves, one channel          | Shelf and floor      | Stamp on the top shelf | Drift climb |
| Sentinel court (3800–4860)  | Jump the sweep, stomp the open lantern | Wide court, one guardian | Sweep timing tightens on hit two  | Lantern before court | Court ledge stamp      | Sentinel    |
| Summit approach (4860–5960) | No new rule; hold the rhythm           | Wide approach            | Ram beside a channel              | Wide landing         | Exit cove              | Approach    |

### 29 · Glacier Vault (5880)

| Section                    | Learn / decide                | Taught on               | Variation next                 | Recovery            | Explore                  | Theme       |
| -------------------------- | ----------------------------- | ----------------------- | ------------------------------ | ------------------- | ------------------------ | ----------- |
| Vault door (0–760)         | Read a burrower's rumble      | Wide sill, one burrower | Two burrowers out of phase     | Full sill           | Stamp on the sill        | Ice door    |
| First vault (760–1720)     | Ice carry in a closed room    | Wide floor, one gap     | Two gaps with a bat            | Floor island        | Stamp above the arch     | Blue vault  |
| Gust vents (1720–2760)     | Gust plus ram in a draft room | Wide floor, one channel | Two channels, one ram          | Lantern at 2600     | Hidden stamp             | Draft vents |
| Golem hall (2760–3860)     | Two sheets in one cycle       | Wide hall, one guardian | Sheet pairs tighten on hit two | Lantern before hall | Hall stamp               | Golem       |
| Powder descent (3860–4900) | Drop with control past wisps  | Wide ledges             | Wisps on two levels            | Ledges each level   | Stamp on the lower ledge | Descent     |
| Vault arch (4900–5880)     | No new rule                   | Wide approach           | Burrower before the arch       | Wide landing        | Exit cove                | Arch        |

### 30 · The Rimewarden (5340)

| Section                      | Learn / decide                            | Taught on                      | Variation next             | Recovery             | Explore      | Theme       |
| ---------------------------- | ----------------------------------------- | ------------------------------ | -------------------------- | -------------------- | ------------ | ----------- |
| Bell court (0–1200)          | Read a hare and a ram one last time       | Wide court                     | Ram on the upper ledge     | Full court behind    | Court stamps | Court       |
| Recovery lantern (1200–1560) | Reset before the fight                    | Wide deck                      | —                          | Lantern before arena | Guard pickup | Ice curtain |
| Arena approach (1560–2100)   | Climb to the stamp ledges                 | Wide deck, two ledges          | Ledge above the sweep line | Ledges both ends     | Third stamp  | Approach    |
| Arena (2100–5340)            | Jump the rime sheet, stomp the open crown | Six-hit cycle with a long toll | Sheets pair at hits 4–5    | Arena-side ledges    | Arena stamp  | Bell crown  |
