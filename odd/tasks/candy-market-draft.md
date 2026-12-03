# Candy Market · development draft
Branch: `feat/candy-market-draft`. Keep the draft off the campaign and production build.

## Specs

- **S1** — User: “quiero que estos niveles sean mas largos con mecanicas nuevas y un poco mas complejos”. Approved direction: “La primera gomita está sobre piso continuo, sin enemigos. Si caés encima, te lanza; si errás, seguís sobre suelo seguro.” “Rebota solo cuando aterrizás desde arriba, siempre con el mismo impulso. No cambia por mantener salto y conserva tu control lateral.”
- **S2** — Approved next section: “dos rebotes encadenados, un toldo seguro entre ellos y un desvío opcional para el segundo sello”. “Ves la zona de aterrizaje antes de despegar y el primer enemigo patrulla más adelante, no sobre la llegada.”
- **S3** — User: “ok pero me gustaria que trabajes directo sobre el proyecto en vez de hacer prototipos aparte”. Selected: “Borrador jugable dentro del proyecto” — “Uso el motor y los controles del juego para la Plaza y la Calle de los Puestos. Queda fuera del mapa y los guardados de campaña.”

- **S4** — User: “ok la meta es que termines el menu del nuevo mundo candy, y el primer nivel completo”. Keep the earlier selected development-only boundary in S3; the finished first level includes the previously agreed third section, Andén de Praliné, and the finish relay.

## Tasks

- T1 — S1 · Add deterministic gummy landings to the shared simulation, with focused regression tests · route: worker; commits: `7d8eb78`, `bb18b26` (independent verification found two edge cases after initial checks; both reproduced and fixed).
- T2 — S1–S3 · Author and replay the draft; provide a dev-only entry through the game UI without persistence · route: worker; commit: `f19cc03` (3 focused tests and draft exclusion from production build passed; integrated browser check in T5).
- T3 — S2–S4 · Finish Candy Market with Andén de Praliné, its third stamp, both paths rejoining, and the finish relay · route: worker then parent correction; commit: `d8dbd3a` (mandatory and all-stamp simulation replays green).
- T4 — S3–S4 · Finish the Candy World menu in the real game, with Candy Market playable and later routes visibly unavailable · route: parent fallback after menu worker was blocked by skill path access; commit: `a229349` (browser menu/controls and narrow layout verified).
- T5 — S1–S4 · Verify full mandatory and all-stamp routes, menu, campaign isolation, and production build · route: parent + independent verifier; commit: `05ba9d9` removes the final development copy from production.

## Log

- L1: “ok pero me gustaria que trabajes directo sobre el proyecto en vez de hacer prototipos aparte”
- L2: Selected “Borrador jugable dentro del proyecto”. The deployed merge `7fc4b1f` is the branch base. The isolated prototype is evidence, not the implementation.
- L3: T1 RED covered missing rebound, bounce event and validation. GREEN: 103 tests; typecheck, lint and build pass; before/after CLI replay output and exit status unchanged for Ember Terminal, Storm Crown, and Lantern Landing.
- L4: Isolated verification exposed jump release cutting an active rebound and gravity-only landings emitting `jump`. RED reproduced both; `bb18b26` derives the event from the actual landing and preserves rebound ascent. GREEN: 13 focused tests and campaign replays.
- L5: “ok la meta es que termines el menu del nuevo mundo candy, y el primer nivel completo”.
- L6: Independent verification passed on `bb18b26` (13 tests, plus a gravity-only landing probe and matching held/unheld trajectories over 20 frames). Native review consent for that follow-up was declined; no lineage was created.
- L7: T4 worker could not access its skill files; parent prepared the isolated runtime `candy-world-menu` module and stylesheet in the project. Typecheck passed. App wiring and browser verification then passed in `a229349`: Chromium desktop and WebKit at 320×640 and 700×390 confirmed the five slots, text states, 44px Start, pause, return, and restored Start focus. A Vite server was already running on `localhost:5173`; reused its project URL rather than bypassing its lock. T3's initial patrol used y=230 instead of the deck top y=248; sent the concrete correction and replay follow-up. The first delivery slice ends at `f19cc03`; later commits are a separate slice.
- L8: T3 worker fixed patrol support but did not finish replay evidence; parent traced complete input states, adjusted awning/stamp placement, and added two short syrup crossings after both routes rejoin. All three focused tests pass, including exact three-stamp collection and zero retries for both routes. Integrated browser and clean build checks are T5.
- L9: T5 independent archive replays passed on `d8dbd3a`: both reached lantern 2 and cleared with no retries; detour collected exactly all three stamps. Parent's full-run browser test at the development URL passed Chromium desktop with 0/3 stamps and WebKit iPhone 15 landscape with 3/3, both with zero retries and no calls to campaign progress storage. Menu start, pause, return and focus passed desktop and emulated portrait/landscape. Clean `npm ci`, `npm run check` (106 tests), production build and offline PWA tests passed. The initial artifact check caught shared hard-coded Candy labels; `05ba9d9` moved them into the dev-only module and the repeated artifact scan was clean. The main replay took 1221 frames vs 886 for Lantern Landing (+38%). Native review of the final isolation commit was declined and no lineage created. Physical hardware and campaign publication remain out of scope.
