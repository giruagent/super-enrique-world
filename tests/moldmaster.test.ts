import assert from "node:assert/strict";
import { test } from "node:test";
import mainReplay from "./fixtures/the-moldmaster-replay.json" with { type: "json" };
import stampReplay from "./fixtures/the-moldmaster-stamps.json" with { type: "json" };
import {
  BOSS_NAMES,
  MOLDMASTER_CYCLE,
  bossGuarded,
  bossHealth,
  bossName,
  bossPhase,
  moldmasterMotion,
  moldmasterWave,
  type Enemy,
} from "../src/game/encounters.ts";
import { THE_MOLDMASTER as level } from "../src/game/levels/the-moldmaster.ts";
import { PLAYER, validateLevel } from "../src/game/model.ts";
import { makeAttempt, stepRun } from "../src/game/run.ts";

const boss: Enemy = level.enemies.find((enemy) => enemy.kind === "moldmaster")!;

type Segment = {
  frames: number;
  left?: boolean;
  right?: boolean;
  jump?: boolean;
};

function replay(segments: readonly Segment[]) {
  let attempt = makeAttempt(level);
  const events: string[] = [];
  for (const segment of segments) {
    for (let frame = 0; frame < segment.frames; frame++) {
      const result = stepRun(
        attempt,
        level,
        {
          left: segment.left ?? false,
          right: segment.right ?? false,
          jump: segment.jump ?? false,
        },
        1 / 60,
      );
      attempt = result.attempt;
      events.push(...result.events.map((event) => event.kind));
      if (result.events.some((event) => event.kind === "clear"))
        return { attempt, events };
    }
  }
  return { attempt, events };
}

test("The Moldmaster validates as a six-hit guardian finale", () => {
  assert.deepEqual(validateLevel(level), []);
  assert.equal(level.id, "the-moldmaster");
  assert.equal(level.completion, "guardians");
  assert.equal(bossName(boss), BOSS_NAMES.moldmaster);
  assert.equal(bossHealth(boss), 6);
  assert.equal(level.stamps.length, 3);
  assert.equal(level.checkpoints.length, 2);
  assert.ok(
    level.checkpoints.at(-1)!.x < boss.x - 300,
    "the recovery lantern sits well before the arena",
  );
});

test("The Moldmaster warns, charges, opens for a stomp, and recovers", () => {
  assert.equal(bossPhase(boss, 0.5), "warning");
  assert.equal(bossPhase(boss, 1.5), "charge");
  assert.equal(bossPhase(boss, 2.5), "open");
  assert.equal(bossPhase(boss, 4.5), "recover");
  assert.equal(bossGuarded(boss, 0.5), true);
  assert.equal(bossGuarded(boss, 2.5), false);
  assert.ok(
    Math.abs(moldmasterMotion(boss, MOLDMASTER_CYCLE).x - boss.x) < 0.001,
  );
  const first = moldmasterWave(boss, 1.4)!;
  const second = moldmasterWave(boss, MOLDMASTER_CYCLE + 1.4)!;
  assert.equal(moldmasterWave(boss, 0.5), undefined);
  assert.equal(first.direction, 1);
  assert.equal(second.direction, -1);
});

test("the exit stays locked until the guardian is defeated", () => {
  const idle = { left: false, right: false, jump: false };
  const attempt = makeAttempt(level);
  attempt.player = {
    ...attempt.player,
    x: level.exit.x - PLAYER.width,
    y: level.exit.y + 4,
  };
  const result = stepRun(attempt, level, { ...idle, right: true }, 1 / 60);
  assert.ok(result.events.some((event) => event.kind === "exit-locked"));
});

test("the mandatory boss route clears in six hits with no retries", () => {
  const result = replay(mainReplay);
  assert.ok(result.events.includes("clear"));
  assert.equal(result.attempt.run.deaths, 0);
  assert.equal(result.attempt.run.collected.size, 0);
  assert.equal(result.attempt.taken.size, 0);
  assert.deepEqual([...result.attempt.bossHits.values()], [6]);
});

test("the boss route banks all three stamps and still defeats the guardian", () => {
  const result = replay(stampReplay);
  assert.ok(result.events.includes("clear"));
  assert.deepEqual([...result.attempt.run.collected].sort(), [
    "the-moldmaster-stamp-1",
    "the-moldmaster-stamp-2",
    "the-moldmaster-stamp-3",
  ]);
  assert.equal(result.attempt.run.deaths, 0);
  assert.deepEqual([...result.attempt.bossHits.values()], [6]);
});
