# Super Enrique World

Super Enrique World is an original browser platformer starring Enrique, a relay technician crossing the terraced Dye Steps district to reconnect its night delivery signal.

**Version 0.2.4** makes native fullscreen and the expanded fallback center the playable 16:9 game at the largest size that fits the viewport. Non-16:9 screens show letterboxing; gameplay is never stretched or cropped. Immersive view hides page-level headings and notes, keeps the accessible status region available, and overlays a fullscreen toggle plus coarse-pointer touch controls. On iPhone Safari, the fallback does not hide browser chrome—add the game to the Home Screen for an app-style launch. The route retains keyboard and simultaneous touch controls, two relay checkpoints, three optional copper stamps, and offline play, and remains completable without stamps.

## Play

Use Node.js 24 from `.nvmrc` and a modern browser:

```sh
nvm install
nvm use
npm ci
npm run dev
```

Use Left/Right or A/D to move, Space or Z to jump, and Escape or P to pause. Use the Full screen / Expand game control beside the level title for an immersive view. iPhone and iPad play has simultaneous move and jump buttons. Touch a relay flag to set a checkpoint. Falling returns Enrique to the latest relay and clears unbanked stamps. Reach the signal exchange to clear the stage. Progress is stored locally per browser and does not sync between devices.

| Command                | Purpose                                                       |
| ---------------------- | ------------------------------------------------------------- |
| `npm test`             | Run Node's focused gameplay and asset tests.                  |
| `npm run typecheck`    | Check TypeScript.                                             |
| `npm run lint`         | Lint source and tests.                                        |
| `npm run format:check` | Check Prettier formatting.                                    |
| `npm run check`        | Run typecheck, lint, formatting, and tests.                   |
| `npm run build`        | Build for `/super-enrique-world/`, the production Pages path. |
| `npm run preview`      | Serve the production build locally.                           |

See [the PWA and deployment runbook](docs/pwa-deployment.md) for path-prefixed preview, offline testing, worker updates, and GitHub Pages setup.

## Project

| Path                          | Purpose                                                                   |
| ----------------------------- | ------------------------------------------------------------------------- |
| `src/game/model.ts`           | Deterministic Dye Steps data, movement rules, validation, and run state.  |
| `src/game/app.ts`             | Canvas rendering, game loop, DOM UI, and keyboard/multi-pointer controls. |
| `src/game/progress.ts`        | Versioned local progress storage with graceful failure.                   |
| `public/character/`           | User-created atlas and map, preserved byte-for-byte.                      |
| `public/icons/`               | Install icons composed from the supplied character atlas.                 |
| `tests/`                      | Asset, movement, route, retry, completion, and persistence tests.         |
| `.github/workflows/pages.yml` | Main-branch-only GitHub Pages build and deployment.                       |

Read the [game design](docs/game-design.md), [architecture](docs/architecture.md), [stack decision](docs/adr/0001-browser-game-stack.md), [roadmap](docs/roadmap.md), and [asset provenance](docs/asset-provenance.md).
