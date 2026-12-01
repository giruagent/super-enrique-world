import assert from "node:assert/strict";
import { test } from "node:test";
import {
  colossusMotion,
  COLOSSUS_CYCLE,
  enemyBounds,
} from "../src/game/encounters.ts";

test("Colossus retains its combat hitbox height", () => {
  assert.equal(
    enemyBounds({ kind: "colossus", x: 1130, y: 230, range: 110 }, 0).h,
    46,
  );
});

test("Colossus motion remains continuous when a cycle reverses direction", () => {
  for (let cycle = 1; cycle < 12; cycle++) {
    const boundary = cycle * COLOSSUS_CYCLE;
    assert.ok(
      Math.abs(
        colossusMotion(boundary - 0.00001).position -
          colossusMotion(boundary).position,
      ) < 0.001,
    );
  }
});
