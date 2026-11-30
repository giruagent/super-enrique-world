# Architecture

## Shipped app

The app is a static TypeScript/Vite PWA. A custom Canvas 2D renderer draws the 480×270 logical route; DOM elements own the accessible route menu, pause/clear screens, touch controls, and live status. The production build uses the GitHub Pages base path /super-enrique-world/; local development serves at /.

| Module                     | Responsibility                                                                                                          |
| -------------------------- | ----------------------------------------------------------------------------------------------------------------------- |
| src/main.ts                | Version label, app startup, and production worker registration.                                                         |
| src/game/app.ts            | Data-driven Canvas renderer, responsive camera, keyboard and multi-pointer adapters, campaign scenes, and DOM feedback. |
| src/game/model.ts          | Shared typed level data, Dye Steps, bounds validation, movement, checkpoint, pickup, retry, and clear rules.            |
| src/game/levels/index.ts   | Counterweight Yard and Roofline Exchange data, typed route catalog, and sequential unlock rules.                        |
| src/game/assets/enrique.ts | Validates atlas rectangles and reads named animations from the unmodified map.                                          |
| src/game/progress.ts       | Versioned localStorage adapter. Unavailable storage never prevents play.                                                |
| vite.config.ts             | Sets the output base and generates a versioned service worker containing the complete built asset list.                 |

Fullscreen targets `.game-column`, which contains its heading and toggle, playfield, touch controls, and live status. Native standard and WebKit APIs are supported where available. The fallback fixes this wrapper over the viewport, hides page scrolling, and fills the viewport with the playfield. Fullscreen uses a uniform cover scale and derives a logical viewport from the canvas CSS size: portrait keeps all 270 logical vertical units visible and crops horizontal world view, while wide landscape anchors the viewport to the 270-unit world floor. Normal play remains 480×270. Gesture suppression is limited to game interaction surfaces so page zoom remains available elsewhere.

All routes use a fixed 60 Hz physics step with elapsed time accumulated between frames. Collision uses the independent 14×22 player body. The visible character selects idle, run, jump-rise, and fall sequences from the supplied frame map. Each level supplies its geometry, palette, title, introduction, and generic canvas scenery primitives. No moving machinery or enemies exist; retry restores all run-local state and pickups. Signal Pulse, spindle rollers, enemies, and new movement physics remain deferred proposals.

## PWA lifecycle

The web manifest uses a stable relative identity and scope, and both app icons are derived from the user-created character atlas. The build-generated worker precaches every file in dist/, including the hashed shell, manifest, icons, map, and atlas. It handles only same-origin GETs under the configured base. Navigations use network-first and refresh the cached shell; offline navigation falls back to it. Hashed assets use cache-first. Versioned cache activation deletes old app caches. The production worker neither skips its waiting phase nor claims clients, so an active session is not replaced in the middle of play.

Progress stores completed route IDs and banked stamp IDs under the unchanged `super-enrique-world.progress.v1` key and version-1 schema. Existing `stamp-1`, `stamp-2`, and `stamp-3` IDs remain unchanged; new route IDs are district-prefixed. Catalog order determines availability: a route unlocks only after its predecessor is recorded clear, and stamps never gate progression. Malformed records are ignored; blocked storage leaves the route playable and reports that the clear/unlock was not saved.

## Verification

Node's test runner covers asset selection, route data and global IDs, sequential unlocking, geometry, deterministic zero-stamp completion, capped movement and jump release, checkpoint/death and pickup reset, and progress read/write failure handling. Run `npm ci`, `npm run check`, and `npm run build`. Serve the build at the Pages subpath and exercise each route, keyboard/touch input, checkpoint fall, route selection and clear actions, worker control, and offline reload. See the PWA/deployment runbook.

The shipped level is a concise hand-authored data fixture. Future stages should be added as validated data modules, not as conditional branches in rendering. Keep visual rendering in the canvas and preserve DOM ownership for controls, status, labels, and focus.
