import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { test } from "node:test";
import { WORLDS, worldForRoute } from "../src/game/worlds.ts";
import {
  LEVELS,
  getNextLevel,
  getUnlockPrerequisite,
  isLevelUnlocked,
} from "../src/game/levels/index.ts";

const titles = [
  "Candy Market",
  "Cookie Ovens",
  "Syrup Canals",
  "Spun Sugar Tower",
  "The Moldmaster",
];
const routeIds = [
  "candy-market",
  "cookie-ovens",
  "syrup-canals",
  "spun-sugar-tower",
  "the-moldmaster",
];

test("Candy World has five stable slots and only Candy Market is published", () => {
  const candy = WORLDS.find((world) => world.id === "candy-world");
  assert.ok(candy);
  assert.deepEqual(candy.routes, routeIds);
  assert.deepEqual(candy.titles, titles);
  assert.equal(
    LEVELS.filter((level) =>
      (candy.routes as readonly string[]).includes(level.id),
    ).length,
    1,
  );
  assert.equal(LEVELS.at(-1)?.id, "candy-market");
  for (const id of routeIds) assert.equal(worldForRoute(id)?.id, "candy-world");
  for (const level of LEVELS)
    if ((candy.routes as readonly string[]).includes(level.id))
      assert.equal(level.id, "candy-market");
});

test("Candy Market follows The Tidekeeper in normal sequential progression", () => {
  assert.equal(getNextLevel("the-tidekeeper")?.id, "candy-market");
  assert.equal(getUnlockPrerequisite("candy-market")?.id, "the-tidekeeper");
  assert.equal(isLevelUnlocked("candy-market", []), false);
  assert.equal(isLevelUnlocked("candy-market", ["the-tidekeeper"]), true);
  assert.equal(isLevelUnlocked("candy-market", ["storm-crown"]), false);
});

test("normal app startup uses the shared campaign map without draft or alternate menu code", async () => {
  const main = await readFile(
    new URL("../src/main.ts", import.meta.url),
    "utf8",
  );
  const app = await readFile(
    new URL("../src/game/app.ts", import.meta.url),
    "utf8",
  );
  assert.doesNotMatch(main, /URLSearchParams|draft=candy|candy-world-menu/);
  assert.doesNotMatch(app, /isDraft|draftLevel|mountDraftMenu|Draft progress/);
  assert.match(app, /className = "map-node"/);
  assert.match(app, /button\.dataset\.mapStep = String\(mapStep\)/);
  assert.match(app, /World 3 · Candy World · Five routes/);
  assert.match(
    app,
    /World 1 · Five routes\. Storm Crown guards the crossing to Glasswater\./,
  );
  assert.match(
    app,
    /2-1 Lantern Landing · World 2 · Clear each route to unlock the next\./,
  );
});
