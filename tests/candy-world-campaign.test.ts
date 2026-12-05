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

test("Candy World keeps five stable slots with all five routes published", () => {
  const candy = WORLDS.find((world) => world.id === "candy-world");
  assert.ok(candy);
  assert.deepEqual(candy.routes, routeIds);
  assert.deepEqual(candy.titles, titles);
  assert.deepEqual(
    LEVELS.filter((level) =>
      (candy.routes as readonly string[]).includes(level.id),
    ).map(({ id }) => id),
    [
      "candy-market",
      "cookie-ovens",
      "syrup-canals",
      "spun-sugar-tower",
      "the-moldmaster",
    ],
  );
  assert.equal(getNextLevel("the-broodmind")?.id, "nightbell-grand-lobby");
  for (const id of routeIds) assert.equal(worldForRoute(id)?.id, "candy-world");
});

test("Candy Market, Cookie Ovens, and Syrup Canals follow The Tidekeeper", () => {
  assert.equal(getNextLevel("the-tidekeeper")?.id, "candy-market");
  assert.equal(getUnlockPrerequisite("candy-market")?.id, "the-tidekeeper");
  assert.equal(getNextLevel("candy-market")?.id, "cookie-ovens");
  assert.equal(getUnlockPrerequisite("cookie-ovens")?.id, "candy-market");
  assert.equal(getNextLevel("cookie-ovens")?.id, "syrup-canals");
  assert.equal(getUnlockPrerequisite("syrup-canals")?.id, "cookie-ovens");
  assert.equal(getNextLevel("syrup-canals")?.id, "spun-sugar-tower");
  assert.equal(getUnlockPrerequisite("spun-sugar-tower")?.id, "syrup-canals");
  assert.equal(getNextLevel("spun-sugar-tower")?.id, "the-moldmaster");
  assert.equal(getUnlockPrerequisite("the-moldmaster")?.id, "spun-sugar-tower");
  assert.equal(isLevelUnlocked("candy-market", []), false);
  assert.equal(isLevelUnlocked("candy-market", ["the-tidekeeper"]), true);
  assert.equal(isLevelUnlocked("candy-market", ["storm-crown"]), false);
  assert.equal(isLevelUnlocked("cookie-ovens", ["the-tidekeeper"]), false);
  assert.equal(
    isLevelUnlocked("cookie-ovens", ["the-tidekeeper", "candy-market"]),
    true,
  );
  assert.equal(
    isLevelUnlocked("syrup-canals", ["the-tidekeeper", "candy-market"]),
    false,
  );
  assert.equal(
    isLevelUnlocked("syrup-canals", [
      "the-tidekeeper",
      "candy-market",
      "cookie-ovens",
    ]),
    true,
  );
  assert.equal(
    isLevelUnlocked("spun-sugar-tower", [
      "the-tidekeeper",
      "candy-market",
      "cookie-ovens",
      "syrup-canals",
    ]),
    true,
  );
  assert.equal(
    isLevelUnlocked("the-moldmaster", [
      "the-tidekeeper",
      "candy-market",
      "cookie-ovens",
      "syrup-canals",
    ]),
    false,
  );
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
  assert.match(
    app,
    /World 3 · Candy World · Syrup Canals opens Spun Sugar Tower/,
  );
  assert.match(
    app,
    /World 1 · Five routes\. Storm Crown guards the crossing to Glasswater\./,
  );
  assert.match(
    app,
    /2-1 Lantern Landing · World 2 · Clear each route to unlock the next\./,
  );
});
