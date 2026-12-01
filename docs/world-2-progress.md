# Glasswater milestone record · 0.10.0

## Implemented

- Stable two-world catalog with five slots per world; World 1 route IDs, save schema and stamp IDs are unchanged.
- World navigation with a locked World 2 preview and clear development status. Only Lantern Landing is registered as playable in World 2. Clearing Storm Crown unlocks it. Unpublished slots cannot start or save a clear.
- Lantern Landing: five safe stone terraces, four short canal gaps, upper garden walkways, two permanent recovery lanterns, three optional stamps, and a ferry introduced above safe ground.
- Deterministic horizontal ferries with eased travel, boarding rests, grounded rider carry, normal jumps and one-way underside passage. Retry resets their clock.
- Reedling patrols pause at their endpoints; Pollen Moths hover between endpoints. Both have original art and stomp behavior.
- Original greenhouse roof bays, foliage, seed lamps, glass/stone decks, canals and a local score. Decorative motion honors reduced motion.
- Completion copy reports more routes in development rather than claiming that the unfinished world is complete.

## Verification evidence

- npm ci, npm run check (84 tests), and npm run build pass.

- Mandatory and all-stamp fixtures in tests/fixtures both clear with enemies active and zero retries. The mandatory replay takes no stamps or power-ups.
- Tests cover ferry rider stability across a full seven-second round trip, jumping off, upward passage, descending landing, invalid ferry data, five world slots and a legacy Storm Crown save unlocking Lantern Landing. Existing World 1 rule/replay tests remain part of the check.
- Production Pages-subpath WebKit runs cleared the all-stamp route in iPhone 15 portrait (393×852), landscape (852×393) and iPad (1180×820); Chromium cleared it at 1440×900. Screenshots were reviewed. A subsequent landscape run verified the simplified background and unfinished-world completion copy.
- Separate WebKit checks covered a locked preview, old saves, minimum start target size, no page-width overflow at 320×568, phone landscape and tablet sizes, pause/resume, and a worker-controlled offline load of version 0.10.0 and Lantern Landing.
- Character assets are unmodified. Built output is approximately 656 KiB on disk, below the 2 MiB target. Frame pacing on real hardware has not been measured.

## Open gates

This is a playable foundation, not a completed world or physical-device release. Physical iPhone/iPad playtesting, Home Screen gestures, audio mix, performance measurement, and first-time player observation remain open. Touch manipulation has prior campaign coverage; repeat two-thumb comfort testing on hardware for the ferry before adding more moving terrain.

## Next implementation sequence

1. Turning Gardens: vertical lifts and Shellbud, with dedicated rider/ceiling/wall/reset regressions and separate main/all-stamp replays.
2. Rainbell Canopy: bounded updraft zones, introductory safe-floor lesson and readable glide landings.
3. Reservoir Approach: combine verified movement mechanics with safe rests between encounters.
4. The Tidekeeper: separate attack-state module, staged seed/water attacks, six crown stomps and original defeat transformation.

Use the [World 2 plan](world-2-plan.md) for creative direction and the [quality standards](quality-standards.md) as release gates. Add routes to the playable catalog only after their validation and replay evidence passes.
