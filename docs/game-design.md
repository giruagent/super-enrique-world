# Game design brief

**Shipped status.** Version 0.3.3 contains three playable districts: Dye Steps, Counterweight Yard, and Roofline Exchange. Its fullscreen wrapper blocks browser zoom gestures over the game while preserving normal page zoom elsewhere, and a WebKit gesture fallback cancels multi-touch pinch gestures only inside the game area. Controls explicitly allow manipulation gestures for reliable taps, and the fullscreen icon becomes × while active to make exit discoverable. Fullscreen fills the viewport with uniform scaling: portrait shows the full logical height with a narrower horizontal camera view, while wide landscape anchors the camera at the route floor. Normal play retains the 480×270 view. Signal Pulse, spindle rollers, enemies, and advanced settings remain deferred proposals.

## Vision

Enrique is a relay technician crossing a hillside workshop district built around late-night deliveries. After a storm severs the district's signal lines, he follows old maintenance routes from Dye Steps toward the Roofline Exchange. The visual language uses indigo fabrics, worn copper, painted route markings, and warm workshop light.

## Dye Steps route

The first route teaches walking and variable-height jumps through a chain of visible stone-and-cloth terraces. Orange stitch marks show open shafts; narrow raised ledges reveal optional copper stamps. Two relay flags mark safe retry points. The route ends at a reachable signal exchange. The stage can be cleared without collecting stamps.

The level is deterministic and defined in `src/game/model.ts`: entry platform at x=0, ledges spanning x=330–740, first relay at x=850, middle terraces at x=1120–1505, second relay at x=1605, and the exchange at x=2168. Gaps are finite and landing surfaces are visible before each jump. Falls below y=300 respawn at the latest relay and clear loose stamps. Completion records the route and banks collected stamps in local progress.

## Campaign routes

The route catalog lives in `src/game/levels/index.ts`. Counterweight Yard uses broad iron service decks beneath hanging hoist weights. Roofline Exchange follows roof decks above the workshop skyline. Each district has hand-authored geometry, an introduction, a unique palette, and original code-drawn scenery. They share the existing 14×22 collision body and movement rules; no route adds new physics or moving hazards. Each route has two relay checkpoints and three globally unique optional stamp IDs. A deterministic simulation verifies a zero-stamp path through every route.

The native select lists all routes and marks locked routes as disabled. Dye Steps is always available; clearing it unlocks Counterweight Yard, and clearing that route unlocks Roofline Exchange. Cleared routes remain replayable. Stamp totals never affect unlocks. The local progress key and version remain `super-enrique-world.progress.v1` and schema version 1. When storage is unavailable, the current run remains playable, while the UI does not claim that its clear or next-route unlock was saved.

## Controls and access

| Action       | Keyboard                                    | Touch                                              |
| ------------ | ------------------------------------------- | -------------------------------------------------- |
| Move         | Left/Right or A/D                           | Hold the two lower-left buttons.                   |
| Jump         | Hold Space or Z; release for a shorter jump | Hold Jump with a direction for simultaneous input. |
| Pause/resume | Escape or P                                 | Pause button above the playfield.                  |

The logical world uses a narrow 14×22 collision body independent of Enrique's atlas frames. A capped movement step keeps frame hitches from producing long teleports. Direction changes are immediate and jump height responds to release. Blur, visibility pause, and scene state changes clear held actions. Menus and status live in the DOM; the canvas is decorative to assistive technology. Touch targets are at least 54 CSS pixels, and reduced-motion preference disables camera easing.

## Deferred design

Signal Pulse, spindle rollers, latch drones/enemies, new movement physics, and advanced settings remain deferred. No later-stage feature should enter these routes without its own milestone and verification.
