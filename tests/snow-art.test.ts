import assert from "node:assert/strict";
import { test } from "node:test";
import {
  SNOW_ENEMY_KINDS,
  bossPhase,
  snowEnemyPhase,
  type Enemy,
} from "../src/game/encounters.ts";
import {
  drawFrostfallRange,
  drawGustChannel,
  drawIcePatch,
  drawPowderZone,
  drawRimeSheet,
  drawRimewardenArena,
  drawSnowDeck,
  drawSnowFloat,
  drawSnowPit,
} from "../src/game/snow-art.ts";
import {
  drawGlacierGolem,
  drawRimewarden,
  drawSnowEnemy,
  drawSnowSentinel,
} from "../src/game/snow-enemy-art.ts";

class RecordingContext {
  paints = 0;
  fillStyle: unknown = "";
  strokeStyle: unknown = "";
  lineWidth = 1;
  lineCap = "butt";
  globalAlpha = 1;
  shadowBlur = 0;
  shadowColor = "transparent";
  scales: [number, number][] = [];

  save() {}
  restore() {}
  translate() {}
  scale(x: number, y: number) {
    this.scales.push([x, y]);
  }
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
  fill() {
    this.paints++;
  }
  stroke() {
    this.paints++;
  }
  fillRect() {
    this.paints++;
  }
  createLinearGradient() {
    return { addColorStop() {} };
  }
}

type Draw = (ctx: CanvasRenderingContext2D) => void;

function assertPaints(name: string, draw: Draw) {
  const ctx = new RecordingContext();
  assert.doesNotThrow(
    () => draw(ctx as unknown as CanvasRenderingContext2D),
    name,
  );
  assert.ok(ctx.paints > 0, `${name} issued at least one fill or stroke`);
}

const zone = { x: 40, y: 100, w: 160, h: 18 };
const gust = { ...zone, direction: 1 as const, strength: 90, period: 3 };
const sceneryDraws: [string, (time: number) => Draw][] = [
  [
    "drawFrostfallRange",
    (time) => (ctx) =>
      drawFrostfallRange(ctx, 120, 480, 270, "powder-pass", time),
  ],
  [
    "drawRimewardenArena",
    (time) => (ctx) => drawRimewardenArena(ctx, 120, 480, 270, time),
  ],
  [
    "drawSnowDeck",
    () => (ctx) =>
      drawSnowDeck(
        ctx,
        { x: 20, y: 220, w: 180, h: 50, solid: true },
        "powder-pass",
      ),
  ],
  ["drawSnowPit", () => (ctx) => drawSnowPit(ctx, 220, 70, "icicle-hollow")],
  [
    "drawSnowFloat",
    () => (ctx) =>
      drawSnowFloat(ctx, { x: 80, y: 160, w: 100, h: 12 }, "glacier-vault"),
  ],
  ["drawIcePatch", (time) => (ctx) => drawIcePatch(ctx, zone, time)],
  ["drawPowderZone", () => (ctx) => drawPowderZone(ctx, zone)],
  [
    "drawGustChannel",
    (time) => (ctx) => drawGustChannel(ctx, gust, time, false),
  ],
  [
    "drawRimeSheet",
    () => (ctx) =>
      drawRimeSheet(ctx, { x: 200, y: 240, w: 60, h: 8, direction: -1 }),
  ],
];

for (const [name, makeDraw] of sceneryDraws) {
  for (const time of [0, 1.7]) {
    test(`${name} paints at time ${time}`, () => {
      assertPaints(`${name} at ${time}`, makeDraw(time));
    });
  }
}

test("drawGustChannel keeps its vane in reduced motion", () => {
  assertPaints("reduced-motion gust", (ctx) =>
    drawGustChannel(ctx, gust, 1.7, true),
  );
});

for (const kind of SNOW_ENEMY_KINDS) {
  for (const time of [0, 1.7]) {
    test(`drawSnowEnemy paints ${kind} at time ${time}`, () => {
      const enemy: Enemy = { kind, x: 200, y: 248, range: 30 };
      assertPaints(`${kind} at ${time}`, (ctx) =>
        drawSnowEnemy(ctx, enemy, time, false),
      );
    });
  }
}

test("Frost Hare has distinct bound and homeward-facing retreat poses", () => {
  const hare: Enemy = { kind: "frost-hare", x: 200, y: 248, range: 30 };
  assert.equal(snowEnemyPhase(hare, 1.2), "bound");
  assert.equal(snowEnemyPhase(hare, 2.4), "retreat");

  const bound = new RecordingContext();
  const retreat = new RecordingContext();
  drawSnowEnemy(bound as unknown as CanvasRenderingContext2D, hare, 1.2, false);
  drawSnowEnemy(
    retreat as unknown as CanvasRenderingContext2D,
    hare,
    2.4,
    false,
  );

  assert.deepEqual(bound.scales, []);
  assert.deepEqual(retreat.scales, [[-1, 1]]);
  assert.ok(bound.paints > 0);
  assert.ok(retreat.paints > 0);
});

const guardians = [
  {
    kind: "frost-sentinel",
    openTime: 2.5,
    draw: drawSnowSentinel,
  },
  {
    kind: "glacier-golem",
    openTime: 3.2,
    draw: drawGlacierGolem,
  },
  {
    kind: "rimewarden",
    openTime: 3.2,
    draw: drawRimewarden,
  },
] as const;

for (const guardian of guardians) {
  const phases = [
    ["warning", 0],
    ["charge", 1.7],
    ["open", guardian.openTime],
  ] as const;
  for (const [phase, time] of phases) {
    test(`${guardian.kind} paints its ${phase} phase`, () => {
      const enemy: Enemy = { kind: guardian.kind, x: 400, y: 248, range: 8 };
      assert.equal(bossPhase(enemy, time, 0), phase);
      assertPaints(`${guardian.kind} ${phase}`, (ctx) =>
        guardian.draw(ctx, enemy, time, 0, false, Number.POSITIVE_INFINITY),
      );
    });
  }
}
