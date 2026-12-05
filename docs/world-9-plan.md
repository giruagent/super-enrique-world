# World 9 · The Nightbell Hotel

Status: implementation contract for World 9. Keep this record aligned with the authored routes and verified playthroughs; outstanding verification gates are tracked in `world-9-progress.md`.

## Direction

Enrique follows the relay signal into **The Nightbell Hotel**, a grand hotel whose corridors loop after midnight. The guests and bell staff are not enemies: they have been trapped by a floor plan that keeps changing. Bellboys and guests share practical clues about the hotel's service routes. The real way out is never drawn on the map or playfield until the player has spoken to the people who know the floor. Each floor's hidden staff door appears only after its clue conversations; clearing the floor is therefore proof that its clue trail was found. Sequential route unlocks imply that the first four floor clues were solved before the player can reach the final floor, without adding fields to the existing version-1 save.

The world should feel uncanny but welcoming. Use midnight teal, oxblood carpet, aged brass, warm ivory lamps, dark walnut, and small jade-glass accents. Keep walkable deck tops pale and continuous; use carpet borders, elevator rails, luggage silhouettes, bell ropes, room plaques, and reflected lamps to make safe surfaces legible. Avoid generic haunted-house imagery: this is a working hotel with a night shift, service corridors, and guests who want to get home.

Music is an original, locally synthesized 3/4 night-waltz. Each route changes the arrangement; the ballroom adds a second pulse and the final floor resolves the motif. Audio is never required to read a clue, time an enemy, or survive.

## Length and complexity contract

World 8, Starfall Expanse, remains the width baseline. Every Nightbell route keeps its stable slot and ID but is reduced to no more than 75% of its corresponding Starfall route. The reduction removes empty traversal and compresses repeated ground spans; it does not remove the mandatory clue chain, readable encounters, optional stamp access, or the final dry arena.

| Slot | Starfall route | Baseline | Nightbell route               | Original → target |
| ---- | -------------- | -------: | ----------------------------- | ----------------: |
| 9-1  | Ion Ridge      |    9,300 | The Grand Lobby               |     9,300 → 6,975 |
| 9-2  | Asteroid Run   |    9,250 | Service Stairwell             |     9,250 → 6,937 |
| 9-3  | Nebula Reef    |    9,700 | The Gilded Ballroom           |     9,700 → 7,275 |
| 9-4  | Orbital Wreck  |    9,570 | The Quiet Wing                |     9,570 → 7,177 |
| 9-5  | The Broodmind  |    8,700 | The Unlisted Thirteenth Floor |     8,700 → 6,525 |

“10% more complex” remains a planning target, not a measured difficulty claim. Keep the 31 named decision beats as the comparison (World 8’s 28 documented beats plus three cross-system combinations) while removing empty travel. A beat counts only when the player reads a cue and chooses a route, timing, landing, conversation, or encounter response. Do not manufacture complexity by adding hazard density; replay and browser evidence must verify that the shorter layouts remain fair.

## Five-route progression

| Slot | Route                                     | Place and teaching purpose                                                                                                                                                               | Clue path                                                                                                                                                                                   | Featured encounter                           |
| ---- | ----------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------- |
| 9-1  | **The Grand Lobby** (6,975)               | Check-in desks, brass elevators, and a luggage carousel. Teach staff interaction on safe landings; then combine the slow belt, raised gallery shelves, and staggered luggage encounters. | Bellboy Pip explains that the exit is unmarked; guest Nia tells Enrique to follow the two silent bell indicators rather than the floor directory.                                           | Lost luggage and the first linen wisp.       |
| 9-2  | **Service Stairwell** (6,937)             | Laundry chutes, service lifts, and a carpeted shaft. Teach a lift at a broad landing, then combine two lifts, three reversed belt runs, and staggered laundry platforms.                 | Bellboy Asha identifies the lift that stops between numbered floors; the cook Mateo points out the brass service symbols.                                                                   | Towel wisp and the bell cart.                |
| 9-3  | **The Gilded Ballroom** (7,275)           | Ballroom galleries and a slow luggage loop. Combine the bell cue with upper gallery chains, safe belt-to-lift handoffs, and a three-hit guardian on a dry dais.                          | Guest Mr. Vale gives the waltz timing clue; bellboy Jules points out the staff balcony.                                                                                                     | **The Bell Captain**, a three-hit semi-boss. |
| 9-4  | **The Quiet Wing** (7,177)                | A compact corridor of room alcoves and mirrored turns. Combine lifts, reversed belt motion, upper landings, and the clue-gated staff door without adding a lethal surface.               | Guest Sera notices a room-number gap; bellboy Ren explains how to find the door with no plaque.                                                                                             | **The Night Porter**, a three-hit semi-boss. |
| 9-5  | **The Unlisted Thirteenth Floor** (6,525) | The hotel's clockwork roof and hidden service landing. Short, recoverable platform chains lead to the clue branch; the Night Manager has a continuous dry arena.                         | The Night Clerk, guest Ada, and bellboy Jules supply the final three clues. The hidden exit appears after all three conversations; the boss still has to be defeated before it can be used. | **The Night Manager**, a six-hit final boss. |

Each route has exactly three optional stamps, at least two lantern checkpoints on permanent safe ground, a zero-stamp mandatory path, and a separate all-stamp route. Place clue NPCs on the mandatory route, with a safe standing area to talk; stamps and powers must never gate the clues or escape. Every section scorecard must name its decision, teaching space, variation, recovery, optional reward, and hotel material.

## Section scorecards

The first four routes use nine compact ground sections, grouped into six teaching scorecards; the finale uses eight sections and four scorecard regions. These are decision regions, not uninterrupted floor lengths. The 28 base beats plus three named cross-system combinations remain a planning proxy, not an objectively measured difficulty claim. Every detour has a permanent recovery floor, and the final boss has a continuous dry arena.

### 9-1 · The Grand Lobby (6,975)

| Section                         | Decision                                                                       | First teaching / variation                                                           | Recovery                            | Exploration and theme                                                   |
| ------------------------------- | ------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------ | ----------------------------------- | ----------------------------------------------------------------------- |
| Carpeted check-in (0–760)       | Learn that staff talk is an action, not a pickup.                              | Wide entrance deck; Bellboy Pip is beside the obvious bell desk.                     | Full start deck.                    | Pip's first clue sets the goal; the lobby feels staffed, not abandoned. |
| Carousel hall (778–1,500)       | Read a slow patrol and step beside the baggage belt.                           | A Sleepwalker Guest and Lost Luggage occupy separate grounded and raised lanes.      | Broad lower carpet beside the belt. | First stamp sits above the luggage route with a clear floor return.     |
| Bell desk gallery (1,518–2,275) | Use Nia's clue and choose the belt-to-lift handoff (**cross-system beat +1**). | The belt and lift are visible from a permanent landing; one upper chain is optional. | Ground remains continuous.          | Nia's clue is mandatory, not hidden in the stamp branch.                |
| Coat-check bridge (2,293–3,820) | Read the Linen Wisp before crossing to the upper luggage gallery.              | The wisp is elevated above permanent ground; a raised stamp shelf rewards a detour.  | Lower carpet rejoins the route.     | Teal room markers and brass luggage rails identify the return path.     |
| Porter balcony (3,838–5,350)    | Choose the high landing or the fixed carpet while reading a rolling case.      | A second safe lift landing precedes the late Lost Luggage patrol.                    | Lantern before the next encounter.  | The optional upper stamp and concierge badge do not gate either clue.   |
| Unmarked foyer (5,368–6,975)    | Use both clues to reach the revealed staff door.                               | Bell Cart, final belt, and exit are separated by readable landings.                  | Wide exit deck.                     | The exit stays absent until both lobby clues are recorded.              |

### 9-2 · Service Stairwell (6,937)

| Section                        | Decision                                              | First teaching / variation                            | Recovery                          | Exploration and theme                                      |
| ------------------------------ | ----------------------------------------------------- | ----------------------------------------------------- | --------------------------------- | ---------------------------------------------------------- |
| Laundry landing (0–1,470)      | Read Asha's clue and the first Linen Wisp's drift.    | Wide start deck; a flyer is elevated above its shelf. | Full start deck.                  | Asha introduces the numbered service floors.               |
| Chute landing (1,488–2,210)    | Wait for the lift or use the low carpet route.        | Bell Cart patrols a short grounded lane.              | Permanent deck at either end.     | First stamp rests on a visible linen shelf.                |
| Symbol corridor (2,228–3,690)  | Read Mateo's brass marks and choose a safe belt lane. | Lost Luggage and the belt are offset from the clue.   | Two broad lower landings.         | Spring shoes remain an optional route reward.              |
| Boiler passage (3,708–4,430)   | Cross the Keyhole Mimic after its warning.            | The guarded latch sits above permanent ground.        | Lantern before the mixed section. | The first lift's lesson is reused, not replaced.           |
| Return shaft (4,448–5,890)     | Combine the second lift with a known belt direction.  | A late Linen Wisp patrols an upper shelf.             | Wide endpoints and fixed ground.  | The last optional stamp has a clear floor route back.      |
| Staff stair door (5,908–6,937) | Reach the exit after both conversations.              | No new rule is introduced at the end.                 | Broad exit deck.                  | The staff door stays hidden until both clues are recorded. |

### 9-3 · The Gilded Ballroom (7,275)

| Section                          | Decision                                                                  | First teaching / variation                                          | Recovery                               | Exploration and theme                                                                     |
| -------------------------------- | ------------------------------------------------------------------------- | ------------------------------------------------------------------- | -------------------------------------- | ----------------------------------------------------------------------------------------- |
| Coat gallery (0–1,580)           | Read the Sleepwalker Guest's slow direction change.                       | Safe floor; one patrol teaches its cycle.                           | Full start gallery.                    | Guest Vale gives the first ballroom clue.                                                 |
| Dance floor (1,598–3,160)        | Choose the belt direction or the fixed carpet beside it.                  | Linen Wisp and Lost Luggage use different elevations.               | Permanent landing before and after.    | A raised stamp branch returns to the gallery.                                             |
| Balcony lift (3,178–3,950)       | Take the lift or stay low while seeking Jules's clue.                     | Lift endpoints remain broad; neither route needs a power-up.        | Wide mid-floor landing.                | Bellboy Jules points to the staff balcony.                                                |
| Mirror gallery (3,968–4,740)     | Use the bell cue for the belt-to-lift handoff (**cross-system beat +1**). | Teach each surface separately, then combine them after the lantern. | Lantern before the semi-boss.          | Brass bell icon marks the meeting point, not the hidden exit.                             |
| Captain's approach (4,758–6,300) | Read the Bell Cart and Keyhole Mimic before the dais.                     | Three distinct ordinary patrols remain outside the dry boss space.  | Safe side platforms; no gap underfoot. | Third stamp sits above the ballroom floor and is optional.                                |
| Staff balcony (6,318–7,275)      | Use both clues and defeat the Captain before taking the exit.             | Bell Captain telegraphs chime, wave, open, and recovery.            | Continuous dry dais.                   | Hidden exit appears after both clues and remains guardian-locked until the Captain falls. |

### 9-4 · The Quiet Wing (7,177)

| Section                             | Decision                                                   | First teaching / variation                                 | Recovery                                | Exploration and theme                                             |
| ----------------------------------- | ---------------------------------------------------------- | ---------------------------------------------------------- | --------------------------------------- | ----------------------------------------------------------------- |
| Room-number walk (0–1,510)          | Spot the room-number gap and talk to Sera.                 | Wide carpet; Sleepwalker Guest is on a separate safe lane. | Full start corridor.                    | Sera's clue points to a number sequence, not a hidden coordinate. |
| Linen alcoves (1,528–2,270)         | Choose between the low hall and a recoverable upper stamp. | Linen Wisp is taught over a broad permanent deck.          | Fixed hall below.                       | Repeated linen patterns mark the return route.                    |
| Lift junction (2,288–3,040)         | Board the lift after hearing Ren's clue.                   | The lift has an adjacent fixed waiting ledge.              | Lantern at the junction.                | Bellboy Ren explains the unmarked staff door.                     |
| Porter corridor (3,058–4,560)       | Read the Keyhole Mimic before using the second lift.       | The key-turn posture precedes its guarded window.          | Ground continues below both shelves.    | The route's mirrored alcoves create a distinct landmark sequence. |
| Quiet return (4,578–6,080)          | Combine a known belt with a single timing window.          | Lost Luggage and Bell Cart are spaced across the return.   | Wide landing before the final corridor. | Overdrive and the final stamp stay optional.                      |
| Door without a number (6,098–7,177) | Defeat the Night Porter and use both clues.                | Three-hit guardian on a continuous floor.                  | Dry boss landing.                       | Exit remains absent until both Quiet Wing clues are recorded.     |

### 9-5 · The Unlisted Thirteenth Floor (6,525)

| Section                                          | Decision                                                                                                         | First teaching / variation                                                                            | Recovery                                 | Exploration and theme                                                                             |
| ------------------------------------------------ | ---------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------- | ---------------------------------------- | ------------------------------------------------------------------------------------------------- |
| Reception court (0–1,450)                        | Read the Bell Cart's brake cue and speak to the Night Clerk.                                                     | Safe start deck; first stamp shelf is optional.                                                       | Full start court.                        | The Night Clerk supplies clue one.                                                                |
| Numberless corridor and bell tower (1,468–2,800) | Follow the bell rhythm, speak with Ada and Jules, then choose the raised stamp route (**cross-system beat +1**). | Two clue landings, a service lift, and optional stamp shelves remain distinct from the required path. | Permanent lower decks around the branch. | Both final clues are found before the dry arena; stamps remain optional.                          |
| Service approach (2,800–4,420)                   | Chain short landings, a belt/lift handoff, and two separated patrols before entering the arena.                  | The late encounters at x=3,600 and x=4,300 are supported by continuous ground.                        | Checkpoint and continuous ground.        | The third stamp is a deliberate upper detour, not a mandatory pickup.                             |
| Night Manager arena (4,420–6,525)                | Jump the bell waves and land one stomp per open phase.                                                           | Six-hit fight centered on open ground; no belt, lift, or gap under the boss.                          | Continuous dry arena floor to the exit.  | The hidden escape appears after all clues and becomes usable after the Night Manager is defeated. |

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
5. Author five literal route modules at the target widths in the table (at most 75% of their Starfall counterparts); register them after The Broodmind in `worlds.ts` and `LEVELS`.
6. Validate every route; keep deterministic zero-stamp/no-power/no-retry clears and separate all-stamp clears. Prove that Right-only does not clear, every clue is reachable, every enemy has permanent support, the boss gates remain fair, and the final arena stays continuous and free of moving surfaces.
7. Update the plan, README, roadmap, level audit/catalog output, route tests, progress evidence, and version to `0.28.0`. Preserve sequential unlocks, route/stamp IDs, and version-1 save compatibility.
8. Run `npm ci`, `npm run check`, `npm run build`, `npm run test:pwa`, and `npm run test:hotel-browser`; verify the production output at `/super-enrique-world/`. Record browser emulation separately from physical-device coverage.

World 9 is complete only when all five compact routes remain in their stable campaign slots, all eleven clue NPCs work by keyboard and touch, every route has both mandatory and all-stamp replays, the hidden exit cannot be reached early, the Night Manager requires six readable hits, old saves still unlock the first hotel route, and the deployed PWA works offline. For this compact-route pass, each route must also retain layered platforms, five supported ordinary encounters, three belts, two lifts, and a recoverable mandatory path.

## Future hotel clue authoring contract

Any later hotel route must add two distinct staff/guest conversations, or three only when it is a finale with an authored clue chain. Give each clue a stable route-prefixed ID, original concise speaker name and full clue text, a reachable mandatory-path position on permanent safe ground, and enough landing room to stop and talk. Add one native-dialog keyboard/touch regression for its clue locations, include every required clue in a replay, and assert that the exit stays invisible and non-collidable until all clues are recorded. Do not put clue state in the save schema; prove that retry retains discoveries and route restart clears them. Extend the level catalog/audit and provenance record when new hotel content or art is added.
