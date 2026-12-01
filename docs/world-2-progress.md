# Glasswater milestone record · 0.11.0

## Pulse impact animation · 0.11.7

Pulse fire now flies along an energized, branching trail before bursting into a short crown-side impact ring and sparks. The reduced-motion presentation preserves the shot direction and hit marker without decorative travel. Combat rules and the effect's bounded lifetime are unchanged.

## Guardian supply caches · 0.11.6

Guardian arenas now produce limited-time shield or pulse caches from deterministic route-and-boss seeds. Pulse shots auto-target a nearby guardian during its vulnerable phase, respect one-hit-per-cycle protection, and are usable with X on keyboard or FIRE on touch. Retry keeps guardian damage and resets loose caches and ammunition. Focused tests cover deterministic spawning, collection, input cancellation, blocked shots, and cycle limits.

## Crisp character rendering · 0.11.5

- Enrique's sprite destination edges now snap to device-backed canvas pixels each frame, and Canvas uses high-quality sprite resampling where supported. This reduces movement softness without changing the supplied atlas or disabling its smooth shading.
- Added a regression test for horizontal and vertical pixel alignment. `npm run check` passes all 93 tests; `npm run build` passes.

## Stable world switching · 0.11.4

- World 1 and Glasswater now share one five-slot, three-row route path. World 2 no longer expands to five full-width rows, so switching regions preserves the map's shape and menu position.
- Added a route-map layout regression test and advanced the game version to 0.11.4. `npm run check` passes all 92 tests; `npm run build` passes.

## Desktop menu fit · 0.11.3

- The desktop campaign menu now uses a balanced two-column composition for the title and world route map. Short desktop windows hide secondary copy and tighten the map so switching to Glasswater does not require page scrolling.
- The desktop layout regression is covered in `tests/fullscreen-touch.test.ts`; the full suite passes 91 tests in version 0.11.3.

## UX tuning · 0.11.2

- Touch-first document and menus fit the dynamic viewport without page/panel scroll; short landscape places the title and route map side by side.
- Touch play suppresses transient banners so pickups, hits, deaths, and route notices never cover the playfield; screen-reader announcements remain in the live status. Boss health/phase and collection counts stay in the HUD.
- Tidekeeper now crosses 170 logical pixels to alternating lanes while charging, sends its wave from its current position, holds its crown open for 2.1 seconds, then eases back to center. Its 5.4-second rhythm still permits one hit per cycle.
- The upstream v0.11.1 fix restored the Colossus' 46-pixel combat height to match its drawn body; a focused regression test protects the hitbox.

## UX verification state

- `npm ci`, `npm run check` (90 tests), `npm run build`, and `git diff --check` pass. All five World 2 routes pass the level authoring validator.
- The production preview at `/super-enrique-world/` returned HTTP 200. A visual browser inspection could not be completed because the browser access host was unavailable and Safari access was denied in this session.
- Physical iPhone/iPad playtesting remains a release gate; the CSS regression checks do not replace visual device review.

## World expansion

- Completed the five-route world catalog: Lantern Landing, Turning Gardens, Rainbell Canopy, Reservoir Approach, and The Tidekeeper. The existing ordered campaign map continues to gate routes by clear and preserves old save IDs.
- Added four authored routes, a sequential introduction to lift travel and airborne updrafts, and distinct backgrounds/palettes for garden machinery, rainbell canopy, moonlit reservoir, and the Tidekeeper arena.
- Added Shellbud as a new stomp encounter and The Tidekeeper as a six-hit boss with alternating, jumpable floor waves, visible warning/charge/open states, crown hit feedback, and a post-defeat route goal.
- Added original local music arrangements for every Glasswater route. Assets remain Canvas and Web Audio compositions; no external runtime dependencies were added.
- Added moving lift carry and air-only updraft force. Checkpoints remain on fixed terrain; Rainbell's relays sit on its safe decks.

## Current verification state

- `npm ci`, `npm run typecheck`, `npm run lint`, `npm run format:check`, and `npm run build` pass. The level authoring validator passes all five World 2 routes.
- The automated test suite and deterministic route replays were not run in this iteration. Their completion remains a release gate.
- The 0.10.0 foundation evidence below remains historical evidence for Lantern Landing and prior browser coverage; it does not establish that routes 7–10 pass those gates.
- Open gates: mandatory/all-stamp replays, route-by-route visual review, boss attack playtest, PWA offline check for the new worker cache, and physical iPhone/iPad playtesting.

## 0.10.0 foundation history

- Stable two-world catalog with five slots per world; World 1 route IDs, save schema and stamp IDs are unchanged.
- World navigation with a locked World 2 preview and clear development status. Lantern Landing was the only playable World 2 route in this release. Clearing Storm Crown unlocks it.
- Lantern Landing: five safe stone terraces, four short canal gaps, upper garden walkways, two permanent recovery lanterns, three optional stamps, and a ferry introduced above safe ground.
- Deterministic horizontal ferries with eased travel, boarding rests, grounded rider carry, normal jumps and one-way underside passage. Retry resets their clock.
- Reedling patrols pause at their endpoints; Pollen Moths hover between endpoints. Both have original art and stomp behavior.
- Original greenhouse roof bays, foliage, seed lamps, glass/stone decks, canals and a local score. Decorative motion honors reduced motion.
- Completion copy distinguishes the unfinished first milestone from a complete campaign.

## Verification evidence

- npm ci, npm run check (84 tests), and npm run build pass.

- Mandatory and all-stamp fixtures in tests/fixtures both clear with enemies active and zero retries. The mandatory replay takes no stamps or power-ups.
- Tests cover ferry rider stability across a full seven-second round trip, jumping off, upward passage, descending landing, invalid ferry data, five world slots and a legacy Storm Crown save unlocking Lantern Landing. Existing World 1 rule/replay tests remain part of the check.
- Production Pages-subpath WebKit runs cleared the all-stamp route in iPhone 15 portrait (393×852), landscape (852×393) and iPad (1180×820); Chromium cleared it at 1440×900. Screenshots were reviewed. A subsequent landscape run verified the simplified background and unfinished-world completion copy.
- Separate WebKit checks covered a locked preview, old saves, minimum start target size, no page-width overflow at 320×568, phone landscape and tablet sizes, pause/resume, and a worker-controlled offline load of version 0.10.0 and Lantern Landing.
- Character assets are unmodified. Built output is approximately 656 KiB on disk, below the 2 MiB target. Frame pacing on real hardware has not been measured.

## Open gates

This is a playable foundation, not a completed world or physical-device release. Physical iPhone/iPad playtesting, Home Screen gestures, audio mix, performance measurement, and first-time player observation remain open. Touch manipulation has prior campaign coverage; repeat two-thumb comfort testing on hardware for the ferry before adding more moving terrain.

## Remaining quality work

The new routes and mechanics are implemented, but release gates below are not all verified. Run each route through deterministic zero-retry and all-stamp replays; specifically stress lift rider collision, vent entry/exit, and boss attacks with frame hitches. Revisit geometry based on those failures, then do the physical iPhone/iPad and first-time-player gates.

Use the [World 2 plan](world-2-plan.md) for creative direction and the [quality standards](quality-standards.md) as release gates. Add routes to the playable catalog only after their validation and replay evidence passes.
