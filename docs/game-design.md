# Game design

Enrique is a relay technician crossing a hillside workshop district built around late-night deliveries. After a storm severs the district's signal line, he follows maintenance routes toward the Roofline Exchange. Indigo textiles, worn copper, and warm workshop light define its visual identity.

## Campaign

| District           | Play                                                                                                                          |
| ------------------ | ----------------------------------------------------------------------------------------------------------------------------- |
| Dye Steps          | Practice stomping on the wide loading deck, take the optional upper cloth walk, and cross the final terraces to the exchange. |
| Counterweight Yard | Read dipping latch drones and use a spring coil to reach the optional upper service decks.                                    |
| Roofline Exchange  | Read mixed patrols and choose between the main deck and a high detour toward the last stamp.                                  |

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

The Dye Steps opening puts a shield before a winder on a long, safe deck. After the first relay, the main route runs under a stitched cloth walk. The upper path climbs in steps, passes an optional stamp, then drops back to the main route. The finale combines a winder with now-familiar gap timing. Full-height decks stop side entry. Stitched upper platforms can be crossed from below and landed on from above.

Hold jump to rise higher. Slide a direction thumb through the gap to switch direction while keeping the jump thumb held. A jump just after stepping off a ledge is accepted for 100 ms. A jump pressed shortly before landing is buffered for up to 120 ms. Tap input is retained between simulation ticks. The 14×22 logical collision body is independent of the atlas frames.

Important state is visible without sound. The DOM owns controls, native route selection, focus, power status, and live announcements. Reduced motion removes camera easing, decorative parallax, and pickup bobbing. See the [roadmap](roadmap.md) for planned route redesigns, further art and music, and device release gates.

## Ember Terminal

Ember Terminal unlocks after Roofline Exchange. Skitters patrol faster than winders, and hoppers rise in short bursts. A silk sail slows descent while Jump is held. Overdrive grants five seconds of protection from enemy hits.

The arena lantern covers the two guardians. Three stomps defeat each one. The Night Sentinel's cyan shell blocks stomps until it opens. After both guardians fall, reaching the illuminated launch tower sends up the signal capsule.

The campaign map shows open, locked, and cleared districts. Select a cleared district to replay it. Relay lanterns light mint at the active retry point. The launch tower sends up a capsule when you clear a route.

## Storm Crown (0.7.0)

The fifth route unlocks after Ember Terminal. Its Storm Colossus is 76×46 logical pixels and takes six stomps. Amber warns before a horizontal charge, red marks the charge, and mint marks the exposed crown. Closed armor bounces a descending player away. The HUD displays remaining hits and the current cue.

Guardian damage and defeated guardians survive retries within the current run. Restarting or leaving the route starts a fresh encounter. Ember Terminal now uses open guardian crowns and supplies a shield before its arena.

Version 0.7.1 completes Ember Terminal immediately when both guardians are defeated. This removes the additional exit traversal after combat. The visible version label identifies the loaded build in menus and gameplay.

Version 0.8.0 makes the Colossus alternate charge directions continuously. Each cycle includes 0.8 seconds of preparation, 1.25 seconds of travel, a 0.9-second crown opening, and armor recovery. One stomp can damage it per opening. Body compression signals preparation, trailing sparks mark a charge, and the face turns toward the next attack.

Version 0.8.1 adds an 0.8-second hurt-and-fade before lantern retry and a 1.1-second guardian dissolve with sparks. Gameplay pauses during player defeat and before a final guardian clear screen. Pause freezes the sequence and restarting clears it. Reduced motion uses a stationary fade.
