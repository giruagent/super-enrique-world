import assert from "node:assert/strict";
import { test } from "node:test";
import { DYE_STEPS } from "../src/game/levels/dye-steps.ts";
import { PLAYER, stepPlayer, validateLevel } from "../src/game/model.ts";
import { makeAttempt, stepRun } from "../src/game/run.ts";

const level = () => {
  const copy = structuredClone(DYE_STEPS);
  copy.platforms = [{ x: 40, y: 100, w: 100, h: 8, rebound: 220 }];
  copy.spawn = { x: 60, y: 78 };
  copy.checkpoints = [];
  return copy;
};
const airborne = (x: number, y: number, vy: number) => ({
  x,
  y,
  vx: 0,
  vy,
  grounded: false,
  jumpHeld: false,
});
const idle = { left: false, right: false, jump: false };

test("gummy landing launches at fixed strength and clears jump grace", () => {
  const course = level();
  const landing = stepPlayer(airborne(60, 78, 100), idle, 1 / 60, course);
  assert.equal(landing.y, 100 - PLAYER.height);
  assert.equal(landing.vy, -220);
  assert.equal(landing.grounded, false);
  assert.equal(landing.coyote, 0);
  assert.equal(landing.jumpBuffer, 0);
  const held = stepPlayer(landing, { ...idle, jump: true }, 1 / 60, course);
  const released = stepPlayer(held, idle, 1 / 60, course);
  const heldForBoth = stepPlayer(held, { ...idle, jump: true }, 1 / 60, course);
  assert.equal(released.vy, heldForBoth.vy);
  assert.equal(released.vy, held.vy + PLAYER.gravity / 60);
});

test("gummy launches while preserving lateral control and emits bounce, not jump", () => {
  const course = level();
  const { attempt, events } = stepRun(
    { ...makeAttempt(course), player: airborne(60, 77.9, 0) },
    course,
    { ...idle, right: true },
    1 / 60,
  );
  assert.equal(attempt.player.vy, -220);
  assert.equal(attempt.player.vx, PLAYER.speed);
  assert.ok(events.some((event) => event.kind === "bounce"));
  assert.ok(!events.some((event) => event.kind === "jump"));
});

test("gummy does not launch on side or underside contact; normal platform still lands", () => {
  const course = level();
  const side = stepPlayer(
    airborne(20, 90, 0),
    { ...idle, right: true },
    1 / 30,
    course,
  );
  assert.equal(side.vy, PLAYER.gravity / 30);
  const underside = stepPlayer(airborne(60, 110, -100), idle, 1 / 60, course);
  assert.equal(underside.vy, -100 + PLAYER.gravity / 60);
  assert.ok(underside.y > 100);
  const normal = structuredClone(course);
  delete normal.platforms[0]!.rebound;
  const landed = stepPlayer(airborne(60, 78, 100), idle, 1 / 60, normal);
  assert.equal(landed.grounded, true);
  assert.equal(landed.vy, 0);
});

test("level validation rejects non-positive and non-finite rebound strengths", () => {
  for (const rebound of [0, -1, Number.NaN, Number.POSITIVE_INFINITY]) {
    const invalid = level();
    invalid.platforms[0]!.rebound = rebound;
    assert.ok(
      validateLevel(invalid).some((error) => error.includes("Platform")),
    );
  }
});
