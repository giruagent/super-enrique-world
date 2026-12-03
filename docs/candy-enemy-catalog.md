# Candy enemy catalog

Status: all ten new ordinary candy enemies are implemented as reusable engine kinds with original procedural art, deterministic animation cycles, stomp rules, validation support, and focused tests. The first five are published in Syrup Canals and the remaining five in Spun Sugar Tower. The Moldmaster boss is published; its optional minions remain unimplemented.

## Design rules

- A candy enemy must change a jump, wait, or stomp decision. A faster reskin of an existing patrol is rejected.
- Collision bodies stay readable: 20×14 for most kinds, with only the taffy and meringue expanding width during a telegraphed state.
- No enemy projectiles. Projectiles remain reserved for boss encounters.
- Shape and posture carry the warning; colour, sound, and particles are supporting cues.
- Each kind has a safe first appearance on a broad deck, a visible pause or tell, and a deterministic cycle.
- Reduced motion freezes decorative motion but keeps lids, faces, compression, and exposed cores readable.
- Grounded kinds need a permanent deck covering their full patrol reach. Flyers need open space, not a deck.

## Implemented ordinary enemies

| Kind                 | Silhouette and animation                                                       | Behaviour and timing                                                  | Stomp window | Intended route role                                            |
| -------------------- | ------------------------------------------------------------------------------ | --------------------------------------------------------------------- | ------------ | -------------------------------------------------------------- |
| `licorice-roller`    | Coiled black wheel with cream/red bands, rope tail, motion streaks             | Wind-up 0.7 s → roll 1.4 s → rest; reverses each 3.2 s leg            | Always       | Existing horizontal burst patrol                               |
| `sugar-hopper`       | Faceted rose crystal, pale core, spring feet, hop sparkles                     | Compress 0.45 s → double-hop 1.1 s → recover                          | Always       | Existing vertical timing                                       |
| `taffy-puller`       | Two candy knots joined by a stretching ribbon, braced warning pose             | Tense 0.6 s → stretch 1.4 s → hold 0.4 s → retract 0.8 s; width 20→44 | Always       | Signature Syrup Canals timing: cross before the ribbon extends |
| `caramel-drip`       | Glossy caramel drop; flattens into a broad puddle                              | Hang at height 24 → fall → puddle 0.6 s → rise                        | Always       | Forces a wait under a ledge or a timed crossing                |
| `marshmallow-bobber` | Soft stacked marshmallow with a pink belly and tiny arms                       | Floats horizontally while rising and sinking 5 px                     | Always       | Airborne soft platform/target over syrup                       |
| `licorice-eel`       | Black licorice arc with cream stripe, seed eyes, surface droplets              | Hidden → surface → arc over 1.2 s → dive                              | Always       | Cross a canal gap or wait for the dive                         |
| `gumdrop-sentry`     | Closed sugar-dusted dome with a seam; opens into two petals around a pale core | Closed 1.2 s → opening 1 s → open 0.4 s → closing                     | Open only    | Teaches “wait for the shell” without reusing Shellbud art      |
| `lollipop-sentry`    | Lollipop head with a face; turns edge-on like a spinning disc                  | Face 1 s → turn 0.3 s → edge 0.7 s → return                           | Face only    | Reads as a rotating guard; edge-on stomps bounce               |
| `cotton-drifter`     | Pale lavender cloud with a dark core and visible pause                         | Drifts with a 0.55 rad/s sway; pauses at the ends                     | Always       | Slow aerial obstacle or optional route guard                   |
| `wafer-glider`       | Layered wafer with grid lines; folds thinner and glides                        | Glides on a 1.5 rad/s sway; folds periodically                        | Always       | Fast, low aerial patrol                                        |
| `meringue-puffer`    | Cream mound with a swirled peak; inflates from 20 to 30 px wide                | Rest 0.8 s → inflate 0.6 s → puffed 1 s → deflate                     | Rest only    | Blocks a narrow ledge, then exposes its top                    |
| `jawbreaker-skipper` | Faceted hard-candy ball with sugar bands and a highlight                       | Wind 0.4 s → single bounce arc 1.1 s → rest                           | Always       | Low bouncing patrol and stomp target                           |

All twelve kinds are in `ENEMY_KINDS`; the ten new ones live in `CANDY_ENEMY_KINDS`. `candyEnemyPhase`, `candyEnemyMotion`, `candyStompGuarded`, and `enemyPatrolReach` define the shared contract. Art lives in `src/game/candy-enemy-art.ts`.

## Reserved for The Moldmaster

These ideas are documented but intentionally not implemented yet:

- `moldling`: jelly minion spawned by the boss; reuse the hopper arc.
- `royal-jelly`: mini-boss that splits into two halves when stomped.
- `chocolate-whisk`: rotating whisk hazard with a sweeping hitbox.
- `sugar-glass-knight`: armoured guardian that loses plates after impacts.

They need boss-spawn, splitting, rotating-hitbox, or armour state that belongs with the finale implementation.

## Teaching and placement plan

### Syrup Canals

1. **Taffy Puller** alone on a wide safe street. Let the player watch a full tense → stretch → hold → retract cycle.
2. **Caramel Drip** under a low awning. The player waits for the puddle or crosses above.
3. **Marshmallow Bobber** over a short syrup channel as an optional stepping target.
4. **Licorice Eel** in a canal gap with a visible surface warning.
5. **Gumdrop Sentry** on a wide deck before the checkpoint.
6. Final room: taffy ribbon plus one eel, with a fixed recovery deck between them.

### Spun Sugar Tower

1. **Lollipop Sentry** on a broad rack; the face/edge rotation is the only new rule.
2. **Cotton Drifter** between two fixed ledges with a visible pause.
3. **Wafer Glider** on a lower optional line.
4. **Meringue Puffer** in a narrow doorway, then combined with a short gap.
5. **Jawbreaker Skipper** on the final approach with a safe lower recovery.

Do not combine a guarded enemy with a moving platform during its first appearance. Keep checkpoints on permanent decks and outside every patrol reach.

## Verification

- `tests/candy-enemy-catalog.test.ts` covers phases, taffy width and patrol reach, caramel height, guarded stomp windows, the run-loop bounce without defeat, flyer validation, and unsupported ground patrol rejection.
- `tests/enemy-art.test.ts` includes every new kind in the collision-body and reduced-motion checks.
- `npm run check` passes with 151 tests.
- Inspected a contact sheet at 5× with three poses per candy kind: lids, faces, stretch, puddle, inflation, bounce, and hidden eel states were distinguishable, with no page errors. Repeat it with `node tests/browser/candy-enemy-gallery.mjs <vite-dev-url> <output.png>`.
- Existing route replays are unchanged because no new kind is placed in a published level.

## Open gates

- Syrup Canals placements and replays are recorded in [its quality record](syrup-canals-quality.md). Spun Sugar Tower placements and replays are recorded in [its quality record](spun-sugar-tower-quality.md).
- Physical iPhone/iPad readability and frame pacing remain release gates.
- Uncoached players have not yet judged whether the new silhouettes are distinguishable in motion.
- The Moldmaster encounter is published; Moldling, Royal Jelly, Chocolate Whisk, and Sugar Glass Knight minions remain unimplemented.
