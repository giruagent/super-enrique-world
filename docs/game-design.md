# Game design brief

**Status.** Everything in this brief is proposed gameplay. The foundation shows a single static pose of Enrique.

## Vision and audience

Enrique is a relay technician in a terraced district built around late-night deliveries. A storm has severed the district's signal lines. Enrique walks the old maintenance routes from the Dye Steps to the Roofline Exchange, restoring markers that guide carriers home.

The game is for teens and adults who enjoy short precision-platforming sessions and exploratory detours. First-time players can finish the main route through practice, while returning players can learn how to reach optional pockets with tighter jumps. The visual direction uses indigo fabrics, rusted copper, painted route markings, and warm workshop lighting. Chunky silhouettes, a limited palette, and compact environments give it a 16-bit feel.

- **Readable jumps.** Show landing surfaces, hazards, and moving machinery before the player commits.
- **Fast retries.** Return players to the last activated relay within a second of a fall or collision.
- **One tool with two uses.** A Signal Pulse briefly reveals marked walkways and stops marked machinery. Route designs can use the same tool to open a detour or make a crossing safer.

## Loop and controls

Read the route, run and jump through a sequence, use a pulse at marked fixtures, and restore the exit relay. Activate checkpoints along the way and collect optional copper stamps for the route log. Clearing a stage unlocks the next, and each cleared stage remains replayable.

| Action       | Keyboard                 | Mobile touch                                                 |
| ------------ | ------------------------ | ------------------------------------------------------------ |
| Move         | Left/right arrows or A/D | Hold left/right on the lower left.                           |
| Jump         | Space or Z               | Tap or hold Jump on the lower right while holding direction. |
| Signal Pulse | X or K                   | Tap Pulse next to Jump.                                      |
| Pause        | Escape or P              | Tap Pause above the playfield.                               |

Proposed feel for the first tuning room is 80–120 ms of acceleration to full speed, immediate braking on grounded direction changes, a short jump on release and a full jump at about 400 ms of airtime, plus 100 ms each of coyote time and jump buffering. Use a fixed 60 Hz physics step and a narrow body aligned to Enrique's feet. Keep the camera steady vertically during small jumps and ease it toward the direction of travel. Tune actual values against keyboard and simultaneous touch input.

## Routes, objects, and hazards

| Stage              | Teaching and pacing                                                                 |
| ------------------ | ----------------------------------------------------------------------------------- |
| Dye Steps          | Walking, variable jump height, and safe detours across cloth drying terraces.       |
| Counterweight Yard | Timed jumps and the Signal Pulse, introduced at a safe stationary fixture.          |
| Roofline Exchange  | Combine short and long jumps with pulses across exposed roofs and moving machinery. |

- **Copper stamps** fill out the route log. Each stage has three stamps, one on an optional detour. The exits are available with zero stamps.
- **Signal Pulse** is the only temporary power-up. Picking up a signal cell grants one stored charge. A pulse triggers receivers in a short radius for roughly three seconds. Place a reachable cell before each required receiver. Returns to a checkpoint reset fixtures and restore the checkpoint's charge so routes can be retried.
- **Spindle rollers** patrol short lanes and reverse visibly at endpoints. **Latch drones** show a windup before sweeping across a fixed track. Use safe landings and timing to get past them.
- **Relay posts** set in-stage checkpoints. A fall or hazard collision restores the previous checkpoint's position, unbanked pickups, and machinery state in the current run. Route completion banks the collected stamps.

## Progress and accessibility

Use versioned, local browser storage for stage unlocks, banked stamps, and settings. Save at stage completion and on settings changes. Checkpoints live in the current run and reopening the page starts a stage at its entrance. If storage is blocked, play continues and the menu explains that progress is limited to the current session.

Use remappable keyboard controls, visible focus, a keyboard-operable pause/settings menu, and touch targets at least 44 CSS pixels wide and high with enough spacing for simultaneous taps. Pair colors with shape or labels for route markers, hazards, and pulse timers. Offer a reduced-motion option that removes shake and flashing effects and a timing assist that extends buffer windows. Keep pulse, damage, and checkpoint events legible with visual cues and the audio muted.

## Audio

Commission or create original music and effects. Use workshop percussion, quiet mechanical ambience, and distinct short cues for jump, pulse, checkpoint, and damage. Start sound after an intentional player action. Expose music and effects levels separately and remember mute and volume preferences.

## Proposed v1 scope

- One district with three short handcrafted stages, a route menu, one temporary power-up, two enemy patterns, checkpoints, and local saves.
- Keyboard and landscape mobile play, a pause/settings menu, original environment art, and a small collection of original sounds.
- Deferred beyond v1 are additional districts, boss encounters, multiplayer, accounts, online scores, cloud saves, a level editor, and native packages.
