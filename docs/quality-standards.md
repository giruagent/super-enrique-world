# Game quality standards

These are release gates, not a claim that every gate has passed. Every world has five levels and ends with a boss. Finish and verify one level before registering the next.

- Keep combat pickups deterministic in the fixed-step simulation so campaign replays can verify drop timing, collection, and boss damage. Temporary weapons must obey the boss vulnerability and per-cycle damage rules and preserve their charges when a shot is blocked.

## Playability and fairness

- Follow the [creative level workflow](level-quality-workflow.md). Record a distinct player decision and recovery space for each section, explain the role of each original enemy and optional power-up, and inspect the experience in-browser. A longer route or passing replay is not proof of creative or visual quality.

- Keep a deterministic zero-retry clear for every route, with enemies active and no mandatory power-up or stamp collection. Keep separate evidence that all three stamps can be collected and banked.
- Teach each new mechanic above safe ground before using it over a hazard. First encounters allow time to wait, observe, and retreat. Boss openings last at least 1.2 seconds; posture and shape communicate phases without requiring color or audio.
- Checkpoints stand on permanent safe terrain. Retry resets moving terrain to a known position, clears held input, and preserves guardian damage consistently. No enemy overlaps a spawn or recovery landing.
- Moving platforms carry a stationary player without drift, permit jumps and drop-through underside travel, and cannot carry a player through a solid wall or ceiling. Stop rather than crush. Test direction reversal and frame hitches.

## Visual and audio craft

- Every district has authored composition, a readable foreground edge, a quiet background, and intentional recovery spaces. Scenery has foundations; houses must not float over gaps. Avoid clipped bosses, disappearing sprites, and thin-platform drawing artifacts.
- New worlds require distinct silhouettes, materials, enemy behavior, and an original local score. Palette swaps alone are insufficient. Preserve character source files byte-for-byte and record new asset provenance.
- Successful actions have immediate bounded feedback. Effects expire and freeze while paused. Reduced motion removes decorative travel, shake, and scaling while retaining state cues. Never exceed three flashes per second.
- Audio starts from a user gesture, honors mute across reloads, stops with pause, and works offline. Judge mix and fatigue on physical Apple hardware.

## Device and accessibility gates

- On touch-first layouts, fit gameplay and menus inside the dynamic viewport without page or panel scrolling; adapt the campaign map to short landscape screens. Keep transient messages short, outside the playfield center, and out of repeated combat feedback when the HUD already communicates the state.
- Inspect production output in phone portrait/landscape and tablet WebKit, plus desktop Chromium. Check 320 CSS pixel width, safe areas, HUD text wrapping, keyboard focus, and 44 CSS pixel touch targets.
- Exercise two-thumb movement/jump, direction sliding, pointer cancellation, rotation, blur, pause, restart, death, and route exit. No retained inputs on resume or retry.
- Menus, focus, instructions, health, and important status remain in accessible DOM. Sound and color alone never carry mandatory instructions.
- Physical iPhone and iPad testing in Safari and Home Screen mode is required for a release-quality claim; emulation is supporting evidence. Record model, OS, orientation, display mode, and result.

## Engineering and delivery gates

- Run npm ci, npm run check, and npm run build. Use the level catalog, validator, and deterministic replay for new routes. Store meaningful regression fixtures for complete runs and new mechanics.
- Preserve version-1 saves, route IDs, and stamp IDs. Existing clears unlock the next published route; draft routes cannot be started or saved as completed.
- Test the Pages subpath and a worker-controlled offline reload. No external gameplay dependencies, incomplete precache, forced worker takeover, or install prompts.
- Target a 60 Hz simulation and production transfer below 2 MiB. Measure frame pacing on supported devices before claiming the performance target. Investigate repeated stalls before increasing asset budgets.
- Record implemented work, verification evidence, and open gates in the milestone document. Never describe a draft or emulator result as a finished hardware release.
