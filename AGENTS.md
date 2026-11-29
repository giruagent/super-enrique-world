# Working on Super Enrique World

- Read the [README](README.md), [game design brief](docs/game-design.md), [architecture](docs/architecture.md), [stack ADR](docs/adr/0001-browser-game-stack.md), and [roadmap](docs/roadmap.md) before changing code. Treat gameplay choices as proposals until their milestone is implemented and verified.
- Keep changes scoped to the requested milestone. Keep the preview bootable and add new gameplay modules when a feature needs them. Preserve existing save compatibility once persistence is introduced.
- Write focused tests for new behavior and regressions. Run `npm ci`, `npm run check`, and `npm run build` before handing off. Smoke-test browser-facing changes with `npm run preview` and report the devices and paths you exercised.
- Keep [asset provenance](docs/asset-provenance.md) current. Preserve vendored character files byte-for-byte and adapt their metadata in code. Record sources, authorship, and applicable permissions for new art, audio, and fonts.
- Create original settings, characters, levels, art, and sound. Do not import Nintendo sprites, music, sound effects, characters, names, logos, layouts, or other materials.
- Work on a feature branch. Commit related changes together, include the verification results in the PR, and follow the task's merge and deployment boundaries.
