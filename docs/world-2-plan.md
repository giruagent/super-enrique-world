# World 2 · The Glasswater Conservatory

Status: first playable milestone in progress (0.10.0). Lantern Landing and world navigation are implemented; levels 7–10 remain planned. Every world contains five levels; the fifth is its boss finale. World 1 remains the existing five workshop routes.

## World identity

Beyond the workshops, Enrique follows the restored signal into a flooded botanical conservatory. Moonlit glass roofs, turquoise canals, oversized leaves, pale stone, and amber seed lamps replace the iron decks and textile district. The conservatory's tide regulator has trapped the delivery signal inside its central reservoir.

Use original artwork and sound throughout. Preserve Enrique's supplied character assets. Keep backgrounds quieter than playable surfaces: pale stone has a bright continuous landing edge, glass platforms have visible frames, and deep water has dark depth markings. Decorative water must never look like a safe landing. No swimming in this world: falling into a canal uses the existing checkpoint retry.

Music uses an original bell-and-plucked-string motif with soft water percussion. Each level develops the motif; the boss arrangement adds a clear rhythmic pulse. Music must never carry information required to survive.

## Five-level progression

| Level    | Name               | Visual setting                                    | Main mechanic and teaching sequence                                                                                                     | New encounter                                                    | Optional exploration                                                                                         |
| -------- | ------------------ | ------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------ |
| 6 · 2-1  | Lantern Landing    | Canal arrival court, giant lilies, seed lamps     | Introduce broad fixed stepping stones, then slow horizontal ferry platforms. Teach boarding over safe ground before crossing water.     | Reedling patrols, followed by one isolated Pollen Moth           | Upper garden balcony reached with ordinary jumps; three stamps introduce the world's exploration language    |
| 7 · 2-2  | Turning Gardens    | Rotating irrigation wheels and mossy aqueducts    | Vertical platform lifts with visible stops and generous boarding pauses. Combine one lift with a fixed landing before adding enemies.   | Reedlings on fixed decks; Shellbuds guard side contact           | A lift detour reaches a small glasshouse with a stamp and recovery deck                                      |
| 8 · 2-3  | Rainbell Canopy    | Tall trees under fractured greenhouse roofs       | Directional updraft vents support held-jump gliding. Teach a short vent above a safe floor, then alternate vents and rest ledges.       | Pollen Moths with predictable horizontal flight and pause points | A higher canopy path rewards careful glide timing without requiring a power-up to clear                      |
| 9 · 2-4  | Reservoir Approach | Moonlit sluices, roots, and white stone spillways | Combine ferries, lifts, and short updrafts in separate readable rooms. Each room ends on safe ground.                                   | Mixed encounters already introduced; no surprise new enemy       | Three route branches each reconnect before the final checkpoint; no stamp beyond a forced completion trigger |
| 10 · 2-5 | The Tidekeeper     | Circular reservoir machinery beneath a glass dome | Short safe approach, recovery lantern, then a wide fixed boss arena. Victory restores the conservatory signal and opens the next world. | Boss: The Tidekeeper                                             | Three stamps on approach and arena-side safe ledges, collectible before the final hit                        |

Each level has three optional stamps and two useful checkpoints. Stamps never gate progression. A mandatory route must work with no collected power-up and no stamps. Ordinary enemies do not occupy a moving platform's landing zone during its first introduction.

## Enemy catalog

- **Reedling:** a small seed courier with leaf legs. Walks a bounded fixed deck, pauses visibly before reversing, and can be stomped. Its wind-up and silhouette distinguish it from the faster workshop Skitter.
- **Pollen Moth:** a broad-winged conservatory insect. Flies between two visible points with a brief hover at each end. Its body remains aligned with its collision bounds; wings are decorative. Stomping defeats it, side contact damages Enrique.
- **Shellbud:** a low ceramic seed pod. Opens its petals while stationary, exposing a stomp target, then closes before walking a short distance. Closed contact bounces a descending player safely; side contact damages. Introduce it on a wide deck with room to wait or pass.

Use shape and posture to signal state, supported by color. Avoid particles that resemble enemy projectiles. Enemy projectiles are reserved for the boss and first appear in a forgiving arena sequence.

## Power-up · Dew Sail

Reuse the existing silk sail rules with a conservatory pickup presentation; keep the familiar scarf/glider on Enrique. This avoids adding a second overlapping glide mechanic. Do not rename persisted power kinds. Shield and spring pickups remain optional support. A new mechanical power should be proposed separately after the moving-platform and vent rules are reliable.

## Boss · The Tidekeeper

An original articulated irrigation guardian with a ceramic seed-shaped shell, copper limbs, and a luminous glass crown. Its silhouette and movements differ from the Colossus: it anchors in the arena center and operates the reservoir rather than charging across the deck.

Six successful crown stomps win. Each cycle has a visible preparation, one attack, recovery, then a crown opening of at least 1.2 seconds. Only one damaging stomp counts per opening. Preserve boss damage across checkpoint retries, matching World 1.

1. **Hits 0–1:** alternate a low rolling seed orb and a slow overhead water arc. Teach each independently with a long warning and safe standing space. Water arcs land at marked positions rather than tracking Enrique after launch.
2. **Hits 2–3:** alternate the learned attacks with shorter rests; never overlap them. Safe landing areas remain clear during the crown opening.
3. **Hits 4–5:** use a two-attack sequence with a safe beat between attacks, then a longer recovery. Keep the vulnerability duration and warning readability intact.

A successful hit cracks one shell segment, releases petals, and makes the limbs buckle briefly. Reduced motion retains the shell change and impact fade without shake or recoil. Defeat folds the guardian into a dormant seed lantern, drains the dark reservoir, and launches the restored signal. Wait for the defeat sequence before the clear screen. No mandatory rapid flashing or full-screen white flash.

## Implementation order and gates

1. **World structure:** introduce stable world IDs and ordered groups of five routes. Keep existing route IDs and v1 saves compatible. The map shows World 1 and World 2 as connected regions, with level 6 unlocked after Storm Crown. Locked worlds remain navigable as accessible previews without exposing playable unfinished routes.
2. **Art kit and level 6:** implement conservatory surfaces, canal hazards, foliage, ferry platforms, Reedling, and Moth. Verify standing, jumping, underside collisions, side blocking, and checkpoint recovery with moving platforms before expanding.
3. **Level 7:** add lift stops and Shellbud. Verify passengers follow platforms without drift, crushing, teleporting, or losing buffered jump input. Define safe reset behavior on retry.
4. **Level 8:** add bounded updraft zones and readable visual direction. Verify entry/exit, glide controls, camera framing, and a no-power clear.
5. **Level 9:** combine only verified mechanics and inspect every landing in portrait and landscape. Keep rest spaces between demanding sections.
6. **Level 10:** implement the Tidekeeper as a separate encounter module with explicit attack states. Validate attack bounds, one hit per opening, retry preservation, pause behavior, and defeat completion.

Before registering each route, use the level creator catalog, validation, and deterministic replay workflow. Keep a zero-retry mandatory replay and verify each optional stamp path. Extend validation for new platform, enemy, and vent data rather than bypassing existing rules.

Every milestone must preserve keyboard and simultaneous touch input, accessible DOM status, 44 CSS pixel controls, the production Pages subpath, and fully local offline assets. Record original asset provenance. Run the repository checks and build, inspect production output on phone portrait/landscape and tablet, and test worker-controlled offline reload. Physical iPhone/iPad playtesting remains the release gate for movement comfort and frame pacing.

## Completion criteria

World 2 ships when all five levels are implemented and replayable through the map; every mandatory path clears without optional items; all fifteen stamps are reachable before completion; the boss has readable attacks and reliable hit feedback; saves from World 1 still load; and all gameplay, audio, art, and progression work offline. Do not expand to World 3 until these gates pass.
