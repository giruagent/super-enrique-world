# Super Enrique World

Super Enrique World is an original browser platformer starring Enrique, a relay technician restoring a night delivery signal across three hillside workshop districts.

**Version 0.3.0** adds Counterweight Yard and Roofline Exchange to Dye Steps in a sequentially unlocked campaign. Each route has its own hand-authored platform layout, palette, and canvas scenery; all use the existing movement and 14×22 collision body. Clear routes in order to unlock the next one; stamps are optional, and every stage is completable with zero stamps. Keyboard and simultaneous touch controls, two relay checkpoints per route, local progress, fullscreen behavior, and offline play are retained. Native fullscreen and the expanded fallback center the playable 16:9 game at the largest size that fits the viewport. Non-16:9 screens show letterboxing; gameplay is never stretched or cropped. On iPhone Safari, the fallback leaves browser chrome visible.

## Play

Use Node.js 24 from `.nvmrc` and a modern browser:

```sh
nvm install
nvm use
npm ci
npm run dev
```

Choose an available district with the native campaign selector. Use Left/Right or A/D to move, Space or Z to jump, and Escape or P to pause. Touch controls support simultaneous move and jump. Touch a relay flag to set a checkpoint. Falling returns Enrique to the latest relay and clears unbanked stamps. Reach the signal exchange to clear the stage. Progress is stored locally per browser and does not sync between devices. If storage is unavailable, play continues but the game does not claim the clear or a route unlock was saved.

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

Signal Pulse, spindle rollers, enemies, and new movement physics remain deferred proposals.

## Project

| Path                          | Purpose                                                                        |
| ----------------------------- | ------------------------------------------------------------------------------ |
| `src/game/model.ts`           | Shared level types, Dye Steps data, movement rules, validation, and run state. |
| `src/game/levels/index.ts`    | Typed three-route catalog, district data, and sequential unlock rules.         |
| `src/game/app.ts`             | Canvas rendering, game loop, DOM UI, and keyboard/multi-pointer controls.      |
| `src/game/progress.ts`        | Versioned local progress storage with graceful failure.                        |
| `public/character/`           | User-created atlas and map, preserved byte-for-byte.                           |
| `public/icons/`               | Install icons composed from the supplied character atlas.                      |
| `tests/`                      | Asset, movement, route, retry, completion, and persistence tests.              |
| `.github/workflows/pages.yml` | Main-branch-only GitHub Pages build and deployment.                            |

Read the [game design](docs/game-design.md), [architecture](docs/architecture.md), [stack decision](docs/adr/0001-browser-game-stack.md), [roadmap](docs/roadmap.md), and [asset provenance](docs/asset-provenance.md).
