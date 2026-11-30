import assert from "node:assert/strict";
import { test } from "node:test";
import upstreamMap from "../public/character/sprite_map.json" with { type: "json" };
import {
  ATLAS_FILE,
  getIdleFrame,
  getSpriteDestination,
} from "../src/game/assets/enrique.ts";

const atlasSize = { width: 1280, height: 1280 };
const upstreamMapText = JSON.stringify(upstreamMap);

test("selects the first idle frame from the vendored map", () => {
  assert.deepEqual(getIdleFrame(upstreamMapText, atlasSize), {
    x: 0,
    y: 0,
    w: 256,
    h: 256,
  });
});

test("follows the map's idle sequence rather than a fixed atlas cell", () => {
  const map = structuredClone(upstreamMap);
  map.animations.idle.frames.unshift("idle_01");

  assert.deepEqual(getIdleFrame(JSON.stringify(map), atlasSize), {
    x: 256,
    y: 0,
    w: 256,
    h: 256,
  });
});

test("rejects a missing map or unresolved idle frame", () => {
  const map = structuredClone(upstreamMap);
  map.animations.idle.frames = ["missing-frame"];

  assert.equal(getIdleFrame(undefined, atlasSize), undefined);
  assert.equal(getIdleFrame(JSON.stringify(map), atlasSize), undefined);
});

test("rejects malformed JSON for the preview fallback", () => {
  assert.equal(getIdleFrame("{broken", atlasSize), undefined);
});

test("rejects a map that targets a different atlas", () => {
  const map = structuredClone(upstreamMap);
  map.atlas.game.file = "another-atlas.webp";

  assert.equal(getIdleFrame(JSON.stringify(map), atlasSize), undefined);
  assert.equal(
    getIdleFrame(upstreamMapText, { ...atlasSize, width: 256 }),
    undefined,
  );
});

test("rejects an idle rectangle outside the atlas", () => {
  const map = structuredClone(upstreamMap);
  map.frames.idle_00.rects[ATLAS_FILE].x = atlasSize.width;

  assert.equal(getIdleFrame(JSON.stringify(map), atlasSize), undefined);
});

test("left and right facing sprites keep the same logical foot anchor", () => {
  for (const facingLeft of [false, true]) {
    const [x, y, width, height] = getSpriteDestination(43, 230, facingLeft);
    const anchorX = facingLeft ? 256 - 128 : 128;
    assert.equal(x + (width * anchorX) / 256, 43);
    assert.ok(Math.abs(y + (height * 232) / 256 - 230) < 1e-9);
  }
});
