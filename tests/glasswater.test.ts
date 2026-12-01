import assert from "node:assert/strict";
import { test } from "node:test";
import main from "./fixtures/lantern-landing-main.json" with { type: "json" };
import stamps from "./fixtures/lantern-landing-stamps.json" with { type: "json" };
import { LANTERN_LANDING as level } from "../src/game/levels/lantern-landing.ts";
import { makeAttempt, stepRun } from "../src/game/run.ts";
import { ferryBounds, stepTerrainPlayer } from "../src/game/terrain.ts";
import { validateLevel } from "../src/game/model.ts";
import { WORLDS } from "../src/game/worlds.ts";
import { isLevelUnlocked } from "../src/game/levels/index.ts";

for (const [name, inputs, count] of [
  ["mandatory", main, 0],
  ["stamp", stamps, 3],
] as const) {
  test(`Lantern Landing ${name} route clears with live enemies and zero retries`, () => {
    let a = makeAttempt(level),
      cleared = false;
    for (const segment of inputs)
      for (let n = 0; n < segment.frames; n++) {
        const result = stepRun(a, level, segment, 1 / 60);
        a = result.attempt;
        cleared ||= result.events.some((e) => e.kind === "clear");
      }
    assert.ok(cleared);
    assert.equal(a.run.deaths, 0);
    assert.equal(a.run.collected.size, count);
    if (count === 0) assert.equal(a.taken.size, 0);
  });
}

test("ferry carries a stationary rider through a full round trip without drift and releases a jump", () => {
  const ferry = level.ferries![0]!;
  let player = {
    ...makeAttempt(level).player,
    x: ferry.x + 10,
    y: ferry.y - 22,
    grounded: true,
  };
  const idle = { left: false, right: false, jump: false };
  for (let frame = 1; frame <= 420; frame++) {
    player = stepTerrainPlayer(
      player,
      idle,
      1 / 60,
      level,
      frame / 60,
      false,
      false,
    );
    assert.ok(player.grounded);
    assert.ok(
      Math.abs(player.x - ferryBounds(ferry, frame / 60).x - 10) < 0.001,
    );
  }
  const jumped = stepTerrainPlayer(
    player,
    { ...idle, jump: true },
    1 / 60,
    level,
    421 / 60,
    false,
    false,
  );
  assert.ok(!jumped.grounded && jumped.vy < 0);
});

test("ferries accept upward travel and land descending players", () => {
  const ferry = level.ferries![0]!;
  const idle = { left: false, right: false, jump: false };
  const player = {
    ...makeAttempt(level).player,
    x: ferry.x + 10,
    y: ferry.y - 10,
    vy: -100,
    grounded: false,
  };
  const up = stepTerrainPlayer(player, idle, 1 / 60, level, 0.1, false, false);
  assert.ok(up.y < player.y && !up.grounded);
  const down = stepTerrainPlayer(
    { ...player, y: ferry.y - 23, vy: 100 },
    idle,
    1 / 60,
    level,
    0.1,
    false,
    false,
  );
  assert.ok(down.grounded);
  assert.equal(down.y, ferry.y - 22);
});

test("world slots are stable groups of five and old Storm Crown clears unlock Lantern Landing", () => {
  assert.ok(WORLDS.every((w) => w.routes.length === 5));
  assert.equal(isLevelUnlocked(level.id, []), false);
  assert.equal(isLevelUnlocked(level.id, ["storm-crown"]), true);
  assert.deepEqual(validateLevel(level), []);
  assert.ok(
    validateLevel({ ...level, ferries: [{ ...level.ferries![0]!, period: 0 }] })
      .length,
  );
});
