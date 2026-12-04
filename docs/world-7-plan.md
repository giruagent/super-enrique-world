# World 7 · Ember Caldera

Design record for routes 31–35. Five routes, each **at least 25% longer than its Frostfall Range
counterpart**, three new traversal mechanics, five original enemies, two three-hit semi-bosses and a
six-hit finale. Routes unlock in order after The Rimewarden.

## World identity

The relay signal falls off the summit into a caldera that never cooled. The snow gives way to black
basalt, ember wind and a foundry still running on its own heat: cinder slopes, basalt colonnades, a
field of fumaroles and geysers, a slag works of belts and crucibles, and at the bottom a forge court
where the Emberwright is hammering the relay into an anvil.

Materials: black basalt decks with a thin glowing seam, rusted iron walkways, ash drifts, molten
channels and steam. Light comes from below — every lava surface is the brightest thing on screen —
so the play plane must stay darker than the hazard. Every hazard reads by depth and glow, never by
colour alone; the safe deck always carries a continuous bright top edge.

Music is an original low-brass and anvil motif over a slow ember drum, one arrangement per route,
with a heavier percussion layer for the boss. Sound never carries information required to survive.

## Length targets

Frostfall Range is the comparison baseline (`npm run level -- catalog` verified).

| Route                     | World 6 counterpart | World 6 width | Required (×1.25) | Authored | Delta   |
| ------------------------- | ------------------- | ------------- | ---------------- | -------- | ------- |
| 31 · 7-1 Cinder Slope     | Powder Pass         | 5720          | 7150             | 7300     | +27.6 % |
| 32 · 7-2 Basalt Galleries | Icicle Hollow       | 5680          | 7100             | 7250     | +27.6 % |
| 33 · 7-3 Fumarole Flats   | Whiteout Basin      | 5960          | 7450             | 7600     | +27.5 % |
| 34 · 7-4 Slagworks        | Glacier Vault       | 5880          | 7350             | 7500     | +27.6 % |
| 35 · 7-5 The Emberwright  | The Rimewarden      | 5340          | 6675             | 6820     | +27.7 % |

Every route adds a section rather than stretching its counterpart.

## Five-level progression

| Level    | Name             | Setting                               | Mechanics taught or combined                                                | New encounter                            |
| -------- | ---------------- | ------------------------------------- | --------------------------------------------------------------------------- | ---------------------------------------- |
| 31 · 7-1 | Cinder Slope     | Ash slope above the caldera floor     | Lava swell (timing), first belt, ember slugs                                | Ember slug                               |
| 32 · 7-2 | Basalt Galleries | Columned lava tubes, iron walkways    | Belts as transport, lava channels between columns                           | Cinder bat, magma crab                   |
| 33 · 7-3 | Fumarole Flats   | Geyser field under an ash sky         | Geyser vents (timed launches) over lava fields                              | Ash wisp, obsidian hound, Forge Sentinel |
| 34 · 7-4 | Slagworks        | Foundry floor: belts, crucibles, slag | All three mechanics in separate halls, then combined                        | Slag Golem                               |
| 35 · 7-5 | The Emberwright  | Forge court around the anvil          | Approach with a recovery lantern, then a six-hit fight that raises the lava | The Emberwright                          |

Each route carries exactly three optional stamps and at least two recovery lanterns on permanent
terrain. The mandatory route clears with no power-up, no stamp and no retry.

## New traversal mechanics

All three are validated data (`model.ts`), simulated in `terrain.ts`/`run.ts` after `stepPlayer`,
and reported by `scripts/level.ts`. All are deterministic functions of input and time so replays
stay exact.

### Lava swell (`Level.lavas`) — timed hazard

`{ x, y, w, h, rise, period }`. The surface sits at `y + h` (low) and rises by `rise` at mid-period:

```
surface = y + h - rise * (1 - cos(2π * ((time % period) / period))) / 2
```

Touching the surface with the player's feet (`bottom > surface`) retries the run. It is a hazard,
not a platform: it never supports the player and never hides a landing.

- Bounds: `w ≥ 120`, `h ≥ 30`, `rise` 20–80, `period ≥ 4` s, inside the route.
- Teaching rule: first field has a wide safe shelf above it and a visible low/high band.
- Visual rule: bright orange surface with a white-hot lip and slow bubbles; the rise is legible from
  the wet line left on the walls.

### Belt (`Level.belts`) — moving floor

`{ x, y, w, h, direction, speed }`. While grounded inside, the player's step is shifted by
`direction * speed * dt` (30–90 px/s).

- Bounds: `w ≥ 80`, `h > 0`, `direction` exactly ±1, `speed` 30–90, inside the route.
- Teaching: a belt on a wide floor, with the far edge visible and a fixed deck beside it.
- Visual rule: dark iron plates with chevrons pointing along `direction`, and the chevrons scroll.

### Geyser vent (`Level.geysers`) — timed launch

`{ x, y, w, h, period, strength }`. While grounded inside and inside the eruption half of the cycle
(`time % period < period / 2`), the player is launched with `vy = -strength` (>= 300) and keeps the
stock jump arc afterwards.

- Bounds: `w ≥ 60`, `h ≥ 40`, `period` 3–6 s, `strength` 300–380, inside the route.
- Teaching: one vent in a safe basin with a visible column while erupting and a calm basin while not.
- Visual rule: a stone throat with a white steam column and a ring of wet stone; ash particles rise.

## Enemy catalog

Deterministic phases, original silhouettes, colour only supports shape.

- **Ember slug** (`ember-slug`): low segmented body with two glowing spots. Cycle 3.4 s — glide 2.4,
  pulse 1.0. Always stompable; slow patrol; contact damages.
- **Cinder bat** (`cinder-bat`): bat with a cracked coal body. Cycle 3.6 s — hang 1.0, crack 0.4,
  swoop 1.2, climb 1.0. Guarded while swooping (wings folded into a blade); stompable hanging or
  climbing.
- **Magma crab** (`magma-crab`): wide shell with a glowing seam. Cycle 3.8 s — closed 2.0, vent 0.8,
  open 1.0. Guarded while closed; stompable only while the shell vents open.
- **Ash wisp** (`ash-wisp`): a drifting cone of ash with a hot core. Cycle 2.8 s — calm 1.6, flare
  1.2. Stompable while calm; guarded while flared; drifts on a sine lane.
- **Obsidian hound** (`obsidian-hound`): angular hound, glassy shoulders. Cycle 4.6 s — crouch 0.8,
  leap 1.8 (single high arc), land 1.2, recover 0.8. Stompable in every phase; contact damages.

### Semi-bosses

- **Forge Sentinel** (`forge-sentinel`, 3 hits, route 33): iron watchman with a hammer. Cycle 4.6 s —
  wind 0.8, slam 1.6 (guarded, two floor shockwaves 0.6 s apart), open 1.4, recover 0.8. Reach 8 px.
- **Slag Golem** (`slag-golem`, 3 hits, route 34): slag body in an iron cage. Cycle 5.2 s — brace
  0.9, pour 2.0 (guarded, one shockwave and a lava splash), open 1.4, recover 0.9. Reach 8 px.

## Boss · The Emberwright

A forge giant wearing an anvil crown, hammering the relay flat. Anchored at the arena centre: it
winds up, slams the floor (shockwave), returns, and opens the crown between strikes.

Six crown stomps win. Cycle 6.8 s — 1.0 wind, 1.8 slam (guarded, one shockwave leaves at 1.5 and a
second at 2.4 from the third hit), open, recover.

| Hits | Open window | Shockwaves | Lava                                 |
| ---- | ----------- | ---------- | ------------------------------------ |
| 0–1  | 2.2 s       | one        | arena floor dry                      |
| 2–3  | 2.0 s       | one        | one swell band at the arena edges    |
| 4–5  | 1.8 s       | two        | arena swell rises 30 px on each slam |

The crown stays inside the stock jump envelope (body 44 px tall) and reach stays at 8 px. The arena
gives two flanking perches so the crown is reachable even while the floor is hot.

## Power-ups

Existing kinds only — `guard`, `spring`, `sail`, `overdrive` — with forge presentations (slag shield,
ember spring, heat sail, forge charge). Durations and persistence unchanged.

- `spring` reaches the Fumarole Flats stamp shelf.
- `sail` supports the Basalt Galleries descent over the lava channel.
- `overdrive` makes the first hound pack in Fumarole Flats forgiving.
- `guard` is the boss-approach pickup.

## Implementation order and gates

1. **Engine:** `Level.lavas`, `Level.belts`, `Level.geysers`; lava death in `stepRun`; five enemy
   kinds; two semi-bosses; the `emberwright` cycle and shockwaves; catalog/validate/audit reporting;
   guarded-window wiring.
2. **Routes:** author 31–35 as literal modules, register in order, keep saves compatible.
3. **Art and audio:** `ember-art.ts`, `ember-enemy-art.ts`, five score tracks, per-route palettes,
   renderer dispatch, menu palette.
4. **Verification:** validator clean, zero-retry mandatory replay per route with zero stamps,
   `npm run check`, `npm run build`, production subpath walk in desktop and 393×852.
5. **Docs:** this plan, a progress record, an enemy catalog, provenance, README, roadmap, version.

## Completion criteria

World 7 ships when all five routes are replayable through the map, every mandatory path clears with
no optional items, all fifteen stamps are reachable, the Emberwright's six hits are readable and
reliable, older saves still load, and the build works offline. Physical-device playtesting stays the
release gate for comfort and frame pacing.

## Section scorecards

### 31 · Cinder Slope (7300)

| Section                   | Learn / decide                           | Taught on                    | Variation next                    | Recovery          | Explore                 | Theme    |
| ------------------------- | ---------------------------------------- | ---------------------------- | --------------------------------- | ----------------- | ----------------------- | -------- |
| Ash rim (0–900)           | Read a slug's pulse before it moves      | Wide ash deck, one slug      | Two slugs out of phase            | Full deck behind  | Stamp on the rim shelf  | Ash      |
| First swell (900–1900)    | Cross a lava field between swells        | Wide shelf, one 240 px field | Two fields, one with a narrow lip | Dry island midway | Stamp over the wet line | Lava     |
| Belt landing (1900–2900)  | Run with and against a belt              | Wide floor, one belt         | Two belts, opposite directions    | Fixed deck beside | Stamp behind the belt   | Iron     |
| Swell gallery (2900–4100) | Time a jump from a moving belt over lava | Wide belt, one field         | Belt into a field, then a slug    | Lantern at 3600   | Stamp on the high shelf | Combined |
| Ember terrace (4100–5600) | Hold the rhythm with no new rule         | Wide terrace                 | Slug plus field plus belt         | Wide landing      | Stamp on the terrace    | Ember    |
| Caldera lip (5600–7300)   | No new rule; finish the climb            | Wide deck                    | One last belt                     | Wide landing      | Exit cove               | Lip      |

### 32 · 7-2 Basalt Galleries (7250)

| Section                   | Learn / decide                      | Taught on                     | Variation next             | Recovery           | Explore                | Theme    |
| ------------------------- | ----------------------------------- | ----------------------------- | -------------------------- | ------------------ | ---------------------- | -------- |
| Colonnade (0–950)         | Read a crab's shell before crossing | Wide gallery, one crab        | Two crabs, one on a belt   | Full gallery       | Stamp on a column      | Basalt   |
| Bat shaft (950–2000)      | Cross under a swooping bat          | Wide floor, one bat           | Two bats out of phase      | Floor islands      | Stamp mid-shaft        | Tube     |
| Belt causeway (2000–3100) | Ride a belt over a lava channel     | Wide belt, one 200 px channel | Two belts with a fixed gap | Fixed deck between | Stamp past the channel | Iron     |
| Swell tubes (3100–4300)   | Swell timing inside a closed tube   | Wide tube, one swell          | Two swells, one narrow     | Lantern at 3800    | Stamp in the tube      | Lava     |
| Gallery climb (4300–5700) | Combine belt and swell              | Wide floor, one belt + swell  | Belt, swell, and a crab    | Wide landing       | Stamp on the climb     | Combined |
| Gallery mouth (5700–7250) | No new rule                         | Wide deck                     | Bat over a channel         | Wide landing       | Exit cove              | Mouth    |

### 33 · 7-3 Fumarole Flats (7600)

| Section                    | Learn / decide                            | Taught on                      | Variation next                    | Recovery             | Explore               | Theme      |
| -------------------------- | ----------------------------------------- | ------------------------------ | --------------------------------- | -------------------- | --------------------- | ---------- |
| Vent basin (0–1000)        | Ride a geyser to a high shelf             | Wide basin, one vent           | Two vents, one offset             | Basin floor          | Stamp on the shelf    | Steam      |
| Geyser run (1000–2200)     | Time a chain of vents over lava           | Wide deck, one field, one vent | Two fields with a vent between    | Dry island           | Stamp over the field  | Lava+steam |
| Hound flats (2200–3400)    | Stomp a leaping hound                     | Wide flat, one hound           | Two hounds, offset                | Lantern at 3000      | Stamp behind the flat | Ash        |
| Wisp gallery (3400–4700)   | Read a wisp's flare over a swell          | Wide gallery, one wisp         | Wisp plus swell                   | Wide landing         | Stamp above the swell | Ember      |
| Sentinel court (4700–6100) | Jump the shockwaves, stomp the open crown | Wide court, one guardian       | Shockwave pairs on the second hit | Lantern before court | Court ledge stamp     | Forge      |
| Caldera rim (6100–7600)    | No new rule                               | Wide rim                       | Hound before the exit             | Wide landing         | Exit cove             | Rim        |

### 34 · 7-4 Slagworks (7500)

| Section                  | Learn / decide                 | Taught on               | Variation next                 | Recovery            | Explore                 | Theme   |
| ------------------------ | ------------------------------ | ----------------------- | ------------------------------ | ------------------- | ----------------------- | ------- |
| Loading floor (0–900)    | Cross a belt with a crab on it | Wide floor, one belt    | Two belts, opposite            | Full floor          | Stamp on the sill       | Works   |
| Crucible hall (900–2000) | Swell timing around crucibles  | Wide hall, one swell    | Two swells with a belt between | Island mid-hall     | Stamp above crucible    | Lava    |
| Vent shafts (2000–3200)  | Geyser chain through a shaft   | Wide shaft, one vent    | Two vents over a field         | Wide ledge          | Hidden stamp            | Steam   |
| Golem hall (3200–4500)   | Two shockwaves in one cycle    | Wide hall, one guardian | Shockwave pair tightens        | Lantern before hall | Hall stamp              | Slag    |
| Belt descent (4500–6000) | Drop with control over lava    | Wide belts              | Belts over two fields          | Ledges each level   | Stamp on the lower belt | Descent |
| Slag arch (6000–7500)    | No new rule                    | Wide approach           | Crab before the arch           | Wide landing        | Exit cove               | Arch    |

### 35 · 7-5 The Emberwright (6820)

| Section                      | Learn / decide                            | Taught on                      | Variation next                  | Recovery             | Explore      | Theme    |
| ---------------------------- | ----------------------------------------- | ------------------------------ | ------------------------------- | -------------------- | ------------ | -------- |
| Forge court (0–1400)         | Read a hound and a slug one last time     | Wide court                     | Hound on the upper walk         | Full court behind    | Court stamps | Court    |
| Recovery lantern (1400–1900) | Reset before the fight                    | Wide deck                      | —                               | Lantern before arena | Guard pickup | Ember    |
| Anvil approach (1900–2600)   | Climb to the perch ledges                 | Wide deck, two perches         | Perch above the shockwave line  | Ledges both ends     | Third stamp  | Approach |
| Arena (2600–6820)            | Jump the shockwaves, stomp the open crown | Six-hit cycle with a long wind | Shockwave pairs and rising lava | Arena perches        | Arena stamp  | Anvil    |
