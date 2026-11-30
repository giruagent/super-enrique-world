import assert from "node:assert/strict";
import { test } from "node:test";
import {
  enemyBounds,
  enemyContact,
  powerTouches,
  stompBounce,
  type Enemy,
} from "../src/game/encounters.ts";
import { InputController } from "../src/game/input.ts";
import {
  DYE_STEPS,
  PLAYER,
  activateCheckpoint,
  makeRun,
  stepMotion,
  stepPlayer,
  touchedCheckpoint,
  validateLevel,
  type MotionState,
} from "../src/game/model.ts";

const idle = { left: false, right: false, jump: false };
const playerAt = (x: number, y: number): MotionState => ({
  x,
  y,
  vx: 0,
  vy: 0,
  grounded: false,
  jumpHeld: false,
});

test("a quick touch tap survives between simulation ticks and consumes exactly once", () => {
  const input = new InputController();
  input.pressPointer("jump", 4);
  input.releasePointer("jump", 4);
  const tap = input.consume();
  assert.equal(tap.jump, false);
  assert.equal(tap.jumpPressed, true);
  assert.equal(input.consume().jumpPressed, false);
  assert.ok(
    stepMotion({ ...playerAt(0, 0), grounded: true }, tap, 1 / 60).vy < 0,
  );
  input.pressPointer("jump", 5);
  input.clear();
  assert.equal(input.consume().jumpPressed, false);
});

test("releasing a redundant keyboard alias preserves the other held key", () => {
  const input = new InputController();
  input.setKeyboard("right", true, "arrowright");
  input.setKeyboard("right", true, "d");
  input.setKeyboard("right", false, "d");
  assert.equal(input.read().right, true);
});

test("a jump just after walking off an edge is accepted once", () => {
  const edge = { ...playerAt(0, 0), grounded: true };
  const airborne = stepMotion(edge, idle, 1 / 60);
  const jumped = stepMotion(airborne, { ...idle, jump: true }, 1 / 60);
  assert.equal(jumped.vy, PLAYER.jumpVelocity);
  assert.equal(jumped.coyote, 0);
  const held = stepMotion(jumped, { ...idle, jump: true }, 1 / 60);
  assert.ok(held.vy > jumped.vy);
});

test("a jump buffered before landing launches on the next step", () => {
  const falling = { ...playerAt(50, 205), vy: 210 };
  const landed = stepPlayer(
    falling,
    { ...idle, jump: true },
    1 / 60,
    DYE_STEPS,
  );
  assert.ok(landed.grounded);
  const jumped = stepPlayer(landed, { ...idle, jump: true }, 1 / 60, DYE_STEPS);
  assert.equal(jumped.vy, PLAYER.jumpVelocity);
  assert.equal(jumped.jumpBuffer, 0);
  const powered = stepPlayer(
    landed,
    { ...idle, jump: true },
    1 / 60,
    DYE_STEPS,
    true,
  );
  assert.ok(powered.vy < jumped.vy);
});

test("a relay requires nearby contact and never moves behind the latest relay", () => {
  const [first, second] = DYE_STEPS.checkpoints;
  const entrance = makeRun(DYE_STEPS);
  assert.equal(entrance.checkpointY - PLAYER.height, DYE_STEPS.spawn.y);
  assert.equal(
    touchedCheckpoint(
      DYE_STEPS,
      entrance,
      playerAt(first!.x + 50, first!.y - 22),
    ),
    undefined,
  );
  assert.equal(
    touchedCheckpoint(DYE_STEPS, entrance, playerAt(first!.x, first!.y - 100)),
    undefined,
  );
  assert.equal(
    touchedCheckpoint(DYE_STEPS, entrance, playerAt(first!.x, first!.y - 22)),
    first,
  );
  const reachedSecond = activateCheckpoint(entrance, second!);
  assert.equal(
    touchedCheckpoint(
      DYE_STEPS,
      reachedSecond,
      playerAt(first!.x, first!.y - 22),
    ),
    undefined,
  );
});

test("stomps require descending contact, while side contact is a hit", () => {
  const enemy: Enemy = { kind: "winder", x: 100, y: 180, range: 10 };
  const spot = enemyBounds(enemy, 0);
  const high = playerAt(94, spot.y - PLAYER.height - 3);
  const low = playerAt(94, spot.y - PLAYER.height + 3);
  assert.equal(enemyContact(high, low, enemy, 0, 0), "stomp");
  assert.equal(enemyContact(low, low, enemy, 0, 0), "hit");
  assert.equal(enemyContact(low, high, enemy, 0, 0), null);
  const bounced = stompBounce(low, enemy, 0);
  assert.equal(bounced.y + PLAYER.height, spot.y);
  assert.ok(bounced.vy < 0);
  const drone = { ...enemy, kind: "drone" as const };
  assert.notEqual(enemyBounds(drone, 0.4).y, enemyBounds(drone, 0).y);
});

test("power-up contact and patrol validation use gameplay bounds", () => {
  const power = DYE_STEPS.powerUps[0]!;
  assert.equal(powerTouches(playerAt(power.x, power.y), power), true);
  assert.equal(powerTouches(playerAt(power.x + 24, power.y), power), false);
  const invalid = structuredClone(DYE_STEPS);
  invalid.enemies[0]!.range = 180;
  invalid.powerUps[0]!.x = -2;
  assert.ok(
    validateLevel(invalid).some((error) => error.includes("Enemy patrol")),
  );
  assert.ok(validateLevel(invalid).some((error) => error.includes("Power-up")));
});
