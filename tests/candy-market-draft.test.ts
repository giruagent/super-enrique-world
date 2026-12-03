import assert from "node:assert/strict";
import { test } from "node:test";
import mainReplay from "./fixtures/candy-market-draft-main.json" with { type: "json" };
import detourReplay from "./fixtures/candy-market-draft-detour.json" with { type: "json" };
import { CANDY_MARKET_DRAFT as level } from "../src/game/levels/candy-market-draft.ts";
import { validateLevel } from "../src/game/model.ts";
import { makeAttempt, stepRun } from "../src/game/run.ts";
import { LEVELS } from "../src/game/levels/index.ts";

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

test("draft validates and stays outside campaign/progress identifiers", () => {
  assert.deepEqual(validateLevel(level), []);
  assert.equal(level.id, "candy-market-draft");
  assert.ok(!LEVELS.some((campaignLevel) => campaignLevel.id === level.id));
  assert.equal(
    level.platforms.filter((platform) => platform.rebound).length,
    3,
  );
  assert.equal(level.checkpoints.length, 2);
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
});

test("optional awning replay returns to the street and collects its stamp", () => {
  const result = replay(detourReplay);
  assert.ok(result.events.includes("clear"));
  assert.ok(
    result.attempt.run.collected.size > 0,
    `x=${result.attempt.player.x}, collected=${[...result.attempt.run.collected]}`,
  );
  assert.equal(result.attempt.run.deaths, 0);
});
