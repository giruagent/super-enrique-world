import assert from "node:assert/strict";
import { test } from "node:test";
import {
  defeatPose,
  PLAYER_DEFEAT_SECONDS,
  BOSS_DEFEAT_SECONDS,
} from "../src/game/defeat.ts";

test("defeat poses finish and clamp frame hitches", () => {
  for (const duration of [PLAYER_DEFEAT_SECONDS, BOSS_DEFEAT_SECONDS]) {
    assert.equal(defeatPose(0, duration, false).opacity, 1);
    assert.equal(defeatPose(duration * 3, duration, false).opacity, 0);
    assert.equal(defeatPose(-1, duration, false).progress, 0);
  }
});
test("reduced motion retains fade without rise or rotation", () => {
  const pose = defeatPose(0.4, PLAYER_DEFEAT_SECONDS, true);
  assert.equal(pose.opacity, 0.5);
  assert.equal(pose.rise, 0);
  assert.equal(pose.rotation, 0);
});
