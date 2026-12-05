# World 9 · The Nightbell Hotel

Status: implementation contract for World 9. Keep this record aligned with the authored routes and verified playthroughs; outstanding verification gates are tracked in `world-9-progress.md`.

## Direction

Enrique follows the relay signal into **The Nightbell Hotel**, a grand hotel whose corridors loop after midnight. The guests and bell staff are not enemies: they have been trapped by a floor plan that keeps changing. Bellboys and guests share practical clues about the hotel's service routes. The real way out is never drawn on the map or playfield until the player has spoken to the people who know the floor. Each floor's hidden staff door appears only after its clue conversations; clearing the floor is therefore proof that its clue trail was found. Sequential route unlocks imply that the first four floor clues were solved before the player can reach the final floor, without adding fields to the existing version-1 save.

The world should feel uncanny but welcoming. Use midnight teal, oxblood carpet, aged brass, warm ivory lamps, dark walnut, and small jade-glass accents. Keep walkable deck tops pale and continuous; use carpet borders, elevator rails, luggage silhouettes, bell ropes, room plaques, and reflected lamps to make safe surfaces legible. Avoid generic haunted-house imagery: this is a working hotel with a night shift, service corridors, and guests who want to get home.

Music is an original, locally synthesized 3/4 night-waltz. Each route changes the arrangement; the ballroom adds a second pulse and the final floor resolves the motif. Audio is never required to read a clue, time an enemy, or survive.

## Length and complexity contract

World 8, Starfall Expanse, is the latest five-route world. Keep each matching Nightbell route at exactly its width; do not stretch the levels to manufacture difficulty.

| Slot | Starfall route | Width | Nightbell route               | Width |
| ---- | -------------- | ----: | ----------------------------- | ----: |
| 9-1  | Ion Ridge      | 9,300 | The Grand Lobby               | 9,300 |
| 9-2  | Asteroid Run   | 9,250 | Service Stairwell             | 9,250 |
| 9-3  | Nebula Reef    | 9,700 | The Gilded Ballroom           | 9,700 |
| 9-4  | Orbital Wreck  | 9,570 | The Quiet Wing                | 9,570 |
| 9-5  | The Broodmind  | 8,700 | The Unlisted Thirteenth Floor | 8,700 |

“10% more complex” is a design target, not a built-in physical measurement. Use the World 8 section scorecards as the comparison and target roughly 10% more mandatory _decision beats_ across the five routes while keeping route width unchanged. Count a beat only when the player must read a cue and choose a route, timing, landing, conversation, or encounter response. Add the complexity through clue choices and combinations of already-taught surfaces/enemies—not by filling empty distance with hazards. The scorecards and replay evidence must record the chosen beats; browser playtesting remains the final judge of difficulty and fairness.

## Five-route progression

| Slot | Route                                     | Place and teaching purpose                                                                                                                                         | Clue path                                                                                                                                                                                   | Featured encounter                           |
| ---- | ----------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------- |
| 9-1  | **The Grand Lobby** (9,300)               | Check-in desks, brass elevators, and a luggage carousel. Teach how to approach and talk to hotel staff on wide, safe landings; introduce a slow baggage belt.      | Bellboy Pip explains that the exit is unmarked; guest Nia tells Enrique to follow the two silent bell indicators rather than the floor directory.                                           | Lost luggage and the first linen wisp.       |
| 9-2  | **Service Stairwell** (9,250)             | Laundry chutes, service lifts, and a carpeted shaft. Teach lift timing on a broad platform, then pair it with one already-known belt section.                      | Bellboy Asha identifies the lift that stops between numbered floors; the cook Mateo points out the brass service symbols.                                                                   | Towel wisp and the bell cart.                |
| 9-3  | **The Gilded Ballroom** (9,700)           | Ballroom galleries and a slow luggage/conveyor loop. Combine clue reading with a bell-timed landing and a choice between a low safe route and a high stamp branch. | Guest Mr. Vale gives the waltz timing clue; bellboy Jules points out the staff balcony.                                                                                                     | **The Bell Captain**, a three-hit semi-boss. |
| 9-4  | **The Quiet Wing** (9,570)                | A long corridor of room alcoves and mirrored turns. Combine lifts, belt motion, and the clue-gated staff door without introducing a new lethal surface.            | Guest Sera notices a room-number gap; bellboy Ren explains how to find the door with no plaque.                                                                                             | **The Night Porter**, a three-hit semi-boss. |
| 9-5  | **The Unlisted Thirteenth Floor** (8,700) | The hotel's clockwork roof and hidden service landing. The approach is recoverable; the arena is dry, readable, and free of unrelated hazards.                     | The Night Clerk, guest Ada, and bellboy Jules supply the final three clues. The hidden exit appears after all three conversations; the boss still has to be defeated before it can be used. | **The Night Manager**, a six-hit final boss. |

Each route has exactly three optional stamps, at least two lantern checkpoints on permanent safe ground, a zero-stamp mandatory path, and a separate all-stamp route. Place clue NPCs on the mandatory route, with a safe standing area to talk; stamps and powers must never gate the clues or escape. Every section scorecard must name its decision, teaching space, variation, recovery, optional reward, and hotel material.

## Section scorecards

The routes retain the six-section cadence used by World 8's four approach routes; the finale keeps a boss-focused approach/arena layout. Use the 28 documented World 8 section decisions as the aggregate comparison and add three named cross-system decision beats (31 total, approximately +10.7%) without adding distance. This is a planning proxy, not a claim of objectively measured difficulty; revise it after browser playtests.

### 9-1 · The Grand Lobby (9,300)

| Section                         | Decision                                                                            | First teaching / variation                                                               | Recovery                               | Exploration and theme                                                         |
| ------------------------------- | ----------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------- | -------------------------------------- | ----------------------------------------------------------------------------- |
| Carpeted check-in (0–1,100)     | Learn that staff talk is an action, not a pickup.                                   | Wide flat deck; Bellboy Pip is beside the obvious bell desk.                             | Full start deck.                       | Pip's first clue sets the goal; the lobby stamp sits on the luggage bench.    |
| Carousel hall (1,100–2,500)     | Step onto or wait beside the moving baggage belt.                                   | One slow, long belt on safe ground; then a Lost Luggage on its far edge.                 | Broad carpeted landing after the belt. | Guest Nia's clue is on the required landing, not inside a hidden side branch. |
| Bell desk gallery (2,500–3,900) | Read a luggage patrol before crossing the split carpet.                             | One Lost Luggage, then a second offset patrol.                                           | Permanent deck before the next gap.    | Optional upper stamp with a clear floor return.                               |
| Porter balcony (3,900–5,300)    | Choose the high stamp route or keep to the low safe floor.                          | A short lift is visible before the player boards it.                                     | Wide landing at both lift endpoints.   | Optional stamp; Pip can repeat his clue without increasing the clue count.    |
| Coat-check return (5,300–7,000) | Choose the belt handoff or jump to the fixed landing while reading one enemy phase. | The belt feeds into a lift landing: a new belt-to-lift handoff (**complexity beat +1**). | Lantern after the encounter.           | Concierge badge (`guard`) before the optional upper landing.                  |
| Unmarked foyer (7,000–9,300)    | Find the two-clue threshold and use the newly revealed staff door.                  | A broad final approach with no lethal surprise.                                          | Wide exit deck.                        | The exit stays absent until both lobby clues are recorded.                    |

### 9-2 · Service Stairwell (9,250)

| Section                        | Decision                                               | First teaching / variation                             | Recovery                            | Exploration and theme                                           |
| ------------------------------ | ------------------------------------------------------ | ------------------------------------------------------ | ----------------------------------- | --------------------------------------------------------------- |
| Laundry landing (0–1,200)      | Read the first Linen Wisp's drift.                     | Wide deck with one flyer and room to wait.             | Full start deck.                    | Bellboy Asha introduces the service-floor clue.                 |
| Linen chute (1,200–2,600)      | Choose when to drop through a safe one-way opening.    | Broad catch deck below; no enemy on the first landing. | Fixed lower landing.                | Spring shoes (`spring`) on a visible optional shelf.            |
| Service lift (2,600–4,100)     | Board the lift and choose its stop.                    | One short lift with a safe wait platform.              | Permanent deck on both sides.       | Guest Mateo explains the brass service symbols.                 |
| Boiler corridor (4,100–5,500)  | Cross a slow belt without being carried into a patrol. | One Bell Cart after the belt is taught.                | Lantern before the mixed encounter. | Stamp behind an optional linen screen, with a floor route back. |
| Return shaft (5,500–7,100)     | Pair a lift with a known enemy cue.                    | One lift, one wisp, generous timing.                   | Wide top and bottom landing.        | The second stamp sits on a safe service ledge.                  |
| Staff stair door (7,100–9,250) | Reach the second clue and use the revealed staff door. | No new rule; the route ends on a broad deck.           | Wide exit deck.                     | Exit is invisible until both stairwell clues are recorded.      |

### 9-3 · The Gilded Ballroom (9,700)

| Section                      | Decision                                                                            | First teaching / variation                                                           | Recovery                                  | Exploration and theme                                                                     |
| ---------------------------- | ----------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------ | ----------------------------------------- | ----------------------------------------------------------------------------------------- |
| Coat gallery (0–1,300)       | Read a Sleepwalker Guest's slow direction change.                                   | Safe floor; one patrol only.                                                         | Full start gallery.                       | Guest Vale gives the first ballroom clue.                                                 |
| Dance floor (1,300–2,900)    | Wait for the belt direction or step across the fixed carpet strip.                  | A slow belt beside, not over, a gap.                                                 | Permanent landing before and after.       | Optional stamp traces a chandelierside balcony.                                           |
| Balcony lift (2,900–4,500)   | Take the lift or use the low route.                                                 | Lift stops are visible; neither route needs a power-up.                              | Wide mid-floor landing.                   | Bellboy Jules points to the service balcony.                                              |
| Mirror gallery (4,500–6,100) | Use the clue's bell cue to choose the belt-to-lift timing (**complexity beat +1**). | Teach each surface separately, then combine the known belt and lift after a lantern. | Lantern before the semi-boss.             | Brass bell icon marks the meeting point, not the hidden exit.                             |
| Captain's dais (6,100–7,900) | Jump the Captain's one wave, then stomp during the open crown.                      | The Bell Captain telegraphs chime, wave, open, recover.                              | Two arena perches and no belts underfoot. | Third stamp on a safe side platform; optional spring.                                     |
| Staff balcony (7,900–9,700)  | Use both clues to reveal and reach the exit.                                        | No new mechanics after the boss.                                                     | Wide exit landing.                        | Hidden exit appears after both ballroom conversations; the Captain must also be defeated. |

### 9-4 · The Quiet Wing (9,570)

| Section                             | Decision                                                   | First teaching / variation                                 | Recovery                                 | Exploration and theme                                                   |
| ----------------------------------- | ---------------------------------------------------------- | ---------------------------------------------------------- | ---------------------------------------- | ----------------------------------------------------------------------- |
| Room-number walk (0–1,200)          | Spot the room-number gap and talk to the guest.            | Wide carpet; one Keyhole Mimic after the clue.             | Full start corridor.                     | Guest Sera's clue points to a number sequence, not a hidden coordinate. |
| Linen alcoves (1,200–2,600)         | Choose between the low hall and a recoverable upper stamp. | One linen wisp, taught over a broad deck.                  | Fixed hall below.                        | Linen patterns repeat as visual navigation landmarks.                   |
| Lift junction (2,600–4,000)         | Board the lift on the correct side of a moving patrol.     | One lift plus one safe waiting ledge.                      | Lantern at the junction.                 | Bellboy Ren gives the service-door clue.                                |
| Porter corridor (4,000–5,500)       | Read the Night Porter's key-turn and open phase.           | Three-hit semi-boss in a dry, spacious room.               | Two fixed perches; no damage on respawn. | The center stamp remains optional and has a floor recovery.             |
| Quiet return (5,500–7,300)          | Combine a known belt with a single keyhole timing window.  | No overlapping new hazards; one pressure source at a time. | Wide landing before the final corridor.  | Overdrive on a visible optional route, not the main path.               |
| Door without a number (7,300–9,570) | Use both clues, then follow the newly revealed staff door. | Broad approach and clear exit framing.                     | Wide exit deck.                          | Exit remains absent until both Quiet Wing clues are recorded.           |

### 9-5 · The Unlisted Thirteenth Floor (8,700)

| Section                           | Decision                                                                                                                | First teaching / variation                                                      | Recovery                                        | Exploration and theme                                                                               |
| --------------------------------- | ----------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------- | ----------------------------------------------- | --------------------------------------------------------------------------------------------------- |
| Empty reception (0–1,700)         | Read one last Bell Cart brake cue without pressure.                                                                     | Wide court and one safe patrol.                                                 | Full start court.                               | Night clerk supplies clue one.                                                                      |
| Numberless corridor (1,700–2,300) | Follow the bell rhythm to the second staff member.                                                                      | A broad floor, no enemy overlap.                                                | Lantern before the boss approach.               | Guest Ada gives clue two.                                                                           |
| Bell tower landing (2,300–3,100)  | Ride the lift, speak with Bellboy Jules for clue three, then choose the optional stamp branch (**complexity beat +1**). | One lift with wide endpoint decks; the door stays hidden until all three clues. | Permanent lower landing.                        | The stamp branch returns to the approach.                                                           |
| Night Manager arena (3,100–8,700) | Jump each bell wave and land one stomp per open phase.                                                                  | Six-hit fight on a dry floor with two fixed perches.                            | Arena lantern before entry; no hazard overlays. | The hidden escape door appears after all three clues and becomes usable after the boss is defeated. |

## Clue interaction and hidden-goal rules

- Each hotel route contains two distinct `HotelClue` conversations, except the finale, which contains three so the last floor has a deliberate clue chain.
- Staff can be approached and spoken to with **E** or a visible **Talk** touch button. The button appears only near an NPC, has a distinct accessible name, and remains at least 44×44 CSS pixels on coarse pointers.
- Talking opens one native modal `<dialog>` with the speaker's name, original clue text, and a Continue button. The game simulation and music pause while it is open. Escape and Continue close it; focus returns to the Talk button or the previous keyboard target.
- The clue is recorded once in the active route. It survives a retry in that route but is cleared when the route is restarted or another route begins. This adds no save field and leaves existing version-1 saves unchanged.
- Before every required clue is discovered, the exit is neither drawn nor collidable. No hidden exit may clear the route early. After the last clue, the exit is drawn with a readable brass-bell reveal. Existing guardian rules still lock exits until every guardian is defeated.
- The final escape is therefore absent until the last-floor clues are found, and cannot be used until The Night Manager is defeated. No dialogue is required to be heard: the full clue is visible in the dialog and announced through accessible text.

## Mechanics

1. **Clue-revealed staff exits (new simulation/content mechanic).** Route data holds NPC positions, speaker kind, name, and text. An interaction records the clue; the exit visibility and collision rule use the same pure, testable “all clues found” condition.
2. **Luggage carousels.** Use the existing deterministic belt/drift movement with original slow luggage-belt artwork, safe stop platforms, and clear direction marks. Teach on a long safe carousel before using a belt near a gap.
3. **Service elevators.** Reuse the existing eased lift simulation, but present its stops as hotel floors with doors, floor markers, and readable landing lights. Teach the full travel envelope before pairing a lift with a clue branch or a returning belt.

No unrelated engine framework or new save schema is required. The novelty comes from clue-driven navigation, guest/staff conversations, and the hotel encounter set; reusing stable lift/belt rules keeps the world deterministic and testable.

## Enemy and guardian roster

Five original ordinary kinds, each with a deterministic cycle, readable silhouette and phase, aligned contact bounds, and a reduced-motion state cue:

- **Lost Luggage** (`lost-luggage`): a fast rolling case that pauses with its latch open; always stompable, with short patrol reach.
- **Linen Wisp** (`linen-wisp`): a folded sheet that floats between two landings; guarded while folded into a narrow edge-on pose, vulnerable while billowing.
- **Bell Cart** (`bell-cart`): a two-wheel trolley that telegraphs a push, rolls a short lane, then brakes; vulnerable while braked.
- **Keyhole Mimic** (`keyhole-mimic`): a brass lock-creature that turns its key during a warning and exposes a broad latch only during recovery.
- **Sleepwalker Guest** (`sleepwalker-guest`): a gentle, slow patrol with a pillow-and-slippers silhouette; always stompable and used to teach a safe timing choice.

Semi-bosses and finale:

- **The Bell Captain** (`bell-captain`, three hits, 9-3): a uniformed brass automaton. A warning chime precedes one short floor wave; the crown opens after the wave. One valid hit per cycle; opening at least 1.4 seconds.
- **The Night Porter** (`night-porter`, three hits, 9-4): a key-ring guardian that sweeps one corridor lane and closes a door during its guarded phase. Its open phase follows a clear key-turn posture; opening at least 1.4 seconds.
- **The Night Manager** (`night-manager`, six hits, 9-5): a tall clockwork concierge with a bell crown. A 6.8-second cycle has a visible wind-up, one floor-level bell wave, an open-crown window of at least 1.6 seconds, and recovery. At hits 0–1 it sends one wave; at hits 2–3 it changes the wave direction; at hits 4–5 it sends two slower, well-separated waves. Keep the arena clear of belts, lifts, and gaps; complexity belongs on the approach, not under the boss.

## Power-ups

Keep the existing four deterministic power rules and give them hotel-specific original glyphs, without changing durations or save data:

- **Relay shield** → brass concierge badge (`guard`), placed before an unfamiliar encounter.
- **Spring coil** → bellhop's rebound shoes (`spring`), for an optional upper gallery or stamp shelf.
- **Silk sail** → folded linen glide (`sail`), for an optional controlled descent.
- **Overdrive** → late-night coffee thermos (`overdrive`), for forgiving contact through a multi-enemy corridor.

No power-up is mandatory for a clear or for clue access.

## Original art, animation, and audio

- `src/game/hotel-art.ts`: full-height route backdrops; lobby desk, chandeliers, carpets, room plaques, elevator doors, laundry chute, banquet tables, mirrored corridors, clockwork thirteenth floor; safe deck tops, belt marks, lift doors, clue shimmer, and the revealed hidden exit.
- `src/game/hotel-enemy-art.ts`: the five ordinary silhouettes, Bell Captain, Night Porter, and Night Manager. Draw readable wind-up, travel, guarded, exposed, recovery, and defeat poses from deterministic time and hit state.
- Hotel people are original Canvas characters, not enemies: bellboys have red jackets, brass-button silhouettes, and an idle/point/hand-over-note pose; guests have distinct sleepwear/luggage silhouettes and idle/point poses. After discovery, a small lamp/bell icon changes to a recorded clue mark. Draw the speech cue in shape and text, not color alone.
- Add five original synthesized waltz arrangements and three guardian cues in `src/game/audio.ts`. Respect the mute toggle, user-gesture start, pause, and reduced-motion presentation.
- Add no external raster, vector, font, audio, or runtime asset. Preserve the supplied Enrique atlas and map byte-for-byte and document all new procedural work in `docs/asset-provenance.md`.

## Implementation and verification gates

1. Add model/input/run contracts and failing tests first: data validation, proximity, clue discovery, retry behavior, hidden-exit collision, guardian lock, and stable route IDs.
2. Add the native clue dialog, Talk button/E action, pause/resume behavior, accessible messages, and browser regressions for keyboard and touch interaction.
3. Add deterministic hotel enemy phases and guardian cycles; prove warning/open/guarded states and collision bounds with focused tests.
4. Add the original hotel backgrounds, enemy/NPC/guardian art and reduced-motion states; add Canvas recording-context coverage for every route and phase.
5. Author the five literal route modules at the exact matching Starfall widths; register them after The Broodmind in `worlds.ts` and `LEVELS`.
6. Validate every route; keep a deterministic zero-stamp/no-power/no-retry clear and a separate all-stamp clear for each. Verify that Right-only does not clear, each hidden exit stays absent before its clues, every clue is reachable, and every boss gate is fair.
7. Update the design brief, README, roadmap, level audit/catalog output, route tests, asset provenance, and version to `0.27.0`. Preserve sequential unlocks, route/stamp IDs, and version-1 save compatibility.
8. Run `npm ci`, `npm run check`, and `npm run build`; test Chromium desktop, touch portrait, short landscape, tablet, production output at `/super-enrique-world/`, and a worker-controlled offline reload. Record emulation separately from physical-device coverage.

World 9 is complete only when all five routes are in the campaign map, all eleven clue NPCs work by keyboard and touch, each route has both mandatory and all-stamp replays, the hidden exit cannot be reached early, the Night Manager requires six readable hits, old saves still unlock the first hotel route, and the production PWA works offline.

## Future hotel clue authoring contract

Any later hotel route must add two distinct staff/guest conversations, or three only when it is a finale with an authored clue chain. Give each clue a stable route-prefixed ID, original concise speaker name and full clue text, a reachable mandatory-path position on permanent safe ground, and enough landing room to stop and talk. Add one native-dialog keyboard/touch regression for its clue locations, include every required clue in a replay, and assert that the exit stays invisible and non-collidable until all clues are recorded. Do not put clue state in the save schema; prove that retry retains discoveries and route restart clears them. Extend the level catalog/audit and provenance record when new hotel content or art is added.
