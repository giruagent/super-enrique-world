# Create a distinctive, playable level

Start with a player decision, not a target width or platform count. Use this workflow before extending an existing route or registering a new one. Keep the shared campaign UI; give each place its identity through traversal, enemies, materials, composition and sound.

## 1. Establish the baseline

Run `npm run level -- audit <route-id-or-json>` to record platform count, landing elevations, longest fixed deck, rebound pads, enemy and power-up kinds. This read-only report validates its input but does not grade creativity or claim that more platforms are always better. Compare these metrics alongside the section scorecard.

Play the current route on a narrow viewport. Record where the player can hold one direction, where a landing is hidden, and where a reward does not change a decision. Record the existing mandatory and all-stamp replays before changing geometry. A longer replay is not proof of better play.

## 2. Write the section scorecard before coordinates

For each section, answer these questions in the milestone evidence:

| Question                              | Required answer                                                    |
| ------------------------------------- | ------------------------------------------------------------------ |
| What does the player learn or decide? | A specific input or spatial choice, not “jump more.”               |
| How is it first taught?               | A safe floor, room to observe and a visible landing.               |
| What changes in the next encounter?   | One deliberate variation in height, timing, enemy or route choice. |
| Where can the player recover?         | A clear fixed landing and an appropriately placed checkpoint.      |
| Why explore?                          | A visible stamp or useful optional power-up with a route back.     |
| How is the theme mechanical?          | A material or enemy behavior, not only a new palette.              |
| What proves it works?                 | A replay/probe plus an observed browser playthrough.               |

Reject sections with the same decision and geometry as their neighbors. Replace empty distance with a shorter encounter or a useful rest; do not fill it with arbitrary hazards.

## 3. Compose platforms as encounters

Sketch a low route, a higher optional route and their reunion before placing scenery. Alternate purposeful traversal with fixed safe rests. Vary elevation, platform width and approach direction only when the player can read the next landing. A new sequence must still fit the narrowest supported camera.

Teach a new surface on safe ground. Escalate by changing one constraint, then combine only already taught rules. Do not place a new enemy on the landing used to teach a surface. Keep checkpoints away from patrols, on permanent terrain. Missing a final optional jump should return to a recoverable route where practical, rather than invalidate the whole detour.

## 4. Give themed enemies a gameplay role

For each original enemy, record its silhouette, warning pose, movement cycle, contact boundaries and player response. State what makes the encounter different from an existing patrol. Teach that response in a broad arena with room to wait or bypass before combining it with a gap or a second enemy.

Use shape, posture and timing as cues. Color, audio, particles and decorative motion must not be the only warning. Keep the collision body aligned with the visible body. Reduced motion removes decoration, not phase information. Preserve deterministic enemy timing so replays can exercise the same encounter.

## 5. Place power-ups with a visible purpose

Name the payoff before placing the pickup: a spring makes a high shortcut approachable, a sail supports an optional controlled descent, or a shield makes an upcoming encounter more forgiving. Introduce the benefit where a player can see it. Keep the main path clearable without taking a power-up, and preserve all three optional stamps without mandatory upgrades.

Check both sides of the choice: a useful assisted route, and a fair unassisted one. Do not treat additional pickups as a substitute for better terrain. Preserve existing power durations, persistence and input contracts unless a separate specification changes them.

## 6. Verify rules before declaring a route ready

Use the [creator guide](level-creator.md) and [quality standards](quality-standards.md):

1. Run the content catalog and validator, then complete a mandatory zero-stamp, zero-power-up, zero-retry replay with enemies present.
2. Complete a separate exact all-three-stamp replay with zero retries; check the actual clear event and banked IDs through the game.
3. Test new enemy phase/contact rules and power-up collection, expiration/retry behavior and payoff. Preserve existing command/route behavior when changing shared helpers.
4. Repeat a baseline degeneracy probe, such as holding Right only. Its failure is useful regression evidence, never proof of creativity by itself.
5. Run `npm ci`, `npm run check` and `npm run build`. Exercise the production Pages path and worker-controlled offline play. Check version and asset provenance.

## 7. Inspect the experience, not just the counters

Play in Chromium desktop and WebKit phone portrait/landscape and tablet layouts. Inspect start, teaching encounter, optional branch, checkpoint recovery and finish. Verify visible landing zones, foreground/background separation, touch controls and state feedback. Capture representative screenshots and state which ones were actually inspected.

Record what still feels repetitive or unclear and revise that section before adding a new one. A successful scripted replay does not establish enjoyment, visual quality, frame pacing or physical touch comfort. Observe an uncoached player on a real device before making those claims.

## Completion record

List implemented sections, original enemies, power-up purposes, exact replay results, browser/device observations, source provenance and remaining gates. Mark subjective or physical-device evidence as pending when it was not gathered. Keep the version summary current and never use a checkmark to conceal a failed or skipped check.
