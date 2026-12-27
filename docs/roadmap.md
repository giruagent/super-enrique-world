# Roadmap

## World 10 · The Lanternwheel Circus (0.29.0)

Implemented campaign content adds five authored route records after Nightbell, the seven original circus kind IDs, fifteen route stamp IDs, ten relay IDs, procedural Canvas scenery and silhouettes, and local synthesized route / guardian cues. The final route validator enforces a continuous permanent dry arena with all authored rewards before the Keeper. Current verification is recorded in [world-10-progress.md](world-10-progress.md); route replay, production preview, offline, and physical-device evidence remain gates until recorded there.

Super Enrique World should feel like a crafted side-scrolling platformer on an iPhone or iPad. Keep the fast retries, expressive jumps, and optional exploration associated with 16-bit platformers. Build the world around Enrique, the workshop districts, and their original machinery, music, and artwork.

## Project review

| Finding                                                                                       | Impact                                                                                       | Response                                                                                                                               |
| --------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------- |
| All three MVP routes use roughly the same terrace cadence.                                    | Players learn the jump, then repeat it with little change in rhythm or strategy.             | Introduce distinct encounter patterns now. Rebuild a full route around one signature traversal mechanic before expanding the campaign. |
| The MVP lacks enemy encounters, power-ups, and reaction sounds.                               | Movement has few decisions between ledges, and successful actions get little feedback.       | Ship readable stomp targets, two optional power-ups, and action cues in 0.4.0.                                                         |
| The route geometry and presentation share the same template.                                  | The campaign reads as three palette variations.                                              | Add district silhouettes and surfaces now, then commission or produce an original environment tile and prop kit for each district.     |
| Touch controls and fullscreen have emulator coverage. Physical Apple validation remains open. | Home Screen launch, Safari chrome, interruptions, and thumb comfort can differ on hardware.  | Treat physical iPhone and iPad runs as a release gate.                                                                                 |
| Canvas orchestration mixes run events, DOM state, and drawing.                                | Route–enemy interactions are harder to exercise automatically than isolated collision logic. | Keep domain rules testable and extract a complete simulation step before adding moving terrain, branching paths, or bosses.            |

## 0.4.0 · Workshop encounters

The first upgrade adds buffered jumps, a short ledge grace period, stable relay checkpoints, winders, latch drones, a one-hit shield, and a timed spring coil. Counterweight Yard and Roofline Exchange gain upper routes. Every district gets original layered scenery, material details, an instrumental loop, and action cues. The build retains the version-1 campaign save. The sound toggle uses a separate local preference.

**Milestone gate.** Verify patrol and collision rules, optional progression, touch input, pause and restart, worker-controlled offline play, and sound in the production build. Record hardware gaps explicitly.

## 0.5.0 · Dye Steps showcase

Dye Steps now opens with a wide loading deck and its first winder, offers an optional upper cloth walk after the first relay, and ends with a short combination of patrols and gap timing. It has original loom façades and stitched decks, a longer score, and the same saved route and stamp IDs.

The fixed-step attempt model now drives both production play and automated campaign replays. Solid decks block side entry, Enrique’s visible feet align with the collision floor, and touch players can slide a thumb between directions. Replays cover every route with enemies active and zero stamps, power-ups, or retries. An additional replay collects all three Dye Steps stamps.

**Next milestone gate.** Watch at least three first-time players complete Dye Steps on physical iPhone or iPad without coaching. Record the location and conditions of each missed input, hard-to-read encounter, or hidden landing. Test Safari and Home Screen mode with simultaneous touches, rotation, and offline restart before using Dye Steps as the template for the Yard.

## 0.6.0 · Campaign expansion

Ember Terminal adds Skitters, Hoppers, the Copper Furnace and Night Sentinel, two power-ups, and an original score. A campaign map replaces route selection. Lantern beacons and signal launch capsules replace the flag and doorway visuals. The level creator CLI provides a catalog, draft generator, validator, and replay runner for future agents.

Automated replay and production WebKit/Chromium checks clear all four routes with zero retries. Responsive map and offline checks cover emulated phones, tablet, and desktop. Physical iPhone/iPad validation remains open.

## 0.8.0–0.8.1 · Guardian combat and defeat feedback

Storm Crown introduced the six-hit Storm Colossus. Its charge cycle now transitions continuously as it changes direction, with a longer readable warning and a single stomp window per cycle. Boss damage persists across retries. Player defeat plays the supplied hurt animation before the relay retry; guardian defeats dissolve with original sparks before route completion.

## 0.9.0 · Five-route quality pass

Reviewed complete mandatory runs through all five districts, upper stamp paths, retries, combat and camera behavior. The pass adds vertical jump framing, separates boss health from power status, corrects falling sprite position and boss edge culling, and polishes landing, pickup, victory, and launch animation. Yard hoists and shaft markings replace incomplete scenery. Physical iPhone/iPad validation remains a release task.

## 0.9.1 · Power-up visual identity

Replaced the generic protection ring with readable equipment tied to each active power: hovering relay plates, spring boots, a silk scarf that opens into a glider while descending with Jump held, and directional copper overdrive trails. Effects respect reduced motion and combine when powers overlap. The character atlas and map remain unchanged.

## 0.9.2 · Storm Crown clarity and balance

Removed the second inherited house from Storm Crown where it visually crossed the bridge gap. Extended the Colossus open crown window to 1.2 seconds within a 3.5-second cycle to make its six-hit finale more forgiving.

## 0.9.3 · Colossus hit feedback

A successful Storm Colossus stomp now compresses and recoils its armor, flashes the crown, and throws a short expanding burst of shards. The effect lasts 0.42 seconds and avoids repeated flashing.

## 0.11.0 · Glasswater Conservatory

Follow the [World 2 plan](world-2-plan.md) for levels 6–10. Every world contains five levels, with a boss finale in its fifth level. The 0.11.0 branch implements all five routes, original scenery/music, lift and updraft mechanics, Shellbud, and the Tidekeeper encounter. Automated route replays, production offline verification, and physical-device playtesting remain. See the [milestone evidence](world-2-progress.md) and [quality standards](quality-standards.md).

## 0.11.2 · Touch-first play and Tidekeeper movement

Touch layouts lock to the dynamic viewport and keep the campaign map usable without page or panel scrolling, including short landscape screens. Routine combat and collection messages no longer cover the playfield; the HUD and accessible status remain authoritative. The Tidekeeper now travels between alternating arena lanes during its charge, launches its wave from that lane, holds its crown open, and returns to center. Its single-hit-per-cycle timing remains readable. Physical iPhone/iPad playtesting and production offline review remain open.

## 0.11.3 · Desktop campaign menu fit

Fit world selection and route details into desktop viewports without page or menu scrolling. Use a two-column title and route map, with compact variants for short desktop windows.

## 0.11.4 · Stable world switching

Keep every world's five routes in the same three-row campaign-map path so switching worlds preserves menu height and route positions.

## 0.11.5 · Crisp character rendering

Use high-quality atlas resampling and snap Enrique's rendered sprite edges to the canvas backing-store pixel grid while preserving the smooth, painted art.

## 0.11.6 · Guardian supply caches

Boss encounters now produce deterministic, limited-time shield and pulse caches. Pulse shots auto-target nearby guardians, obey open-crown windows and one-hit-per-cycle rules, and work from a dedicated touch control or X key. Focused tests cover repeatable drops, collection, input tap edges, blocked shots, and boss-cycle limits.

## 0.11.7 · Pulse impact animation

Replace the static pulse trace with a fast electric projectile and a readable impact burst. Reduced motion keeps the shot line and hit marker static. The animation remains inside the existing bounded effect lifetime and does not change combat timing.

## 0.14.0 · Cookie Ovens

Candy World's second route replaces the market street with a two-tier oven gallery. Four gummy launches lead into a low oven floor punctuated by short gaps; three stepped cooling racks hold the optional stamps, overdrive, and spring. Licorice rollers patrol below the racks, while isolated sugar hoppers guard the late floor. The route adds an original brick-and-ember background, matching hazard pit, and a local oven-bell score. Mandatory and all-stamp replays clear with zero retries. See [Cookie Ovens quality](cookie-ovens-quality.md); the remaining three routes and boss are still unimplemented.

## 0.14.1 · Enemy art quality

Reworked every ordinary enemy in the Workshop, Glasswater, and Candy districts with distinct silhouettes, darker rims, directional facing, and readable warning or movement postures. The licorice roller now shows a coiled wheel with cream and red bands, the sugar hopper a faceted crystal, the reedling a leaf mantle and satchel, and the workshop machines visible keys, rotors, coils, and lenses. Reduced motion preserves phase cues while freezing decoration. See [Enemy art quality](enemy-art-quality.md); collision bodies, replays, and boss art are unchanged.

## 0.15.0 · Candy enemy catalog

Ten new ordinary candy enemies are implemented as reusable engine kinds with original procedural art and deterministic cycles: taffy puller, caramel drip, marshmallow bobber, licorice eel, gumdrop sentry, lollipop sentry, cotton drifter, wafer glider, meringue puffer, and jawbreaker skipper. Guarded stomp windows, expanding taffy/meringue bodies, flying patrol validation, and a wider patrol-reach check are shared rules. Art and behaviour tests cover every kind, and a production contact sheet was inspected. No published route places them yet; Syrup Canals and Spun Sugar Tower remain unimplemented. See [Candy enemy catalog](candy-enemy-catalog.md).

## 0.16.0 · Syrup Canals

Candy World's third route publishes the first group of catalog enemies: taffy pullers, caramel drips, licorice eels, marshmallow bobbers, and gumdrop sentries. Five quays and two optional upper walks carry three stamps and two lanterns through a canal lock. The mandatory route clears with no power-ups, and the all-stamp route banks all three IDs without a retry. See [Syrup Canals quality](syrup-canals-quality.md). Spun Sugar Tower and The Moldmaster remain unimplemented.

## 0.17.0 · Spun Sugar Tower and The Moldmaster

Candy World completes. Spun Sugar Tower publishes the remaining five catalog enemies across a vertical tower with two gummy balconies and three stamps. The Moldmaster adds a six-hit gelatin guardian with a 5-second warning/charge/open/recover cycle, an alternating floor spill, a safe arena perch, guardian supply caches, and a `completion: "guardians"` finale. Both routes have deterministic mandatory and all-stamp replays, and the full five-route Candy campaign is now playable in sequence. See [Spun Sugar Tower quality](spun-sugar-tower-quality.md) and [The Moldmaster quality](the-moldmaster-quality.md).

## 0.18.0 · Candy platform patrols

Reviewed all five Candy routes and added standing enemies to optional upper platforms: a sugar hopper and lollipop in Candy Market, a sugar hopper in Cookie Ovens, a gumdrop balcony in Syrup Canals, a meringue and lollipop in Spun Sugar Tower, and a mold-press gumdrop in The Moldmaster. Mandatory and all-stamp replays were re-run; only Syrup Canals needed a re-timed stamp jump. `npm run check` passes with 164 tests.

## 0.19.0 · Moldmaster Ascendente

The Candy finale is no longer static. The Moldmaster now advances through three stages: high leaps with landing spills, steam flight above the arena ledges with a dive back to center, and a faster press stage, each with a single open-crown stomp window in a 6-second cycle. Airborne side contact is harmless; the spill and landing posture carry the threat. New wings, steam jets, stage marks, and two attack rhythms were added. Mandatory and all-stamp replays were regenerated and both clear with six hits; production Chromium playback clears both. See [The Moldmaster quality](the-moldmaster-quality.md).

## Next · District identity

Build the Yard around a telegraphed moving hoist and Roofline around alternate roof elevations after the Dye Steps device pass. Add one enemy variant that changes an existing jump decision, then introduce it in isolation before combining it with other threats. Use an authored placement and a short wait for its first safe crossing. Extend the campaign overview with secret-route discoveries without gating the ending behind collection.

**Milestone gate.** Verify a legal no-power-up, zero-stamp clear on every route with enemies active. Playtest optional routes for readability and rewarding detours. Confirm that pre-0.4.0 saves still unlock the same routes and retain all banked stamps.

## 1.0 · Apple-device release

Run the [PWA runbook](pwa-deployment.md) on a recent iPhone and iPad in portrait, landscape, Safari, and the Home Screen app. Cover simultaneous inputs, rotation while paused, mute persistence, an interruption and resume, offline relaunch, and an update while a session is open. Record model, OS, display mode, and outcome. Also cover desktop keyboard play.

Target a 60 Hz simulation, approximately 16.7 ms per frame on the supported test devices, and a fully precached build of at most 2 MiB transferred. Investigate repeatable stalls before increasing texture or audio budgets. Finish when mandatory paths and relays are readable, each district plays differently, and all five routes can be completed with sound muted and the network disabled.

## Earlier releases

0.1.0 established the static foundation. 0.2.0 shipped Dye Steps and offline play. 0.3.0 added the three-district campaign with sequential unlocks. 0.3.3 added iOS gesture handling and uniform fullscreen scaling.

## 0.20.0 · Sunspray Coast

World 4 opens after The Moldmaster with five routes that are each at least 34% wider than their Candy counterpart and add a section rather than stretching existing geometry. Foamstep Beach teaches tide-drift planks on safe ground before placing them over surf; Driftwood Row adds raft ferries and drift hand-offs; Tidepool Terrace introduces airborne shore surges, urchin windows, and jelly crossings; Saltglass Lighthouse combines lifts, a spray arch, a surge gallery, and spinner stairs; The Saltwarden closes the world with a six-hit guardian whose shell is the lamp housing.

Two engine mechanics were added with hard limits: `Platform.drift` (±60 px/s, wall-safe, applied before the player step) and `Level.surges` (eased airborne push, ±240 px/s, period ≥ 2s). Five original enemies ship with deterministic phases and guarded stomp windows. Every route has a zero-retry mandatory replay that banks no stamps, `npm test` passes with 177 tests, and the production build was inspected at the Pages subpath. Physical-device playtesting and all-stamp replay fixtures remain open gates. See [World 4 plan](world-4-plan.md), [progress](world-4-progress.md), and [beach enemy catalog](beach-enemy-catalog.md).

## 0.21.0 · Jade Canopy

World 5 follows The Saltwarden inland: five routes that are each 31% wider than their Sunspray Coast counterpart. Rootfall Trail teaches mud drag and the first vine column; Fern Gully adds frog leapers and a vine-borne upper walk; Thorn Terrace introduces thorn pods and vine lashes; Sunken Shrine combines flooded stairs, a root shaft and lash descents; The Strangler closes the world with a six-hit idol-and-fig guardian.

Two mechanics were added with hard bounds: `Level.muds` (55% ground damping, 78% jump impulse, ≥60px wide) and `Level.vines` (55px/s fall clamp, 90px/s climb while Jump is held, ≥44×40px). Five original enemies ship with deterministic phases and guarded windows. Every route has a zero-retry mandatory replay that banks no stamps; `npm test` passes with 191 tests. Mud at a takeoff edge and a 40px drop behind a 60px gap were caught by the solver and re-authored. Physical-device playtesting and all-stamp replay fixtures remain open gates. See [World 5 plan](world-5-plan.md), [progress](world-5-progress.md), and [jungle enemy catalog](jungle-enemy-catalog.md).

## 0.22.0 · Frostfall Range

World 6 follows The Strangler above the cloud line: five snow routes that are each at least 28% wider than their Jade Canopy counterpart. Powder Pass teaches ice carry, deep powder and the first gust window; Icicle Hollow adds powder shelves, ice ledges, icicle bats and buried burrowers; Whiteout Basin owns the gust corridor and the ram stampedes and ends at the Frost Sentinel; Glacier Vault splits the three surfaces into rooms and adds the Glacier Golem; The Rimewarden closes the world with a six-hit bell-ice guardian whose crown only opens between tolls.

Three mechanics were added with hard bounds: `Level.ice` (signed carry up to 34% of run speed, 180 px/s² ramp, 260 px/s² airborne decay), `Level.powders` (70% ground step, 118% jump impulse, ≥60px wide) and `Level.gusts` (binary window in the first half of a ≥2.6s period, 20–140 px/s). Five original enemies ship with deterministic phases and guarded windows, two three-hit semi-bosses keep the drumbeat before the finale, and every route has a zero-retry mandatory replay that banks no stamps; `npm test` passes with 240 tests. Ice gaps of 104–108 px, powder step-ups of 60 px and gust lulls are proven necessary by `src/snow.test.ts`. Physical-device playtesting and all-stamp replay fixtures remain open gates. See [World 6 plan](world-6-plan.md), [progress](world-6-progress.md), and [snow enemy catalog](snow-enemy-catalog.md).

## 0.23.0 · Ember Caldera

World 7 takes the relay below the cloud line into a live caldera: five routes each at least 27.5% wider than Frostfall Range. Three mechanics ship with hard bounds — `Level.lavas` (a surface that rises and falls on a 4 s+ period and retries the run on contact), `Level.belts` (30–90 px/s of grounded push) and `Level.geysers` (300–380 px/s launches inside the eruption half) — plus five ember enemies, two three-hit semi-bosses and the six-hit Emberwright, whose arena heats up as it takes hits.

Every route validates clean and clears through the repository replay tool with zero retries and zero stamps; the guardian routes defeat their semi-boss and the finale lands six crown stomps. Fifteen stamps are reachable, the twelve-art review fixed lava brightness, belt chevrons and forge contrast, and `npm test` passes with 292 tests. Physical-device playtesting and all-stamp replay fixtures remain open gates. See [World 7 plan](world-7-plan.md), [progress](world-7-progress.md), and [ember enemy catalog](ember-enemy-catalog.md).

## 0.25.0 · Starfall Expanse art and audio

World 8 receives five full-height procedural backdrops with distinct celestial bodies and horizon silhouettes, route-specific deck seams, glowing floats and feathered space pits, plus low-gravity motes, mechanically readable laser gates and meteor trails with growing deck shadows. Five original aliens, the Sentinel Drone, Hive Guardian and Broodmind use posture and exposed-crown silhouettes for guarded windows; five local theremin-and-synth scores, three boss cues and the campaign-map gradient complete the presentation. `tests/star-art.test.ts` records palette coverage, portrait-height fills, all route and enemy phases, boss open/guarded differences and exact debris placement, with level geometry, replays and engine contracts unchanged.

## 0.25.1 · Jade Canopy frog animation fix

The frog-leaper now returns to its takeoff point through a continuous, animated retreat after each leap rather than snapping across the patrol range. A regression test checks position continuity at landing, retreat, and cycle boundaries; all deterministic jungle route replays continue to clear.

## 0.26.0 · Field guide

The new Field guide catalogs Enrique, every enemy kind, and every power-up with small in-game previews, category filters, and six-entry pages. Names and descriptions stay concealed behind silhouettes until the entry's first campaign route becomes available; route progression continues to use the existing local save. Vite development mode opens every implemented route and all 65 guide entries for testing without modifying saved clears. The guide uses keyboard-accessible controls and follows the campaign's existing unlock rules in production.

## 0.26.2 · Field guide preview fidelity

Keep the complete 65-entry catalog, six entries per page, and existing progression behavior while replacing pixelated, cropped thumbnails with smoothed previews rendered from a 128×96 logical frame into a 384×288 backing canvas. A shared padded fit helper frames enemy hitboxes, atlas art, and power-up art consistently, using the same preview time for enemy bounds and drawing. Move Back to campaign into the dialog header to give the previews more vertical room while retaining keyboard close, Escape, and focus return.

## 0.26.3 · Field guide stories and detail view

Every existing catalog entry opens a detail view inside the Field guide with its own short story and a larger 768×576 backing canvas rendered from the shared 128×96 logical frame. Bounded 1×–2.5× zoom uses native overflow scrolling for panning; Back and Escape restore focus to the opening card, and Escape from the list still closes the guide. Locked entries remain inspectable silhouettes with no title, description, or story leak. Preserve the existing entry IDs, six-entry list, route unlocks, save format, and production worker. The canonical [Field guide authoring checklist](field-guide.md) records the required catalog, story, art/preview, unlock, provenance, and test work for future entries.

**Verification gate.** Run focused story/catalog tests and browser coverage for zoom, privacy, focus, Escape, and compact landscape. Keep the existing production preview-resolution and worker-controlled offline checks green. Physical-device testing remains a release gate.

## 0.27.0 · The Nightbell Hotel

World 9 follows Starfall Expanse with five routes at the matching World 8 widths, eleven clue conversations, hidden clue-gated staff exits, five deterministic hotel enemy kinds, two three-hit guardians, and the six-hit Night Manager. It reuses belt and lift simulation, the four existing powers, and the existing version-1 save. `docs/world-9-plan.md` defines the 31-decision scorecard target and authoring contract; `docs/world-9-progress.md` records replay, browser, PWA, and device evidence. Physical iPhone/iPad play remains a release gate.

## 0.27.1 · Frost Hare continuity and art

Frostfall Range's Frost Hare no longer parks at the end of its bound and jumps back across its full patrol range when the cycle wraps. It now has a deterministic one-second retreat to its takeoff point, keeps the original outbound timing and collision width, turns to face the retreat, and uses a clearer original Canvas hare silhouette. The regression test checks enemy-bound continuity at the crouch, bound, retreat, and cycle boundaries. All five snow-route validators, audits, and mandatory replays pass; physical iPhone/iPad play remains a release gate.

## 0.28.0 · Nightbell Hotel compact route pass

All five Nightbell routes are at least 25% shorter than their Starfall counterparts while retaining their route slots, clue conversations, hidden exits, guardian rules, checkpoint and stamp IDs, and version-1 save compatibility. Route-specific short decks and upper shelves replace long empty runs; five supported hotel patrols, three belts, and two lifts per route spread movement and encounters across the walk. The Thirteenth Floor keeps a recoverable approach and a continuous dry Night Manager arena. Deterministic mandatory and all-stamp replays remain the acceptance gate; physical-device playtesting stays open.
