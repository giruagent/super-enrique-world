# Field guide authoring checklist

Use this checklist whenever a character, enemy, guardian, or power-up is added or changed. The guide catalog is the canonical record joining its identity, story, illustration, and campaign discovery behavior.

## Entry checklist

- [ ] Add the stable entry ID, category, kind, title, concise gameplay description, and first available route mapping in `src/game/gallery.ts`. Preserve existing IDs and route unlock behavior.
- [ ] Write a distinct original story of one or two sentences. Keep it specific to this character or item and do not expose it before the matching entry unlocks.
- [ ] Add original in-game art and a legible 384×288 catalog-card preview plus a 768×576 detail canvas. Reuse the shared preview renderer and padded framing so both views stay consistent and zoom remains sharp.
- [ ] Map the entry to the earliest campaign route that actually contains it. Locked entries may show only a silhouette, “Undiscovered,” and generic guidance; keep the title, description, and story private.
- [ ] Record the asset source, authorship, and applicable permissions in [asset provenance](asset-provenance.md). Preserve supplied files byte-for-byte.
- [ ] Add focused catalog and unlock tests, plus real-browser coverage for detail rendering, focus return and Escape, zoom bounds and panning, and compact landscape when UI behavior changes.
- [ ] Confirm every catalog ID remains unique and all previously published IDs stay unchanged. Confirm the six-entry list still paginates correctly. Check coarse-pointer controls at 44 CSS pixels and respect reduced-motion preferences.
- [ ] Update the roadmap with implemented evidence and remaining release gates. Run `npm run check` and `npm run build`; exercise the Pages-path production preview and offline behavior if the worker or precache changes.

See [the level creator guide](level-creator.md) for route validation and replay workflow. New campaign entries remain proposals until their route and guide data are implemented and verified.
