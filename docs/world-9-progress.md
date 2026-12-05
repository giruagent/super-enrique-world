# World 9 · The Nightbell Hotel progress

Status: The compact-route redesign is merged and deployed as version 0.28.0. Pull request #32, its exact-head CI, the Pages deployment, and production verification are complete.

## Implementation and verification evidence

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
- Local browser visual spot-checks covered the opening sections of all five routes. A production smoke test also started Grand Lobby at version 0.28.0 and started the route from the offline shell; all five routes are covered by deterministic audits and replay tests.

## Production release evidence

- PR [#32](https://github.com/giruagent/super-enrique-world/pull/32) merged to `main` as `b16b9d7b2be51bc344d98f4caff2fdd0c7e1b66e`. PR CI run `47474901337` passed for feature head `cc8daf57c21881a87f3c70e0fabf6dcdd29b913a`.
- GitHub Pages deployment run `47474987652` completed successfully for the exact merge commit. Production URL: <https://giruagent.github.io/super-enrique-world/>.
- The live page displays `v0.28.0`; its service worker controls the page and uses cache `sew-shell-0.28.0`. All eight precached shell resources returned HTTP 200 with non-empty bodies.
- With network emulation offline, the production page reloaded from the service-worker shell and the Grand Lobby route entered `playing` at `v0.28.0`.
- No physical iPhone/iPad session or full first-time-player session was performed; these are optional follow-ups, not release blockers.
