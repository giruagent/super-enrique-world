# Working on Super Enrique World

- Read the [README](README.md), [game design brief](docs/game-design.md), [architecture](docs/architecture.md), [stack ADR](docs/adr/0001-browser-game-stack.md), and [roadmap](docs/roadmap.md) before changing code. Treat gameplay choices as proposals until their milestone is implemented and verified.
- Keep changes scoped to the requested milestone. Keep the preview bootable and add new gameplay modules when a feature needs them. Preserve existing save compatibility once persistence is introduced.
- Write focused tests for new behavior and regressions. Run `npm ci`, `npm run check`, and `npm run build` before handing off. Smoke-test browser-facing changes with `npm run preview` and report the devices and paths you exercised.
- Keep [asset provenance](docs/asset-provenance.md) current. Preserve vendored character files byte-for-byte and adapt their metadata in code. Record sources, authorship, and applicable permissions for new art, audio, and fonts.
- Create original settings, characters, levels, art, and sound. Do not import Nintendo sprites, music, sound effects, characters, names, logos, layouts, or other materials.
- Work on a feature branch. Commit related changes together, include the verification results in the PR, and follow the task's merge and deployment boundaries.
- Update the app version with every change delivery before opening or updating its PR. Use `npm version <version> --no-git-tag-version` to keep `package.json` and `package-lock.json` aligned, and update the README version summary. Use a patch for fixes/polish and a minor for new gameplay or campaign content; do not bump once per intermediate commit. A changed production build must not reuse a previously deployed version: the service-worker cache is keyed by this version. Include versioned production and offline verification evidence in the PR.
- Preserve the PWA contract: production builds use `/super-enrique-world/`; keep the manifest's stable relative identity and scope, and keep the production worker's versioned same-origin precache complete for the built shell and gameplay assets. Do not add cross-origin runtime dependencies to the offline route.
- Keep the service worker network-first for navigations, version caches, clean stale versions, and do not call `skipWaiting` or `clients.claim` in the production worker. Do not prompt users to install; use browser-native install UI.
- Keep keyboard and pointer/touch input clearable on blur, pause, restart, and route exit; mobile controls must remain at least 44 CSS pixels. Keep menus, instructions, focus, and status in accessible DOM.
- Add focused automated tests for game rules and regressions, then run `npm ci`, `npm run check`, and `npm run build`. Exercise production output at the Pages subpath with browser emulation, including a worker-controlled offline reload when changing PWA behavior.
- Preserve the supplied files in `public/character/` byte-for-byte. Record the source, authorship, and permissions of new art; the app icons may be composited from the supplied user-created atlas and original project colors.

- For new routes, enemies, power-ups, or art, start with [the level creator guide](docs/level-creator.md). Use its catalog, validation, and deterministic replay commands before registering a route on the campaign map.

- Follow [game quality standards](docs/quality-standards.md) for all gameplay and content changes; record milestone evidence and open gates.
- Follow the canonical [Field guide authoring checklist](docs/field-guide.md) whenever adding or changing guide characters, enemies, guardians, power-ups, stories, illustrations, unlocks, or tests.
