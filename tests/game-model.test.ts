import { DYE_STEPS } from "../src/game/levels/dye-steps.ts";
import assert from "node:assert/strict";
import { test } from "node:test";
import {
  PLAYER,
  activateCheckpoint,
  clearRun,
  collectStamp,
  makeRun,
  respawn,
  stepMotion,
  validateLevel,
  rectanglesOverlap,
  playerTouchesExit,
  stepPlayer,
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
  controls.releasePointer(11);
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

test("a grounded player can reach the exit from the final terrace without jumping", () => {
  const finalPlatform = DYE_STEPS.platforms.find(
    (platform) =>
      platform.x <= DYE_STEPS.exit.x &&
      platform.x + platform.w >= DYE_STEPS.exit.x + DYE_STEPS.exit.w,
  );
  assert.ok(finalPlatform);
  const groundedPlayer = {
    x: DYE_STEPS.exit.x,
    y: finalPlatform.y - PLAYER.height,
    w: PLAYER.width,
    h: PLAYER.height,
  };
  assert.equal(rectanglesOverlap(groundedPlayer, DYE_STEPS.exit), true);
});

test("a deterministic run can cross every main terrace and reach the exit", () => {
  const mainPlatforms = DYE_STEPS.platforms.filter(
    (platform) => platform.h >= 38,
  );
  let player = {
    x: DYE_STEPS.spawn.x,
    y: DYE_STEPS.spawn.y,
    vx: 0,
    vy: 0,
    grounded: false,
    jumpHeld: false,
  };
  const idle = { left: false, right: false, jump: false };
  const right = { left: false, right: true, jump: false };
  const jumpRight = { left: false, right: true, jump: true };
  for (let frame = 0; frame < 30 && !player.grounded; frame++) {
    player = stepPlayer(player, idle, 1 / 60, DYE_STEPS);
  }
  assert.ok(player.grounded, "player lands on the route entrance");

  for (const [index, platform] of mainPlatforms.entries()) {
    if (index === mainPlatforms.length - 1) break;
    const launchX = platform.x + platform.w - PLAYER.width - 3;
    for (let frame = 0; frame < 240 && player.x < launchX; frame++) {
      player = stepPlayer(player, right, 1 / 60, DYE_STEPS);
    }
    for (let frame = 0; frame < 36; frame++) {
      player = stepPlayer(player, jumpRight, 1 / 60, DYE_STEPS);
    }
    for (let frame = 0; frame < 120 && !player.grounded; frame++) {
      player = stepPlayer(player, right, 1 / 60, DYE_STEPS);
    }
    assert.ok(player.grounded, `player lands after terrace ${index + 1}`);
    const next = mainPlatforms[index + 1]!;
    assert.ok(
      player.x + PLAYER.width > next.x && player.x < next.x + next.w,
      `player reaches terrace ${index + 2}`,
    );
  }

  const lastPlatform = mainPlatforms.at(-1)!;
  assert.ok(
    player.x >= lastPlatform.x &&
      player.x + PLAYER.width <= lastPlatform.x + lastPlatform.w,
  );
  for (
    let frame = 0;
    frame < 120 && !playerTouchesExit(player, DYE_STEPS);
    frame++
  ) {
    player = stepPlayer(player, right, 1 / 60, DYE_STEPS);
  }
  assert.ok(
    playerTouchesExit(player, DYE_STEPS),
    "grounded run reaches the exit",
  );
});
