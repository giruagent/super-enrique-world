# Super Enrique World

Super Enrique World is an original browser platformer starring Enrique, a relay technician restoring a night delivery signal across five hillside workshop districts.

**Version 0.16.0** adds Syrup Canals, Candy World's third route. Taffy pullers stretch across the quays, caramel drips become puddles, licorice eels arc over the canal gaps, marshmallow bobbers hover in the lock air, and gumdrop sentries expose a brief open-lid stomp window. The route includes optional catwalk and lock walks for its three stamps, two lanterns, and a dedicated canal background and score. The release also includes the ten-kind candy enemy catalog, the 0.14.1 enemy-art polish, and Cookie Ovens. The [candy enemy catalog](docs/candy-enemy-catalog.md), [creative level workflow](docs/level-quality-workflow.md), [enemy art record](docs/enemy-art-quality.md), and the [Candy Market](docs/candy-market-quality.md), [Cookie Ovens](docs/cookie-ovens-quality.md), and [Syrup Canals](docs/syrup-canals-quality.md) records distinguish implemented content from pending verification and playtesting. Development mode opens all implemented routes for testing; production retains sequential unlocks. The remaining two Candy routes are not playable yet. See the [quality standards](docs/quality-standards.md) and [World 2 milestone](docs/world-2-progress.md).

## Play

Use Node.js 24 from `.nvmrc` and a modern browser:

```sh
nvm install
nvm use
npm ci
npm run dev
```

Choose an open district on the campaign map and start the route. Clear The Tidekeeper to unlock Candy Market, then Candy Market for Cookie Ovens, then Cookie Ovens for Syrup Canals on the same map. The remaining Candy World routes are shown as unavailable and cannot be started. Cleared districts can be replayed. Use Left/Right or A/D to move, Space or Z to jump, X to fire a pulse charge, and Escape or P to pause. Touch controls support simultaneous movement, jumping, and firing. Slide between the two direction buttons without lifting your thumb. Hold Jump to rise higher, land on enemies to stomp, and touch a relay to set a checkpoint. Guardian supply caches grant a one-hit shield or two pulse charges; pulse shots automatically target a nearby guardian during its vulnerable phase. Retry restores loose stamps and encounters. Reach the signal exchange to clear the route. Progress stays on the current browser.

With `npm run dev`, all implemented routes are available from the campaign map without prerequisites. Unbuilt routes remain unavailable, and opening the map does not mark anything cleared. `npm run preview` serves the production build and uses normal progression.

Sound starts when you start play, respects the Game sound toggle, and pauses with the route. On iPhone or iPad, use Full screen for a larger playfield in either orientation. The [PWA runbook](docs/pwa-deployment.md) covers Home Screen installation and offline play.

| Command                | Purpose                                                       |
| ---------------------- | ------------------------------------------------------------- |
| `npm test`             | Run Node's focused gameplay and asset tests.                  |
| `npm run typecheck`    | Check TypeScript.                                             |
| `npm run lint`         | Lint source and tests.                                        |
| `npm run format:check` | Check Prettier formatting.                                    |
| `npm run check`        | Run typecheck, lint, formatting, and tests.                   |
| `npm run build`        | Build for `/super-enrique-world/`, the production Pages path. |
| `npm run test:pwa`     | Run the production offline regression in Chromium and WebKit. |
| `npm run preview`      | Serve the production build locally.                           |

See [the PWA and deployment runbook](docs/pwa-deployment.md) for path-prefixed preview, offline testing, worker updates, and GitHub Pages setup.

The [roadmap](docs/roadmap.md) records the MVP review, next route and art milestones, and physical iPhone/iPad release gates.

## Project

| Path                          | Purpose                                                                   |
| ----------------------------- | ------------------------------------------------------------------------- |
| `src/game/model.ts`           | Shared level types, movement, validation, and progress rules.             |
| `src/game/levels/index.ts`    | Campaign catalog, district data, and sequential unlock rules.             |
| `src/game/app.ts`             | Canvas rendering, game loop, DOM UI, and keyboard/multi-pointer controls. |
| `src/game/run.ts`             | Fixed-step gameplay and encounter events, independent of the browser.     |
| `src/game/encounters.ts`      | Enemy patrol bounds, stomp and hit rules, and power-up contact.           |
| `src/game/audio.ts`           | Original synthesized music, game cues, and sound preference.              |
| `src/game/workshop-art.ts`    | Original workshop and shared encounter art.                               |
| `src/game/glasswater-art.ts`  | Glasswater scenery, moving surfaces, enemies, and Tidekeeper artwork.     |
| `src/game/progress.ts`        | Versioned local progress storage with graceful failure.                   |
| `public/character/`           | User-created atlas and map, preserved byte-for-byte.                      |
| `public/icons/`               | Install icons composed from the supplied character atlas.                 |
| `tests/`                      | Asset, movement, route, retry, completion, and persistence tests.         |
| `.github/workflows/pages.yml` | Main-branch-only GitHub Pages build and deployment.                       |

Read the [game design](docs/game-design.md), [architecture](docs/architecture.md), [stack decision](docs/adr/0001-browser-game-stack.md), [roadmap](docs/roadmap.md), and [asset provenance](docs/asset-provenance.md).

The [World 2 plan](docs/world-2-plan.md) records the five-level arc and quality gates for future worlds.

## Create a level

The [level creator guide](docs/level-creator.md) covers level data, the content catalog, validation, replay files, asset provenance, and adding routes to the campaign map. Run `npm run level -- catalog` to get started.
