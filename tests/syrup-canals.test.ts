import assert from "node:assert/strict";
import { test } from "node:test";
import mainReplay from "./fixtures/syrup-canals-main.json" with { type: "json" };
import stampReplay from "./fixtures/syrup-canals-stamps.json" with { type: "json" };
import { SYRUP_CANALS as level } from "../src/game/levels/syrup-canals.ts";
import { validateLevel } from "../src/game/model.ts";
import { makeAttempt, stepRun } from "../src/game/run.ts";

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

test("Syrup Canals validates as the third Candy World route", () => {
  assert.deepEqual(validateLevel(level), []);
  assert.equal(level.id, "syrup-canals");
  assert.equal(level.checkpoints.length, 2);
  assert.equal(level.stamps.length, 3);
  assert.deepEqual(
    [...new Set(level.enemies.map((enemy) => enemy.kind))].sort(),
    [
      "caramel-drip",
      "gumdrop-sentry",
      "licorice-eel",
      "marshmallow-bobber",
      "taffy-puller",
    ],
  );
  assert.equal(level.stamps.at(-1)?.id, "syrup-canals-stamp-3");
});

test("holding only Right retries against the first taffy puller", () => {
  const result = replay([{ frames: 1200, right: true }]);
  assert.ok(!result.events.includes("clear"));
  assert.ok(result.events.includes("retry"));
  assert.equal(result.attempt.run.checkpoint, "entrance");
});

test("the low canal route clears with live enemies and no extras", () => {
  const result = replay(mainReplay);
  assert.ok(result.events.includes("clear"));
  assert.equal(result.attempt.run.deaths, 0);
  assert.equal(result.attempt.run.collected.size, 0);
  assert.equal(result.attempt.taken.size, 0);
  assert.equal(result.attempt.run.checkpoint, "syrup-canals-lantern-2");
  assert.ok(
    result.attempt.defeated.size >= 3,
    "the route commits to stomping the taffy and caramel patrols",
  );
});

test("the upper lock route banks all three stamps without a retry", () => {
  const result = replay(stampReplay);
  assert.ok(result.events.includes("clear"));
  assert.deepEqual([...result.attempt.run.collected].sort(), [
    "syrup-canals-stamp-1",
    "syrup-canals-stamp-2",
    "syrup-canals-stamp-3",
  ]);
  assert.equal(result.attempt.run.deaths, 0);
  assert.equal(result.attempt.run.checkpoint, "syrup-canals-lantern-2");
  assert.deepEqual([...result.attempt.taken].map(({ kind }) => kind).sort(), [
    "guard",
    "spring",
  ]);
});
