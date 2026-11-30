# Roadmap

## 0 · Foundation (0.1.0) — complete

Static project shell, character atlas adapter, docs, and CI.

## 1 · First playable PWA (0.2.0) — shipped on this branch

One complete handcrafted Dye Steps route; keyboard and simultaneous touch movement/jump; variable jump; relays, optional stamps, fall retry, zero-stamp clear, and local progress. Includes install metadata, original project icons, a versioned offline shell worker, and a GitHub Pages workflow. Browser emulation and automated checks are recorded in the PR; physical-device testing is deferred.

## 2 · Presentation and access

Version 0.2.2 added native fullscreen where the browser supports it and an expanded-view fallback for iPhone Safari. Version 0.2.3 made `#live-status` the sole polite live region, kept HUD counts readable but non-live, and avoided unchanged HUD text writes. The status region announces pause and resume, relay checkpoint activation, stamp collection with the current count, and stage clear with collected and banked counts when storage succeeds. When storage is unavailable, the clear announcement reports collected stamps and the save failure without claiming they were banked. Version 0.2.4 gives native fullscreen and the fallback the same viewport-filling 16:9 game composition, with letterboxing on other screen ratios, hidden page-level content, an accessible overlaid toggle, and safe-area-aware touch controls on coarse-pointer devices. Physical-device playtesting on iPhone, iPad, and Android remains outstanding.

Playtest the first route on physical Android and iPhone devices. Tune landing timing, mobile viewport behavior, color/shape cues, and screen-reader announcements. Create and document original environment art and sound if they improve the route.

## 3 · District progression (0.3.0) — shipped

Added Counterweight Yard and Roofline Exchange as distinct hand-authored routes using the existing movement and collision rules. A typed route catalog provides sequential unlocks after each prior route clear, route replay, a native accessible route selector, and next/replay/choose-route clear actions. Each route has two relays, three optional stamps, route-specific palette and scenery, and a deterministic zero-stamp completion simulation. Saves retain the existing storage key and version-1 schema; unavailable storage leaves play available without claiming an unlock. Version 0.3.0 retains the Pages base path, versioned same-origin worker cache, and offline-shell contract.

Signal Pulse, spindle rollers, enemies, and new movement physics remain deferred proposals. Continue playtesting all routes on physical Android and iPhone devices; physical-device playtesting remains outstanding.

## 3.1 · iOS gesture-safe fullscreen (0.3.3) — shipped

The game wrapper blocks browser pinch and pan gestures across the play surface, while leaving page zoom available outside game interaction surfaces. A WebKit gesture fallback cancels multi-touch gesture events inside the game column, including events originating on nested controls. Pseudo-fullscreen fixes that wrapper over the viewport and hides page scrolling; native standard and WebKit-prefixed fullscreen APIs target the same wrapper. Touch controls and pause remain accessible with safe-area spacing. Fullscreen fills the screen using uniform scaling and a responsive logical camera: portrait reveals the full game height and crops horizontal world view, while wide landscape anchors the camera to the floor. Normal play retains 16:9. Browser emulation is not physical iPhone validation.

## 4 · Release candidate

Complete all stages in supported desktop browsers and representative Android and iPhone hardware. Measure frame time, transfer size, and texture memory, record remaining issues, and rerun checks from a clean lockfile install.
