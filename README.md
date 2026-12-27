# Super Enrique World

Super Enrique World is an original browser platformer starring Enrique, a relay technician restoring a night delivery signal across ten distinct worlds.

**Version 0.29.0** opens World 10, The Lanternwheel Circus, with five routes, seven original enemy and guardian kinds, fifteen optional stamps, ten relays, five synthesized arrangements, and mandatory/all-stamp replay fixtures. Its final guardian has a continuous dry arena, and the compact 320×640 menu keeps the complete Start route button visible without scrolling. The campaign now has 50 routes and 80 Field guide entries. See the [World 10 plan](docs/world-10-plan.md) and [progress evidence](docs/world-10-progress.md).

See the [Field guide authoring checklist](docs/field-guide.md) when adding catalog entries, stories, illustrations, unlock mappings, or regression coverage.

**Version 0.28.2** keeps the Start route button fully inside tall phone viewports by shortening the touch-menu intro on those layouts; it preserves the world note and route choices.

**Version 0.28.1** enlarges primary gameplay touch targets to 64–80 CSS pixels, including Talk and Fire, and verifies simultaneous move/jump input, direction sliding, safe bounds, and phone/tablet-sized layouts. The held state remains visible while a control is pressed.

**Version 0.28.0** refines The Nightbell Hotel by shortening all five routes by at least 25% while replacing empty stretches with layered platforms, five supported ordinary encounters, three moving belts, and two lifts per route. Stable route and stamp IDs, clue gates, guardian rules, checkpoints, and version-1 saves are preserved; the Thirteenth Floor still ends in a continuous dry arena. See the [World 9 plan](docs/world-9-plan.md) and [progress evidence](docs/world-9-progress.md).

**Version 0.27.1** fixes the Frostfall Range Frost Hare's patrol reset: after its two-hop bound, it turns and returns continuously to its takeoff point rather than snapping across the patrol range. Its original Canvas silhouette now reads more clearly as a long-eared hare with a heavy haunch, pale chest, visible paws, and a homeward-facing retreat. Decorative stride and snow puffs respect reduced motion; the original crouch/bound timings, collision width, stomp rule, IDs, and saves are preserved. See [the Frost Hare follow-up](docs/world-6-progress.md).

**Version 0.27.0** opens World 9, The Nightbell Hotel, with five routes following The Broodmind. Eleven clue conversations reveal each route's hidden staff exit; the new native dialog pauses play and supports keyboard and touch. Five original hotel scores, procedural Canvas scenery and encounters, and replay fixtures extend the campaign to 45 routes and 73 Field guide entries. See the [World 9 plan](docs/world-9-plan.md) and [progress evidence](docs/world-9-progress.md).

**Version 0.26.3** adds an in-guide detail view for each of the 65 entries, with original stories, larger illustrations, bounded zoom and native scroll panning. Locked silhouettes keep their identifying text and story private, while card focus returns predictably from Back and Escape.

**Version 0.26.2** sharpens the Field guide previews with a smoothed 3× canvas backing and consistent padded framing for Enrique, enemies, and power-ups. The Back to campaign control now sits in the guide header to make more room for the six-entry pages; all 65 entries and their campaign unlock behavior remain unchanged.

**Version 0.26.0** adds the Field guide: a paginated catalog of Enrique, every enemy, and every power-up, with silhouettes and route-based unlocks that follow campaign progress. Development mode opens all 65 entries and every implemented route for testing without changing the saved clears; production keeps normal progression.

**Version 0.25.1** fixes the Jade Canopy frog-leaper's landing glitch: after its leap, it now walks smoothly back to its takeoff point instead of snapping across the patrol range. A regression test covers the landing and cycle boundaries, and the jungle routes still clear through their deterministic replays.

**Version 0.25.0** gives Starfall Expanse its original procedural presentation: five full-height route backdrops and material palettes, continuous pale deck edges, open-space pits, gravity haze, readable laser gates and meteor shadows, five aliens, two semi-bosses and the exposed-crown Broodmind. Five theremin-and-synth arrangements and three guardian cues join the new map gradient, while focused recording-context tests cover every route, enemy phase, boss window and debris position without changing geometry, replay data or engine rules.

**Version 0.24.0** adds the Starfall Expanse engine without publishing new routes: validated low-gravity volumes, timed laser gates and falling debris, five deterministic aliens, two three-hit semi-bosses, and the six-hit Broodmind encounter. The level tool reports the new zones and replay usage, while all 35 existing routes and their replay behavior remain unchanged.

**Version 0.23.0** opens Ember Caldera: five lava routes that are each at least 27.5% longer than their Frostfall Range counterpart, three new traversal mechanics (lava fields whose surface rises on a timer, iron belts that push the floor, and geyser vents that launch you during their eruption half), five original enemies (ember slug, cinder bat, magma crab, ash wisp, obsidian hound), two three-hit semi-bosses (Forge Sentinel, Slag Golem) and The Emberwright, a six-hit forge finale whose arena heats up as it takes hits. Every route has a deterministic zero-retry replay that banks no stamps, `tests/ember.test.ts` proves each mechanic is required, and the world ships with its own procedural art (`ember-art.ts`, `ember-enemy-art.ts`) and five low-brass/anvil scores. See the [World 7 plan](docs/world-7-plan.md), [progress record](docs/world-7-progress.md), and [ember enemy catalog](docs/ember-enemy-catalog.md).

**Version 0.22.4** makes the Candy timing-tolerance gate deterministic: it drew jitter from `Math.random()`, so the same commit could score 44% or 56% against a 45% floor and turn `main` red on CI. It now uses a seeded PRNG (300 rounds: 0.563 / 0.500 / 0.817), which unblocks the Pages deployment.

**Version 0.22.3** makes each world's map unmistakable: the route panel now uses a full-panel gradient in the world's own hue with a diagonal weave, and the route cards are translucent so the tint shows through instead of covering almost all of it. Jade Canopy reads forest green and Frostfall Range ice blue at a glance.

**Version 0.22.2** fixes two campaign-menu defects: Candy World had no map palette (it reused the Workshop gradient, so switching worlds could look like nothing happened), and the panel re-centred because the route intro and world note had different heights per world. Every world now paints its own map background and both paragraphs reserve a fixed three-line / two-line block, so the menu never jumps in portrait or landscape.

**Version 0.22.1** rebuilds the campaign menu for six worlds: the world picker is now a compact row of numbered chips with the active world's title in the map header, so the panel fits a 320 px phone and never scrolls or bleeds off-screen. The route cards read 1–5 in order, and every chip keeps a 44 px touch target.

**Version 0.22.0** opens Frostfall Range: five snow routes that are each at least 28% longer than their Jade Canopy counterpart, three new traversal mechanics (ice decks that carry your run, deep powder that slows the step but lifts the jump, and timed blizzard channels that only let you jump during the lull), five original enemies (frost hare, icicle bat, snow burrower, rime ram, blizzard wisp), two three-hit semi-bosses (Frost Sentinel, Glacier Golem) and The Rimewarden, a six-hit bell-ice finale. Every route has a deterministic zero-retry replay that banks no stamps and, where a guardian holds the exit, defeats it; `snowEnemyPhase` keeps the guarded windows reproducible, and `src/snow.test.ts` proves each mechanic is required rather than decorative. See the [World 6 plan](docs/world-6-plan.md), [progress record](docs/world-6-progress.md), and [snow enemy catalog](docs/snow-enemy-catalog.md).

**Version 0.21.0** opens Jade Canopy: five jungle routes that are each 31% longer than their Sunspray Coast counterpart, two new traversal mechanics (mud that drags the run and shortens the jump, vine columns you climb by holding Jump), five original enemies (beetle charger, frog leaper, vine lash, spore moth, thorn pod), and The Strangler, a six-hit idol-and-fig guardian. Every route has a deterministic zero-retry replay that banks no stamps, and `jungleEnemyPhase` keeps guarded windows reproducible. See the [World 5 plan](docs/world-5-plan.md), [progress record](docs/world-5-progress.md), and [jungle enemy catalog](docs/jungle-enemy-catalog.md).

**Version 0.20.1** fixes the touch layout when a guardian supply cache grants pulse charges: the FIRE button now stacks above JUMP instead of joining the row, so the Jump button never shifts under a player's thumb.

**Version 0.20.0** opened Sunspray Coast: five beach routes that are each at least 34% longer than their Candy World counterpart, two new traversal mechanics (tide-drift planks and airborne shore surges), five original enemies (sand crab, gull diver, urchin warden, jelly drifter, shell spinner), and The Saltwarden, a six-hit guardian wearing the lighthouse lamp housing. Every route has a deterministic zero-retry replay that banks no stamps, and a new `beachEnemyPhase`/`beachStompGuarded` contract keeps guarded stomp windows reproducible. See the [World 4 plan](docs/world-4-plan.md), [progress record](docs/world-4-progress.md), and [beach enemy catalog](docs/beach-enemy-catalog.md).

**Version 0.19.0** rebuilds The Moldmaster as the Ascendente finale: a 6-second, three-stage fight of high leaps, steam flight, landing spills, and faster press attacks instead of a stationary wave loop. It also includes the upper-platform patrols across all five Candy World routes. Spun Sugar Tower publishes the remaining catalog enemies — lollipop sentries, meringue puffers, wafer gliders, cotton drifters, and jawbreaker skippers — across a vertical tower with three stamps. The Moldmaster closes the world with a six-hit gelatin guardian, alternating spill waves, a 1.9-second open crown, and a mold-press arena. All five Candy routes are now playable in sequence, with deterministic mandatory and all-stamp replays for each. The [candy enemy catalog](docs/candy-enemy-catalog.md), [creative level workflow](docs/level-quality-workflow.md), [enemy art record](docs/enemy-art-quality.md), and the [Candy Market](docs/candy-market-quality.md), [Cookie Ovens](docs/cookie-ovens-quality.md), [Syrup Canals](docs/syrup-canals-quality.md), [Spun Sugar Tower](docs/spun-sugar-tower-quality.md), and [Moldmaster](docs/the-moldmaster-quality.md) records distinguish implemented content from pending verification and playtesting. Development mode opens all implemented routes for testing; production retains sequential unlocks. Physical-device playtesting remains the release gate.

## Play

Use Node.js 24 from `.nvmrc` and a modern browser:

```sh
nvm install
nvm use
npm ci
npm run dev
```

Choose an open route on the campaign map and start play. The header's **Guide** button opens the Field guide; entries unlock when the first route that features them becomes available. The campaign contains 50 routes across ten worlds, with five slots per world. On Nightbell Hotel routes, approach each staff member or guest and press **E** or the visible **Talk** touch button to read their clue. The hidden staff exit appears after every route clue is found; the final route also requires defeating the Night Manager. Cleared routes can be replayed. Use Left/Right or A/D to move, Space or Z to jump, X to fire a pulse charge, and Escape or P to pause. Touch controls support simultaneous movement, jumping, and firing. Slide between the two direction buttons without lifting your thumb. Hold Jump to rise higher, land on enemies to stomp, and touch a relay to set a checkpoint. Guardian supply caches grant a one-hit shield or two pulse charges; pulse shots automatically target a nearby guardian during its vulnerable phase. Retry restores loose stamps and encounters. Progress stays on the current browser.

With `npm run dev`, all 50 routes and all 80 Field guide entries are available for testing without prerequisites or writing new clears. Opening the map does not mark anything cleared. `npm run preview` serves the production build and uses normal route-based unlocking.

Sound starts when you start play, respects the Game sound toggle, and pauses with the route. On iPhone or iPad, use Full screen for a larger playfield in either orientation. The [PWA runbook](docs/pwa-deployment.md) covers Home Screen installation and offline play.

| Command                | Purpose                                                       |
| ---------------------- | ------------------------------------------------------------- |
| `npm test`             | Run Node's focused gameplay and asset tests.                  |
| `npm run typecheck`    | Check TypeScript.                                             |
| `npm run lint`         | Lint source and tests.                                        |
| `npm run format:check` | Check Prettier formatting.                                    |
| `npm run check`        | Run typecheck, lint, formatting, and tests.                   |
| `npm run build`        | Build for `/super-enrique-world/`, the production Pages path. |
| `npm run test:pwa`     | Run the production offline regression in Chromium and WebKit. |
| `npm run preview`      | Serve the production build locally.                           |

See [the PWA and deployment runbook](docs/pwa-deployment.md) for path-prefixed preview, offline testing, worker updates, and GitHub Pages setup.

The [roadmap](docs/roadmap.md) records the MVP review, next route and art milestones, and physical iPhone/iPad release gates.

## World 10 · The Lanternwheel Circus

| Slot | Route             | Focus                                                     |
| ---- | ----------------- | --------------------------------------------------------- |
| 10-1 | Calliope Causeway | Pennant-marked parade rollers and Drumroll / Pennant Kite |
| 10-2 | Rigging Arcade    | Counterweighted lifts and Springheel Seal                 |
| 10-3 | Mirror Midway     | Streamer-marked updrafts and Paper Moon Moth              |
| 10-4 | Painted Big Top   | Familiar rigging, Velvet Strongbox, Brass Ring Marshal    |
| 10-5 | The Last Lantern  | Route rehearsal and the dry-arena Lanternwheel Keeper     |

The five routes each have three optional stamps and two relays. See the [World 10 plan](docs/world-10-plan.md) and [progress evidence](docs/world-10-progress.md).

## World 4 · Sunspray Coast

| Slot | Route                | Focus                                                 |
| ---- | -------------------- | ----------------------------------------------------- |
| 4-1  | Foamstep Beach       | Coral decks, tide-drift planks, first crabs and gulls |
| 4-2  | Driftwood Row        | Raft ferries, drift hand-offs, spinner turns          |
| 4-3  | Tidepool Terrace     | Shore surges, urchin windows, jelly crossings         |
| 4-4  | Saltglass Lighthouse | Lifts, spray arch, surge gallery, lamp stair          |
| 4-5  | The Saltwarden       | Six-hit guardian whose shell is the lamp housing      |

Every route is at least 34% wider than its Candy World counterpart and adds one
section rather than stretching existing ones. See [the World 4 plan](docs/world-4-plan.md),
[progress record](docs/world-4-progress.md), and [beach enemy catalog](docs/beach-enemy-catalog.md).

## World 5 · Jade Canopy

| Slot | Route          | Focus                                          |
| ---- | -------------- | ---------------------------------------------- |
| 5-1  | Rootfall Trail | Mud drag, first vine column, beetle chargers   |
| 5-2  | Fern Gully     | Frog leapers, shallow mud, the upper fern walk |
| 5-3  | Thorn Terrace  | Thorn pods, vine lashes, terrace climbs        |
| 5-4  | Sunken Shrine  | Flooded stairs, a root shaft, lash descents    |
| 5-5  | The Strangler  | Six-hit guardian whose bloom holds the relay   |

All five are 31% wider than their World 4 counterparts and add a section rather than
stretching existing geometry.

## World 6 · Frostfall Range

| Slot | Route          | Focus                                                       |
| ---- | -------------- | ----------------------------------------------------------- |
| 6-1  | Powder Pass    | Ice carry, deep powder, the first gust channel, frost hares |
| 6-2  | Icicle Hollow  | Powder shelves, ice ledges, icicle bats, buried burrowers   |
| 6-3  | Whiteout Basin | Gust channels, ram stampedes, wisps, the Frost Sentinel     |
| 6-4  | Glacier Vault  | Ice rooms, draft vents, the Glacier Golem                   |
| 6-5  | The Rimewarden | Six-hit bell-ice guardian; perches above the rime sheets    |

Every route is at least 28% wider than its Jade Canopy counterpart and adds a section
rather than stretching existing geometry. See [the World 6 plan](docs/world-6-plan.md),
[progress record](docs/world-6-progress.md), and [snow enemy catalog](docs/snow-enemy-catalog.md).

## World 7 · Ember Caldera

| Slot | Route            | Focus                                                     |
| ---- | ---------------- | --------------------------------------------------------- |
| 7-1  | Cinder Slope     | Lava swell timing, first belt, ember slugs                |
| 7-2  | Basalt Galleries | Belts over channels, cinder bats, magma crabs             |
| 7-3  | Fumarole Flats   | Geyser launches over lava, hounds, the Forge Sentinel     |
| 7-4  | Slagworks        | All three surfaces in halls, the Slag Golem               |
| 7-5  | The Emberwright  | Six-hit forge guardian; crown open between hammer strikes |

Every route is at least 27.5% wider than its Frostfall Range counterpart and adds a section rather
than stretching existing geometry. See [the World 7 plan](docs/world-7-plan.md),
[progress record](docs/world-7-progress.md), and [ember enemy catalog](docs/ember-enemy-catalog.md).

## Project

| Path                          | Purpose                                                                    |
| ----------------------------- | -------------------------------------------------------------------------- |
| `src/game/model.ts`           | Shared level types, movement, validation, and progress rules.              |
| `src/game/levels/index.ts`    | Campaign catalog, district data, and sequential unlock rules.              |
| `src/game/app.ts`             | Canvas rendering, game loop, DOM UI, and keyboard/multi-pointer controls.  |
| `src/game/run.ts`             | Fixed-step gameplay and encounter events, independent of the browser.      |
| `src/game/encounters.ts`      | Enemy patrol bounds, stomp and hit rules, and power-up contact.            |
| `src/game/audio.ts`           | Original synthesized music, game cues, and sound preference.               |
| `src/game/workshop-art.ts`    | Original workshop and shared encounter art.                                |
| `src/game/glasswater-art.ts`  | Glasswater scenery, moving surfaces, enemies, and Tidekeeper artwork.      |
| `src/game/snow-art.ts`        | Frostfall Range backdrops, decks, crevasses, ice, powder, gusts and waves. |
| `src/game/snow-enemy-art.ts`  | Snow enemy, semi-boss and Rimewarden artwork.                              |
| `src/game/ember-art.ts`       | Ember Caldera backdrops, lava, belts, geysers, crevasses and shockwaves.   |
| `src/game/ember-enemy-art.ts` | Ember enemy, semi-boss and Emberwright artwork.                            |
| `src/game/progress.ts`        | Versioned local progress storage with graceful failure.                    |
| `public/character/`           | User-created atlas and map, preserved byte-for-byte.                       |
| `public/icons/`               | Install icons composed from the supplied character atlas.                  |
| `tests/`                      | Asset, movement, route, retry, completion, and persistence tests.          |
| `.github/workflows/pages.yml` | Main-branch-only GitHub Pages build and deployment.                        |

Read the [game design](docs/game-design.md), [architecture](docs/architecture.md), [stack decision](docs/adr/0001-browser-game-stack.md), [roadmap](docs/roadmap.md), and [asset provenance](docs/asset-provenance.md).

The [World 2 plan](docs/world-2-plan.md) records the five-level arc and quality gates for future worlds.

## Create a level

The [level creator guide](docs/level-creator.md) covers level data, the content catalog, validation, replay files, asset provenance, and adding routes to the campaign map. Run `npm run level -- catalog` to get started.
