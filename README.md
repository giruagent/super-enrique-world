# Super Enrique World

Super Enrique World is an original browser platformer starring Enrique, a relay technician restoring a night delivery signal across five hillside workshop districts.

**Version 0.9.3** replaces the shared power bubble with shield plates, spring boots, a silk scarf/glider, and copper overdrive trails. Version 0.9 adds a jump-following landscape camera, a separate boss meter, landing and pickup feedback, improved Yard scenery, and a unique Storm Crown score. Ember Terminal’s final stamp is reachable before its last guardian. Player and guardian defeats now have clear animations, and the Colossus has a longer vulnerability window and a dramatic recoil burst when struck.

## Play

Use Node.js 24 from `.nvmrc` and a modern browser:

```sh
nvm install
nvm use
npm ci
npm run dev
```

Choose an open district on the campaign map and start the route. Cleared districts can be replayed. Use Left/Right or A/D to move, Space or Z to jump, and Escape or P to pause. Touch controls support simultaneous movement and jumping. Slide between the two direction buttons without lifting your thumb. Hold Jump to rise higher, land on enemies to stomp, and touch a relay to set a checkpoint. Retry restores loose stamps and encounters. Reach the signal exchange to clear the route. Progress stays on the current browser.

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

| Path                          | Purpose                                                                   |
| ----------------------------- | ------------------------------------------------------------------------- |
| `src/game/model.ts`           | Shared level types, movement, validation, and progress rules.             |
| `src/game/levels/index.ts`    | Five-route catalog, district data, and sequential unlock rules.           |
| `src/game/app.ts`             | Canvas rendering, game loop, DOM UI, and keyboard/multi-pointer controls. |
| `src/game/run.ts`             | Fixed-step gameplay and encounter events, independent of the browser.     |
| `src/game/encounters.ts`      | Enemy patrol bounds, stomp and hit rules, and power-up contact.           |
| `src/game/audio.ts`           | Original synthesized music, game cues, and sound preference.              |
| `src/game/workshop-art.ts`    | Original district scenery, deck materials, and encounter art.             |
| `src/game/progress.ts`        | Versioned local progress storage with graceful failure.                   |
| `public/character/`           | User-created atlas and map, preserved byte-for-byte.                      |
| `public/icons/`               | Install icons composed from the supplied character atlas.                 |
| `tests/`                      | Asset, movement, route, retry, completion, and persistence tests.         |
| `.github/workflows/pages.yml` | Main-branch-only GitHub Pages build and deployment.                       |

Read the [game design](docs/game-design.md), [architecture](docs/architecture.md), [stack decision](docs/adr/0001-browser-game-stack.md), [roadmap](docs/roadmap.md), and [asset provenance](docs/asset-provenance.md).

The [World 2 plan](docs/world-2-plan.md) defines the next five levels and the five-level structure for future worlds.

## Create a level

The [level creator guide](docs/level-creator.md) covers level data, the content catalog, validation, replay files, asset provenance, and adding routes to the campaign map. Run `npm run level -- catalog` to get started.
