import assert from "node:assert/strict";
import { test } from "node:test";
import mainReplay from "./fixtures/cookie-ovens-main.json" with { type: "json" };
import stampReplay from "./fixtures/cookie-ovens-stamps.json" with { type: "json" };
import { COOKIE_OVENS as level } from "../src/game/levels/cookie-ovens.ts";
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
  let highestY = attempt.player.y;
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
      highestY = Math.min(highestY, attempt.player.y);
      events.push(...result.events.map((event) => event.kind));
      if (result.events.some((event) => event.kind === "clear"))
        return { attempt, events, highestY };
    }
  }
  return { attempt, events, highestY };
}

test("Cookie Ovens validates as the second Candy World route", () => {
  assert.deepEqual(validateLevel(level), []);
  assert.equal(level.id, "cookie-ovens");
  assert.equal(level.checkpoints.length, 2);
  assert.equal(level.stamps.length, 3);
  assert.ok(level.enemies.length > 0);
  assert.deepEqual(
    [...new Set(level.enemies.map((enemy) => enemy.kind))].sort(),
    ["licorice-roller", "sugar-hopper"],
  );
  assert.equal(
    level.platforms.filter((platform) => platform.rebound !== undefined).length,
    4,
    "the gummy launch rhythm stays readable and countable",
  );
  assert.ok(
    level.platforms.some((platform) => platform.y <= 134),
    "optional cooling racks reach a high route",
  );
  assert.deepEqual(
    [...new Set(level.powerUps.map((power) => power.kind))].sort(),
    ["overdrive", "spring"],
  );
});

test("holding only Right cannot clear the oven route", () => {
  const result = replay([{ frames: 1400, right: true }]);
  assert.ok(!result.events.includes("clear"));
  assert.notEqual(result.attempt.run.checkpoint, "cookie-ovens-lantern-2");
  assert.ok(result.events.includes("retry"));
});

test("the low oven route clears with live candy enemies and no extras", () => {
  const result = replay(mainReplay);
  assert.ok(result.events.includes("clear"));
  assert.ok(
    result.events.filter((event) => event === "bounce").length >= 4,
    `x=${result.attempt.player.x}, y=${result.attempt.player.y}, events=${result.events.join(",")}`,
  );
  assert.equal(result.attempt.run.deaths, 0);
  assert.equal(result.attempt.run.collected.size, 0);
  assert.equal(result.attempt.taken.size, 0);
  assert.equal(result.attempt.run.checkpoint, "cookie-ovens-lantern-2");
  assert.ok(!result.events.includes("power"));
});

test("the cooling-rack detour banks all three stamps without a retry", () => {
  const result = replay(stampReplay);
  assert.ok(result.events.includes("clear"));
  assert.deepEqual([...result.attempt.run.collected].sort(), [
    "cookie-ovens-stamp-1",
    "cookie-ovens-stamp-2",
    "cookie-ovens-stamp-3",
  ]);
  assert.equal(result.attempt.run.deaths, 0);
  assert.equal(result.attempt.run.checkpoint, "cookie-ovens-lantern-2");
  assert.deepEqual(
    [...result.attempt.taken].map(({ kind }) => kind),
    ["overdrive"],
    "the upper rack rewards the optional molten overdrive",
  );
  assert.ok(
    result.highestY < 120,
    "the stamp route actually climbs the cooling racks",
  );
});
