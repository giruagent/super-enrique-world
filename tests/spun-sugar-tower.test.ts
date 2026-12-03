import assert from "node:assert/strict";
import { test } from "node:test";
import mainReplay from "./fixtures/spun-sugar-tower-main.json" with { type: "json" };
import stampReplay from "./fixtures/spun-sugar-tower-stamps.json" with { type: "json" };
import { SPUN_SUGAR_TOWER as level } from "../src/game/levels/spun-sugar-tower.ts";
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

test("Spun Sugar Tower validates as the fourth Candy World route", () => {
  assert.deepEqual(validateLevel(level), []);
  assert.equal(level.id, "spun-sugar-tower");
  assert.equal(level.checkpoints.length, 2);
  assert.equal(level.stamps.length, 3);
  assert.deepEqual(
    [...new Set(level.enemies.map((enemy) => enemy.kind))].sort(),
    [
      "cotton-drifter",
      "jawbreaker-skipper",
      "lollipop-sentry",
      "meringue-puffer",
      "wafer-glider",
    ],
  );
});

test("holding only Right cannot clear the tower", () => {
  const result = replay([{ frames: 1400, right: true }]);
  assert.ok(!result.events.includes("clear"));
  assert.ok(result.events.includes("retry"));
});

test("the low tower route clears with live enemies and no extras", () => {
  const result = replay(mainReplay);
  assert.ok(result.events.includes("clear"));
  assert.equal(result.attempt.run.deaths, 0);
  assert.equal(result.attempt.run.collected.size, 0);
  assert.equal(result.attempt.taken.size, 0);
  assert.equal(result.attempt.run.checkpoint, "spun-sugar-tower-lantern-2");
});

test("the tower climb banks all three stamps without a retry", () => {
  const result = replay(stampReplay);
  assert.ok(result.events.includes("clear"));
  assert.deepEqual([...result.attempt.run.collected].sort(), [
    "spun-sugar-tower-stamp-1",
    "spun-sugar-tower-stamp-2",
    "spun-sugar-tower-stamp-3",
  ]);
  assert.equal(result.attempt.run.deaths, 0);
  assert.equal(result.attempt.run.checkpoint, "spun-sugar-tower-lantern-2");
});
