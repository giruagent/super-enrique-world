# Super Enrique World

Super Enrique World is an original browser platformer starring Enrique from Enrique Dash. In the proposed story, Enrique crosses a hillside workshop district to reconnect the signal lines that guide its night deliveries.

**Version 0.1.0** boots a foundation screen and displays one idle pose from Enrique's atlas. Gameplay is planned for a later phase.

## Getting started

Use Node.js 24.12 or newer in the 24.x line, the npm bundled with Node.js, and a modern browser. If you use nvm, run `nvm install` and `nvm use` to select Node.js 24.

```sh
npm ci
npm run dev
```

Open the local URL printed by Vite. Edit files under `src/` and use the same checks locally that CI runs. The production output is in `dist/`.

| Command                | Purpose                                         |
| ---------------------- | ----------------------------------------------- |
| `npm test`             | Run the scaffold tests with Node's test runner. |
| `npm run typecheck`    | Check TypeScript.                               |
| `npm run lint`         | Lint code with ESLint.                          |
| `npm run format:check` | Check formatting with Prettier.                 |
| `npm run format`       | Apply project formatting.                       |
| `npm run check`        | Run typecheck, lint, format check, and tests.   |
| `npm run build`        | Build the static app.                           |
| `npm run preview`      | Serve the previous production build locally.    |

## Repository layout

| Path                        | Purpose                                          |
| --------------------------- | ------------------------------------------------ |
| `index.html`, `src/main.ts` | Page shell, version, and game startup.           |
| `src/game/`                 | Phaser config, preview scene, and atlas adapter. |
| `public/character/`         | Byte-for-byte character atlas and sprite map.    |
| `tests/`                    | Atlas selection and validation tests.            |
| `docs/`                     | Design proposals and technical decisions.        |
| `.github/workflows/ci.yml`  | Lockfile install, quality checks, and build.     |

- [Game design brief](docs/game-design.md)
- [Architecture overview](docs/architecture.md) and [toolchain ADR](docs/adr/0001-browser-game-stack.md)
- [Development roadmap](docs/roadmap.md)
- [Character asset provenance](docs/asset-provenance.md)
- [Coding agent guide](AGENTS.md)
