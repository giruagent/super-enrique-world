# World 8 · Starfall Expanse

Design record for routes 36–40. Five routes, each **at least 25% longer than its Ember Caldera
counterpart**, three new mechanics (low gravity, laser gates, meteor debris), five original aliens,
two three-hit semi-bosses and a six-hit finale. Routes unlock in order after The Emberwright.

## World identity

The relay signal leaves the caldera and climbs off the planet. Past the last ridge the sky turns
black, the ground becomes a broken orbital shelf, and the relay's trail leads through an asteroid
belt, a living nebula reef, the wreck of an orbital ring, and finally the hive core that swallowed
the signal.

Materials: dark violet rock with a thin cyan seam, hull plating with rivets, alien coral and
bioluminescent pods, and open space as the hazard. Light comes from stars and nebulae above, so the
play plane must stay dark while the alien glow marks life. Every hazard reads by shape and motion,
never by colour alone; the safe deck always carries a continuous pale top edge.

Music is an original theremin-and-synth motif over a slow pulse, one arrangement per route, with a
dissonant layer for the finale. Sound never carries information required to survive.

## Length targets

Ember Caldera is the comparison baseline (`npm run level -- catalog` verified).

| Route                  | World 7 counterpart | World 7 width | Required (×1.25) | Authored | Delta   |
| ---------------------- | ------------------- | ------------- | ---------------- | -------- | ------- |
| 36 · 8-1 Ion Ridge     | Cinder Slope        | 7300          | 9125             | 9300     | +27.4 % |
| 37 · 8-2 Asteroid Run  | Basalt Galleries    | 7250          | 9062.5           | 9250     | +27.6 % |
| 38 · 8-3 Nebula Reef   | Fumarole Flats      | 7600          | 9500             | 9700     | +27.6 % |
| 39 · 8-4 Orbital Wreck | Slagworks           | 7500          | 9375             | 9570     | +27.6 % |
| 40 · 8-5 The Broodmind | The Emberwright     | 6820          | 8525             | 8700     | +27.9 % |

Every route adds a section rather than stretching its counterpart.

## Five-level progression

| Level    | Name          | Setting                             | Mechanics taught or combined                    | New encounter                |
| -------- | ------------- | ----------------------------------- | ----------------------------------------------- | ---------------------------- |
| 36 · 8-1 | Ion Ridge     | Last ridge before orbit, ion wind   | Low gravity (first taste), first laser gate     | Void mite, prism ray         |
| 37 · 8-2 | Asteroid Run  | Tumbling rocks over open space      | Meteor debris, laser gates over gaps            | Tentacle grub                |
| 38 · 8-3 | Nebula Reef   | Living coral in a nebula            | Low gravity over long spans, debris showers     | Gravity jelly, Hive Guardian |
| 39 · 8-4 | Orbital Wreck | Broken ring station, hull corridors | All three mechanics in halls, then combined     | Sentinel Drone               |
| 40 · 8-5 | The Broodmind | Hive core around the relay          | Approach with a recovery lantern, six-hit fight | The Broodmind                |

Each route carries exactly three optional stamps and at least two recovery lanterns on permanent
terrain. The mandatory route clears with no power-up, no stamp and no retry.

## New mechanics

All three are validated data (`model.ts`), simulated deterministically, and reported by
`scripts/level.ts`.

### Low gravity (`Level.gravities`)

`{ x, y, w, h, scale }`. While airborne inside, effective gravity is multiplied by `scale`
(0.35–0.7): the jump impulse is unchanged, so the arc rises higher and falls slower.

- Bounds: `w ≥ 80`, `h ≥ 60`, `scale` 0.35–0.7, inside the route.
- Teaching: one wide zone with a visible gap that a normal jump cannot cross and a low-gravity jump can.
- Visual rule: hanging motes drift upward, a faint violet haze, and the player leaves a longer trail.

### Laser gate (`Level.lasers`)

`{ x, y, w, h, period }`. A thin vertical beam that is **on** for the first half of each period and
off for the second. Touching it while on retries the run, exactly like lava.

- Bounds: `w` 6–24, `h ≥ 80`, `period` 2–6 s, inside the route.
- Teaching: one beam in a wide corridor, on/off visible from both sides.
- Visual rule: a hard white core with a coloured halo, emitters at both ends, and a hum line that
  fades in the off half.

### Meteor debris (`Level.debris`)

`{ x, y, w, h, period }`. One rock per column falls from `y` to `y + h` over the first 70 % of the
period, then respawns; it kills on contact.

- Bounds: `w ≥ 60`, `h ≥ 100`, `period` 2–5 s, inside the route.
- Teaching: one column beside a safe shelf, with the incoming rock visible above.
- Visual rule: a jagged rock with a hot trail and a shadow that grows before it enters the frame.

## Enemy catalog

Deterministic phases, original silhouettes.

- **Void mite** (`void-mite`): small hopping crawler. Cycle 3.0 s — crawl 1.8, hop 1.2. Always
  stompable, fast patrol.
- **Prism ray** (`prism-ray`): flat ray with crystal fins. Cycle 3.4 s — glide 1.6, bank 0.6, dive
  1.2. Guarded while diving (fins edge-on); stompable gliding.
- **Tentacle grub** (`tentacle-grub`): rooted grub with a whip. Cycle 3.6 s — retracted 1.6, strike
  1.2, recover 0.8. Guarded while striking; stompable retracted.
- **Gravity jelly** (`gravity-jelly`): bulb with a glowing rim. Cycle 3.2 s — dim 1.8, bloom 1.4.
  Guarded while bloomed; stompable dim.
- **Alien stalker** (`alien-stalker`): long-limbed hunter. Cycle 4.8 s — stalk 1.2, pounce 1.8,
  settle 1.0, recover 0.8. Always stompable; pounce covers a wide gap.

### Semi-bosses

- **Sentinel Drone** (`sentinel-drone`, 3 hits, route 39): hovering ring drone. Cycle 4.8 s — scan
  0.9, beam 1.7 (guarded, one floor shockwave), open 1.4, recover 0.8. Reach 8 px.
- **Hive Guardian** (`hive-guardian`, 3 hits, route 38): chitin guard. Cycle 5.4 s — brace 1.0, slam
  2.1 (guarded, two shockwaves), open 1.4, recover 0.9. Reach 8 px.

## Boss · The Broodmind

A vast alien brain inside a chitin shell, wired into the relay. Six crown stomps win.

Cycle 7.0 s — pulse 1.0 (warning), sweep 1.8 (guarded, one shockwave at 1.5), open, recover.

| Hits | Open window | Shockwaves | Reach | Arena                  |
| ---- | ----------- | ---------- | ----- | ---------------------- |
| 0–1  | 2.2 s       | one        | 8 px  | dry floor, two perches |
| 2–3  | 2.0 s       | one        | 8 px  | dry floor, two perches |
| 4–5  | 1.8 s       | two        | 8 px  | dry floor, two perches |

The arena itself stays free of lava, lasers and rocks: the fight is the shockwave rhythm plus the
crown window, and the approach that precedes it is where the three mechanics are combined.

The body is 44 px tall so the crown stays inside the stock jump envelope; reach 8 px; two perches
flank the arena.

## Power-ups

Existing kinds only — `guard`, `spring`, `sail`, `overdrive` — with space presentations (aegis field,
comet spring, solar sail, overdrive core).

- `spring` reaches the Asteroid Run stamp shelf.
- `sail` supports the Orbital Wreck descent.
- `overdrive` makes the first stalker in Nebula Reef forgiving.
- `guard` is the boss-approach pickup.

## Implementation order and gates

1. Engine: `gravities`, `lasers`, `debris`; laser/debris death in `stepRun`; five aliens; two
   semi-bosses; `broodmind`; catalog/validate/audit; guarded windows.
2. Routes 36–40 as literal modules, registered in order.
3. `star-art.ts` / `star-enemy-art.ts`, five scores, renderer dispatch, menu palette.
4. Validator clean, zero-retry mandatory replay per route, `npm run check`, `npm run build`,
   production walk at desktop and 393×852.
5. Docs, version, deployment.

## Completion criteria

World 8 ships when all five routes are replayable through the map, every mandatory path clears with
no optional items, all fifteen stamps are reachable, the Broodmind's six hits are readable and
reliable, older saves load, and the build works offline.

## Section scorecards

### 36 · Ion Ridge (9300)

| Section                    | Learn / decide                    | Taught on                 | Variation next             | Recovery         | Explore             | Theme    |
| -------------------------- | --------------------------------- | ------------------------- | -------------------------- | ---------------- | ------------------- | -------- |
| Ridge rim (0–1100)         | Read a mite's hop before it lands | Wide ridge, one mite      | Two mites out of phase     | Full deck behind | Stamp on the rim    | Rock     |
| First float (1100–2400)    | Low gravity lengthens a jump      | Wide zone, one 150 px gap | Two gaps, one with a laser | Dry island       | Stamp over the gap  | Low-g    |
| Laser corridor (2400–3700) | Cross when the gate is off        | Wide corridor, one beam   | Two beams out of phase     | Ledges each side | Stamp behind beam   | Laser    |
| Debris field (3700–5200)   | Watch the shadow before the rock  | Wide shelf, one column    | Three columns, staggered   | Lantern at 4400  | Stamp under shelter | Debris   |
| Ion shelf (5200–7000)      | Hold the rhythm with no new rule  | Wide terrace              | Beam plus debris           | Wide landing     | Stamp on the shelf  | Combined |
| Ridge lip (7000–9300)      | No new rule                       | Wide deck                 | One last low-g jump        | Wide landing     | Exit cove           | Lip      |

### 37 · 8-2 Asteroid Run (9250)

| Section                     | Learn / decide                    | Taught on              | Variation next            | Recovery        | Explore              | Theme    |
| --------------------------- | --------------------------------- | ---------------------- | ------------------------- | --------------- | -------------------- | -------- |
| Belt edge (0–1200)          | Read a ray's bank before the dive | Wide edge, one ray     | Two rays offset           | Full edge       | Stamp on the edge    | Rock     |
| Debris corridor (1200–2600) | Time a run under falling rocks    | Wide floor, one column | Three columns             | Island mid-way  | Stamp under cover    | Debris   |
| Gate bridge (2600–4000)     | Cross a laser over open space     | Wide bridge, one beam  | Two beams, opposite ends  | Ledges          | Stamp past the gate  | Laser    |
| Low-g span (4000–5500)      | Chain low-gravity jumps           | Wide span, two islands | Three islands, one laser  | Wide ledge      | Stamp mid-span       | Low-g    |
| Debris gallery (5500–7300)  | Combine debris and beams          | Wide gallery           | Beam over a debris column | Lantern at 6600 | Stamp behind gallery | Combined |
| Run mouth (7300–9250)       | No new rule                       | Wide deck              | One last column           | Wide landing    | Exit cove            | Mouth    |

### 38 · 8-3 Nebula Reef (9700)

| Section                    | Learn / decide                      | Taught on                | Variation next              | Recovery        | Explore            | Theme  |
| -------------------------- | ----------------------------------- | ------------------------ | --------------------------- | --------------- | ------------------ | ------ |
| Reef shelf (0–1300)        | Read a jelly's bloom                | Wide shelf, one jelly    | Two jellies offset          | Full shelf      | Stamp on the shelf | Coral  |
| Low-g reef (1300–2900)     | Cross a long low-gravity span       | Wide span, one island    | Two spans, one with debris  | Islands         | Stamp above span   | Low-g  |
| Debris garden (2900–4500)  | Read the shadow, then run           | Wide garden, two columns | Four columns staggered      | Lantern at 3800 | Stamp under canopy | Debris |
| Guardian grove (4500–6100) | Jump the slam, stomp the open shell | Wide grove, one guardian | Second shockwave on hit two | Lantern before  | Grove stamp        | Hive   |
| Laser reef (6100–7900)     | Beam timing over coral              | Wide reef, one beam      | Two beams, one over a span  | Wide ledge      | Stamp behind reef  | Laser  |
| Reef edge (7900–9700)      | No new rule                         | Wide deck                | Jelly before the exit       | Wide landing    | Exit cove          | Edge   |

### 39 · 8-4 Orbital Wreck (9570)

| Section                  | Learn / decide                      | Taught on                | Variation next              | Recovery           | Explore            | Theme    |
| ------------------------ | ----------------------------------- | ------------------------ | --------------------------- | ------------------ | ------------------ | -------- |
| Hull breach (0–1200)     | Cross a low-gravity hull room       | Wide room, one gap       | Two rooms, one with a laser | Full room          | Stamp on the hull  | Hull     |
| Corridor (1200–2600)     | Read a drone's scan before its beam | Wide corridor, one drone | Two drones offset           | Ledges             | Stamp behind drone | Drone    |
| Debris shaft (2600–4000) | Fall with control past rocks        | Wide shaft               | Three columns, one beam     | Ledges each level  | Stamp on the ledge | Debris   |
| Drone bay (4000–5500)    | Jump the beam, stomp the open ring  | Wide bay, one guardian   | Second shockwave on hit two | Lantern before bay | Bay stamp          | Drone    |
| Reactor hall (5500–7300) | Combine all three mechanics         | Wide hall                | Beam, debris and low-g      | Wide ledge         | Hall stamp         | Combined |
| Wreck arch (7300–9570)   | No new rule                         | Wide approach            | Grub before the arch        | Wide landing       | Exit cove          | Arch     |

### 40 · 8-5 The Broodmind (8700)

| Section                      | Learn / decide                           | Taught on                       | Variation next                | Recovery             | Explore      | Theme    |
| ---------------------------- | ---------------------------------------- | ------------------------------- | ----------------------------- | -------------------- | ------------ | -------- |
| Hive approach (0–1700)       | Read a stalker one last time             | Wide court                      | Stalker on the upper walk     | Full court behind    | Court stamps | Hive     |
| Recovery lantern (1700–2300) | Reset before the fight                   | Wide deck                       | —                             | Lantern before arena | Guard pickup | Core     |
| Anvil walk (2300–3100)       | Climb to the perch ledges                | Wide deck, two perches          | Perch above the shockwave     | Ledges both ends     | Third stamp  | Approach |
| Arena (3100–8700)            | Jump the shockwave, stomp the open crown | Six-hit cycle with a long pulse | Debris and a laser at stage 3 | Arena perches        | Arena stamp  | Brood    |
