# Game design brief

**Shipped status.** Dye Steps is the first playable route in version 0.2.0. Later districts, the Signal Pulse, enemies, and advanced settings remain proposals.

## Vision

Enrique is a relay technician crossing a hillside workshop district built around late-night deliveries. After a storm severs the district's signal lines, he follows old maintenance routes from Dye Steps toward the Roofline Exchange. The visual language uses indigo fabrics, worn copper, painted route markings, and warm workshop light.

## Dye Steps route

The first route teaches walking and variable-height jumps through a chain of visible stone-and-cloth terraces. Orange stitch marks show open shafts; narrow raised ledges reveal optional copper stamps. Two relay flags mark safe retry points. The route ends at a reachable signal exchange. The stage can be cleared without collecting stamps.

The level is deterministic and defined in src/game/model.ts: entry platform at x=0, ledges spanning x=330–740, first relay at x=850, middle terraces at x=1120–1505, second relay at x=1605, and the exchange at x=2168. Gaps are finite and landing surfaces are visible before each jump. Falls below y=300 respawn at the latest relay, clear loose stamps, and leave the level hazards in their initial state. Completion banks this run's collected stamps in local progress.

## Controls and access

| Action       | Keyboard                                    | Touch                                              |
| ------------ | ------------------------------------------- | -------------------------------------------------- |
| Move         | Left/Right or A/D                           | Hold the two lower-left buttons.                   |
| Jump         | Hold Space or Z; release for a shorter jump | Hold Jump with a direction for simultaneous input. |
| Pause/resume | Escape or P                                 | Pause button above the playfield.                  |

The logical world uses a narrow 14×22 collision body independent of Enrique's atlas frames. A capped movement step keeps frame hitches from producing long teleports. Direction changes are immediate and jump height responds to release. Blur, visibility pause, and scene state changes clear held actions. Menus and status live in the DOM; the canvas is decorative to assistive technology. Touch targets are at least 54 CSS pixels, and reduced-motion preference disables camera easing.

## Deferred design

Signal Pulse, spindle rollers, latch drones, and the Counterweight Yard and Roofline Exchange remain future proposals. The larger design may add original audio and settings after playtesting. No later-stage feature should enter Dye Steps without its own milestone and verification.
