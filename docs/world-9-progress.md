# World 9 · The Nightbell Hotel progress

Status: implementation, deterministic route evidence, production PWA checks, and desktop/mobile browser emulation are verified. Physical-device and first-time-player release gates remain open.

## Verified

- World 9 is registered after Starfall Expanse and The Broodmind. The campaign has 45 routes; the five hotel titles, IDs, slots, and widths match `docs/world-9-plan.md` and World 8.
- The 40 earlier route IDs and route order remain intact. Existing version-1 progress still unlocks the Grand Lobby after a saved Broodmind clear. Clue discoveries are attempt state only.
- Focused model tests cover clue range, one-time recording, retry retention, fresh-attempt clearing, hidden-exit and guardian gates, deterministic enemy phases, wave stages, side deflection, and six distinct Night Manager hit cycles. All five ordinary enemies use supported upper shelves at `y=201`.
- Canvas recording-context tests cover hotel backdrops, decks, NPC/exit drawings, every ordinary enemy and guardian phase. Supplied `public/character/` files are unchanged.
- All five route `validate` and `audit` commands pass and report clue counts and all-clue exit gating. Each route's mandatory replay clears with zero retries, zero stamps, zero power-ups, and all clues. Each separate all-stamp replay collects all three stamps and clears with zero retries. The three guardian routes defeat their required boss; the Night Manager replay lands six hits. Right-only probes fail to clear every route with zero clues.
- The Thirteenth Floor's third clue is on a permanent raised landing; its second stamp sits on an optional higher shelf after Jules, and the mandatory replay avoids it. Both finale replays defeat the Night Manager and clear through the revealed exit with zero retries.
- `npm run check` passes all 359 tests, including typecheck, lint, and formatting. The production build passes for `/super-enrique-world/` at version 0.27.0.
- `npm run test:hotel-browser` passes desktop keyboard and iPhone 15 touch emulation. It verifies the native clue dialog, Escape/Continue behavior, focus restoration, and responsive touch layout at 320×640, 390×844, 844×390, and 1024×768 without horizontal overflow.
- `npm run test:pwa` passes worker-controlled offline reload and route-control checks in Chromium and WebKit.
- No service-worker logic or runtime dependency was changed.

## Environment limits and remaining gates

- `npm ci` was attempted but the sandbox could not resolve `registry.npmjs.org` (`EAI_AGAIN`). The preinstalled dependencies supported the successful checks and build.
- Emulated-browser checks are not substitutes for physical iPhone/iPad play, real Safari/Home Screen mode, or first-time-player usability sessions; those remain release gates.
- The 31-beat scorecard is a planning proxy (World 8's 28 documented beats plus the three named cross-system beats); first-time player testing should confirm fairness and pacing.
