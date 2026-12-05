# World 9 · The Nightbell Hotel progress

Status: The compact-route redesign is implemented and local verification is green on the feature branch. Independent review, PR CI, deployment, and production verification remain pending.

## Verified in the current branch

- World 9 remains registered after The Broodmind in its five stable campaign slots. Existing route IDs, titles, clue IDs, stamp IDs, checkpoint IDs, guardian rules, sequential unlocks, and version-1 save compatibility are preserved.
- The route widths are reduced to at most 75% of the Starfall counterparts: Grand Lobby 6,975; Service Stairwell 6,937; Gilded Ballroom 7,275; Quiet Wing 7,177; and Unlisted Thirteenth Floor 6,525.
- Each route has at least 18 platforms, at least 10 elevated platforms, five supported ordinary hotel encounters across at least three kinds and two elevations, three belts, and two lifts. Ground decks are capped at 2,600 units; ordinary encounters and moving features span the shortened routes rather than clustering only at the start.
- The final route keeps a continuous dry floor from x=2,800 to its exit. The Night Manager is positioned deeper into that floor at x=5,200; the belt and lift approach ends before the boss arena, which has no gap hazard, belt, or lift beneath the fight.
- Focused `tests/hotel.test.ts` coverage verifies route widths, stable slots, layered terrain, enemy support and distribution, belt/lift distribution, distinct clue/surface profiles, clue gating, guardian rules, and the dry final arena.
- The five main replays clear with all required clues, zero retries, zero stamps, and no power-ups. The separate all-stamp replays collect all three stamps and clear with zero retries; the final replay defeats the Night Manager with six hits. These results are exercised by the focused hotel and campaign replay tests.
- The browser regression now waits for the visible Talk control instead of a fixed delay and releases emulated keyboard/touch input in `finally`, so proximity failures cannot leave movement held.
- All 20 route CLI checks passed: five `validate`, five `audit`, five zero-stamp mandatory replays, and five all-stamp replays. Mandatory runs clear with all clues, zero retries, zero stamps, and no power-ups; all-stamp runs bank all three stamps and clear with zero retries. Guardian replays defeat the Bell Captain (three hits), Night Porter (three hits), and Night Manager (six hits).
- `npm ci` succeeded and reported zero vulnerabilities. `npm run check` passed typecheck, lint, formatting, and all 364 tests. `npm run build` produced version 0.28.0 for `/super-enrique-world/`.
- `npm run test:pwa` passed worker-controlled offline reload and route-control checks in Chromium and WebKit. `npm run test:hotel-browser` passed desktop keyboard and iPhone 15 touch emulation, including dialogue, focus restoration, and responsive viewport checks.
- An independent Codex review of the implementation diff found no actionable regressions; its reviewer-run test suite passed.
- Local browser visual spot-checks covered the opening sections of all five routes. They are emulated browser observations, not a full first-time-player session or physical-device test.

## Release status and remaining gates

- Commit and push the feature branch, open a PR, verify PR CI for the exact head SHA, merge, and wait for the configured Pages deployment.
- Verify version `0.28.0`, the deployed route content and assets, service-worker cache, and offline reload at the production base path before calling the change live.
- Emulated browser checks are not physical iPhone/iPad or first-time-player sessions; those remain explicitly unverified release follow-ups.
