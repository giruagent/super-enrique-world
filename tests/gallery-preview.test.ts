import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { test } from "node:test";
import {
  ENEMY_KINDS,
  enemyBounds,
  type Enemy,
} from "../src/game/encounters.ts";
import {
  fitGalleryPreview,
  GALLERY_DETAIL_PREVIEW_HEIGHT,
  GALLERY_DETAIL_PREVIEW_SCALE,
  GALLERY_DETAIL_PREVIEW_WIDTH,
  GALLERY_PREVIEW_ART_BLEED,
  GALLERY_PREVIEW_HEIGHT,
  GALLERY_PREVIEW_LOGICAL_HEIGHT,
  GALLERY_PREVIEW_LOGICAL_WIDTH,
  GALLERY_PREVIEW_PADDING,
  GALLERY_PREVIEW_SCALE,
  GALLERY_PREVIEW_WIDTH,
} from "../src/game/gallery-preview.ts";

const appSource = await readFile(
  new URL("../src/game/app.ts", import.meta.url),
  "utf8",
);
const styles = await readFile(
  new URL("../src/style.css", import.meta.url),
  "utf8",
);
const previewRule = styles.match(/\.gallery-art\s*\{([^}]*)\}/s)?.[1] ?? "";
const shortLandscapeGrid =
  styles.match(
    /@media \(max-height: 460px\) and \(orientation: landscape\) and \(min-width: 600px\) \{\s*\.gallery-grid\s*\{([^}]*)\}/s,
  )?.[1] ?? "";

test("gallery preview canvases use a three-times logical backing resolution", () => {
  assert.equal(GALLERY_PREVIEW_SCALE, 3);
  assert.equal(GALLERY_PREVIEW_WIDTH, GALLERY_PREVIEW_LOGICAL_WIDTH * 3);
  assert.equal(GALLERY_PREVIEW_HEIGHT, GALLERY_PREVIEW_LOGICAL_HEIGHT * 3);
  assert.match(appSource, /preview\.width = GALLERY_PREVIEW_WIDTH/);
  assert.match(appSource, /preview\.height = GALLERY_PREVIEW_HEIGHT/);
  assert.match(appSource, /imageSmoothingEnabled = true/);
  assert.match(previewRule, /position:\s*absolute/);
  assert.match(previewRule, /inset:\s*0/);
  assert.match(previewRule, /object-fit:\s*contain/);
  assert.doesNotMatch(styles, /image-rendering:\s*pixelated/i);
});

test("detail illustration backing stays sharp at the maximum zoom", () => {
  assert.equal(GALLERY_DETAIL_PREVIEW_SCALE, 6);
  assert.equal(GALLERY_DETAIL_PREVIEW_WIDTH, GALLERY_PREVIEW_LOGICAL_WIDTH * 6);
  assert.equal(
    GALLERY_DETAIL_PREVIEW_HEIGHT,
    GALLERY_PREVIEW_LOGICAL_HEIGHT * 6,
  );
  assert.match(
    appSource,
    /galleryDetailArt\.width = GALLERY_DETAIL_PREVIEW_WIDTH/,
  );
  assert.match(
    appSource,
    /galleryDetailArt\.height = GALLERY_DETAIL_PREVIEW_HEIGHT/,
  );
});

test("short landscape gives all six preview cards a tall row", () => {
  assert.match(shortLandscapeGrid, /grid-template-columns:\s*repeat\(6,/);
  assert.match(shortLandscapeGrid, /grid-template-rows:\s*minmax\(0,\s*1fr\)/);
});

test("gallery preview framing contains enemy art bleed with a clear margin", () => {
  for (const kind of ENEMY_KINDS) {
    const enemy: Enemy = { kind, x: 0, y: 0, range: 0 };
    const bounds = enemyBounds(enemy, 0);
    const transform = fitGalleryPreview(bounds, GALLERY_PREVIEW_ART_BLEED);
    const left =
      transform.offsetX +
      (bounds.x - GALLERY_PREVIEW_ART_BLEED) * transform.scale;
    const top =
      transform.offsetY +
      (bounds.y - GALLERY_PREVIEW_ART_BLEED) * transform.scale;
    const right =
      left + (bounds.w + GALLERY_PREVIEW_ART_BLEED * 2) * transform.scale;
    const bottom =
      top + (bounds.h + GALLERY_PREVIEW_ART_BLEED * 2) * transform.scale;
    const label = `${kind} preview bounds`;

    assert.ok(left >= GALLERY_PREVIEW_PADDING - 1e-6, label);
    assert.ok(top >= GALLERY_PREVIEW_PADDING - 1e-6, label);
    assert.ok(
      right <= GALLERY_PREVIEW_LOGICAL_WIDTH - GALLERY_PREVIEW_PADDING + 1e-6,
      label,
    );
    assert.ok(
      bottom <= GALLERY_PREVIEW_LOGICAL_HEIGHT - GALLERY_PREVIEW_PADDING + 1e-6,
      label,
    );
  }
});
