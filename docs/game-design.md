# Game design

Enrique carries the night delivery signal through ten distinct worlds, each with five route slots. World 10, The Lanternwheel Circus, follows The Nightbell Hotel and uses deep indigo, vermilion, warm cream, faded turquoise, and lantern gold. Its handmade wagons, striped canvas, calliope pipes, counterweights and open-spoke wheel use original procedural Canvas art and local synthesized arrangements. Belts, lifts, and updrafts reuse existing traversal behavior.

## Campaign

| District           | Main encounter                          | Optional route                          |
| ------------------ | --------------------------------------- | --------------------------------------- |
| Dye Steps          | Winder practice deck and terrace timing | Elevated cloth walk                     |
| Counterweight Yard | Dipping drones and iron service decks   | Upper decks reached with a spring coil  |
| Roofline Exchange  | Mixed patrols above the skyline         | High roof with a stamp                  |
| Ember Terminal     | Copper Furnace and Night Sentinel       | Stamp ledges before the guardian finale |
| Storm Crown        | Six-hit Storm Colossus                  | Arena-side ledges                       |

World 2's route order is Lantern Landing, Turning Gardens, Rainbell Canopy, Reservoir Approach, and The Tidekeeper. It introduces ferry boarding, Shellbud's open/closed stomp timing, vertical lifts, and airborne updrafts before combining them in separate reservoir rooms. Five original local music arrangements develop the Glasswater motif. The boss uses a readable warning and alternating floor wave before its open-crown stomp window.

World 3 is Candy World. Candy Market opens with gummy rebound pads and licorice-roller and sugar-hopper patrols along a market street. Cookie Ovens reuses the gummy launch as an oven-rack rhythm: each launch is followed by one gap, patrol, or optional climb, and the high cooling racks carry the stamps, overdrive, and spring while always returning to the low floor. Syrup Canals adds quay-edge timing: taffy pullers stretch, caramel drips become puddles, licorice eels arc over the water, marshmallow bobbers hover in the lock, and gumdrop sentries expose a brief stomp window. Spun Sugar Tower uses the remaining catalog enemies across a vertical climb. The Moldmaster closes the world with a six-hit gelatin guardian. It alternates high leaps, steam flight, and a faster press stage; each 6-second cycle ends in one open-crown stomp window, with landing spills and a harmless airborne body.

World 9 follows Starfall Expanse. The Nightbell Hotel teaches clue conversations, then combines deterministic luggage belts and service lifts with five original hotel enemies, two three-hit guardians, and the six-hit Night Manager. Each route has two clues except the finale's three. E or the accessible Talk touch button opens a native dialog that pauses simulation and audio. Clues are attempt-local: retries preserve them, while restart or route change clears them. The hidden staff exit is neither drawn nor collidable until all route clues are recorded; guardian defeat remains an independent exit requirement.

The map unlocks routes in order after each stored clear and supports replay. Stamps are optional and never gate completion. Each route has two lantern checkpoints. Touching a later lantern prevents earlier ones replacing it. A retry resets loose stamps, ordinary enemies, and power-ups. Guardian damage survives retries within the current run. Restarting or leaving the route resets the encounter.

## Movement and input

Arrows or A/D move, Space or Z jumps, E talks to a nearby hotel guest or staff member, and P pauses. Touch supports simultaneous direction and jump, including sliding a direction thumb between buttons; Talk appears when a hotel NPC is in range. Hold Jump for a higher jump. Ledge grace lasts 100 ms, and jump buffering lasts 120 ms. Solid decks block horizontal entry. Upper walkways can be crossed from below.

Blur, pause, restart, and route exit clear input. Defeat and clear sequences discard input until play resumes. The camera follows high jumps on short landscape screens and returns to the floor when the player lands. Touch landscape leaves a control row below the canvas.

## Enemies and powers

Winders patrol a deck. Skitters reverse faster. Hoppers rise in short bursts. Drones dip in the air. Descending onto an enemy stomps it and bounces Enrique. Side contact causes damage.

A relay shield absorbs one hit. A spring coil boosts jumps for five seconds. A silk sail slows descent while Jump is held for seven seconds. Overdrive blocks enemy contact damage for five seconds. Falls still cause a retry. Active effects appear in the HUD and timers pause with play. Shield plates hover beside the shoulders, spring coils fit the boots, a silk scarf opens into a wing during held-jump descent, and overdrive leaves copper exhaust feathers. Reduced motion holds decorative motion still; equipment remains visible.

## Guardians

Copper Furnace and Night Sentinel each take three stomps. Defeating both completes Ember Terminal immediately. Its last stamp sits before the Sentinel, and the launch tower is visible from the final fight.

The Storm Colossus takes six stomps, with one damaging stomp per crown opening. Its 3.5-second cycle includes preparation, charge, a longer 1.2-second open crown, and recovery. It alternates direction continuously. The DOM health meter shows remaining hits and the current attack cue. A successful stomp triggers a brief recoil, armor squash, bright crown flash, and expanding impact shards. Closed armor safely bounces a descending player away.

The Tidekeeper takes six stomps, with one damaging stomp per 5.4-second cycle. It glides from the arena center to alternating attack lanes during its charge, launches a floor wave, pauses with its crown exposed for 2.1 seconds, then returns to center. Jump over the wave and intercept its open-crown window. Boss damage persists across a retry within the same run.

Guardian fights can produce a deterministic supply cache after 2.5 seconds nearby, then every 12–17 seconds. The cache selects a relay shield or pulse charges; when Enrique already carries a shield, the next cache becomes a pulse cache. Caches settle on the arena deck and expire after eight seconds. A pulse cache grants two charges, up to three held at once. Press X or touch FIRE to automatically target a nearby guardian. Pulse shots obey the guardian's open window and one-hit-per-cycle limit; blocked shots keep their charge. Guardian hit progress survives a retry, while loose cache items and ammunition reset.

The pulse weapon launches as a bright teal bolt with a quick jagged trail, then breaks into a compact crown-side spark burst on impact. Reduced motion keeps a steady, readable shot line and hit marker without the flying projectile or burst travel.

## Feedback and access

Landing dust, stomp puffs, pickup rings, and shield sparks give immediate visual feedback. Enrique uses the supplied apex, hurt, and victory animations. A hit defeat fades for 0.8 seconds before retry. Falling follows the actual fall position. Defeated guardians dissolve for 1.1 seconds. Final guardian clears wait for the dissolve, and exit clears show the signal capsule launching before the summary. Pause freezes these sequences.

Reduced motion keeps gameplay cues, health and collision positions accurate while removing decorative bobbing, parallax, landing squash, particle travel, and spatial menu entry. Accessible DOM controls own focus, status, the campaign map, and boss health. Sound is optional. Version text identifies the loaded build.
