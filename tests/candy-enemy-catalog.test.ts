import assert from "node:assert/strict";
import { test } from "node:test";
import {
  candyEnemyPhase,
  candyEnemyMotion,
  candyStompGuarded,
  enemyBounds,
  enemyPatrolReach,
  isCandyEnemy,
  isFlyingEnemy,
  type Enemy,
} from "../src/game/encounters.ts";
import { CANDY_MARKET } from "../src/game/levels/candy-market.ts";
import { validateLevel } from "../src/game/model.ts";
import { makeAttempt, stepRun } from "../src/game/run.ts";

const enemy = (kind: Enemy["kind"], x = 100): Enemy => ({
  kind,
  x,
  y: 248,
  range: 20,
});

test("the candy catalog adds ten original kinds without changing the first two", () => {
  for (const kind of [
    "licorice-roller",
    "sugar-hopper",
    "taffy-puller",
    "caramel-drip",
    "marshmallow-bobber",
    "licorice-eel",
    "gumdrop-sentry",
    "lollipop-sentry",
    "cotton-drifter",
    "wafer-glider",
    "meringue-puffer",
    "jawbreaker-skipper",
  ] as const)
    assert.equal(isCandyEnemy(enemy(kind)), true, kind);
  for (const kind of [
    "marshmallow-bobber",
    "licorice-eel",
    "cotton-drifter",
    "wafer-glider",
  ] as const)
    assert.equal(isFlyingEnemy(enemy(kind)), true, kind);
  assert.equal(isFlyingEnemy(enemy("taffy-puller")), false);
});

test("taffy puller stretches and retracts inside a wider collision body", () => {
  const taffy = enemy("taffy-puller");
  assert.equal(candyEnemyPhase(taffy, 0.2), "tense");
  assert.equal(candyEnemyMotion(taffy, 0.2).width, 20);
  assert.equal(candyEnemyPhase(taffy, 2.2), "hold");
  assert.equal(candyEnemyMotion(taffy, 2.2).width, 44);
  assert.equal(candyEnemyPhase(taffy, 3), "retract");
  assert.ok(candyEnemyMotion(taffy, 3).width < 44);
  assert.equal(enemyBounds(taffy, 2.2).w, 44);
  const reach = enemyPatrolReach(taffy);
  assert.ok(reach.left >= 22 && reach.right >= 22);
});

test("caramel drip hangs, falls, becomes a puddle, and rises", () => {
  const drip = enemy("caramel-drip");
  assert.equal(candyEnemyPhase(drip, 0.2), "hang");
  assert.equal(candyEnemyMotion(drip, 0.2).lift, 24);
  assert.equal(candyEnemyPhase(drip, 1.3), "fall");
  assert.ok(candyEnemyMotion(drip, 1.3).lift < 24);
  assert.equal(candyEnemyPhase(drip, 2), "puddle");
  assert.equal(candyEnemyMotion(drip, 2).lift, 0);
  assert.equal(candyEnemyPhase(drip, 2.8), "rise");
  assert.ok(candyEnemyMotion(drip, 2.8).lift > 0);
});

test("guarded candy sentries expose a single stomp window", () => {
  const gumdrop = enemy("gumdrop-sentry");
  assert.equal(candyStompGuarded(gumdrop, 0.5), true);
  assert.equal(candyStompGuarded(gumdrop, 2.4), false);
  const lollipop = enemy("lollipop-sentry");
  assert.equal(candyStompGuarded(lollipop, 0.5), false);
  assert.equal(candyStompGuarded(lollipop, 1.5), true);
  const meringue = enemy("meringue-puffer");
  assert.equal(candyStompGuarded(meringue, 0.2), false);
  assert.equal(candyStompGuarded(meringue, 1.6), true);
  assert.ok(candyEnemyMotion(meringue, 1.6).width > 20);
});

test("a guarded candy stomp bounces without defeating the sentry", () => {
  const level = structuredClone(CANDY_MARKET);
  const guard = enemy("gumdrop-sentry", 200);
  level.enemies = [guard];
  const time = 0.4;
  const body = enemyBounds(guard, time + 1 / 60);
  const attempt = {
    ...makeAttempt(level),
    time,
    player: {
      x: body.x + 3,
      y: body.y - 24,
      vx: 0,
      vy: 120,
      grounded: false,
      jumpHeld: false,
    },
  };
  const result = stepRun(
    attempt,
    level,
    { left: false, right: false, jump: false },
    1 / 60,
  );
  assert.ok(result.events.some(({ kind }) => kind === "stomp"));
  assert.equal(result.attempt.defeated.size, 0);
  assert.ok(result.attempt.player.vy < 0);
});

test("new flying candy enemies validate over open space but ground kinds need decks", () => {
  const flyer = structuredClone(CANDY_MARKET);
  flyer.enemies = [{ kind: "cotton-drifter", x: 300, y: 210, range: 24 }];
  assert.deepEqual(validateLevel(flyer), []);
  const unsupported = structuredClone(CANDY_MARKET);
  unsupported.enemies = [{ kind: "taffy-puller", x: 12, y: 248, range: 8 }];
  assert.ok(
    validateLevel(unsupported).includes(
      "Enemy patrol must be supported and within the route.",
    ),
  );
});
