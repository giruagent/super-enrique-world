# PWA and GitHub Pages runbook

## Install and offline behavior

The app links manifest.webmanifest with stable relative identity, start URL, and scope, standalone display, project colors, and 192×192 / 512×512 PNG icons derived from Enrique's supplied atlas. Browsers that support installation provide their own install UI. The app does not display a pretend install button.

After one successful online load, allow the service worker to install and activate before testing offline. The worker precaches the entire build output: HTML, hashed JS/CSS, manifest, icons, character map, and character atlas. With the worker controlling the page, reload offline under the production path and complete the route. Same-origin static assets are served from the versioned shell cache; navigation is network-first and falls back to the cached app shell when offline. Runtime requests to other origins are not cached. There is no backend. Progress relies on browser localStorage and is not synchronized between devices.

## Updates

The build versions its cache with app version 0.2.0. New workers install into a separate cache and wait while the prior worker controls open pages. The production worker does not call skipWaiting or clients.claim. Once old pages close, activation removes stale app caches. Navigation requests use network-first to avoid indefinitely stale HTML; hashed chunks stay cache-first. If a precache request fails, installation fails rather than activating an incomplete offline shell.

## Base path

Production is hosted at https://giruagent.github.io/super-enrique-world/. The production build uses /super-enrique-world/ for Vite output, worker scope, manifest, icons, and runtime character requests. Development uses /. Do not hard-code root-relative production assets. If the repository or hosting path changes, update the base in vite.config.ts, the manifest/runbook, and path-based browser checks together.

Build and smoke-test the normal Vite preview at the root:

```sh
npm ci
npm run check
npm run build
npm run preview -- --host 127.0.0.1
```

To simulate the Pages URL prefix, mount dist/ beneath a temporary directory named super-enrique-world and serve its parent as a static root:

```sh
mkdir -p /tmp/pages-preview/super-enrique-world
cp -R dist/. /tmp/pages-preview/super-enrique-world/
python3 -m http.server 4173 --directory /tmp/pages-preview
```

Open http://127.0.0.1:4173/super-enrique-world/. In browser devtools, verify the manifest and character requests use that prefix, the worker scope is /super-enrique-world/, the page becomes worker-controlled after activation, and no external request is needed for an offline run. For a cold offline reload, first load online, wait for navigator.serviceWorker.controller, switch the browser context offline, then reload.

## GitHub Actions deployment

.github/workflows/pages.yml builds only on pushes to main or manual dispatch. It uses Node 24, npm ci, checks, and the production build. Only dist/ is uploaded. Deployment uses the github-pages environment and grants contents: read, pages: write, and id-token: write at the smallest needed scope.

After review and merge, the repository owner must enable GitHub Pages with build source workflow. This change does not alter remote Pages settings and does not imply that a live deployment has happened.

## Preserving the contract

For every future route or asset, keep all start-and-play dependencies in dist/, check the generated worker precache, and avoid mandatory cross-origin runtime dependencies. Retain relative manifest identity/scope, the project base prefix, same-origin-only cache handling, network-first navigation, versioned cache cleanup, safe waiting updates, and local-development root behavior. Extend level and input tests and rerun the path-scoped offline browser run when touching PWA paths or assets.
