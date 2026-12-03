import assert from "node:assert/strict";
import { test } from "node:test";
import {
  candyEnemyMotion,
  candyEnemyPhase,
  enemyBounds,
  enemyContact,
  type Enemy,
} from "../src/game/encounters.ts";
import { drawCandyEnemy } from "../src/game/candy-enemy-art.ts";
import { CANDY_MARKET } from "../src/game/levels/candy-market.ts";
import { validateLevel } from "../src/game/model.ts";

const roller: Enemy = { kind: "licorice-roller", x: 120, y: 200, range: 30 };
const hopper: Enemy = { kind: "sugar-hopper", x: 120, y: 200, range: 30 };

test("licorice roller winds up, rolls in bounds, and holds still before and after", () => {
  assert.equal(candyEnemyPhase(roller, 0.3), "windup");
  assert.equal(candyEnemyMotion(roller, 0.3).offset, -30);
  assert.equal(candyEnemyPhase(roller, 1.4), "roll");
  assert.ok(
    enemyBounds(roller, 1.4).x >= 80 && enemyBounds(roller, 1.4).x <= 140,
  );
  assert.equal(candyEnemyPhase(roller, 2.5), "rest");
  assert.equal(candyEnemyMotion(roller, 2.5).offset, 30);
  assert.equal(candyEnemyMotion(roller, 3.0).offset, 30);
  assert.equal(enemyBounds(roller, 1).y + enemyBounds(roller, 1).h, roller.y);
  for (let leg = 1; leg <= 4; leg++) {
    const boundary = leg * 3.2;
    const before = candyEnemyMotion(roller, boundary - 0.001).offset;
    const after = candyEnemyMotion(roller, boundary).offset;
    assert.ok(
      Math.abs(after - before) < 0.1,
      `roller teleported at ${boundary}: ${before} -> ${after}`,
    );
    assert.ok(Math.abs(after - (leg % 2 ? 30 : -30)) < 0.001);
    assert.equal(candyEnemyPhase(roller, boundary + 0.3), "windup");
  }
});

test("sugar hopper compresses, double-hops, recovers safely, and stays in its range", () => {
  assert.equal(candyEnemyPhase(hopper, 0.2), "compress");
  assert.equal(candyEnemyMotion(hopper, 0.2).lift, 0);
  assert.equal(candyEnemyPhase(hopper, 0.8), "double-hop");
  assert.ok(candyEnemyMotion(hopper, 0.8).lift > 0);
  assert.ok(candyEnemyMotion(hopper, 1.4).lift > 0);
  assert.equal(candyEnemyPhase(hopper, 1.8), "recover");
  assert.equal(candyEnemyMotion(hopper, 1.8).lift, 0);
  for (let frame = 0; frame < 1000; frame++) {
    const bounds = enemyBounds(hopper, frame / 60);
    assert.ok(bounds.x >= hopper.x - hopper.range - bounds.w / 2);
    assert.ok(bounds.x <= hopper.x + hopper.range - bounds.w / 2);
    assert.ok(bounds.y + bounds.h <= hopper.y);
  }
  for (const enemy of [roller, hopper]) {
    const bounds = enemyBounds(enemy, 0.8);
    const drawnY: number[] = [];
    const ctx = {
      save() {},
      restore() {},
      translate() {},
      scale() {},
      beginPath() {},
      fill() {},
      stroke() {},
      closePath() {},
      ellipse(_x: number, y: number, _rx: number, ry: number) {
        drawnY.push(y - ry, y + ry);
      },
      quadraticCurveTo(_x: number, y: number) {
        drawnY.push(y);
      },
      moveTo(_x: number, y: number) {
        drawnY.push(y);
      },
      lineTo(_x: number, y: number) {
        drawnY.push(y);
      },
      fillRect(_x: number, y: number, _w: number, h: number) {
        drawnY.push(y, y + h);
      },
    } as unknown as CanvasRenderingContext2D;
    drawCandyEnemy(ctx, enemy, 0.8, true);
    assert.ok(
      Math.min(...drawnY) >= -0.01 && Math.max(...drawnY) <= bounds.h + 0.01,
      `${enemy.kind} art exceeds collision body: ${Math.min(...drawnY)}..${Math.max(...drawnY)} vs 0..${bounds.h}`,
    );
  }
});

test("new candy bodies keep ordinary side-hit and descending-stomp semantics", () => {
  const old = {
    x: 100,
    y: 160,
    vx: 0,
    vy: 0,
    grounded: false,
    coyote: 0,
    jumpBuffer: 0,
    jumpHeld: false,
  };
  const body = enemyBounds(roller, 0);
  const descending = { ...old, x: body.x + 3, y: body.y - 22, vy: 100 };
  assert.equal(enemyContact(old, descending, roller, 0, 0.01), "stomp");
  const side = { ...old, x: body.x - 12, y: body.y, vy: 0 };
  assert.equal(enemyContact(side, side, roller, 0, 0), "hit");
});

test("candy enemy contract IDs validate only when supported across their patrol", () => {
  assert.deepEqual(validateLevel(CANDY_MARKET), []);
  const invalid = {
    ...CANDY_MARKET,
    enemies: [{ ...roller, x: 10, range: 50 }],
  };
  assert.ok(
    validateLevel(invalid).includes(
      "Enemy patrol must be supported and within the route.",
    ),
  );
});

test("roller remains continuous at later floating-point cycle boundaries", () => {
  for (const boundary of [16, 28.8, 32, 320]) {
    const before = candyEnemyMotion(roller, boundary - 1 / 600).offset;
    const at = candyEnemyMotion(roller, boundary).offset;
    const after = candyEnemyMotion(roller, boundary + 1 / 60).offset;
    assert.ok(Math.abs(at - before) < 0.1, `${boundary}: ${before} -> ${at}`);
    assert.ok(Math.abs(after - at) < 0.1, `${boundary}: ${at} -> ${after}`);
  }
});
