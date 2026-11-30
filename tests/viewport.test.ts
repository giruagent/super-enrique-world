import assert from "node:assert/strict";
import { test } from "node:test";
import { getViewport } from "../src/game/viewport.ts";

function close(actual: number, expected: number) {
  assert.ok(
    Math.abs(actual - expected) < 1e-9,
    `${actual} is close to ${expected}`,
  );
}

test("narrow fullscreen keeps room ahead and anchors the extended view to the floor", () => {
  const viewport = getViewport(390, 844, true);

  assert.equal(viewport.scale, 390 / 176);
  close(viewport.width, 176);
  assert.ok(viewport.height > 270);
  close(viewport.cameraY + viewport.height, 270);
  close(viewport.width / viewport.height, 390 / 844);
});

test("portrait tablet fullscreen displays the complete world height", () => {
  const viewport = getViewport(820, 1180, true);
  close(viewport.height, 270);
  close(viewport.cameraY, 0);
});

test("normal play retains the 480 by 270 logical viewport", () => {
  const viewport = getViewport(390, 219, false);

  assert.deepEqual(viewport, {
    scale: 390 / 480,
    width: 480,
    height: 270,
    cameraY: 0,
  });
});

test("wide fullscreen anchors a short logical viewport to the world floor", () => {
  const viewport = getViewport(844, 390, true);

  assert.equal(viewport.scale, 844 / 480);
  assert.equal(viewport.width, 480);
  close(viewport.height, 390 / viewport.scale);
  close(viewport.cameraY, 270 - viewport.height);
  close(viewport.cameraY + viewport.height, 270);
});

test("rejects zero dimensions", () => {
  assert.throws(() => getViewport(0, 0, true), RangeError);
  assert.throws(() => getViewport(480, 0, true), RangeError);
});

test("rejects negative dimensions", () => {
  assert.throws(() => getViewport(-1, 270, true), RangeError);
  assert.throws(() => getViewport(480, -1, true), RangeError);
});

test("rejects non-finite dimensions", () => {
  for (const dimension of [Number.NaN, Number.POSITIVE_INFINITY]) {
    assert.throws(() => getViewport(dimension, 270, true), RangeError);
    assert.throws(() => getViewport(480, dimension, true), RangeError);
  }
});
