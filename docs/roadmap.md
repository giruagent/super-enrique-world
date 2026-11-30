# Roadmap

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

## 0.5 · One finished showcase route

Rework Dye Steps as three distinct beats. Teach stomping in a safe opening, combine winders with ledge timing after the first relay, and make the finale a short test of mechanics already introduced. Give the optional stamp route a readable entrance, a distinct risk, and an obvious return to the main path. Use route-specific geometry and adjust repeated terrace spacing based on recorded playtests.

Create an original tile kit with cloth awnings, workshop façades, copper housings, terrain edges, and animated relay lighting. Commission or compose a longer musical arrangement with a restrained mix, recognizable action cues, and a clear finish sting. Keep the existing Canvas/Vite stack while extracting a deterministic encounter-and-run step and an environment renderer.

**Milestone gate.** Watch at least three first-time players complete the route on physical iPhone or iPad without coaching. Record where they miss jumps, misread an enemy, or lose sight of the landing. Aim for a visible landing zone before committing to each mandatory jump and a meaningful encounter or change of rhythm in each route segment. Verify reduced-motion play and offline restart.

## 0.6 · District identity and replay

Build the Yard around a telegraphed moving hoist and Roofline around alternate roof elevations. Add one enemy variant that changes an existing jump decision, then introduce it in isolation before combining it with other threats. Use an authored placement and a short wait for its first safe crossing. Add a campaign overview that shows completed routes and banked stamps without gating the ending behind collection.

**Milestone gate.** Verify a legal no-power-up, zero-stamp clear on every route with enemies active. Playtest optional routes for readability and rewarding detours. Confirm that pre-0.4.0 saves still unlock the same routes and retain all banked stamps.

## 1.0 · Apple-device release

Run the [PWA runbook](pwa-deployment.md) on a recent iPhone and iPad in portrait, landscape, Safari, and the Home Screen app. Cover simultaneous inputs, rotation while paused, mute persistence, an interruption and resume, offline relaunch, and an update while a session is open. Record model, OS, display mode, and outcome. Also cover desktop keyboard play.

Target a 60 Hz simulation, approximately 16.7 ms per frame on the supported test devices, and a fully precached build of at most 2 MiB transferred. Investigate repeatable stalls before increasing texture or audio budgets. Finish when mandatory paths and relays are readable, each district plays differently, and all three routes can be completed with sound muted and the network disabled.

## Earlier releases

0.1.0 established the static foundation. 0.2.0 shipped Dye Steps and offline play. 0.3.0 added the three-district campaign with sequential unlocks. 0.3.3 added iOS gesture handling and uniform fullscreen scaling.
