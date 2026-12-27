import assert from "node:assert/strict";
import { test } from "node:test";
import {
  drawCircusBackdrop,
  drawCircusBelt,
  drawCircusDeck,
  drawCircusEnemy,
  drawCircusWave,
} from "../src/game/circus-art.ts";
import { CIRCUS_ENEMY_KINDS, type Enemy } from "../src/game/encounters.ts";
import { LEVELS } from "../src/game/levels/index.ts";
import { drawEnemy } from "../src/game/workshop-art.ts";

function recordingContext() {
  const calls: string[] = [];
  const trace: string[] = [];
  const context = new Proxy(
    { fillStyle: "", strokeStyle: "", lineWidth: 1 },
    {
      get(object, key) {
        if (key in object) return object[key as keyof typeof object];
        if (typeof key === "string")
          return (...args: unknown[]) => {
            calls.push(key);
            trace.push(`${key}(${args.join(",")})`);
          };
        return undefined;
      },
      set(object, key, value) {
        trace.push(`${String(key)}=${String(value)}`);
        Reflect.set(object, key, value);
        return true;
      },
    },
  ) as unknown as CanvasRenderingContext2D;
  return { context, calls, trace };
}

test("circus routes paint original scenery, deck edges, and roller pennants", () => {
  const { context, calls } = recordingContext();
  const route = LEVELS.at(-1)!;
  drawCircusBackdrop(context, 36, 480, 270, 1.2, false);
  drawCircusDeck(context, route.platforms[0]!);
  drawCircusBelt(context, route.belts![0]!);
  drawCircusWave(context, { x: 100, y: 220, w: 44, h: 9, direction: 1 });
  assert.ok(calls.includes("arc"));
  assert.ok(calls.includes("lineTo"));
  assert.ok(calls.includes("fillRect"));
});

test("each circus roster kind paints its own procedural silhouette", () => {
  const { context, calls } = recordingContext();
  const kinds = [
    ...CIRCUS_ENEMY_KINDS,
    "brass-ring-marshal",
    "lanternwheel-keeper",
  ] as const;
  for (const kind of kinds) {
    const enemy: Enemy = { kind, x: 180, y: 220, range: 12 };
    drawCircusEnemy(context, enemy, { x: 165, y: 180, w: 36, h: 40 }, 1.4, 2);
  }
  assert.ok(calls.filter((call) => call === "beginPath").length >= 20);
  assert.ok(calls.includes("stroke"));
});

test("the shared Field guide renderer gives every circus kind a distinct drawing trace", () => {
  const kinds = [
    ...CIRCUS_ENEMY_KINDS,
    "brass-ring-marshal",
    "lanternwheel-keeper",
  ] as const;
  const traces = kinds.map((kind) => {
    const { context, trace } = recordingContext();
    const enemy: Enemy = { kind, x: 180, y: 220, range: 12 };
    drawEnemy(context, enemy, 1.4, 2, true);
    return trace.join("|");
  });

  assert.equal(
    new Set(traces).size,
    kinds.length,
    "each guide preview must have its own art trace",
  );
});
