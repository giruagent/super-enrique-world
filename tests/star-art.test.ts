import assert from "node:assert/strict";
import { test } from "node:test";
import {
  STAR_ENEMY_KINDS,
  bossPhase,
  starEnemyPhase,
  starStompGuarded,
  type Enemy,
} from "../src/game/encounters.ts";
import { DEBRIS_SIZE, debrisY } from "../src/game/model.ts";
import {
  STAR_PALETTES,
  drawDebrisField,
  drawGravityZone,
  drawGravityTrail,
  drawLaserGate,
  drawStarDeck,
  drawStarfall,
  drawStarFloat,
  drawStarPit,
  type StarRoute,
} from "../src/game/star-art.ts";
import {
  drawBroodmind,
  drawHiveGuardian,
  drawSentinelDrone,
  drawStarEnemy,
} from "../src/game/star-enemy-art.ts";

type Call = [string, ...number[]];

class RecordingContext {
  calls: Call[] = [];
  fillRects: [number, number, number, number][] = [];
  translations: [number, number][] = [];
  fillStyle: unknown = "";
  strokeStyle: unknown = "";
  lineWidth = 1;
  lineCap = "butt";
  globalAlpha = 1;

  save() {}
  restore() {}
  translate(x: number, y: number) {
    this.translations.push([x, y]);
  }
  scale() {}
  rotate() {}
  beginPath() {}
  closePath() {}
  moveTo() {}
  lineTo() {}
  quadraticCurveTo() {}
  bezierCurveTo() {}
  ellipse() {}
  arc() {}
  rect() {}
  clip() {}
  setLineDash() {}
  fill() {
    this.calls.push(["fill"]);
  }
  stroke() {
    this.calls.push(["stroke"]);
  }
  fillRect(x: number, y: number, w: number, h: number) {
    this.calls.push(["fillRect", x, y, w, h]);
    this.fillRects.push([x, y, w, h]);
  }
  strokeRect(x: number, y: number, w: number, h: number) {
    this.calls.push(["strokeRect", x, y, w, h]);
  }
  createLinearGradient() {
    return { addColorStop() {} };
  }
}

type Draw = (ctx: CanvasRenderingContext2D) => void;

function record(draw: Draw) {
  const ctx = new RecordingContext();
  assert.doesNotThrow(() => draw(ctx as unknown as CanvasRenderingContext2D));
  assert.ok(ctx.calls.length > 0, "drawing issued at least one fill or stroke");
  return ctx;
}

const routes = Object.keys(STAR_PALETTES) as StarRoute[];
const gravity = { x: 30, y: 70, w: 140, h: 150, scale: 0.45 };
const laser = { x: 190, y: 70, w: 12, h: 160, period: 4 };
const debris = { x: 250, y: 30, w: 90, h: 200, period: 4 };

for (const route of routes) {
  test(`${route} has a complete palette and a full-height backdrop`, () => {
    const palette = STAR_PALETTES[route];
    for (const key of [
      "skyTop",
      "skyMiddle",
      "skyBottom",
      "star",
      "aurora",
      "deck",
      "deckTop",
      "seam",
      "pit",
      "hazard",
    ] as const)
      assert.match(palette[key], /^#[0-9a-f]{6}$/i, `${route}.${key}`);

    const ctx = record((context) =>
      drawStarfall(context, 320, 480, 1040, route, 1.1),
    );
    assert.ok(
      ctx.fillRects.some(
        ([x, y, w, h]) => x === 0 && y === 0 && w === 480 && h === 1040,
      ),
      `${route} covers the entire portrait viewport`,
    );
  });

  for (const time of [0, 1.1, 2.7]) {
    test(`${route} scenery draws without throwing at ${time}`, () => {
      record((ctx) => drawStarfall(ctx, 120, 480, 270, route, time));
      record((ctx) =>
        drawStarDeck(ctx, { x: 20, y: 224, w: 180, h: 46, solid: true }, route),
      );
      record((ctx) => drawStarFloat(ctx, { x: 70, y: 160, w: 100, h: 12 }));
      record((ctx) => drawStarPit(ctx, 220, 70, route));
      record((ctx) => drawGravityZone(ctx, gravity, time, false));
      record((ctx) => drawGravityZone(ctx, gravity, time, true));
      record((ctx) => drawLaserGate(ctx, laser, time));
      record((ctx) => drawDebrisField(ctx, debris, time));
    });
  }
}

const phaseTimes: Record<(typeof STAR_ENEMY_KINDS)[number], number[]> = {
  "void-mite": [0, 2],
  "prism-ray": [0, 1.8, 2.5],
  "tentacle-grub": [0, 2, 3.1],
  "gravity-jelly": [0, 2.2],
  "alien-stalker": [0, 2, 3.5, 4.3],
};

for (const kind of STAR_ENEMY_KINDS) {
  test(`${kind} draws every phase and exposes guarded posture`, () => {
    const enemy: Enemy = { kind, x: 400, y: 248, range: 40 };
    for (const time of phaseTimes[kind]) {
      record((ctx) =>
        drawStarEnemy(ctx, enemy, time, starStompGuarded(enemy, time)),
      );
      assert.ok(starEnemyPhase(enemy, time).length > 0);
    }
    const open = record((ctx) => drawStarEnemy(ctx, enemy, 0, false));
    const guarded = record((ctx) => drawStarEnemy(ctx, enemy, 0, true));
    assert.notDeepEqual(guarded.calls, open.calls);
  });
}

const guardians = [
  { kind: "sentinel-drone", draw: drawSentinelDrone },
  { kind: "hive-guardian", draw: drawHiveGuardian },
  { kind: "broodmind", draw: drawBroodmind },
] as const;

for (const guardian of guardians) {
  test(`${guardian.kind} draws open and guarded windows differently`, () => {
    const enemy: Enemy = { kind: guardian.kind, x: 600, y: 248, range: 8 };
    for (const time of [0, 1.5, 3.2, 6])
      record((ctx) =>
        guardian.draw(ctx, enemy, time, 0, false, Number.POSITIVE_INFINITY),
      );
    assert.equal(bossPhase(enemy, 1.5, 0), "charge");
    assert.equal(bossPhase(enemy, 3.2, 0), "open");
    const guarded = record((ctx) =>
      guardian.draw(ctx, enemy, 1.5, 0, false, Number.POSITIVE_INFINITY),
    );
    const open = record((ctx) =>
      guardian.draw(ctx, enemy, 3.2, 0, false, Number.POSITIVE_INFINITY),
    );
    assert.notDeepEqual(open.calls, guarded.calls);
  });
}

test("gravity trail only appears for airborne players inside low gravity", () => {
  const player = { x: 100, y: 120, grounded: false };
  const zone = { x: 90, y: 100, w: 80, h: 80, scale: 0.5 };
  const active = record((ctx) =>
    drawGravityTrail(ctx, player, [zone], 0.7, false, false),
  );
  assert.ok(active.fillRects.length > 0);

  const outside = new RecordingContext();
  drawGravityTrail(
    outside as unknown as CanvasRenderingContext2D,
    player,
    [{ ...zone, x: 300 }],
    0.7,
    false,
    false,
  );
  assert.equal(outside.fillRects.length, 0);

  const grounded = new RecordingContext();
  drawGravityTrail(
    grounded as unknown as CanvasRenderingContext2D,
    { ...player, grounded: true },
    [zone],
    0.7,
    false,
    false,
  );
  assert.equal(grounded.fillRects.length, 0);
});

test("reduced motion keeps the low-gravity trail static", () => {
  const player = { x: 100, y: 120, grounded: false };
  const zone = { x: 90, y: 100, w: 80, h: 80, scale: 0.5 };
  const still = record((ctx) =>
    drawGravityTrail(ctx, player, [zone], 0, true, false),
  );
  const laterStill = record((ctx) =>
    drawGravityTrail(ctx, player, [zone], 1.7, true, false),
  );
  assert.deepEqual(laterStill.fillRects, still.fillRects);

  const moving = record((ctx) =>
    drawGravityTrail(ctx, player, [zone], 0, false, false),
  );
  const laterMoving = record((ctx) =>
    drawGravityTrail(ctx, player, [zone], 1.7, false, false),
  );
  assert.notDeepEqual(laterMoving.fillRects, moving.fillRects);
});

test("drawDebrisField places the rock and trail at debrisY", () => {
  const time = 1.1;
  const expectedY = debrisY(debris, time);
  const expectedX = debris.x + (debris.w - DEBRIS_SIZE) / 2;
  const ctx = record((context) => drawDebrisField(context, debris, time));
  assert.ok(
    ctx.translations.some(([x, y]) => x === expectedX && y === expectedY),
    `rock translation uses ${expectedX}, ${expectedY}`,
  );
  assert.ok(
    ctx.fillRects.some(
      ([x, y, w, h]) =>
        x === expectedX + DEBRIS_SIZE / 2 - 2 &&
        y === expectedY - 7 &&
        w === 4 &&
        h === 6,
    ),
    "the first hot trail segment follows the same rock position",
  );
});
