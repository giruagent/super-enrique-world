# Roadmap

## 0 · Foundation (0.1.0)

The foundation establishes the docs, lockfile, CI, and a static preview. Its acceptance criteria are a clean `npm ci`, passing `npm run check` and `npm run build`, a screen that identifies the project and its status, a visible idle pose, and a readable fallback on asset failure. The upstream asset revision and both file digests are recorded.

## Later gameplay milestones

| Milestone                   | Deliverable                                                                         | Acceptance criteria                                                                                                                                                                                  |
| --------------------------- | ----------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 1 · Movement room           | One test room with run, jump, and respawn.                                          | Keyboard and simultaneous touch can each complete a short jump sequence. A tap jumps lower than a hold. Tests cover coyote time, jump buffer, and input reset.                                       |
| 2 · Playable route          | One complete Dye Steps stage with checkpoints and stamps.                           | A player can clear the stage from its entrance, retry from the latest relay, and finish with zero stamps. Restart restores checkpoint state consistently.                                            |
| 3 · District progression    | Two additional stages, the Signal Pulse, two enemy patterns, and local progression. | Stage clears unlock the next stage and survive reload. Pulse behavior is introduced in a safe setup. Blocked or corrupt storage leaves the route menu usable.                                        |
| 4 · Presentation and access | Original environment art, sound cues, and accessible menus and settings.            | Confirm provenance for every added asset. Play a full run muted and with reduced motion. Verify keyboard navigation, remapping, touch labels and targets, and settings persistence.                  |
| 5 · v1 release candidate    | A tested three-stage browser build.                                                 | Complete all three stages in current desktop browsers and on a representative Android phone and iPhone. Measure the architecture budgets, record issues, and rerun CI from a clean lockfile install. |

Start with the movement room and settle the feel on keyboard and touch before building the first production route. Keep platform choices, layout sketches, and tuning values open to playtest feedback.
