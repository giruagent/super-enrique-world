import assert from "node:assert/strict";
import { test } from "node:test";
import grandLobbyStampReplay from "./fixtures/nightbell-grand-lobby-stamps.json" with { type: "json" };
import serviceStairwellStampReplay from "./fixtures/nightbell-service-stairwell-stamps.json" with { type: "json" };
import gildedBallroomStampReplay from "./fixtures/nightbell-gilded-ballroom-stamps.json" with { type: "json" };
import quietWingStampReplay from "./fixtures/nightbell-quiet-wing-stamps.json" with { type: "json" };
import thirteenthFloorStampReplay from "./fixtures/nightbell-thirteenth-floor-stamps.json" with { type: "json" };
import {
  hotelClueInRange,
  hotelExitRevealed,
  type Level,
} from "../src/game/model.ts";
import { makeAttempt, stepRun } from "../src/game/run.ts";
import { LEVELS } from "../src/game/levels/index.ts";
import { THE_UNLISTED_THIRTEENTH_FLOOR } from "../src/game/levels/nightbell-thirteenth-floor.ts";
import {
  bossHealth,
  bossPhase,
  HOTEL_ENEMY_KINDS,
  enemyBounds,
  hotelBossStage,
  hotelBossWaves,
  hotelEnemyPhase,
  hotelEnemyStompGuarded,
  type Enemy,
} from "../src/game/encounters.ts";

const clue = {
  id: "hotel-clue-one",
  name: "Bellboy Pip",
  text: "Take the quiet stair.",
  x: 80,
  y: 226,
  kind: "staff" as const,
};
const level: Level = {
  id: "hotel-test",
  title: "Hotel Test",
  intro: "Test hotel clues.",
  width: 500,
  spawn: { x: 65, y: 226 },
  palette: LEVELS[0]!.palette,
  scenery: [],
  platforms: [{ x: 0, y: 248, w: 500, h: 22, solid: true }],
  hazards: [],
  checkpoints: [],
  stamps: [1, 2, 3].map((n) => ({
    id: `hotel-test-stamp-${n}`,
    x: 400 + n,
    y: 220,
  })),
  enemies: [],
  powerUps: [],
  exit: { x: 460, y: 190, w: 30, h: 58 },
  hotel: { clues: [clue] },
};
const quietInput = { left: false, right: false, jump: false };

test("hotel clue proximity uses player center and a bounded talk radius", () => {
  assert.equal(
    hotelClueInRange(
      { ...clue, x: 90 },
      { ...makeAttempt(level).player, x: 70 },
    ),
    true,
  );
  assert.equal(
    hotelClueInRange(
      { ...clue, x: 220 },
      { ...makeAttempt(level).player, x: 70 },
    ),
    false,
  );
});

test("hotel clue interaction records once and reveals the exit", () => {
  const attempt = makeAttempt(level);
  assert.equal(hotelExitRevealed(level, attempt.foundClues), false);
  const result = stepRun(
    attempt,
    level,
    { ...quietInput, talkPressed: true },
    1 / 60,
  );
  assert.equal(
    result.events.filter((event) => event.kind === "clue").length,
    1,
  );
  assert.equal(hotelExitRevealed(level, result.attempt.foundClues), true);
  const again = stepRun(
    result.attempt,
    level,
    { ...quietInput, talkPressed: true },
    1 / 60,
  );
  assert.equal(again.events.filter((event) => event.kind === "clue").length, 0);
});

test("hotel clue discovery survives retry but a new attempt clears it", () => {
  let attempt = makeAttempt(level);
  attempt = stepRun(
    attempt,
    level,
    { ...quietInput, talkPressed: true },
    1 / 60,
  ).attempt;
  attempt.player = { ...attempt.player, y: 301 };
  const retried = stepRun(attempt, level, quietInput, 1 / 60).attempt;
  assert.deepEqual([...retried.foundClues], [clue.id]);
  assert.equal(makeAttempt(level).foundClues.size, 0);
});

test("hotel exit collision waits for clues and guardian defeat", () => {
  const guarded: Level = {
    ...level,
    enemies: [{ kind: "bell-captain", x: 300, y: 248, range: 0 }],
  };
  let attempt = makeAttempt(guarded);
  attempt.player = {
    x: 460,
    y: 190,
    vx: 0,
    vy: 0,
    grounded: true,
    jumpHeld: false,
  };
  const hidden = stepRun(attempt, guarded, quietInput, 1 / 60);
  assert.equal(
    hidden.events.some((event) => event.kind === "clear"),
    false,
  );
  attempt.player = { ...attempt.player, x: 65, y: 226 };
  attempt = stepRun(
    attempt,
    guarded,
    { ...quietInput, talkPressed: true },
    1 / 60,
  ).attempt;
  attempt.player = { ...attempt.player, x: 445, y: 190 };
  const locked = stepRun(
    attempt,
    guarded,
    { ...quietInput, right: true },
    1 / 60,
  );
  assert.equal(
    locked.events.some((event) => event.kind === "exit-locked"),
    true,
  );
});

test("hotel guardians deflect side contact without taking a hit", () => {
  const manager = THE_UNLISTED_THIRTEENTH_FLOOR.enemies.find(
    (enemy) => enemy.kind === "night-manager",
  )!;
  const attempt = makeAttempt(THE_UNLISTED_THIRTEENTH_FLOOR);
  attempt.player = {
    x: manager.x - 47,
    y: 226,
    vx: 0,
    vy: 0,
    grounded: true,
    jumpHeld: false,
  };
  const result = stepRun(
    attempt,
    THE_UNLISTED_THIRTEENTH_FLOOR,
    { ...quietInput, right: true },
    1 / 60,
  );
  assert.equal(
    result.events.some((event) => event.kind === "retry"),
    false,
  );
  assert.equal(result.attempt.bossHits.get(manager) ?? 0, 0);
  assert.equal(result.attempt.player.vy < 0, true);
});

test("hotel enemy guard phases and boss waves are deterministic", () => {
  const wisp: Enemy = { kind: "linen-wisp", x: 200, y: 248, range: 30 };
  const cart: Enemy = { kind: "bell-cart", x: 200, y: 248, range: 30 };
  const captain: Enemy = { kind: "bell-captain", x: 400, y: 248, range: 0 };
  const manager: Enemy = { kind: "night-manager", x: 600, y: 248, range: 0 };
  assert.equal(hotelEnemyPhase(wisp, 0), "folded");
  assert.equal(hotelEnemyStompGuarded(wisp, 0), true);
  assert.equal(hotelEnemyStompGuarded(wisp, 3), false);
  assert.equal(hotelEnemyStompGuarded(cart, 3), false);
  assert.equal(enemyBounds(wisp, 2).w, 24);
  assert.equal(bossHealth(captain), 3);
  assert.equal(bossHealth(manager), 6);
  assert.equal(hotelBossStage(4), 2);
  assert.equal(bossPhase(manager, 4), "open");
  assert.equal(hotelBossWaves(manager, 3.1, 0).length, 1);
  const lateFirst = hotelBossWaves(manager, 3.1, 4)[0]!;
  const lateSecond = hotelBossWaves(manager, 4.1, 4)[0]!;
  assert.notEqual(lateFirst.direction, lateSecond.direction);
  assert.equal(lateFirst.w, 48);
});

test("Night Manager requires six open-crown hits, one in each cycle", () => {
  const route = THE_UNLISTED_THIRTEENTH_FLOOR;
  const manager = route.enemies.find(
    (enemy) => enemy.kind === "night-manager",
  )!;
  let attempt = makeAttempt(route);
  for (let cycle = 0; cycle < 6; cycle++) {
    attempt.time = cycle * 6.8 + 3.3;
    const bounds = enemyBounds(
      manager,
      attempt.time,
      attempt.bossHits.get(manager) ?? 0,
    );
    attempt.player = {
      x: manager.x - 7,
      y: bounds.y - 42,
      vx: 0,
      vy: 240,
      grounded: false,
      jumpHeld: false,
    };
    let landedHit = false;
    for (let frame = 0; frame < 12 && !landedHit; frame++) {
      const result = stepRun(attempt, route, quietInput, 1 / 60);
      attempt = result.attempt;
      landedHit = result.events.some((event) => event.kind === "boss");
    }
    assert.equal(
      landedHit,
      true,
      `hit ${cycle + 1} lands during the open crown`,
    );
    assert.equal(attempt.bossHits.get(manager), cycle + 1);
    assert.equal(attempt.defeated.has(manager), cycle === 5);
    assert.equal(attempt.foundClues.size, 0);
    if (cycle === 0) {
      attempt.time = 3.4;
      attempt.player = {
        x: manager.x - 7,
        y: bounds.y - 42,
        vx: 0,
        vy: 240,
        grounded: false,
        jumpHeld: false,
      };
      let duplicateHit = false;
      for (let frame = 0; frame < 12 && !duplicateHit; frame++) {
        const result = stepRun(attempt, route, quietInput, 1 / 60);
        attempt = result.attempt;
        duplicateHit = result.events.some((event) => event.kind === "boss");
      }
      assert.equal(duplicateHit, false);
      assert.equal(attempt.bossHits.get(manager), 1);
    }
  }
});

test("World 9 follows Starfall with five stable slots and exact widths", () => {
  const hotel = LEVELS.filter((route) => route.id.startsWith("nightbell-"));
  assert.deepEqual(
    hotel.map(({ id, title, width }) => [id, title, width]),
    [
      ["nightbell-grand-lobby", "The Grand Lobby", 9300],
      ["nightbell-service-stairwell", "Service Stairwell", 9250],
      ["nightbell-gilded-ballroom", "The Gilded Ballroom", 9700],
      ["nightbell-quiet-wing", "The Quiet Wing", 9570],
      ["nightbell-thirteenth-floor", "The Unlisted Thirteenth Floor", 8700],
    ],
  );
  const authoredEnemies = hotel.flatMap((route) =>
    route.enemies.filter((enemy) =>
      HOTEL_ENEMY_KINDS.includes(
        enemy.kind as (typeof HOTEL_ENEMY_KINDS)[number],
      ),
    ),
  );
  assert.deepEqual(
    [...new Set(authoredEnemies.map((enemy) => enemy.kind))].sort(),
    [...HOTEL_ENEMY_KINDS].sort(),
  );
  for (const route of hotel) {
    for (const enemy of route.enemies.filter((item) =>
      HOTEL_ENEMY_KINDS.includes(
        item.kind as (typeof HOTEL_ENEMY_KINDS)[number],
      ),
    )) {
      assert.equal(enemy.y, 201, `${enemy.kind} uses a reachable upper shelf`);
      assert.ok(route.platforms.some((platform) => platform.y === enemy.y));
    }
  }
  assert.equal(new Set(LEVELS.map((route) => route.id)).size, LEVELS.length);
  assert.deepEqual(
    LEVELS.slice(-10, -5).map((route) => route.id),
    [
      "ion-ridge",
      "asteroid-run",
      "nebula-reef",
      "orbital-wreck",
      "the-broodmind",
    ],
  );
});

test("hotel routes realize distinct clue and surface decision profiles", () => {
  const routes = LEVELS.filter((route) => route.hotel);
  const routeSignatures = routes.map((route) =>
    JSON.stringify({
      clues: route.hotel!.clues.map(({ name, kind, x }) => [
        name,
        kind,
        Number((x / route.width).toFixed(2)),
      ]),
      belts: route.belts!.map(({ x, direction }) => [
        Number((x / route.width).toFixed(2)),
        direction,
      ]),
      lifts: route.lifts!.map(({ x }) => Number((x / route.width).toFixed(2))),
      enemies: route.enemies.map(({ kind, x }) => [
        kind,
        Number((x / route.width).toFixed(2)),
      ]),
    }),
  );
  assert.equal(
    new Set(routeSignatures).size,
    5,
    "each hotel route has a distinct clue and traversal profile",
  );

  const lobby = routes.find((route) => route.id === "nightbell-grand-lobby")!;
  const lobbyBelt = lobby.belts!.find((belt) => belt.x / lobby.width > 0.5)!;
  assert.ok(
    Math.abs(lobbyBelt.x - lobby.lifts![0]!.x) < 600,
    "the lobby's belt-to-lift handoff is physically adjacent",
  );

  const ballroom = routes.find(
    (route) => route.id === "nightbell-gilded-ballroom",
  )!;
  assert.ok(
    Math.min(
      ...ballroom.belts!.map((belt) =>
        Math.abs(belt.x - ballroom.lifts![0]!.x),
      ),
    ) < 600,
    "the ballroom's waltz beat combines its belt and lift in one section",
  );

  const thirteenth = routes.find(
    (route) => route.id === "nightbell-thirteenth-floor",
  )!;
  assert.ok(
    thirteenth.stamps.some((stamp) => stamp.x >= 2300 && stamp.x <= 3100),
    "the final clue-and-lift section contains its optional stamp branch",
  );
  const lastClue = thirteenth.hotel!.clues[2]!;
  assert.equal(lastClue.y, 215);
  assert.ok(
    thirteenth.platforms.some(
      (platform) =>
        platform.y === lastClue.y &&
        platform.x <= lastClue.x - 60 &&
        platform.x + platform.w >= lastClue.x + 60,
    ),
    "Bellboy Jules stands on a broad permanent conversation landing",
  );
  assert.ok(
    thirteenth.stamps[1]!.x > lastClue.x && thirteenth.stamps[1]!.x < 3100,
    "the optional tower stamp branches after Jules's required clue",
  );
  assert.ok(
    thirteenth.stamps[1]!.y < lastClue.y - 40,
    "the optional stamp requires leaving the mandatory conversation deck",
  );
  assert.ok(
    thirteenth.platforms.some(
      (platform) =>
        platform.x === 3100 && platform.w === 5600 && platform.y === 248,
    ),
    "the Night Manager has a continuous dry arena floor",
  );
  assert.equal(
    thirteenth.hazards!.some((hazard) => hazard.x + hazard.w > 3100),
    false,
    "no gap hazard overlaps the final boss arena",
  );
});

test("each hotel route has a separate zero-retry all-stamp replay", () => {
  const fixtures = [
    grandLobbyStampReplay,
    serviceStairwellStampReplay,
    gildedBallroomStampReplay,
    quietWingStampReplay,
    thirteenthFloorStampReplay,
  ];
  const routes = LEVELS.filter((route) => route.hotel);
  assert.equal(fixtures.length, routes.length);
  for (const [index, route] of routes.entries()) {
    let attempt = makeAttempt(route);
    let cleared = false;
    for (const segment of fixtures[index]!) {
      for (let frame = 0; frame < segment.frames && !cleared; frame++) {
        const result = stepRun(
          attempt,
          route,
          {
            left: segment.left ?? false,
            right: segment.right ?? false,
            jump: segment.jump ?? false,
            talkPressed: segment.talk ?? false,
          },
          1 / 60,
        );
        attempt = result.attempt;
        cleared = result.events.some((event) => event.kind === "clear");
      }
      if (cleared) break;
    }
    assert.equal(cleared, true, `${route.id} all-stamp route clears`);
    assert.equal(attempt.run.deaths, 0, `${route.id} has no retries`);
    assert.equal(
      attempt.run.collected.size,
      3,
      `${route.id} collects all stamps`,
    );
    assert.equal(attempt.foundClues.size, route.hotel!.clues.length);
    assert.equal(attempt.taken.size, 0, `${route.id} collects no power-up`);
  }
});
