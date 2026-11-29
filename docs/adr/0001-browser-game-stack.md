# ADR 0001 · Browser game stack

**Status.** Phaser was accepted for the 0.1.0 static foundation. Version 0.2.0 uses Canvas 2D for the first playable route.

## Context

Super Enrique World needs a browser-first TypeScript workflow for a small 2D platformer. The foundation proved asset loading. The first complete route needs scene flow, responsive input, camera tracking, and simple collision while preserving a small static offline build.

## Decision

Keep Vite, strict TypeScript, and npm with a committed lockfile. The first route uses the browser Canvas 2D API and explicit, testable collision and movement rules. This avoids shipping an unused engine runtime for one small deterministic stage and keeps rendering under app control. Revisit the engine choice if later districts need substantial scene, physics, or animation systems. Use Node 24's test runner for pure TypeScript logic alongside ESLint, Prettier, and a separate TypeScript check.

## Consequences

The app owns its game loop, camera, collision, scene transitions, and input. The small runtime supports a single clear level and is simple to cache completely. If future stages introduce more entity behavior, re-evaluate a 2D engine rather than extending the renderer into a general framework. Keep game rules independent enough to test in Node.

[Canvas API](https://developer.mozilla.org/en-US/docs/Web/API/Canvas_API), [Vite guide](https://vite.dev/guide/), [Node 24 TypeScript support](https://nodejs.org/docs/latest-v24.x/api/typescript.html).
