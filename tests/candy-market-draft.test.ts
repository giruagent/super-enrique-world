import assert from "node:assert/strict";
import { test } from "node:test";
import mainReplay from "./fixtures/candy-market-draft-main.json" with { type: "json" };
import detourReplay from "./fixtures/candy-market-draft-detour.json" with { type: "json" };
import { CANDY_MARKET_DRAFT as level } from "../src/game/levels/candy-market-draft.ts";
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

test("Candy Market validates as a three-section route", () => {
  assert.deepEqual(validateLevel(level), []);
  assert.equal(level.id, "candy-market");
  assert.ok(level.platforms.some((platform) => platform.rebound));
  assert.equal(level.checkpoints.length, 2);
  assert.equal(level.stamps.length, 3);
  assert.ok(level.enemies.length > 0);
});

test("holding only Right does not clear within the comparable route horizon", () => {
  const result = replay([{ frames: 1400, right: true }]);
  assert.ok(!result.events.includes("clear"));
  assert.equal(result.attempt.run.checkpoint, "candy-market-lantern-1");
  assert.ok(result.events.includes("retry"));
});

test("main street replay links two rebounds and reaches the exit without retry", () => {
  const result = replay(mainReplay);
  assert.ok(
    result.events.filter((event) => event === "bounce").length >= 2,
    `x=${result.attempt.player.x}, y=${result.attempt.player.y}, events=${result.events.join(",")}`,
  );
  assert.ok(result.events.includes("clear"));
  assert.equal(
    result.attempt.run.deaths,
    0,
    `retries=${result.events.filter((event) => event === "retry").length}, bounces=${result.events.filter((event) => event === "bounce").length}`,
  );
  assert.equal(result.attempt.run.collected.size, 0);
  assert.equal(result.attempt.run.checkpoint, "candy-market-lantern-2");
  assert.ok(!result.events.includes("power"));
});

test("the optional awnings rejoin the finish with all three stamps and no retries", () => {
  const result = replay(detourReplay);
  assert.ok(result.events.includes("clear"));
  assert.deepEqual([...result.attempt.run.collected].sort(), [
    "candy-market-stamp-1",
    "candy-market-stamp-2",
    "candy-market-stamp-3",
  ]);
  assert.equal(result.attempt.run.deaths, 0);
  assert.equal(result.attempt.run.checkpoint, "candy-market-lantern-2");
  assert.ok(!result.events.includes("power"));
});
