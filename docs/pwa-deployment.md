# PWA and GitHub Pages runbook

## Install and offline behavior

The app links manifest.webmanifest with stable relative identity, start URL, and scope, standalone display, project colors, and 192×192 / 512×512 PNG icons derived from Enrique's supplied atlas. Browsers that support installation provide their own install UI. The app does not display a pretend install button.

## iOS and iPadOS

The document includes `viewport-fit=cover`, Apple Home Screen metadata, and an `apple-touch-icon` link. The app shell pads the safe-area insets and uses `100dvh` with a `100vh` fallback for changing Safari chrome. Coarse-pointer devices always receive simultaneous move and jump controls, including iPads whose CSS viewport is wider than a phone breakpoint. The manifest allows either orientation; do not force portrait or landscape.

To add the game from Safari, use Share → Add to Home Screen (the exact wording and “Open as Web App” option depend on the iOS/iPadOS version). The service worker provides the offline shell after one successful online load. Local progress remains in that browser's localStorage and does not synchronize between an iPhone and iPad. Automated WebKit/mobile emulation is not a substitute for testing on physical Apple devices; no physical iPhone/iPad validation is currently recorded.

The Full screen control requests the standard or WebKit-prefixed Fullscreen API on `.game-column` when available. iPhone Safari does not expose element fullscreen for normal web pages ([WebKit bug 206854](https://bugs.webkit.org/show_bug.cgi?id=206854)); there the control switches that wrapper to an expanded in-page game view, leaves browser chrome visible, and hides page scrolling. The wrapper and frame suppress pinch/pan gestures and selection only over game interaction surfaces; ordinary page zoom remains available outside them. The frame fills the viewport in both dimensions and the game uses a uniform cover scale. Its logical camera view follows the canvas size: portrait preserves at least 176 logical units of horizontal view and adds sky on tall screens, while wide landscape stays anchored to the world floor. This crops world view without distorting sprites or geometry; normal play remains 480×270. A compact accessible exit/toggle sits at the top corner, and coarse-pointer touch controls overlay the bottom with safe-area spacing. Add the game to the Home Screen for an app-style display without Safari's normal browser controls. The button exposes its toggle state to assistive technology and can be exited with the button or Escape where available.

After one successful online load, allow the service worker to install and activate before testing offline. The worker precaches the entire build output: HTML, hashed JS/CSS, manifest, icons, character map, and character atlas. With the worker controlling the page, reload offline under the production path and complete the route. Same-origin static assets are served from the versioned shell cache; navigation is network-first and falls back to the cached app shell when offline. For exact precached static URLs, the worker ignores `Vary` during cache lookup so Chromium can reuse the same build file when a page request includes `Origin` but the precache request did not. This does not apply to navigations, the cached HTML, or other URLs. Runtime requests to other origins are not cached. There is no backend. Progress relies on browser localStorage and is not synchronized between devices.

## Updates

Every change delivery must update `package.json` and `package-lock.json` together with `npm version <version> --no-git-tag-version` before opening or updating its PR. Update the README version summary as well. Use a patch for fixes/polish and a minor for new gameplay or campaign content; intermediate commits of the same delivery do not each need a bump. Never deploy a changed build with an already deployed app version.

The build versions its cache with the app version declared in `package.json`. New workers install into a separate cache and wait while the prior worker controls open pages. The production worker does not call skipWaiting or clients.claim. Once old pages close, activation removes stale app caches. Navigation requests use network-first to avoid indefinitely stale HTML; hashed chunks stay cache-first. If a precache request fails, installation fails rather than activating an incomplete offline shell.

The campaign, procedural environment art, enemy art, and original synthesized score ship in the local hashed app bundle. All can run offline. Audio uses a user gesture to start or resume, and a separate local sound preference persists when storage is available. Test sound after backgrounding, returning to the app, and explicitly resuming play.

## Base path

Production is hosted at https://giruagent.github.io/super-enrique-world/. The production build uses /super-enrique-world/ for Vite output, worker scope, manifest, icons, and runtime character requests. Development uses /. Do not hard-code root-relative production assets. If the repository or hosting path changes, update the base in vite.config.ts, the manifest/runbook, and path-based browser checks together.

Build and smoke-test Vite preview at the Pages subpath:

```sh
npm ci
npm run check
npm run build
npm run preview -- --host 127.0.0.1
```

Open http://127.0.0.1:4173/super-enrique-world/. In browser devtools, verify the manifest and character requests use that prefix, the worker scope is /super-enrique-world/, the page becomes worker-controlled after activation, and no external request is needed for an offline run. For a cold offline reload, first load online, wait for navigator.serviceWorker.controller, switch the browser context offline, then reload.

## Automated offline regression

After `npm ci`, install the test browsers and run the production smoke test:

```sh
npx playwright install chromium webkit
npm run test:pwa
```

The test serves the build at the Pages subpath with `Vary: Origin`, waits for worker control, stops the server, then verifies offline reload and start, pause, and resume in Chromium desktop and iPhone-emulated WebKit. Playwright is a development dependency; neither the browsers nor the test enter the deployed build. This does not replace physical-device validation.

## Version 0.9.2 verification

Version 0.9.2 removes the inherited second house from Storm Crown so it no longer visually spans the bridge gap. The Storm Colossus now exposes its crown for 1.2 seconds within a 3.5-second attack cycle, easing the six-hit finale. The worker cache version follows the package version; verify that a worker-controlled reload reports v0.9.2.

## Version 0.9.1 verification

The production phone-landscape WebKit replay cleared all five routes with zero retries after replacing the power bubble. A WebKit visual sheet exercised all four equipment looks, deployed glide, and combined powers. Focused rendering tests cover facing direction and static reduced-motion equipment. Physical Apple-device validation remains open.

## Version 0.9.0 verification

Production output at `/super-enrique-world/` cleared all five routes with zero retries using real keyboard events and a controlled 60 Hz simulation clock. WebKit runs covered iPhone 15 portrait (393×852), landscape (852×393), iPad (1180×820), and reduced-motion phone landscape; Chromium covered desktop (1440×900). Start, traversal, and clear screenshots were inspected for camera framing, scenery, and HUD layout.

Separate WebKit checks exercised keyboard aliases, pause input clearing, simultaneous move/jump pointers, direction sliding, pointer cancellation, rotation while paused, 44 CSS pixel touch targets, true falling positions, frozen defeat presentation while paused, and retry without retained movement. A worker-controlled offline reload retained version 0.9.0, loaded Storm Crown, and scheduled its original music. Existing stamp IDs and supplied character assets are preserved. These automated checks do not establish physical-device performance, audio quality, Home Screen behavior, or thumb comfort; physical iPhone/iPad validation remains open.

## Version 0.5.0 verification

The production build cleared the full campaign in WebKit and Chromium using keyboard input and a controlled 60 Hz simulation clock. WebKit emulation also covered iPhone and iPad viewport sizes in both orientations, a direction slide with a second jump pointer held, native Space activation of Pause, pause/resume, and offline reload with the worker in control. Music scheduled notes offline. The physical-device gate remains open for Safari and the Home Screen app.

## Version 0.4.0 verification

Production browser runs on the Pages subpath cleared all three districts with enemies active and zero stamps or retries in WebKit and Chromium. The WebKit run also exercised iPhone and iPad viewport sizes in both orientations, simulated simultaneous touch pointers, checked shield absorption and pause/resume, and reloaded with the service worker in control and the network disabled. Game audio scheduled notes offline and the sound preference survived reload. Physical Safari and Home Screen audio, gestures, and interruption recovery remain release checks.

## GitHub Actions deployment

.github/workflows/pages.yml builds only on pushes to main or manual dispatch. It uses Node 24, npm ci, checks, and the production build. Only dist/ is uploaded. Deployment uses the github-pages environment and grants contents: read, pages: write, and id-token: write at the smallest needed scope.

After review and merge, the repository owner must enable GitHub Pages with build source workflow. This change does not alter remote Pages settings and does not imply that a live deployment has happened.

## Preserving the contract

For every future route or asset, keep all start-and-play dependencies in dist/, check the generated worker precache, and avoid mandatory cross-origin runtime dependencies. Retain relative manifest identity/scope, the project base prefix, same-origin-only cache handling, network-first navigation, versioned cache cleanup, safe waiting updates, and local-development root behavior. Extend level and input tests and rerun the path-scoped offline browser run when touching PWA paths or assets.
