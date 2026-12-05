import assert from "node:assert/strict";
import { test } from "node:test";
import { WORLDS, worldForRoute } from "../src/game/worlds.ts";
import {
  getNextLevel,
  getUnlockPrerequisite,
  isLevelUnlocked,
} from "../src/game/levels/index.ts";
import { FOAMSTEP_BEACH } from "../src/game/levels/foamstep-beach.ts";
import { DRIFTWOOD_ROW } from "../src/game/levels/driftwood-row.ts";
import { TIDEPOOL_TERRACE } from "../src/game/levels/tidepool-terrace.ts";
import { SALTGLASS_LIGHTHOUSE } from "../src/game/levels/saltglass-lighthouse.ts";
import { THE_SALTWARDEN } from "../src/game/levels/the-saltwarden.ts";
import { ROOTFALL_TRAIL } from "../src/game/levels/rootfall-trail.ts";
import { FERN_GULLY } from "../src/game/levels/fern-gully.ts";
import { THORN_TERRACE } from "../src/game/levels/thorn-terrace.ts";
import { SUNKEN_SHRINE } from "../src/game/levels/sunken-shrine.ts";
import { THE_STRANGLER } from "../src/game/levels/the-strangler.ts";
import { validateLevel, type Level } from "../src/game/model.ts";
import { makeAttempt, stepRun } from "../src/game/run.ts";
import {
  STRANGLER_CYCLE,
  beachStompGuarded,
  bossHealth,
  bossPhase,
  jungleEnemyPhase,
  jungleEnemyMotion,
  jungleStompGuarded,
  saltwardenMotion,
  stranglerMotion,
  stranglerWaves,
} from "../src/game/encounters.ts";

const jungle = [
  ROOTFALL_TRAIL,
  FERN_GULLY,
  THORN_TERRACE,
  SUNKEN_SHRINE,
  THE_STRANGLER,
];
const routeIds = [
  "rootfall-trail",
  "fern-gully",
  "thorn-terrace",
  "sunken-shrine",
  "the-strangler",
];
const world4 = [
  FOAMSTEP_BEACH,
  DRIFTWOOD_ROW,
  TIDEPOOL_TERRACE,
  SALTGLASS_LIGHTHOUSE,
  THE_SALTWARDEN,
];

test("Jade Canopy keeps five stable slots after the Saltwarden", () => {
  const world = WORLDS.find((item) => item.id === "jade-canopy");
  assert.ok(world);
  assert.deepEqual(world.routes, routeIds);
  assert.deepEqual(world.titles, [
    "Rootfall Trail",
    "Fern Gully",
    "Thorn Terrace",
    "Sunken Shrine",
    "The Strangler",
  ]);
  assert.equal(getNextLevel("the-broodmind")?.id, "nightbell-grand-lobby");
  for (const id of routeIds) assert.equal(worldForRoute(id)?.id, "jade-canopy");
  assert.equal(getNextLevel("the-saltwarden")?.id, "rootfall-trail");
  assert.equal(getUnlockPrerequisite("rootfall-trail")?.id, "the-saltwarden");
  assert.equal(getNextLevel("the-strangler")?.id, "powder-pass");
  assert.equal(isLevelUnlocked("rootfall-trail", []), false);
  assert.equal(isLevelUnlocked("rootfall-trail", ["the-saltwarden"]), true);
});

test("every jungle route is at least 25% longer than its World 4 counterpart", () => {
  for (const [index, level] of jungle.entries()) {
    const previous = world4[index]!;
    const required = previous.width * 1.25;
    assert.ok(
      level.width >= required,
      `${level.id} is ${level.width}px, needs ${required}px against ${previous.id}`,
    );
    assert.deepEqual(validateLevel(level), [], `${level.id} geometry is valid`);
    assert.equal(level.stamps.length, 3, `${level.id} has three stamps`);
    assert.ok(level.checkpoints.length >= 2, `${level.id} has lanterns`);
    assert.ok(level.enemies.length >= 3, `${level.id} has encounters`);
  }
});

test("the jungle toolbox adds mud and vine columns with five kinds", () => {
  assert.ok(ROOTFALL_TRAIL.muds?.length);
  assert.ok(ROOTFALL_TRAIL.vines?.length);
  const kinds = new Set(
    jungle.flatMap((level) => level.enemies.map(({ kind }) => kind)),
  );
  assert.deepEqual([...kinds].sort(), [
    "beetle-charger",
    "frog-leaper",
    "spore-moth",
    "strangler",
    "thorn-pod",
    "vine-lash",
  ]);
  assert.equal(THE_STRANGLER.completion, "guardians");
});

test("validation rejects narrow mud and short vine columns", () => {
  const badMud: Level = {
    ...ROOTFALL_TRAIL,
    muds: [{ x: 100, y: 240, w: 20, h: 18 }],
  };
  assert.ok(validateLevel(badMud).length > 0);
  const badVine: Level = {
    ...ROOTFALL_TRAIL,
    vines: [{ x: 100, y: 240, w: 20, h: 10 }],
  };
  assert.ok(validateLevel(badVine).length > 0);
});

test("mud drags ground movement to roughly half speed", () => {
  const level = ROOTFALL_TRAIL;
  const run = (startX: number) => {
    let attempt = makeAttempt(level);
    attempt.player = {
      ...attempt.player,
      x: startX,
      y: 226,
      vx: 0,
      vy: 0,
      grounded: true,
    };
    const from = attempt.player.x;
    for (let frame = 0; frame < 45; frame++)
      attempt = stepRun(
        attempt,
        level,
        { left: false, right: true, jump: false },
        1 / 60,
      ).attempt;
    return attempt.player.x - from;
  };
  const dry = run(1150);
  const mud = run(760);
  assert.ok(dry > 80, `dry ground covered ${dry.toFixed(1)}px`);
  assert.ok(
    mud < dry * 0.62,
    `mud covered ${mud.toFixed(1)}px against ${dry.toFixed(1)}px dry`,
  );
});

test("mud shortens the jump impulse and vines turn held Jump into a climb", () => {
  const level = ROOTFALL_TRAIL;
  const jumpFrom = (x: number) => {
    let attempt = makeAttempt(level);
    attempt.player = {
      ...attempt.player,
      x,
      y: 226,
      vx: 0,
      vy: 0,
      grounded: true,
    };
    let lowest = 0;
    for (let frame = 0; frame < 6; frame++) {
      attempt = stepRun(
        attempt,
        level,
        { left: false, right: false, jump: frame === 0 },
        1 / 60,
      ).attempt;
      lowest = Math.min(lowest, attempt.player.vy);
    }
    return lowest;
  };
  const dryJump = jumpFrom(1150);
  const mudJump = jumpFrom(760);
  assert.ok(dryJump < -230, `dry jump is ${dryJump.toFixed(1)}`);
  assert.ok(
    mudJump > -205 && mudJump < -170,
    `mud jump is ${mudJump.toFixed(1)}`,
  );

  const climb = (jump: boolean) => {
    let attempt = makeAttempt(level);
    attempt.player = {
      ...attempt.player,
      x: 1512,
      y: 200,
      vx: 0,
      vy: 0,
      grounded: false,
    };
    for (let frame = 0; frame < 3; frame++)
      attempt = stepRun(
        attempt,
        level,
        { left: false, right: false, jump },
        1 / 60,
      ).attempt;
    return attempt.player.vy;
  };
  assert.equal(climb(true), -90);
  assert.ok(climb(false) <= 55.001);
});

test("frog retreats to the takeoff point without teleporting across its patrol range", () => {
  const frog = FERN_GULLY.enemies.find(
    (enemy) => enemy.kind === "frog-leaper",
  )!;
  const near = (time: number) => jungleEnemyMotion(frog, time).offset;
  const assertContinuous = (time: number) => {
    const before = near(time - 1 / 60);
    const after = near(time);
    assert.ok(
      Math.abs(after - before) < 2,
      `frog moved ${Math.abs(after - before).toFixed(1)}px across ${time}s`,
    );
  };

  assert.equal(near(0), -frog.range);
  assert.equal(jungleEnemyPhase(frog, 0.3), "squat");
  assertContinuous(0.5);
  assert.equal(jungleEnemyPhase(frog, 1.2), "leap");
  assertContinuous(1.9 + 1 / 60);
  assert.ok(Math.abs(near(1.9 + 1 / 60) - frog.range) < 2);
  assert.equal(jungleEnemyPhase(frog, 2.2), "retreat");
  assertContinuous(2.8);
  assert.ok(Math.abs(near(2.8) + frog.range) < 0.001);
  assertContinuous(3.3);
  assertContinuous(4.7 + 1 / 60);
  assert.ok(Math.abs(near(4.7 + 1 / 60) - frog.range) < 2);
  assertContinuous(5.6);
  assert.ok(Math.abs(near(5.6) + frog.range) < 0.001);
});

test("jungle guards open only while retracted or blooming", () => {
  const lash = THORN_TERRACE.enemies.find(
    (enemy) => enemy.kind === "vine-lash",
  )!;
  assert.equal(jungleEnemyPhase(lash, 0.5), "retracted");
  assert.equal(jungleStompGuarded(lash, 0.5), false);
  assert.equal(jungleEnemyPhase(lash, 2), "lash");
  assert.equal(jungleStompGuarded(lash, 2), true);

  const pod = THORN_TERRACE.enemies.find(
    (enemy) => enemy.kind === "thorn-pod",
  )!;
  assert.equal(jungleEnemyPhase(pod, 0.5), "closed");
  assert.equal(jungleStompGuarded(pod, 0.5), true);
  assert.equal(jungleEnemyPhase(pod, 2.8), "open");
  assert.equal(jungleStompGuarded(pod, 2.8), false);

  const beetle = ROOTFALL_TRAIL.enemies.find(
    (enemy) => enemy.kind === "beetle-charger",
  )!;
  assert.equal(jungleStompGuarded(beetle, 0.9), false);
  const frog = ROOTFALL_TRAIL.enemies.find(
    (enemy) => enemy.kind === "frog-leaper",
  )!;
  assert.equal(jungleStompGuarded(frog, 1.2), false);
  const moth = ROOTFALL_TRAIL.enemies.find(
    (enemy) => enemy.kind === "spore-moth",
  )!;
  assert.equal(jungleStompGuarded(moth, 0.6), false);
  // The beach contract is unchanged.
  assert.equal(beachStompGuarded(beetle, 0.9), false);
});

test("the Strangler anchors at centre, opens for at least 1.2s, and doubles its sheets late", () => {
  const boss = THE_STRANGLER.enemies.find(
    (enemy) => enemy.kind === "strangler",
  )!;
  assert.equal(bossHealth(boss), 6);
  assert.equal(stranglerMotion(boss, 0).x, boss.x);
  assert.equal(stranglerMotion(boss, STRANGLER_CYCLE).x, boss.x);
  // Guarded except while open, exactly like the other six-hit guardians.
  assert.equal(bossPhase(boss, 2.6, 0), "open");
  assert.equal(saltwardenMotion(boss, 0).x, boss.x);

  for (const hits of [0, 2, 4]) {
    let open = 0;
    for (let step = 0; step < 600; step++) {
      const time = (step / 600) * STRANGLER_CYCLE;
      if (bossPhase(boss, time, hits) === "open") open += 1;
    }
    const seconds = (open / 600) * STRANGLER_CYCLE;
    assert.ok(seconds >= 1.2, `stage ${hits} opens for ${seconds.toFixed(2)}s`);
  }

  assert.equal(stranglerWaves(boss, 1.1, 0).length, 1);
  assert.equal(stranglerWaves(boss, 1.1, 4).length, 1);
  assert.equal(stranglerWaves(boss, 1.8, 4).length, 1);
  assert.equal(stranglerWaves(boss, 0.2, 4).length, 0);
});
