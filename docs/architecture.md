# Architecture

## Shipped app

The app is a static TypeScript/Vite PWA. A custom Canvas 2D renderer draws the 480×270 logical route; DOM elements own the accessible route menu, pause/clear screens, touch controls, and live status. The production build uses the GitHub Pages base path /super-enrique-world/; local development serves at /.

| Module                     | Responsibility                                                                                          |
| -------------------------- | ------------------------------------------------------------------------------------------------------- |
| src/main.ts                | Version label, app startup, and production worker registration.                                         |
| src/game/app.ts            | Canvas renderer, responsive camera, keyboard and multi-pointer adapters, scene flow, and DOM feedback.  |
| src/game/model.ts          | Typed level data, bounds validation, movement step, checkpoint, pickup, retry, and clear rules.         |
| src/game/assets/enrique.ts | Validates atlas rectangles and reads named animations from the unmodified map.                          |
| src/game/progress.ts       | Versioned localStorage adapter. Unavailable storage never prevents play.                                |
| vite.config.ts             | Sets the output base and generates a versioned service worker containing the complete built asset list. |

The level uses a fixed 60 Hz physics step with elapsed time accumulated between frames. Collision uses the independent 14×22 player body. The visible character selects idle, run, jump-rise, and fall sequences from the supplied frame map. The stage has no moving machinery; retry therefore restores all run-local state and pickups.

## PWA lifecycle

The web manifest uses a stable relative identity and scope, and both app icons are derived from the user-created character atlas. The build-generated worker precaches every file in dist/, including the hashed shell, manifest, icons, map, and atlas. It handles only same-origin GETs under the configured base. Navigations use network-first and refresh the cached shell; offline navigation falls back to it. Hashed assets use cache-first. Versioned cache activation deletes old app caches. The production worker neither skips its waiting phase nor claims clients, so an active session is not replaced in the middle of play.

Progress stores completed route IDs and banked stamp IDs under a versioned key. Malformed records are ignored; blocked storage leaves the route playable and reports the limitation at clear.

## Verification

Node's test runner covers asset selection, level data, capped movement and jump release, checkpoint/death and pickup reset, zero-stamp completion, and progress read/write failure handling. Run npm ci, npm run check, and npm run build. Serve the build at the Pages subpath and test keyboard, 320 px touch emulation, simultaneous touch, a checkpoint fall, route clear, worker control, and offline reload. See the PWA/deployment runbook.

The shipped level is a concise hand-authored data fixture. Future stages should be added as validated data modules, not as conditional branches in rendering. Keep visual rendering in the canvas and preserve DOM ownership for controls, status, labels, and focus.
