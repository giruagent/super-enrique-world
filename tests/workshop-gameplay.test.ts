import assert from "node:assert/strict";
import { test } from "node:test";
import { getSpriteDestination } from "../src/game/assets/enrique.ts";
import { makeAttempt, stepRun } from "../src/game/run.ts";
import {
  enemyBounds,
  enemyContact,
  powerTouches,
  stompBounce,
  type Enemy,
} from "../src/game/encounters.ts";
import { InputController } from "../src/game/input.ts";
import { DYE_STEPS } from "../src/game/levels/dye-steps.ts";
import { STORM_CROWN } from "../src/game/levels/storm-crown.ts";
import {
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
  input.releasePointer(4);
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

test("attack taps queue once and cancelled touch presses are discarded", () => {
  const input = new InputController();
  input.pressPointer("attack", 19);
  input.releasePointer(19);
  assert.equal(input.consume().attackPressed, true);
  assert.equal(input.consume().attackPressed, false);
  input.pressPointer("attack", 20);
  input.releasePointer(20, true);
  assert.equal(input.consume().attackPressed, false);
  input.setKeyboard("attack", true, "x");
  input.setKeyboard("attack", false, "x");
  assert.equal(input.consume().attackPressed, true);
});

test("boss supply drops are reproducible and can be collected", () => {
  const start = () => {
    const attempt = makeAttempt(STORM_CROWN);
    attempt.player = { ...playerAt(900, 208), grounded: true };
    return attempt;
  };
  const first = start();
  const second = start();
  let spawned = false;
  for (let frame = 0; frame < 190; frame++) {
    const firstStep = stepRun(first, STORM_CROWN, idle, 1 / 60);
    const secondStep = stepRun(second, STORM_CROWN, idle, 1 / 60);
    Object.assign(first, firstStep.attempt);
    Object.assign(second, secondStep.attempt);
    if (first.bossSupply) {
      spawned = true;
      assert.deepEqual(first.bossSupply, second.bossSupply);
      break;
    }
  }
  assert.ok(spawned);
  const supply = first.bossSupply!;
  first.player = {
    ...playerAt(supply.x, supply.y - PLAYER.height),
    grounded: true,
  };
  const collected = stepRun(first, STORM_CROWN, idle, 1 / 60);
  assert.ok(
    collected.events.some(
      (event) => event.kind === "boss-supply" && event.state === "collected",
    ),
  );
  assert.equal(collected.attempt.bossSupply, undefined);
  if (supply.kind === "shield") assert.equal(collected.attempt.guard, true);
  else assert.equal(collected.attempt.pulseCharges, 2);
});

test("pulse weapon hits an open boss once per attack cycle and preserves blocked ammo", () => {
  const boss = STORM_CROWN.enemies.find((enemy) => enemy.kind === "colossus")!;
  const attempt = makeAttempt(STORM_CROWN);
  attempt.player = { ...playerAt(1070, 208), grounded: true };
  attempt.time = 2.1;
  attempt.pulseCharges = 2;
  const hit = stepRun(
    attempt,
    STORM_CROWN,
    { ...idle, attackPressed: true },
    1 / 60,
  );
  assert.equal(hit.attempt.bossHits.get(boss), 1);
  assert.equal(hit.attempt.pulseCharges, 1);
  assert.ok(hit.events.some((event) => event.kind === "boss-shot"));
  const duplicate = stepRun(
    hit.attempt,
    STORM_CROWN,
    { ...idle, attackPressed: true },
    1 / 60,
  );
  assert.equal(duplicate.attempt.bossHits.get(boss), 1);
  assert.equal(duplicate.attempt.pulseCharges, 1);
  const guarded = {
    ...attempt,
    player: { ...playerAt(800, 208), grounded: true },
    time: 1,
    pulseCharges: 2,
  };
  const blocked = stepRun(
    guarded,
    STORM_CROWN,
    { ...idle, attackPressed: true },
    1 / 60,
  );
  assert.equal(blocked.attempt.bossHits.get(boss), undefined);
  assert.equal(blocked.attempt.pulseCharges, 2);
});

test("retry clears loose boss supplies and ammo while preserving boss damage", () => {
  const boss = STORM_CROWN.enemies.find((enemy) => enemy.kind === "colossus")!;
  const attempt = makeAttempt(STORM_CROWN);
  attempt.player = { ...playerAt(900, 301), vy: 80 };
  attempt.pulseCharges = 2;
  attempt.bossSupply = {
    kind: "pulse",
    index: 0,
    x: 1000,
    y: 218,
    expiresAt: 8,
  };
  attempt.bossHits = new Map([[boss, 2]]);
  const result = stepRun(attempt, STORM_CROWN, idle, 1 / 60);
  assert.ok(result.events.some((event) => event.kind === "retry"));
  assert.equal(result.attempt.pulseCharges, 0);
  assert.equal(result.attempt.bossSupply, undefined);
  assert.equal(result.attempt.bossHits.get(boss), 2);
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

test("a cancelled pointer drops its queued jump, while capture loss after a tap does not", () => {
  const input = new InputController();
  input.pressPointer("jump", 7);
  input.releasePointer(7, true);
  assert.equal(input.consume().jumpPressed, false);
  input.pressPointer("jump", 8);
  input.releasePointer(8);
  input.releasePointer(8, true);
  assert.equal(input.consume().jumpPressed, true);
});

test("a direction pointer can cross between buttons without clearing a second thumb", () => {
  const input = new InputController();
  input.pressPointer("left", 3);
  input.pressPointer("jump", 4);
  input.moveDirectionPointer(3, null);
  assert.deepEqual(input.read(), { left: false, right: false, jump: true });
  input.moveDirectionPointer(3, "right");
  assert.deepEqual(input.read(), { left: false, right: true, jump: true });
  input.releasePointer(3);
  input.moveDirectionPointer(3, "left");
  assert.deepEqual(input.read(), { left: false, right: false, jump: true });
});

test("deck faces stop horizontal entry while upper cloth platforms allow rising through", () => {
  const firstRaised = DYE_STEPS.platforms[1]!;
  const deckFace = playerAt(
    firstRaised.x - PLAYER.width - 1,
    firstRaised.y + 5,
  );
  const right = { ...idle, right: true };
  const blocked = stepPlayer(deckFace, right, 1 / 60, DYE_STEPS);
  assert.equal(blocked.x + PLAYER.width, firstRaised.x);
  assert.equal(blocked.vx, 0);

  const cloth = DYE_STEPS.platforms.find((platform) => !platform.solid)!;
  const rising = { ...playerAt(cloth.x + 12, cloth.y + 1), vy: -235 };
  const through = stepPlayer(rising, idle, 1 / 60, DYE_STEPS);
  assert.ok(through.y < cloth.y && through.vy < 0);
});

test("the sprite foot anchor meets the collision floor", () => {
  const [x, y, width, height] = getSpriteDestination(43, 230);
  assert.equal(x + width / 2, 43);
  assert.equal(y + height * (232 / 256), 230);
});

test("a fall retries at the activated relay and resets the encounter and loose stamps", () => {
  const checkpoint = DYE_STEPS.checkpoints[0]!;
  const attempt = makeAttempt(
    DYE_STEPS,
    activateCheckpoint(makeRun(DYE_STEPS), checkpoint),
  );
  attempt.run.collected.add(DYE_STEPS.stamps[0]!.id);
  attempt.time = 8;
  attempt.guard = true;
  attempt.player.y = 300;
  const result = stepRun(attempt, DYE_STEPS, idle, 1 / 60);
  assert.deepEqual(result.events, [{ kind: "retry" }]);
  assert.equal(result.attempt.player.x, checkpoint.x);
  assert.equal(result.attempt.player.y + PLAYER.height, checkpoint.y);
  assert.equal(result.attempt.time, 0);
  assert.equal(result.attempt.guard, false);
  assert.equal(result.attempt.run.collected.size, 0);
  assert.equal(result.attempt.run.deaths, 1);
  assert.equal(attempt.run.collected.size, 1);
});
