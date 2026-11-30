# Super Enrique World

Super Enrique World is an original browser platformer starring Enrique, a relay technician restoring a night delivery signal across three hillside workshop districts.

**Version 0.4.0** adds stompable enemies, a one-hit relay shield, a timed spring coil, more forgiving jumps, original district music and action sounds, and layered workshop art. The first three districts remain available as an offline-capable campaign.

## Play

Use Node.js 24 from `.nvmrc` and a modern browser:

```sh
nvm install
nvm use
npm ci
npm run dev
```

Choose an available district and start the route. Use Left/Right or A/D to move, Space or Z to jump, and Escape or P to pause. Touch controls support simultaneous movement and jumping. Hold Jump to rise higher, land on enemies to stomp, and touch a relay to set a checkpoint. Retry restores loose stamps and encounters. Reach the signal exchange to clear the route. Progress stays on the current browser.

Sound starts when you start play, respects the Game sound toggle, and pauses with the route. On iPhone or iPad, use Full screen for a larger playfield in either orientation. The [PWA runbook](docs/pwa-deployment.md) covers Home Screen installation and offline play.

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

The [roadmap](docs/roadmap.md) records the MVP review, next route and art milestones, and physical iPhone/iPad release gates.

## Project

| Path                          | Purpose                                                                        |
| ----------------------------- | ------------------------------------------------------------------------------ |
| `src/game/model.ts`           | Shared level types, Dye Steps data, movement rules, validation, and run state. |
| `src/game/levels/index.ts`    | Typed three-route catalog, district data, and sequential unlock rules.         |
| `src/game/app.ts`             | Canvas rendering, game loop, DOM UI, and keyboard/multi-pointer controls.      |
| `src/game/encounters.ts`      | Enemy patrol bounds, stomp and hit rules, and power-up contact.                |
| `src/game/audio.ts`           | Original synthesized music, game cues, and sound preference.                   |
| `src/game/workshop-art.ts`    | Original district scenery, deck materials, and encounter art.                  |
| `src/game/progress.ts`        | Versioned local progress storage with graceful failure.                        |
| `public/character/`           | User-created atlas and map, preserved byte-for-byte.                           |
| `public/icons/`               | Install icons composed from the supplied character atlas.                      |
| `tests/`                      | Asset, movement, route, retry, completion, and persistence tests.              |
| `.github/workflows/pages.yml` | Main-branch-only GitHub Pages build and deployment.                            |

Read the [game design](docs/game-design.md), [architecture](docs/architecture.md), [stack decision](docs/adr/0001-browser-game-stack.md), [roadmap](docs/roadmap.md), and [asset provenance](docs/asset-provenance.md).
