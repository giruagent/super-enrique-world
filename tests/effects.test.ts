import assert from "node:assert/strict";
import { test } from "node:test";
import { EFFECT_SECONDS, effectPose } from "../src/game/effects.ts";
test("pickup and landing effects fade completely and reduced motion stops travel", () => {
  assert.equal(effectPose(EFFECT_SECONDS, false).opacity, 0);
  assert.equal(effectPose(-1, false).opacity, 1);
  const still = effectPose(0.2, true);
  assert.equal(still.rise, 0);
  assert.equal(still.spread, 6);
  assert.ok(still.opacity > 0 && still.opacity < 1);
});
