# Enrique character asset provenance

The character preview uses two files copied byte-for-byte from Enrique Dash at commit `8cdab99bb200092df115c007ea4638efd80639de`. The source paths and the paths in this repository are identical.

| Source and local file                                                                                                                                          | SHA-256                                                            |
| -------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------ |
| [`public/character/atlas_game.webp`](https://github.com/giruagent/enrique-dash/blob/8cdab99bb200092df115c007ea4638efd80639de/public/character/atlas_game.webp) | `150230c49f4914c2e5671bccc79a7c3f4ea517288cbc385621b060de80774864` |
| [`public/character/sprite_map.json`](https://github.com/giruagent/enrique-dash/blob/8cdab99bb200092df115c007ea4638efd80639de/public/character/sprite_map.json) | `b02f06eb1397574919db1a01b7d90342bc543a79d8deefeba1f4c142578ab148` |

Enrique states that he created the character assets. The upstream notes record that he supplied `Enrique_Platformer_Sprites_81_Frames.zip`. Enrique Dash uses a packed runtime subset of 23 frames across seven sequences from that material. The full atlas and source map are available upstream for a later phase if needed. [Upstream character notes](https://github.com/giruagent/enrique-dash/blob/8cdab99bb200092df115c007ea4638efd80639de/public/character/ASSET_NOTES.md), [upstream source asset README](https://github.com/giruagent/enrique-dash/blob/8cdab99bb200092df115c007ea4638efd80639de/assets/character/README.md).

The project owner requested reuse of Enrique in Super Enrique World. The upstream project README records that no project license had been selected at the source revision. This record attributes the art and documents its reuse in this project. [Upstream README](https://github.com/giruagent/enrique-dash/blob/8cdab99bb200092df115c007ea4638efd80639de/README.md#project-notes).

The map lists the first `idle` frame as `idle_00`. Its rectangle in the 1280×1280 WebP starts at the top-left and is 256×256 pixels. The game reads frame rectangles from the unmodified map and draws animation frames with alpha. The source notes a foot anchor at (128, 232) within each cell. The collision body is tuned separately from the sprite dimensions.

The two PWA PNG icons in `public/icons/` were created for this project by compositing the supplied `idle_00` character frame over original project colors and resizing to 192×192 and 512×512. The character artwork remains authored by Enrique under the reuse permission described above; the icon composition and colors are original to this project. Counterweight Yard and Roofline Exchange use original scenery drawn from route data by the Canvas renderer; no new raster, vector, font, or audio files were added for these routes. No external fonts, audio, or art are required by the game. Verify the supplied files with `sha256sum public/character/atlas_game.webp public/character/sprite_map.json` after any planned replacement. Update their revision and this record alongside any replacement.

## Workshop upgrade (0.4.0)

The skyline, deck detailing, winder and latch drone sprites, and pickup glyphs in `src/game/workshop-art.ts` were designed for this repository with Canvas primitives. The three district scores and action cues in `src/game/audio.ts` are original instrumental compositions synthesized with browser oscillators. The art and audio were produced for this project at the project owner’s request. They use no sampled audio, third-party artwork, or external runtime asset services. The supplied character atlas and map retain the attribution and reuse permission above.

## Dye Steps showcase (0.5.0)

The loom façades, awnings, masonry, and stitched walkway treatments in `src/game/dye-art.ts` are original Canvas artwork for this project. The longer Dye Steps arrangement and expanded completion sting in `src/game/audio.ts` use original synthesized notes. The supplied character atlas and map retain their original bytes and documented reuse permission.

## Guardian supply cache (0.11.6)

The shield-and-pulse cache icon in `src/game/workshop-art.ts` is original Canvas artwork created for this project. It uses no external image, sound, or font asset. The pulse projectile, electric trail, and impact sparks in `src/game/effects.ts` are also drawn from Canvas primitives. Version 0.11.7 adds their motion and reduced-motion variants without adding external assets.

## Ember Terminal and campaign map (0.6.0)

The map UI and trail, Skitter and Hopper sprites, guardian shells and health marks, silk sail and overdrive glyphs, lantern beacons, signal launch tower and capsule animation, and Ember Terminal score are original work created for this project. Art uses Canvas or CSS primitives and music uses the existing local synthesizer. The campaign opening uses the supplied Enrique atlas under its existing reuse permission.

## Storm Crown (0.7.0)

The Storm Colossus body, crown, armor colors, and foot assemblies are original Canvas artwork. Storm Crown reuses the project's original workshop scenery and palette system. Its second Ember Terminal house is omitted so the structure does not visually span the arena's bridge gap.

## Defeat animation (0.8.1)

Enrique’s defeat uses the supplied atlas’s existing hurt frames. Guardian dissolve rings and sparks are original Canvas effects. The supplied character files retain their original bytes.

## Campaign quality pass (0.9.0)

Landing dust, pickup and shield effects, shaft markings, and complete Yard hoists are original Canvas artwork. The Storm Crown score is an original arrangement in the local synthesizer. Apex and victory animations reuse the supplied character map and atlas without editing their files.

## Power equipment (0.9.1)

Relay shield plates, spring boots, the silk scarf/glider, copper overdrive feathers, and protection sparks in `src/game/power-art.ts` are original Canvas artwork created for this project. They overlay the supplied character without modifying its atlas or map. No external art or runtime dependencies were added.

## Colossus impact feedback (0.9.3)

The Colossus hit recoil, crown flash, and expanding armor shards are original Canvas effects in src/game/workshop-art.ts, driven by the boss stomp event.

## Glasswater foundation (0.10.0)

The conservatory roof bays, foliage, seed lamps, pale stone and glass decks, canal water, ferry, Reedling and Pollen Moth are original Canvas artwork created for this project in glasswater-art.ts. The Lantern Landing melody and bass progression are original local synthesized compositions in audio.ts. No sampled audio, third-party art or external runtime dependencies were added. Enrique's character atlas and map remain unchanged.

## Candy Market

The peppermint signs and striped market stalls are original procedural Canvas artwork in `src/game/candy-art.ts`; the Candy Market melody and bass loop are original synthesized arrangements in `src/game/audio.ts`. Gummy platforms use a rounded silhouette and landing chevron. The licorice roller and sugar hopper are original procedural shapes in `src/game/candy-enemy-art.ts`; their windup, roll, compression, hop, and recovery silhouettes are aligned to their collision bodies. No reference sprite or external character art was used. Candy World uses the existing campaign menu components and route markers. No external artwork, sounds, fonts, or runtime assets were added; the supplied character files remain unchanged.

## Spun Sugar Tower and The Moldmaster (0.17.0)

The spun-sugar tower windows, filaments, wafer ribs, mold-press vats, conveyor, hanging molds, great mold ring, sugar-glass pit, and Moldmaster spill wave in `src/game/candy-art.ts` are original procedural Canvas artwork created for this project. The lollipop sentry, meringue puffer, wafer glider, cotton drifter, and jawbreaker skipper reuse the original catalog art. The Moldmaster gelatin-and-copper guardian, its steam jets, mold wings, stage marks, and alternate leap/flight postures are original Canvas artwork in `src/game/candy-enemy-art.ts`. Two new local melodies, bass progressions, and tempos in `src/game/audio.ts` are original synthesized arrangements. No external raster, vector, font, sampled-audio, or runtime assets were added; the supplied character atlas and map remain unchanged.

## Syrup Canals (0.16.0)

The canal warehouse silhouettes, lock-gate posts, copper pipe run, valve handles, caramel water, and canal-gap art in `src/game/candy-art.ts` are original procedural Canvas artwork created for this project. The Syrup Canals melody, bass progression, and tempo are an original local arrangement in `src/game/audio.ts` synthesized with browser oscillators. The route reuses the original taffy puller, caramel drip, licorice eel, marshmallow bobber, and gumdrop sentry art and behaviour. No external raster, vector, font, sampled-audio, or runtime assets were added; the supplied character atlas and map remain unchanged.

## Candy enemy catalog (0.15.0)

The taffy puller, caramel drip, marshmallow bobber, licorice eel, gumdrop sentry, lollipop sentry, cotton drifter, wafer glider, meringue puffer, and jawbreaker skipper in `src/game/candy-enemy-art.ts` are original procedural Canvas artwork created for this project. Their animation phases, guarded windows, expanding bodies, and flying patrols are original design and code in `src/game/encounters.ts`. They reuse the existing candy palette and add no external raster, vector, font, sampled-audio, or runtime assets. The supplied character atlas, map, existing route data, and boss art remain unchanged.

## Enemy art quality (0.14.1)

The ordinary enemy redraws in `src/game/workshop-art.ts`, `src/game/glasswater-art.ts`, and `src/game/candy-enemy-art.ts` are original procedural Canvas artwork created for this project. They add distinct silhouettes, rims, movement cues, and reduced-motion variants without adding raster, vector, font, sampled-audio, or external runtime assets. Collision bodies and the supplied character atlas remain unchanged. Boss artwork was not replaced.

## Cookie Ovens (0.14.0)

The brick oven gallery, arched oven mouths, ember lines, suspended cooling rails, and charred hazard pits in `src/game/candy-art.ts` are original procedural Canvas artwork created for this project. They reuse the existing candy palette system without adding raster, vector, font, or sampled-audio files. The Cookie Ovens melody, bass progression, and tempo are an original local arrangement in `src/game/audio.ts` synthesized with browser oscillators. Gummy pads, licorice rollers, and sugar hoppers reuse the existing original candy artwork from `candy-enemy-art.ts`. The supplied character atlas and map remain byte-for-byte unchanged.

## Glasswater routes 7–10 (0.11.0)

Turning Gardens' irrigation wheel, Rainbell Canopy's layered trees, the moonlit Reservoir Approach, and the Tidekeeper's circular arena are original Canvas compositions in `src/game/glasswater-art.ts`. Shellbud, the Tidekeeper's animated ceramic crown and armor, and its water-wave projectile are original Canvas artwork. Four additional route motifs and bass arrangements are synthesized locally in `src/game/audio.ts`; they use Web Audio oscillators and require no audio files or third-party assets. Supplied character files remain byte-for-byte unchanged.

## Sunspray Coast (0.20.0)

The coral-deck crests, surf hazard, drift chevrons, raft ferries, shore-surge streaks, foam sheets, and the five route backdrops in `src/game/beach-art.ts` are original procedural Canvas artwork created for this project. The sand crab, gull diver, urchin warden, jelly drifter, shell spinner, and The Saltwarden in `src/game/beach-enemy-art.ts` are original procedural Canvas artwork; their phases, guarded windows, and boss cycle are original design in `src/game/encounters.ts`. Five route motifs, bass progressions, and tempi were added to `src/game/audio.ts` and are synthesized locally with Web Audio oscillators. No raster, vector, font, sampled-audio, or third-party runtime asset was added, and the supplied character atlas and map remain byte-for-byte unchanged.

## Jade Canopy (0.21.0)

The wet-stone decks, moss lips, mud flats, vine columns, canopy backdrops, idol court and vine sheets in `src/game/jungle-art.ts` are original procedural Canvas artwork created for this project. The beetle charger, frog leaper, vine lash, spore moth, thorn pod and The Strangler in `src/game/jungle-enemy-art.ts` are original procedural Canvas artwork; their phases, guarded windows and boss cycle are original design in `src/game/encounters.ts`. Five route motifs, bass progressions and tempi were added to `src/game/audio.ts` and are synthesized locally with Web Audio oscillators. No raster, vector, font, sampled-audio or third-party runtime asset was added, and the supplied character atlas and map remain byte-for-byte unchanged.

## Frostfall Range art and audio (world 6, round 3)

The aurora, angular ridges, pines, ice spires, snowfall, summit bell, slate-and-snow decks, crevasses, ice glaze, powder drifts, gust vanes and rime sheets in `src/game/snow-art.ts` are original procedural Canvas artwork created for this project. The frost hare, icicle bat, snow burrower, rime ram, blizzard wisp, Frost Sentinel, Glacier Golem and Rimewarden in `src/game/snow-enemy-art.ts` are original procedural Canvas artwork. The refreshed Frost Hare silhouette, facing, and homeward retreat are project-authored additions; no external image or animation asset is used. Five route melodies, bass progressions and tempi were added to `src/game/audio.ts` and are synthesized locally with Web Audio oscillators. No raster, vector, font, sampled-audio or third-party runtime asset was added, and the supplied character atlas and map remain byte-for-byte unchanged.

## Ember Caldera art and audio (world 7, round 2)

The caldera ridges, ash dunes, basalt columns, fumaroles, slagworks, forge arena, basalt decks and floats, crevasses, lava fields, belt runs, geyser vents and shockwaves in `src/game/ember-art.ts` are original procedural Canvas artwork created for this project. The ember slug, cinder bat, magma crab, ash wisp, obsidian hound, Forge Sentinel, Slag Golem and Emberwright in `src/game/ember-enemy-art.ts` are original procedural Canvas artwork. Five route melodies, bass progressions and tempi were added to `src/game/audio.ts` and are synthesized locally with Web Audio oscillators. No raster, vector, font, sampled-audio or third-party runtime asset was added, and the supplied character atlas and map remain byte-for-byte unchanged.

## Starfall Expanse art and audio (world 8)

| Module                       | Provenance                                                                                                                                                                                                                            |
| ---------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `src/game/star-art.ts`       | Original procedural Canvas artwork created for this project: seeded star fields, celestial bodies, route horizons, decks, floats, space pits, gravity haze, laser gates and debris. No external image, font or runtime asset is used. |
| `src/game/star-enemy-art.ts` | Original procedural Canvas artwork created for this project: five aliens, the Sentinel Drone, Hive Guardian and Broodmind, including their deterministic posture and crown-window drawings. No third-party character art is used.     |

The five Starfall route melodies, bass progressions and tempi, plus the three guardian cues in `src/game/audio.ts`, are original arrangements synthesized locally with existing Web Audio oscillators. The map treatment uses original CSS gradients. No raster, vector, font, sampled-audio or third-party runtime asset was added, and the supplied character atlas and map remain byte-for-byte unchanged.

## The Nightbell Hotel (world 9)

| Module                        | Provenance                                                                                                              |
| ----------------------------- | ----------------------------------------------------------------------------------------------------------------------- |
| `src/game/hotel-art.ts`       | Original procedural Canvas scenery, decks, belts, lifts, hotel NPCs, clue marks and hidden exit.                        |
| `src/game/hotel-enemy-art.ts` | Original procedural Canvas poses for five hotel enemies and three guardians, driven by deterministic simulation phases. |
| `src/game/audio.ts`           | Five original local Web Audio night-waltz arrangements and three guardian cues, synthesized from browser oscillators.   |

All artwork and arrangements are authored in this repository. No external images, audio, fonts, runtime assets or dependencies were added. Supplied character assets are preserved byte-for-byte.

## The Lanternwheel Circus (world 10, 0.29.0)

`src/game/circus-art.ts` contains original Canvas scenery and route rendering for pennants, lanterns, the open-spoke wheel, pale-edged decks, parade rollers, and five enemy / two guardian silhouettes. `src/game/audio.ts` adds five original local Web Audio arrangements and separate original Brass Ring Marshal and Lanternwheel Keeper cues, synthesized with the existing oscillator workflow. No external art, font, sampled audio, image, or runtime dependency was added. Supplied character files remain byte-for-byte unchanged.
