import assert from "node:assert/strict";
import { test } from "node:test";
import { drawPowerEquipment } from "../src/game/power-art.ts";
import { makeAttempt } from "../src/game/run.ts";
import { LEVELS } from "../src/game/levels/index.ts";

function render(time: number, reducedMotion: boolean, facingLeft = false) {
  const calls: unknown[][] = [];
  const ctx = new Proxy(
    {},
    {
      get:
        (_, key) =>
        (...args: unknown[]) =>
          calls.push([key, ...args]),
      set: (_, key, value) => {
        calls.push([key, value]);
        return true;
      },
    },
  ) as CanvasRenderingContext2D;
  drawPowerEquipment(ctx, {
    player: makeAttempt(LEVELS[0]!).player,
    shield: true,
    spring: true,
    sail: true,
    overdrive: true,
    grace: true,
    facingLeft,
    time,
    reducedMotion,
  });
  return calls;
}

test("reduced motion preserves power equipment without decorative travel", () => {
  assert.deepEqual(render(1, true), render(9, true));
  assert.notDeepEqual(render(1, false), render(9, false));
});

test("power equipment reflects facing and never draws the old enclosing ellipse", () => {
  const calls = render(1, false);
  assert.notDeepEqual(calls, render(1, false, true));
  assert.ok(!calls.some(([method]) => method === "ellipse"));
  assert.equal(calls[0]?.[0], "save");
  assert.equal(calls.at(-1)?.[0], "restore");
});
