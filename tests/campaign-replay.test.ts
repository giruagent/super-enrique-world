import yardStamps from "./fixtures/counterweight-yard-stamps.json" with { type: "json" };
import roofStamps from "./fixtures/roofline-exchange-stamps.json" with { type: "json" };
import stormReplay from "./fixtures/storm-crown-replay.json" with { type: "json" };
import emberReplay from "./fixtures/ember-terminal-replay.json" with { type: "json" };
import assert from "node:assert/strict";
import { test } from "node:test";
import { LEVELS } from "../src/game/levels/index.ts";
import { type Level } from "../src/game/model.ts";
import { makeAttempt, stepRun } from "../src/game/run.ts";

// Hold right throughout. Alternate frames of running and holding jump.
const mainRoutes = [
  [
    16, 8, 44, 4, 92, 4, 116, 8, 184, 4, 60, 4, 28, 4, 72, 4, 116, 8, 44, 4, 20,
    4, 32, 4, 108,
  ],
  [
    116, 8, 84, 12, 40, 8, 36, 8, 92, 4, 96, 4, 52, 8, 136, 8, 60, 12, 60, 4,
    100, 4, 36, 4, 84,
  ],
  [
    36, 8, 60, 8, 132, 8, 56, 4, 64, 4, 156, 8, 56, 12, 64, 8, 20, 8, 56, 12,
    36, 4, 112, 4, 44, 4, 92,
  ],
];
const dyeStepsStampRoute = [
  100, 12, 52, 4, 116, 8, 40, 8, 28, 8, 44, 4, 108, 8, 108, 4, 116, 8, 40, 8,
  56, 4, 108,
];

function replay(level: Level, segments: readonly number[]) {
  let attempt = makeAttempt(level);
  for (const [segment, frames] of segments.entries()) {
    const input = { left: false, right: true, jump: segment % 2 === 1 };
    for (let frame = 0; frame < frames; frame++) {
      const result = stepRun(attempt, level, input, 1 / 60);
      attempt = result.attempt;
      if (result.events.some(({ kind }) => kind === "clear")) return attempt;
    }
  }
  assert.fail(`${level.id} replay did not reach the exchange`);
}

for (const [index, level] of LEVELS.slice(0, mainRoutes.length).entries()) {
  test(`${level.title} clears with live enemies and no stamps, power-ups, or retries`, () => {
    const attempt = replay(level, mainRoutes[index]!);
    assert.equal(attempt.run.deaths, 0);
    assert.equal(attempt.run.collected.size, 0);
    assert.equal(attempt.taken.size, 0);
  });
}

test("the Dye Steps cloth walk rejoins the exit path with all three legacy stamp IDs", () => {
  const attempt = replay(LEVELS[0]!, dyeStepsStampRoute);
  assert.deepEqual(
    [...attempt.run.collected],
    ["stamp-1", "stamp-2", "stamp-3"],
  );
  assert.equal(attempt.run.deaths, 0);
});

test("Ember Terminal requires both guardians and has a complete zero-retry run", () => {
  const level = LEVELS.find((route) => route.id === "ember-terminal")!;
  let attempt = makeAttempt(level);
  const idle = { left: false, right: false, jump: false };
  const beforeExit = {
    ...attempt,
    player: { ...attempt.player, x: level.exit.x - 14, y: 208 },
  };
  assert.ok(
    stepRun(beforeExit, level, { ...idle, right: true }, 1 / 60).events.some(
      (event) => event.kind === "exit-locked",
    ),
  );

  let cleared = false;
  for (const segment of emberReplay) {
    for (let frame = 0; frame < segment.frames; frame++) {
      const result = stepRun(attempt, level, { ...idle, ...segment }, 1 / 60);
      attempt = result.attempt;
      if (result.events.some((event) => event.kind === "clear")) cleared = true;
    }
  }
  assert.ok(cleared);
  assert.equal(attempt.run.deaths, 0);
  assert.deepEqual([...attempt.bossHits.values()], [3, 3]);
});

test("Storm Crown clears after six Colossus hits", () => {
  const level = LEVELS.find((route) => route.id === "storm-crown")!;
  let attempt = makeAttempt(level);
  let cleared = false;
  for (const segment of stormReplay) {
    for (let frame = 0; frame < segment.frames; frame++) {
      const result = stepRun(attempt, level, segment, 1 / 60);
      attempt = result.attempt;
      cleared ||= result.events.some((event) => event.kind === "clear");
    }
  }
  assert.ok(cleared);
  assert.equal(attempt.run.deaths, 0);
  assert.deepEqual([...attempt.bossHits.values()], [6]);
});

test("retry retains guardian damage and defeats", () => {
  const level = LEVELS.find((route) => route.id === "ember-terminal")!;
  const attempt = makeAttempt(level);
  const boss = level.enemies[2]!;
  attempt.bossHits = new Map([[boss, 3]]);
  attempt.defeated = new Set([boss]);
  attempt.player.y = 301;
  const retried = stepRun(
    attempt,
    level,
    { left: false, right: false, jump: false },
    1 / 60,
  ).attempt;
  assert.equal(retried.bossHits.get(boss), 3);
  assert.ok(retried.defeated.has(boss));
});

for (const [id, segments] of [
  ["counterweight-yard", yardStamps],
  ["roofline-exchange", roofStamps],
] as const) {
  test(`${id} optional path clears with every stamp and zero retries`, () => {
    const level = LEVELS.find((route) => route.id === id)!;
    let attempt = makeAttempt(level);
    let cleared = false;
    for (const segment of segments) {
      for (let frame = 0; frame < segment.frames; frame++) {
        const result = stepRun(attempt, level, segment, 1 / 60);
        attempt = result.attempt;
        cleared ||= result.events.some((event) => event.kind === "clear");
      }
    }
    assert.ok(cleared);
    assert.equal(attempt.run.deaths, 0);
    assert.deepEqual(
      [...attempt.run.collected].sort(),
      level.stamps.map((stamp) => stamp.id).sort(),
    );
  });
}
