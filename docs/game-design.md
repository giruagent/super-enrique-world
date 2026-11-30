# Game design

Enrique is a relay technician crossing a hillside workshop district built around late-night deliveries. After a storm severs the district's signal line, he follows maintenance routes toward the Roofline Exchange. Indigo textiles, worn copper, and warm workshop light define its visual identity.

## Campaign

| District           | Play                                                                                                      |
| ------------------ | --------------------------------------------------------------------------------------------------------- |
| Dye Steps          | Learn variable-height jumps across cloth terraces. Pick up a relay shield before the first winder patrol. |
| Counterweight Yard | Read dipping latch drones and use a spring coil to reach the optional upper service decks.                |
| Roofline Exchange  | Read mixed patrols and choose between the main deck and a high detour toward the last stamp.              |

Dye Steps is available from the start. Each stored clear unlocks the next district. A copper stamp is an optional detour, and every route can be cleared without collecting stamps. Each route has two relays. Enrique must pass through a relay to activate it, and an earlier relay cannot replace a later one. Falls and enemy hits return Enrique to the latest relay and restore the enemies, power-ups, and loose stamps for the new attempt. Clearing a route banks its stamps and records completion when local storage is available.

## Encounters

- **Winders** patrol a bounded section of a deck. Their orange housings and moving feet show their route.
- **Latch drones** dip as they fly. Their lavender housings and rotor distinguish them from ground patrols.
- **Relay shield** absorbs one enemy hit and gives Enrique a short grace period to move through the threat. Falls still cause a retry.
- **Spring coil** increases jump height for five seconds of active play. The remaining time appears in the HUD.

Descend onto an enemy to stomp and bounce. Side and underside contact cause a hit. Winders and drones use fixed-step patrols, and pause freezes the encounter and power-up timers.

## Controls and access

| Action          | Keyboard                             | Touch                                   |
| --------------- | ------------------------------------ | --------------------------------------- |
| Move            | Left/Right or A/D                    | Left and right buttons                  |
| Jump            | Space or Z                           | Jump button, simultaneous with movement |
| Pause or resume | P or Escape where fullscreen permits | Pause and Resume buttons                |
| Sound           | Game sound button                    | Game sound button                       |

Hold jump to rise higher. A jump just after stepping off a ledge is accepted for 100 ms. A jump pressed shortly before landing is buffered for up to 120 ms. Tap input is retained between simulation ticks. The 14×22 logical collision body is independent of the atlas frames.

Important state is visible without sound. The DOM owns controls, native route selection, focus, power status, and live announcements. Reduced motion removes camera easing, decorative parallax, and pickup bobbing. See the [roadmap](roadmap.md) for planned route redesigns, further art and music, and device release gates.
