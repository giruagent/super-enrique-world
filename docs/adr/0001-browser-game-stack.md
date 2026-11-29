# ADR 0001 · Browser game stack

**Status.** Accepted for the foundation.

## Context

Super Enrique World needs a browser-first TypeScript workflow for a small 2D platformer. The foundation must prove the asset-loading path. Later work needs scene lifecycles, responsive input, audio, camera tracking, and simple collision.

## Options

| Option              | Benefits                                                                                                                                                          | Trade-offs                                                                                                                                                                                                         |
| ------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Phaser 4 + Vite     | Typed APIs for scenes, textures, cameras, input, sound, and Arcade Physics. The shipped WebP can be loaded directly and a frame registered from the existing map. | A larger engine bundle and a runtime that needs browser testing. New code and examples should target Phaser 4 APIs.                                                                                                |
| Excalibur.js + Vite | TypeScript-first 2D engine with scenes, sprite sheets, physics, and a platformer example.                                                                         | A viable alternative with a different scene and asset API. Phaser's loader and frame registration already cover the format in hand, and Arcade Physics covers the rectangle collision planned for the first slice. |
| Canvas 2D + Vite    | Lightweight starting point with direct access to source rectangles and the browser drawing API.                                                                   | The project would own game loop, camera, collision, scene transitions, and device input as play grows.                                                                                                             |

## Decision

Use Phaser 4, Vite, strict TypeScript, and npm with a committed lockfile. Use the Canvas renderer for the static preview and revisit renderer choice with a gameplay scene and target phones. Evaluate Arcade Physics for rectangular player and terrain collision in the movement prototype. Use Node 24's test runner for pure TypeScript logic alongside ESLint, Prettier, and a separate TypeScript check. The browser app serves static files and future progress can use local storage.

## Consequences

The engine can own concrete scene and texture lifecycles, while data readers and game rules can remain importable in Node. The team will have to budget for the initial engine payload and verify canvas, input, and audio integration in browsers. Phaser 4.2.1 has declaration errors under TypeScript 6.0, so `skipLibCheck` skips validation of dependency declaration internals while project typechecking remains strict. Recheck on an engine upgrade.

[Phaser releases](https://github.com/phaserjs/phaser/releases), [Phaser Arcade Physics](https://docs.phaser.io/phaser/concepts/physics/arcade), [Excalibur installation and examples](https://excaliburjs.com/docs/installation/), [Vite guide](https://vite.dev/guide/), [Node 24 TypeScript support](https://nodejs.org/docs/latest-v24.x/api/typescript.html).
