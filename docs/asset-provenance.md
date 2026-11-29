# Enrique character asset provenance

The character preview uses two files copied byte-for-byte from Enrique Dash at commit `8cdab99bb200092df115c007ea4638efd80639de`. The source paths and the paths in this repository are identical.

| Source and local file                                                                                                                                          | SHA-256                                                            |
| -------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------ |
| [`public/character/atlas_game.webp`](https://github.com/giruagent/enrique-dash/blob/8cdab99bb200092df115c007ea4638efd80639de/public/character/atlas_game.webp) | `150230c49f4914c2e5671bccc79a7c3f4ea517288cbc385621b060de80774864` |
| [`public/character/sprite_map.json`](https://github.com/giruagent/enrique-dash/blob/8cdab99bb200092df115c007ea4638efd80639de/public/character/sprite_map.json) | `b02f06eb1397574919db1a01b7d90342bc543a79d8deefeba1f4c142578ab148` |

Enrique states that he created the character assets. The upstream notes record that he supplied `Enrique_Platformer_Sprites_81_Frames.zip`. Enrique Dash uses a packed runtime subset of 23 frames across seven sequences from that material. The full atlas and source map are available upstream for a later phase if needed. [Upstream character notes](https://github.com/giruagent/enrique-dash/blob/8cdab99bb200092df115c007ea4638efd80639de/public/character/ASSET_NOTES.md), [upstream source asset README](https://github.com/giruagent/enrique-dash/blob/8cdab99bb200092df115c007ea4638efd80639de/assets/character/README.md).

The project owner requested reuse of Enrique in Super Enrique World. The upstream project README records that no project license had been selected at the source revision. This record attributes the art and documents its reuse in this project. [Upstream README](https://github.com/giruagent/enrique-dash/blob/8cdab99bb200092df115c007ea4638efd80639de/README.md#project-notes).

The map lists the first `idle` frame as `idle_00`. Its rectangle in the 1280×1280 WebP starts at the top-left and is 256×256 pixels. The scene reads this from the unmodified map and draws it with alpha. The original source README suggests a foot anchor at (128, 232) within each cell for a future player sprite. The preview centers the cell and has no collision body.

The vendored pair is the only imported art, and the preview uses local system fonts. Verify both files with `sha256sum public/character/atlas_game.webp public/character/sprite_map.json` after any planned replacement. Update the revision and this record alongside the files.
