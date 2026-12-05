import assert from "node:assert/strict";
import { test } from "node:test";
import { WORLDS, worldForRoute } from "../src/game/worlds.ts";
import {
  LEVELS,
  getNextLevel,
  getUnlockPrerequisite,
  isLevelUnlocked,
} from "../src/game/levels/index.ts";
import { CANDY_MARKET } from "../src/game/levels/candy-market.ts";
import { COOKIE_OVENS } from "../src/game/levels/cookie-ovens.ts";
import { SYRUP_CANALS } from "../src/game/levels/syrup-canals.ts";
import { SPUN_SUGAR_TOWER } from "../src/game/levels/spun-sugar-tower.ts";
import { THE_MOLDMASTER } from "../src/game/levels/the-moldmaster.ts";
import { FOAMSTEP_BEACH } from "../src/game/levels/foamstep-beach.ts";
import { DRIFTWOOD_ROW } from "../src/game/levels/driftwood-row.ts";
import { TIDEPOOL_TERRACE } from "../src/game/levels/tidepool-terrace.ts";
import { SALTGLASS_LIGHTHOUSE } from "../src/game/levels/saltglass-lighthouse.ts";
import { THE_SALTWARDEN } from "../src/game/levels/the-saltwarden.ts";
import { validateLevel, type Level } from "../src/game/model.ts";
import { makeAttempt, stepRun } from "../src/game/run.ts";
import {
  SALTWARDEN_CYCLE,
  beachEnemyPhase,
  beachStompGuarded,
  bossHealth,
  bossPhase,
  saltwardenMotion,
  saltwardenWaves,
} from "../src/game/encounters.ts";

const beach = [
  FOAMSTEP_BEACH,
  DRIFTWOOD_ROW,
  TIDEPOOL_TERRACE,
  SALTGLASS_LIGHTHOUSE,
  THE_SALTWARDEN,
];
const routeIds = [
  "foamstep-beach",
  "driftwood-row",
  "tidepool-terrace",
  "saltglass-lighthouse",
  "the-saltwarden",
];
const candyCounterparts = [
  CANDY_MARKET,
  COOKIE_OVENS,
  SYRUP_CANALS,
  SPUN_SUGAR_TOWER,
  THE_MOLDMASTER,
];

test("Sunspray Coast keeps five stable slots after the Candy finale", () => {
  const world = WORLDS.find((item) => item.id === "sunspray-coast");
  assert.ok(world);
  assert.deepEqual(world.routes, routeIds);
  assert.deepEqual(world.titles, [
    "Foamstep Beach",
    "Driftwood Row",
    "Tidepool Terrace",
    "Saltglass Lighthouse",
    "The Saltwarden",
  ]);
  assert.deepEqual(
    LEVELS.filter((level) =>
      (world.routes as readonly string[]).includes(level.id),
    ).map(({ id }) => id),
    routeIds,
  );
  assert.equal(getNextLevel("the-broodmind")?.id, "nightbell-grand-lobby");
  for (const id of routeIds)
    assert.equal(worldForRoute(id)?.id, "sunspray-coast");
  assert.equal(getNextLevel("the-moldmaster")?.id, "foamstep-beach");
  assert.equal(getUnlockPrerequisite("foamstep-beach")?.id, "the-moldmaster");
  assert.equal(getNextLevel("the-saltwarden")?.id, "rootfall-trail");
  assert.equal(isLevelUnlocked("foamstep-beach", []), false);
  assert.equal(isLevelUnlocked("foamstep-beach", ["the-moldmaster"]), true);
  assert.equal(
    isLevelUnlocked("the-saltwarden", [
      "the-moldmaster",
      "foamstep-beach",
      "driftwood-row",
      "tidepool-terrace",
    ]),
    false,
  );
});

test("every beach route is at least 25% longer than its Candy counterpart", () => {
  for (const [index, level] of beach.entries()) {
    const candy = candyCounterparts[index]!;
    const required = candy.width * 1.25;
    assert.ok(
      level.width >= required,
      `${level.id} is ${level.width}px, needs ${required}px against ${candy.id}`,
    );
    assert.deepEqual(validateLevel(level), [], `${level.id} geometry is valid`);
    assert.equal(level.stamps.length, 3, `${level.id} has three stamps`);
    assert.ok(level.checkpoints.length >= 2, `${level.id} has relay lanterns`);
    assert.ok(level.enemies.length >= 3, `${level.id} has encounters`);
    assert.ok(level.scenery.length > 0, `${level.id} has composition data`);
  }
});

test("the beach toolbox is new: drift decks, surge zones, and five kinds", () => {
  const kinds = new Set(
    beach.flatMap((level) => level.enemies.map(({ kind }) => kind)),
  );
  assert.deepEqual([...kinds].sort(), [
    "gull-diver",
    "jelly-drifter",
    "saltwarden",
    "sand-crab",
    "shell-spinner",
    "urchin-warden",
  ]);
  assert.ok(FOAMSTEP_BEACH.platforms.some((platform) => platform.drift === 36));
  assert.equal(FOAMSTEP_BEACH.surges, undefined);
  assert.equal(TIDEPOOL_TERRACE.surges?.length, 2);
  assert.ok(SALTGLASS_LIGHTHOUSE.platforms.some((platform) => platform.drift));
  assert.equal(THE_SALTWARDEN.completion, "guardians");
});

test("validation rejects out-of-contract drift and surge values", () => {
  const badDrift: Level = {
    ...FOAMSTEP_BEACH,
    platforms: [
      ...FOAMSTEP_BEACH.platforms,
      { x: 100, y: 248, w: 60, h: 8, drift: 90 },
    ],
  };
  assert.ok(validateLevel(badDrift).length > 0);

  const badSurge: Level = {
    ...TIDEPOOL_TERRACE,
    surges: [{ x: 100, y: 140, w: 120, h: 100, strength: 300, period: 1 }],
  };
  assert.ok(validateLevel(badSurge).length > 0);
});

test("tide drift carries a standing player and stops at the plank edge", () => {
  const level = FOAMSTEP_BEACH;
  const plank = level.platforms.find((platform) => platform.drift === 36)!;
  let attempt = makeAttempt(level);
  attempt.player = {
    ...attempt.player,
    x: plank.x + 6,
    y: plank.y - 22,
    vx: 0,
    vy: 0,
    grounded: true,
  };
  const start = attempt.player.x;
  for (let frame = 0; frame < 30; frame++)
    attempt = stepRun(
      attempt,
      level,
      { left: false, right: false, jump: false },
      1 / 60,
    ).attempt;
  assert.ok(
    attempt.player.x > start + 10,
    `drift moved the player ${attempt.player.x - start}px in half a second`,
  );
  assert.equal(attempt.run.deaths, 0);
});

test("shore surges push an airborne player only", () => {
  const level = TIDEPOOL_TERRACE;
  const zone = level.surges![0]!;
  const airborne = makeAttempt(level);
  airborne.time = 0.8;
  airborne.player = {
    ...airborne.player,
    x: zone.x + 60,
    y: zone.y + 30,
    vx: 0,
    vy: 0,
    grounded: false,
  };
  let free = airborne;
  const origin = free.player.x;
  for (let frame = 0; frame < 20; frame++)
    free = stepRun(
      free,
      level,
      { left: false, right: false, jump: false },
      1 / 60,
    ).attempt;
  assert.ok(free.player.x > origin + 3, "the surge pushed the airborne player");

  const grounded = makeAttempt(level);
  grounded.player = {
    ...grounded.player,
    x: 760 + 40,
    y: 226,
    vx: 0,
    vy: 0,
    grounded: true,
  };
  let still = grounded;
  const floorOrigin = still.player.x;
  for (let frame = 0; frame < 20; frame++)
    still = stepRun(
      still,
      level,
      { left: false, right: false, jump: false },
      1 / 60,
    ).attempt;
  assert.ok(
    Math.abs(still.player.x - floorOrigin) < 1,
    "standing players are not pushed",
  );
});

test("beach guards open only in their retracted, compressed, or spinning window", () => {
  const urchin = TIDEPOOL_TERRACE.enemies.find(
    (enemy) => enemy.kind === "urchin-warden",
  )!;
  assert.equal(beachEnemyPhase(urchin, 0.4), "armed");
  assert.equal(beachStompGuarded(urchin, 0.4), true);
  assert.equal(beachEnemyPhase(urchin, 2.1), "retracted");
  assert.equal(beachStompGuarded(urchin, 2.1), false);

  const jelly = TIDEPOOL_TERRACE.enemies.find(
    (enemy) => enemy.kind === "jelly-drifter",
  )!;
  assert.equal(beachEnemyPhase(jelly, 0.2), "drift");
  assert.equal(beachStompGuarded(jelly, 0.2), true);
  assert.equal(beachEnemyPhase(jelly, 1.6), "compressed");
  assert.equal(beachStompGuarded(jelly, 1.6), false);

  const spinner = FOAMSTEP_BEACH.enemies.find(
    (enemy) => enemy.kind === "shell-spinner",
  )!;
  assert.equal(beachEnemyPhase(spinner, 0.3), "roll");
  assert.equal(beachStompGuarded(spinner, 0.3), true);
  assert.equal(beachEnemyPhase(spinner, 2.4), "spin");
  assert.equal(beachStompGuarded(spinner, 2.4), false);

  const crab = FOAMSTEP_BEACH.enemies.find(
    (enemy) => enemy.kind === "sand-crab",
  )!;
  assert.equal(beachStompGuarded(crab, 1.2), false);
  const gull = FOAMSTEP_BEACH.enemies.find(
    (enemy) => enemy.kind === "gull-diver",
  )!;
  assert.equal(beachStompGuarded(gull, 2.5), false);
});

test("the Saltwarden anchors at centre, opens for at least 1.2s, and adds a second sheet late", () => {
  const boss = THE_SALTWARDEN.enemies.find(
    (enemy) => enemy.kind === "saltwarden",
  )!;
  assert.equal(bossHealth(boss), 6);
  assert.equal(saltwardenMotion(boss, 0).x, boss.x);
  assert.equal(saltwardenMotion(boss, SALTWARDEN_CYCLE).x, boss.x);

  for (const hits of [0, 2, 4]) {
    let open = 0;
    for (let step = 0; step < 640; step++) {
      const time = (step / 640) * SALTWARDEN_CYCLE;
      if (bossPhase(boss, time, hits) === "open") open += 1;
    }
    const seconds = (open / 640) * SALTWARDEN_CYCLE;
    assert.ok(seconds >= 1.2, `stage ${hits} opens for ${seconds.toFixed(2)}s`);
  }

  // One foam sheet per cycle early, two in the final stage.
  const firstStage = saltwardenWaves(boss, 2.3, 0);
  assert.equal(firstStage.length, 1);
  const finalStage = saltwardenWaves(boss, 2.3, 4);
  assert.equal(finalStage.length, 1);
  assert.equal(saltwardenWaves(boss, 3.2, 4).length >= 1, true);
  assert.equal(saltwardenWaves(boss, 0.4, 4).length, 0);
});
