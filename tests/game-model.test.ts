import assert from "node:assert/strict";
import { test } from "node:test";
import {
  DYE_STEPS,
  activateCheckpoint,
  clearRun,
  collectStamp,
  makeRun,
  respawn,
  stepMotion,
  validateLevel,
} from "../src/game/model.ts";
import { InputController } from "../src/game/input.ts";

test("Dye Steps has bounded geometry, three stamps, and a supported spawn", () => {
  assert.deepEqual(validateLevel(DYE_STEPS), []);
  const broken = structuredClone(DYE_STEPS);
  broken.platforms[0]!.x = -1;
  assert.ok(validateLevel(broken).some((error) => error.includes("Platform")));
  const badRelay = structuredClone(DYE_STEPS);
  badRelay.checkpoints[0]!.y = -1;
  assert.ok(
    validateLevel(badRelay).some((error) => error.includes("Checkpoint")),
  );
  const badHazard = structuredClone(DYE_STEPS);
  badHazard.hazards[0]!.w = 0;
  assert.ok(validateLevel(badHazard).some((error) => error.includes("Hazard")));
});

test("movement accelerates immediately, caps long frames, and releases a held jump", () => {
  const grounded = {
    x: 0,
    y: 0,
    vx: 0,
    vy: 0,
    grounded: true,
    jumpHeld: false,
  };
  const jumped = stepMotion(
    grounded,
    { left: false, right: true, jump: true },
    1 / 60,
  );
  assert.equal(jumped.vx, 118);
  assert.ok(jumped.vy < 0);
  assert.ok(jumped.y < grounded.y);
  const released = stepMotion(
    { ...jumped, y: -8 },
    { left: false, right: false, jump: false },
    1 / 60,
  );
  assert.equal(released.jumpHeld, false);
  assert.ok(released.vy > jumped.vy);
  const hitch = stepMotion(
    grounded,
    { left: false, right: true, jump: false },
    1,
  );
  assert.ok(hitch.x < 4);
});

test("holding jump produces a higher arc than releasing it immediately", () => {
  const arcHeight = (holdFrames: number) => {
    let state = {
      x: 0,
      y: 0,
      vx: 0,
      vy: 0,
      grounded: true,
      jumpHeld: false,
    };
    let highest = state.y;
    for (let frame = 0; frame < 60; frame++) {
      state = stepMotion(
        state,
        { left: false, right: false, jump: frame < holdFrames },
        1 / 60,
      );
      highest = Math.min(highest, state.y);
    }
    return -highest;
  };
  assert.ok(arcHeight(24) > arcHeight(1) + 25);
});

test("input clears every held source and preserves simultaneous multi-touch actions", () => {
  const controls = new InputController();
  controls.pressPointer("right", 11);
  controls.pressPointer("jump", 12);
  controls.setKeyboard("left", true);
  assert.deepEqual(controls.read(), { left: true, right: true, jump: true });
  controls.releasePointer("right", 11);
  assert.deepEqual(controls.read(), { left: true, right: false, jump: true });
  controls.clear();
  assert.deepEqual(controls.read(), { left: false, right: false, jump: false });
});

test("checkpoint death clears unbanked stamps and respawns at the latest relay", () => {
  const checkpoint = DYE_STEPS.checkpoints[0]!;
  const run = collectStamp(
    activateCheckpoint(makeRun(DYE_STEPS), checkpoint),
    DYE_STEPS.stamps[0]!,
  );
  const retry = respawn(run);
  assert.equal(retry.checkpoint, checkpoint.id);
  assert.equal(retry.checkpointX, checkpoint.x);
  assert.equal(retry.deaths, 1);
  assert.equal(retry.collected.size, 0);
});

test("route clear succeeds with zero stamps and banks only collected stamps", () => {
  const empty = clearRun(makeRun(DYE_STEPS));
  assert.equal(empty.banked, 0);
  const one = clearRun(collectStamp(makeRun(DYE_STEPS), DYE_STEPS.stamps[0]!));
  assert.equal(one.banked, 1);
  assert.equal(one.collected.size, 0);
});
