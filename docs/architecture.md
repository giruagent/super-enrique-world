# Architecture

## Foundation

The project is a static TypeScript app built with Vite. Phaser 4 owns the canvas and the preview scene. The [stack ADR](adr/0001-browser-game-stack.md) records the alternatives and trade-offs.

1. `index.html` renders the heading, foundation status, and preview area. `src/main.ts` reads the version from `package.json` and loads the game module.
2. `src/game/create-game.ts` starts Phaser with a fixed 320×224 logical canvas, aspect-preserving scaling, and the preview scene.
3. `src/game/scenes/preview-scene.ts` loads the local WebP and JSON through Phaser, asks `src/game/assets/enrique.ts` for a frame rectangle, and registers a single texture frame. The scene reports loading failure back to the DOM.

Canvas rendering is sufficient for the static preview. The DOM owns readable text and load status. The canvas is decorative and stays out of the accessibility tree. Physics, audio, and player control are reserved for gameplay.

## Proposed gameplay boundaries

Create modules when their milestone needs them. A scene can use Phaser directly and pass plain data to rules that benefit from fast unit tests.

| Boundary           | Responsibility                                                                                                                                                                                                                 |
| ------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Scenes             | A boot scene loads shared assets, a route menu starts a selected stage, and a play scene owns the active run and its lifetime.                                                                                                 |
| Input              | Keyboard and multi-touch adapters feed shared actions. Clear held actions on blur, pause, and scene exit.                                                                                                                      |
| Player and physics | A player controller consumes actions and updates an Arcade Physics body. Keep movement constants and visual animation separate from collision bounds.                                                                          |
| Level data         | Data records describe stable stage IDs, collision, spawns, checkpoints, actors, and exits. Validate references before starting a stage. Start with a small typed fixture and reevaluate an editor when there are several maps. |
| UI                 | DOM controls own menus, touch input, and accessibility settings. Expose a small set of run state and actions for HUD and pause.                                                                                                |
| Audio              | Use Phaser's sound manager for cues and music once the player opts in through a gesture. Apply stored volumes and release stage-specific audio on scene exit.                                                                  |
| Progress           | The play scene emits a completion result. A versioned storage adapter persists unlocks, stamps, and settings to browser storage and reports when it is unavailable.                                                            |

The proposed play flow is route selection → validated stage data → per-step actions and movement → run events and HUD updates → completion → stored progress and route selection. Restart reconstructs stage state from checkpoint data. Keep entity state within the current run and progress within the storage adapter.

## Asset pipeline

Vite serves `public/character/` as-is and copies it to `dist/`. The scene resolves asset URLs through `import.meta.env.BASE_URL` so builds can be served at a path prefix. The [provenance notes](asset-provenance.md) record the source revision, checksums, and map convention. Keep the upstream files byte-for-byte and adapt their metadata in code. For future art or audio, record authorship, source, and any applicable permissions when adding each file. Give level-specific assets their own load scope once measurements warrant it.

## Verification

- Node's test runner exercises the pure frame adapter against the vendored map and checks common failure cases. Run typecheck independently because Vite and Node's test runner strip types.
- CI installs from the lockfile, runs the local quality scripts, and builds the static bundle. To smoke-test a production build, run `npm run preview`, open the page at desktop and narrow mobile widths, and verify the version, visible idle pose, and successful WebP and JSON requests. Block one character file and reload to verify the fallback.
- During gameplay milestones, add focused tests for jump timing, input reset, level validation, and saved progress. Exercise scene lifecycle, keyboard and simultaneous touch, and pause/retry in real browsers.

## Proposed performance budgets and risks

| Item                  | Target and measurement                                                                                                                                 |
| --------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------ |
| First-screen transfer | ≤900 KiB compressed total, including engine and character. Check the production build in browser devtools with compression enabled and cache disabled. |
| Gameplay frame time   | Aim for 60 fps and a 16.7 ms frame budget on a representative midrange phone. Profile one full stage, particularly the busiest screen.                 |
| Texture memory        | Keep the scene's decoded textures within a provisional 32 MiB budget. The current 1280×1280 atlas is about 6.25 MiB at four bytes per pixel.           |
| Boot and retry        | Target character display within 3 s on a throttled fast 4G profile and checkpoint retry within 1 s once stage assets are resident.                     |

The engine chunk is the largest JavaScript risk. Measure it before adding plugins and keep game code behind the startup import. Check alpha edges of Enrique over real stage backgrounds and profile asset decode on mobile before repacking. Moving platforms, narrow viewports, and multi-touch are early playtest risks. Prototype each in the tuning room before committing to production stages.
