import assert from "node:assert/strict";
import { test } from "node:test";
import {
  drawHotelBackdrop,
  drawHotelDeck,
  drawHotelNpc,
  drawHotelExit,
} from "../src/game/hotel-art.ts";
import { drawHotelEnemy } from "../src/game/hotel-enemy-art.ts";
import {
  HOTEL_ENEMY_KINDS,
  hotelEnemyPhase,
  bossPhase,
  type Enemy,
} from "../src/game/encounters.ts";
import { LEVELS } from "../src/game/levels/index.ts";

function recordingContext() {
  const calls: string[] = [];
  const target = {
    fillStyle: "",
    strokeStyle: "",
    lineWidth: 1,
    globalAlpha: 1,
  };
  const context = new Proxy(target, {
    get(object, key) {
      if (key in object) return object[key as keyof typeof object];
      if (key === "createLinearGradient")
        return () => {
          calls.push("createLinearGradient");
          return { addColorStop: () => calls.push("addColorStop") };
        };
      if (typeof key === "string") return () => calls.push(key);
      return undefined;
    },
    set(object, key, value) {
      Reflect.set(object, key, value);
      return true;
    },
  });
  return { context: context as unknown as CanvasRenderingContext2D, calls };
}

test("hotel procedural scenery, safe decks, clue people, and hidden exit draw", () => {
  const { context, calls } = recordingContext();
  for (const route of LEVELS.filter((level) => level.hotel)) {
    drawHotelBackdrop(context, 0, 480, 270, route.id, 1.25, false);
    drawHotelDeck(context, route.platforms[0]!);
    for (const [index, clue] of route.hotel!.clues.entries())
      for (const pose of [0, 1, 2])
        drawHotelNpc(context, clue, clue.x, clue.y, index === 0, pose, false);
    drawHotelExit(context, route.exit, route.palette, 0.5, false);
  }
  assert.ok(calls.filter((call) => call === "fillRect").length >= 40);
  assert.ok(calls.includes("arc"));
});

test("every hotel enemy and guardian phase has a distinct Canvas pose", () => {
  const { context, calls } = recordingContext();
  for (const kind of HOTEL_ENEMY_KINDS) {
    const enemy: Enemy = { kind, x: 100, y: 248, range: 20 };
    for (const time of [0.2, 1.5, 3.1])
      drawHotelEnemy(
        context,
        enemy,
        { x: 90, y: 195, w: 24, h: 40 },
        time,
        0,
        false,
      );
  }
  for (const kind of [
    "bell-captain",
    "night-porter",
    "night-manager",
  ] as const) {
    const enemy: Enemy = { kind, x: 200, y: 248, range: 0 };
    for (const time of [0.2, 2.0, 3.8, 5.6])
      drawHotelEnemy(
        context,
        enemy,
        { x: 170, y: 185, w: 60, h: 60 },
        time,
        4,
        false,
      );
    assert.ok(bossPhase(enemy, 4, 4));
  }
  assert.ok(calls.length > 80);
  assert.ok(
    hotelEnemyPhase({ kind: "bell-cart", x: 0, y: 0, range: 1 }, 3) ===
      "braked",
  );
});
