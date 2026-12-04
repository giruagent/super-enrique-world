import assert from "node:assert/strict";
import { test } from "node:test";
import { EMBER_ENEMY_KINDS, type Enemy } from "../src/game/encounters.ts";
import {
  drawBasaltDeck,
  drawBasaltFloat,
  drawBeltRun,
  drawEmberCaldera,
  drawEmberForge,
  drawEmberPit,
  drawGeyserVent,
  drawLavaField,
  drawShockwave,
} from "../src/game/ember-art.ts";
import {
  drawEmberEnemy,
  drawEmberwright,
  drawForgeSentinel,
  drawSlagGolem,
} from "../src/game/ember-enemy-art.ts";

class RecordingContext {
  paints = 0;
  fillStyle: unknown = "";
  strokeStyle: unknown = "";
  lineWidth = 1;
  lineCap = "butt";
  globalAlpha = 1;

  save() {}
  restore() {}
  translate() {}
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
  fill() {
    this.paints++;
  }
  stroke() {
    this.paints++;
  }
  fillRect() {
    this.paints++;
  }
  strokeRect() {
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

const lava = { x: 40, y: 200, w: 180, h: 60, rise: 40, period: 4 };
const belt = {
  x: 60,
  y: 232,
  w: 180,
  h: 16,
  direction: 1 as const,
  speed: 60,
};
const geyser = {
  x: 100,
  y: 200,
  w: 80,
  h: 60,
  period: 4,
  strength: 340,
};
const sceneryDraws: [string, (time: number) => Draw][] = [
  [
    "drawEmberCaldera",
    (time) => (ctx) =>
      drawEmberCaldera(ctx, 120, 480, 270, "cinder-slope", time),
  ],
  [
    "drawEmberForge",
    (time) => (ctx) => drawEmberForge(ctx, 120, 480, 270, time),
  ],
  [
    "drawBasaltDeck",
    () => (ctx) =>
      drawBasaltDeck(
        ctx,
        { x: 20, y: 224, w: 180, h: 46, solid: true },
        "cinder-slope",
      ),
  ],
  ["drawEmberPit", () => (ctx) => drawEmberPit(ctx, 220, 70, "cinder-slope")],
  [
    "drawBasaltFloat",
    () => (ctx) =>
      drawBasaltFloat(ctx, { x: 80, y: 160, w: 100, h: 12 }, "slagworks"),
  ],
  ["drawLavaField", (time) => (ctx) => drawLavaField(ctx, lava, time)],
  ["drawBeltRun", (time) => (ctx) => drawBeltRun(ctx, belt, time)],
  [
    "drawGeyserVent",
    (time) => (ctx) => drawGeyserVent(ctx, geyser, time, false),
  ],
  [
    "drawShockwave",
    () => (ctx) =>
      drawShockwave(ctx, { x: 200, y: 238, w: 72, h: 10, direction: -1 }),
  ],
];

for (const [name, makeDraw] of sceneryDraws) {
  for (const time of [0, 1.7]) {
    test(`${name} paints at time ${time}`, () => {
      assertPaints(`${name} at ${time}`, makeDraw(time));
    });
  }
}

for (const [phase, time] of [
  ["low", 0],
  ["high", 2],
] as const) {
  test(`drawLavaField paints its ${phase} phase`, () => {
    assertPaints(`${phase} lava`, (ctx) => drawLavaField(ctx, lava, time));
  });
}

test("drawGeyserVent keeps its eruption rings in reduced motion", () => {
  assertPaints("reduced-motion geyser", (ctx) =>
    drawGeyserVent(ctx, geyser, 1.7, true),
  );
});

for (const kind of EMBER_ENEMY_KINDS) {
  for (const time of [0, 1.7]) {
    test(`drawEmberEnemy paints ${kind} at time ${time}`, () => {
      const enemy: Enemy = { kind, x: 200, y: 248, range: 30 };
      assertPaints(`${kind} at ${time}`, (ctx) =>
        drawEmberEnemy(ctx, enemy, time, false),
      );
    });
  }
}

const guardians = [
  { kind: "forge-sentinel", draw: drawForgeSentinel },
  { kind: "slag-golem", draw: drawSlagGolem },
  { kind: "emberwright", draw: drawEmberwright },
] as const;

for (const guardian of guardians) {
  for (const time of [0, 1.7]) {
    test(`${guardian.kind} paints at time ${time}`, () => {
      const enemy: Enemy = { kind: guardian.kind, x: 400, y: 248, range: 8 };
      assertPaints(`${guardian.kind} at ${time}`, (ctx) =>
        guardian.draw(ctx, enemy, time, 0, false, Number.POSITIVE_INFINITY),
      );
    });
  }
}
