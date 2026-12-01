import assert from "node:assert/strict";
import { test } from "node:test";
import {
  EFFECT_SECONDS,
  PULSE_FLIGHT_SECONDS,
  effectPose,
  pulsePose,
} from "../src/game/effects.ts";
test("pickup and landing effects fade completely and reduced motion stops travel", () => {
  assert.equal(effectPose(EFFECT_SECONDS, false).opacity, 0);
  assert.equal(effectPose(-1, false).opacity, 1);
  const still = effectPose(0.2, true);
  assert.equal(still.rise, 0);
  assert.equal(still.spread, 6);
  assert.ok(still.opacity > 0 && still.opacity < 1);
});

test("pulse shots travel quickly, resolve a distinct impact, and fade out", () => {
  assert.equal(pulsePose(0, false).travel, 0);
  assert.ok(pulsePose(PULSE_FLIGHT_SECONDS / 2, false).travel > 0.8);
  assert.equal(pulsePose(PULSE_FLIGHT_SECONDS, false).travel, 1);
  assert.equal(pulsePose(PULSE_FLIGHT_SECONDS, false).impact, 0);
  assert.ok(
    pulsePose((PULSE_FLIGHT_SECONDS + EFFECT_SECONDS) / 2, false).impact > 0.4,
  );
  assert.equal(pulsePose(EFFECT_SECONDS, false).opacity, 0);
});

test("reduced motion keeps the pulse readable without projectile travel", () => {
  const still = pulsePose(0.08, true);
  assert.equal(still.travel, 1);
  assert.equal(still.impact, 0);
  assert.ok(still.opacity > 0);
});
