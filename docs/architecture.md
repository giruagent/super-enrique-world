# Architecture

## Shipped app

The app is a static TypeScript/Vite PWA. A custom Canvas 2D renderer draws the 480×270 logical route; DOM elements own the accessible route menu, pause/clear screens, touch controls, and live status. The production build uses the GitHub Pages base path /super-enrique-world/; local development serves at /.

| Module                       | Responsibility                                                                                                          |
| ---------------------------- | ----------------------------------------------------------------------------------------------------------------------- |
| src/main.ts                  | App startup and production worker registration.                                                                         |
| src/game/app.ts              | Data-driven Canvas renderer, responsive camera, keyboard and multi-pointer adapters, campaign scenes, and DOM feedback. |
| src/game/model.ts            | Shared level types, bounds validation, movement, and progress rules.                                                    |
| src/game/levels/index.ts     | 50-route campaign catalog and sequential unlock rules.                                                                  |
| src/game/assets/enrique.ts   | Validates atlas rectangles and reads named animations from the unmodified map.                                          |
| src/game/levels/dye-steps.ts | Authored Dye Steps geometry, patrols, props, and pickups.                                                               |
| src/game/run.ts              | Fixed-step attempt state, retries, and events consumed by the browser UI.                                               |
| src/game/dye-art.ts          | Dye Steps loom façades, masonry, awnings, and stitched cloth decks.                                                     |
| src/game/encounters.ts       | Deterministic patrols, contact classification, and stomp bounce.                                                        |
| src/game/audio.ts            | Gesture-activated Web Audio, score sequencing, effects, and independent mute preference.                                |
| src/game/workshop-art.ts     | District skyline, deck treatments, enemy sprites, and pickup glyphs.                                                    |
| src/game/glasswater-art.ts   | Conservatory environments, Glasswater enemies, updrafts, and Tidekeeper waves.                                          |
| src/game/progress.ts         | Versioned localStorage adapter. Unavailable storage never prevents play.                                                |
| vite.config.ts               | Sets the output base and generates a versioned service worker containing the complete built asset list.                 |

Fullscreen targets `.game-column`, which contains its heading and toggle, playfield, touch controls, and live status. Native standard and WebKit APIs are supported where available. The fallback fixes this wrapper over the viewport, hides page scrolling, and fills the viewport with the playfield. Fullscreen uses a uniform cover scale and derives a logical viewport from the canvas CSS size: portrait shows at least 176 logical units of horizontal space while keeping the world floor anchored, and short landscape follows high jumps vertically to keep the player below the HUD. The same responsive camera fits the default edge-to-edge stage. Touch landscape reserves a bottom row for gameplay controls. Gesture suppression is limited to game interaction surfaces so page zoom remains available elsewhere.

Touch-first layouts lock the document to the dynamic viewport and keep campaign, pause, and clear panels from becoming nested scroll surfaces. The campaign map reflows to two columns in short landscape screens. Routine power, stamp, relay, and boss updates go to the accessible live status and HUD; only brief non-repeating notices use the visual toast.

All routes use a fixed 60 Hz physics step with elapsed time accumulated between frames. Collision uses the independent 14×22 player body. The visible character selects idle, run, jump-rise, apex, fall, hurt, and victory sequences from the supplied frame map. Each level supplies geometry, encounter placements, palette, and scenery. Motion state carries jump buffer and ledge grace timers. The fixed-step run clock drives patrols, spring expiration, and seeded guardian supply drops. Retry restores ordinary enemies, power-ups, and loose guardian supplies, retaining the latest relay and guardian damage. Pulse shots use the same boss vulnerability and per-cycle damage rules as stomps; the DOM adapter exposes touch controls and charge status. Web Audio synthesizes the score and action cues locally. The app attempts to resume audio inside start, resume, and sound-toggle gestures.

## PWA lifecycle

The web manifest uses a stable relative identity and scope, and both app icons are derived from the user-created character atlas. The build-generated worker precaches every file in dist/, including the hashed shell, manifest, icons, map, and atlas. It handles only same-origin GETs under the configured base. Navigations use network-first and refresh the cached shell; offline navigation falls back to it. Hashed assets use cache-first. Versioned cache activation deletes old app caches. The production worker neither skips its waiting phase nor claims clients, so an active session is not replaced in the middle of play.

Progress stores completed route IDs and banked stamp IDs under the unchanged `super-enrique-world.progress.v1` key and version-1 schema. Existing `stamp-1`, `stamp-2`, and `stamp-3` IDs remain unchanged; new route IDs are district-prefixed. Catalog order determines availability: a route unlocks only after its predecessor is recorded clear, and stamps never gate progression. Malformed records are ignored; blocked storage leaves the route playable and reports that the clear/unlock was not saved.

## Verification

Node's test runner covers asset selection, route data and global IDs, sequential unlocking, geometry, deterministic zero-stamp completion, capped movement and jump release, checkpoint/death and pickup reset, and progress read/write failure handling. Run `npm ci`, `npm run check`, and `npm run build`. Serve the build at the Pages subpath and exercise each route, keyboard/touch input, checkpoint fall, route selection and clear actions, worker control, and offline reload. See the PWA/deployment runbook.

Route definitions are hand-authored data. Validate new geometry and encounter placements alongside the simulation tests. Canvas owns visual rendering. The DOM owns controls, status, labels, and focus. Production and campaign replay tests call the same deterministic attempt step. Only the browser adapter plays cues, updates focus, saves a clear, and draws the scene.

Presentation effects are bounded by lifetime. The renderer discards expired effects, freezes effects during pause, and clears them on route transitions. Pulse shots animate on their existing effect lifetime: a fast projectile path resolves to an impact burst, while reduced motion shows a static trajectory and hit marker. The camera freezes during player defeat and final guardian dissolution. Boss health uses a native DOM meter, while timed power status occupies a separate HUD row.

## Glasswater world (0.10.0–0.11.0)

World IDs and five-slot route groups live in worlds.ts. Only published routes enter LEVELS, so unfinished routes cannot be played or written into a save. Existing version-1 progress is unchanged. World 10's circus roster uses deterministic encounter helpers and original Canvas renderers; it adds no save fields or external runtime assets. The world map can preview each region, and selecting a playable route selects its world.

terrain.ts evaluates deterministic ferry and lift positions and carries grounded riders before normal movement. They are one-way platforms with eased travel and endpoint rests. Airborne updrafts use route-authored bounds and lift strength, and remain subject to normal jump and sail input. The fixed-step run clock drives their position; pause and retry require no independent timer. Checkpoints remain on permanent terrain. Glasswater artwork and route-specific backdrops live in glasswater-art.ts. Route-specific local motifs are sequenced in audio.ts. The Tidekeeper's attack and crown vulnerability are simulation states in encounters.ts and run.ts; the browser adapter renders the wave and accessible boss meter.

## Nightbell Hotel (0.27.0)

`Level.hotel.clues` stores authored speaker names, text, locations, and staff/guest kind. `hotelClueInRange` and `hotelExitRevealed` are pure model helpers shared by simulation, rendering, and validation. `Attempt.foundClues` is route-attempt state: it survives retry reconstruction but is absent from the version-1 save and clears on a fresh attempt. `talkPressed` enters through the existing input adapter; the app presents clue events through a native dialog and pauses simulation/audio until dismissal. `hotel-art.ts` and `hotel-enemy-art.ts` draw all new scenes and encounters from Canvas primitives. Route-track indices append after the existing 40 tracks so previously authored routes keep their music.
