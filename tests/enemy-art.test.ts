import assert from "node:assert/strict";
import { test } from "node:test";
import {
  ENEMY_KINDS,
  bossName,
  enemyBounds,
  type Enemy,
} from "../src/game/encounters.ts";
import { drawEnemy } from "../src/game/workshop-art.ts";

type Matrix = [number, number, number, number, number, number];

class RecordingContext {
  private matrix: Matrix = [1, 0, 0, 1, 0, 0];
  private stack: Matrix[] = [];
  calls = 0;
  minX = Infinity;
  maxX = -Infinity;
  minY = Infinity;
  maxY = -Infinity;
  fillStyle = "";
  strokeStyle = "";
  lineWidth = 1;
  globalAlpha = 1;

  save() {
    this.stack.push([...this.matrix] as Matrix);
  }
  restore() {
    const previous = this.stack.pop();
    if (previous) this.matrix = previous;
  }
  translate(x: number, y: number) {
    this.matrix[4] += this.matrix[0] * x + this.matrix[2] * y;
    this.matrix[5] += this.matrix[1] * x + this.matrix[3] * y;
  }
  rotate(angle: number) {
    const cos = Math.cos(angle);
    const sin = Math.sin(angle);
    const [a, b, c, d, e, f] = this.matrix as Matrix;
    this.matrix = [
      a * cos + c * sin,
      b * cos + d * sin,
      -a * sin + c * cos,
      -b * sin + d * cos,
      e,
      f,
    ];
  }
  scale(x: number, y: number) {
    this.matrix[0] *= x;
    this.matrix[2] *= x;
    this.matrix[1] *= y;
    this.matrix[3] *= y;
  }
  beginPath() {}
  closePath() {}
  fill() {
    this.calls++;
  }
  stroke() {
    this.calls++;
  }
  private point(x: number, y: number) {
    this.calls++;
    const px = this.matrix[0] * x + this.matrix[2] * y + this.matrix[4];
    const py = this.matrix[1] * x + this.matrix[3] * y + this.matrix[5];
    this.minX = Math.min(this.minX, px);
    this.maxX = Math.max(this.maxX, px);
    this.minY = Math.min(this.minY, py);
    this.maxY = Math.max(this.maxY, py);
  }
  moveTo(x: number, y: number) {
    this.point(x, y);
  }
  lineTo(x: number, y: number) {
    this.point(x, y);
  }
  quadraticCurveTo(x: number, y: number, toX: number, toY: number) {
    this.point(x, y);
    this.point(toX, toY);
  }
  ellipse(x: number, y: number, rx: number, ry: number, rotation: number) {
    const cos = Math.cos(rotation);
    const sin = Math.sin(rotation);
    const halfW = Math.hypot(rx * cos, ry * sin);
    const halfH = Math.hypot(rx * sin, ry * cos);
    this.point(x - halfW, y - halfH);
    this.point(x + halfW, y + halfH);
  }
  arc(x: number, y: number, radius: number) {
    this.point(x - radius, y - radius);
    this.point(x + radius, y + radius);
  }
  fillRect(x: number, y: number, w: number, h: number) {
    this.point(x, y);
    this.point(x + w, y + h);
  }
  bezierCurveTo(
    c1x: number,
    c1y: number,
    c2x: number,
    c2y: number,
    x: number,
    y: number,
  ) {
    this.point(c1x, c1y);
    this.point(c2x, c2y);
    this.point(x, y);
  }
}

const kinds = ENEMY_KINDS.filter(
  (kind) => !bossName({ kind, x: 0, y: 0, range: 1 }),
);

// Decorative claws, spines, wings, and fins may overhang by up to 4px; the
// torso must still coincide with the collision body.
const decorativeOverhang = new Set([
  "moth",
  "sand-crab",
  "gull-diver",
  "urchin-warden",
  "jelly-drifter",
  "shell-spinner",
  "beetle-charger",
  "vine-lash",
  "spore-moth",
  "thorn-pod",
]);

for (const kind of kinds) {
  test(`${kind} art stays inside its collision body`, () => {
    const enemy: Enemy = { kind, x: 100, y: 200, range: 20 };
    const allowed = decorativeOverhang.has(kind) ? 4 : 1;
    for (const time of [0, 0.5, 0.8, 1.4, 2.5, 4.2]) {
      const bounds = enemyBounds(enemy, time);
      const ctx = new RecordingContext();
      drawEnemy(
        ctx as unknown as CanvasRenderingContext2D,
        enemy,
        time,
        0,
        false,
      );
      assert.ok(ctx.calls > 8, `${kind} drew a complete silhouette at ${time}`);
      assert.ok(
        ctx.minX - bounds.x >= -allowed &&
          ctx.maxX - bounds.x <= bounds.w + allowed,
        `${kind} horizontal art at ${time}: ${ctx.minX - bounds.x}..${ctx.maxX - bounds.x} vs 0..${bounds.w}`,
      );
      assert.ok(
        ctx.minY - bounds.y >= -allowed &&
          ctx.maxY - bounds.y <= bounds.h + allowed,
        `${kind} vertical art at ${time}: ${ctx.minY - bounds.y}..${ctx.maxY - bounds.y} vs 0..${bounds.h}`,
      );
    }
  });
}

test("reduced motion keeps each ordinary enemy complete", () => {
  for (const kind of kinds) {
    const enemy: Enemy = { kind, x: 100, y: 200, range: 20 };
    const ctx = new RecordingContext();
    drawEnemy(ctx as unknown as CanvasRenderingContext2D, enemy, 0.8, 0, true);
    assert.ok(ctx.calls > 8, `${kind} still draws a full body`);
  }
});
