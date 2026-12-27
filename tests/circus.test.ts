import assert from "node:assert/strict";
import { test } from "node:test";
import { WORLDS, worldForRoute } from "../src/game/worlds.ts";
import { LEVELS } from "../src/game/levels/index.ts";
import { GALLERY_CATALOG } from "../src/game/gallery.ts";
import {
  CIRCUS_ENEMY_KINDS,
  bossHealth,
  bossName,
  circusBossPhase,
  circusBossWaves,
  circusEnemyPhase,
  circusStompGuarded,
  type Enemy,
} from "../src/game/encounters.ts";
import { validateLevel } from "../src/game/model.ts";
import { makeAttempt, stepRun } from "../src/game/run.ts";
import causewayStamps from "./fixtures/lanternwheel-calliope-causeway-stamps.json" with { type: "json" };
import riggingStamps from "./fixtures/lanternwheel-rigging-arcade-stamps.json" with { type: "json" };
import midwayStamps from "./fixtures/lanternwheel-mirror-midway-stamps.json" with { type: "json" };
import bigTopStamps from "./fixtures/lanternwheel-painted-bigtop-stamps.json" with { type: "json" };
import finalStamps from "./fixtures/lanternwheel-last-lantern-stamps.json" with { type: "json" };

const routes = LEVELS.slice(-5);
test("Lanternwheel Circus publishes the exact five routes after Nightbell", () => {
  assert.deepEqual(
    routes.map((route) => [route.id, route.title]),
    [
      ["lanternwheel-calliope-causeway", "Calliope Causeway"],
      ["lanternwheel-rigging-arcade", "Rigging Arcade"],
      ["lanternwheel-mirror-midway", "Mirror Midway"],
      ["lanternwheel-painted-bigtop", "Painted Big Top"],
      ["lanternwheel-last-lantern", "The Last Lantern"],
    ],
  );
  assert.equal(WORLDS.length, 10);
  assert.equal(LEVELS.length, 50);
  for (const route of routes) {
    assert.equal(worldForRoute(route.id)?.id, "lanternwheel-circus");
    assert.equal(route.checkpoints.length, 2);
    assert.equal(route.stamps.length, 3);
    assert.deepEqual(validateLevel(route), []);
  }
  assert.deepEqual(
    [
      ...new Set(
        routes.flatMap((route) => route.stamps.map((stamp) => stamp.id)),
      ),
    ].length,
    15,
  );
});

test("all seven circus identities have original guide stories and first-route unlocks", () => {
  assert.deepEqual(CIRCUS_ENEMY_KINDS, [
    "drumroll",
    "pennant-kite",
    "springheel-seal",
    "paper-moon-moth",
    "velvet-strongbox",
  ]);
  const entries = GALLERY_CATALOG.filter((entry) =>
    [
      "drumroll",
      "pennant-kite",
      "springheel-seal",
      "paper-moon-moth",
      "velvet-strongbox",
      "brass-ring-marshal",
      "lanternwheel-keeper",
    ].includes(entry.kind),
  );
  assert.equal(entries.length, 7);
  assert.ok(
    entries.every(
      (entry) =>
        entry.story.length > 45 &&
        entry.unlockRouteId.startsWith("lanternwheel-"),
    ),
  );
});

test("Strongbox opens deterministically and guardians keep separated readable phases", () => {
  const chest: Enemy = { kind: "velvet-strongbox", x: 400, y: 248, range: 0 };
  assert.equal(circusEnemyPhase(chest, 0), "latch-warning");
  assert.equal(circusStompGuarded(chest, 1), true);
  assert.equal(circusStompGuarded(chest, 2.8), false);
  const marshal: Enemy = {
    kind: "brass-ring-marshal",
    x: 600,
    y: 248,
    range: 1,
  };
  const keeper: Enemy = {
    kind: "lanternwheel-keeper",
    x: 600,
    y: 248,
    range: 1,
  };
  assert.equal(bossName(marshal), "The Brass Ring Marshal");
  assert.equal(bossHealth(marshal), 3);
  assert.equal(bossHealth(keeper), 6);
  assert.equal(circusBossPhase(keeper, 3), "open");
  assert.equal(circusBossWaves(keeper, 1.5, 3).length, 1);
  assert.equal(circusBossWaves(keeper, 2.6, 3).length, 1);
  assert.equal(circusBossWaves(keeper, 3.3, 3).length, 0);
});

test("final guardian occupies a continuous dry arena after the second relay", () => {
  const final = routes[4]!;
  const boss = final.enemies.find(
    (enemy) => enemy.kind === "lanternwheel-keeper",
  )!;
  assert.ok(final.checkpoints[1]!.x < boss.x);
  assert.ok(
    final.platforms.some(
      (p) =>
        p.solid &&
        p.x <= boss.x - 100 &&
        p.x + p.w >= final.exit.x + final.exit.w,
    ),
  );
  assert.equal(
    final.belts!.some(
      (belt) => belt.x < final.width && belt.x + belt.w > boss.x - 100,
    ),
    false,
  );
  assert.equal(
    final.lifts!.some(
      (lift) => lift.x < final.width && lift.x + lift.w > boss.x - 100,
    ),
    false,
  );
  assert.equal(
    final.updrafts!.some(
      (zone) => zone.x < final.width && zone.x + zone.w > boss.x - 100,
    ),
    false,
  );
});

test("all circus routes fail Right-only within the replay horizon", () => {
  for (const route of routes) {
    let attempt = makeAttempt(route);
    let cleared = false;
    for (let frame = 0; frame < 7000 && !cleared; frame++) {
      const result = stepRun(
        attempt,
        route,
        { left: false, right: true, jump: false },
        1 / 60,
      );
      attempt = result.attempt;
      cleared = result.events.some((event) => event.kind === "clear");
    }
    assert.equal(cleared, false, `${route.id} needs its taught gap jump`);
  }
});

test("every circus all-stamp replay banks its exact three IDs and clears", () => {
  const fixtures: Array<
    Array<{ frames: number; left?: boolean; right?: boolean; jump?: boolean }>
  > = [causewayStamps, riggingStamps, midwayStamps, bigTopStamps, finalStamps];
  for (const [index, route] of routes.entries()) {
    let attempt = makeAttempt(route);
    let cleared = false;
    for (const segment of fixtures[index]!) {
      for (let frame = 0; frame < segment.frames && !cleared; frame++) {
        const result = stepRun(
          attempt,
          route,
          {
            left: segment.left ?? false,
            right: segment.right ?? false,
            jump: segment.jump ?? false,
          },
          1 / 60,
        );
        attempt = result.attempt;
        cleared = result.events.some((event) => event.kind === "clear");
      }
    }
    assert.equal(cleared, true, route.id);
    assert.equal(attempt.run.deaths, 0, route.id);
    assert.deepEqual(
      [...attempt.run.collected],
      route.stamps.map((stamp) => stamp.id),
      route.id,
    );
    if (route.completion === "guardians")
      assert.equal(attempt.bossHits.size, 1, route.id);
  }
});
