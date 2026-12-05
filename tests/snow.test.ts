import assert from "node:assert/strict";
import { test } from "node:test";
import { ROOTFALL_TRAIL } from "../src/game/levels/rootfall-trail.ts";
import {
  FROST_SENTINEL_CYCLE,
  GLACIER_GOLEM_CYCLE,
  RIMEWARDEN_CYCLE,
  SNOW_ENEMY_KINDS,
  bossHealth,
  bossName,
  bossPhase,
  enemyBounds,
  enemyPatrolReach,
  rimewardenMotion,
  rimewardenWaves,
  snowEnemyPhase,
  snowEnemyMotion,
  snowGuardianMotion,
  snowGuardianWaves,
  snowStompGuarded,
  type Enemy,
} from "../src/game/encounters.ts";
import {
  gustBlowing,
  validateLevel,
  type Gust,
  type Level,
} from "../src/game/model.ts";
import { makeAttempt, stepRun } from "../src/game/run.ts";

function syntheticLevel(overrides: Partial<Level> = {}): Level {
  const level: Level = {
    id: "snow-synthetic",
    title: "Snow Synthetic",
    intro: "Exercise the deterministic Frostfall engine contracts.",
    palette: ROOTFALL_TRAIL.palette,
    scenery: ROOTFALL_TRAIL.scenery,
    width: 900,
    spawn: { x: 42, y: 226 },
    platforms: [{ x: 0, y: 248, w: 900, h: 22, solid: true }],
    hazards: [],
    checkpoints: [],
    stamps: [
      { id: "snow-synthetic-stamp-1", x: 700, y: 170 },
      { id: "snow-synthetic-stamp-2", x: 740, y: 170 },
      { id: "snow-synthetic-stamp-3", x: 780, y: 170 },
    ],
    enemies: [],
    powerUps: [],
    exit: { x: 820, y: 192, w: 36, h: 56 },
    ...overrides,
  };
  assert.deepEqual(validateLevel(level), []);
  return level;
}

type Segment = {
  frames: number;
  left?: boolean;
  right?: boolean;
  jump?: boolean;
};

function replay(level: Level, segments: Segment[], timeOffset = 0) {
  let attempt = makeAttempt(level);
  attempt.time = timeOffset;
  let cleared = false;
  outer: for (const segment of segments) {
    for (let frame = 0; frame < segment.frames; frame++) {
      const result = stepRun(
        attempt,
        level,
        {
          left: segment.left ?? false,
          right: segment.right ?? false,
          jump: segment.jump ?? false,
        },
        1 / 60,
      );
      attempt = result.attempt;
      if (result.events.some((event) => event.kind === "clear")) {
        cleared = true;
        break outer;
      }
      if (attempt.run.deaths > 0) break outer;
    }
  }
  return { attempt, cleared };
}

test("validation accepts clean snow zones and rejects every invalid contract", () => {
  const clean = syntheticLevel({
    ice: [{ x: 100, y: 240, w: 120, h: 18 }],
    powders: [{ x: 300, y: 240, w: 100, h: 18 }],
    gusts: [
      {
        x: 500,
        y: 100,
        w: 120,
        h: 160,
        direction: -1,
        strength: 100,
        period: 4,
      },
    ],
  });
  assert.deepEqual(validateLevel(clean), []);

  const narrowIce: Level = {
    ...clean,
    ice: [{ x: 100, y: 240, w: 40, h: 18 }],
  };
  assert.ok(
    validateLevel(narrowIce).includes(
      "Ice zone geometry is invalid or narrower than 60px.",
    ),
  );
  const gustError =
    "Gust channel geometry, direction, strength, or period is invalid.";
  const strongGust = structuredClone(clean);
  strongGust.gusts![0]!.strength = 300;
  assert.ok(validateLevel(strongGust).includes(gustError));
  const shortGust = structuredClone(clean);
  shortGust.gusts![0]!.period = 2;
  assert.ok(validateLevel(shortGust).includes(gustError));
  const wrongDirection = structuredClone(clean) as unknown as {
    gusts: (Omit<Gust, "direction"> & { direction: number })[];
  };
  wrongDirection.gusts[0]!.direction = 2;
  assert.ok(
    validateLevel(wrongDirection as unknown as Level).includes(gustError),
  );
  const outside = structuredClone(clean);
  outside.powders = [{ x: 850, y: 240, w: 60, h: 18 }];
  assert.ok(
    validateLevel(outside).includes(
      "Powder zone geometry is invalid or narrower than 60px.",
    ),
  );
});

test("ice carry clears a 108px gap that defeats the same dry run", () => {
  const route = syntheticLevel({
    width: 1000,
    platforms: [
      { x: 0, y: 248, w: 360, h: 22, solid: true },
      { x: 468, y: 248, w: 500, h: 22, solid: true },
    ],
    hazards: [{ x: 360, w: 108 }],
    exit: { x: 800, y: 192, w: 36, h: 56 },
    ice: [{ x: 100, y: 240, w: 260, h: 18 }],
  });
  const inputs: Segment[] = [
    { frames: 124, right: true },
    { frames: 40, right: true, jump: true },
    { frames: 236, right: true },
  ];
  const icy = replay(route, inputs);
  assert.equal(icy.attempt.run.deaths, 0);
  assert.equal(icy.cleared, true);

  const dry = replay({ ...route, ice: [] }, inputs);
  assert.equal(dry.attempt.run.deaths, 1);
  assert.equal(dry.cleared, false);
});

test("powder reaches a 60px step-up that a normal jump cannot reach", () => {
  const route = syntheticLevel({
    platforms: [
      { x: 0, y: 248, w: 250, h: 22, solid: true },
      { x: 250, y: 188, w: 550, h: 82, solid: true },
    ],
    exit: { x: 600, y: 132, w: 36, h: 56 },
    powders: [{ x: 100, y: 240, w: 140, h: 18 }],
  });
  const inputs: Segment[] = [
    { frames: 88, right: true },
    { frames: 45, right: true, jump: true },
    { frames: 267, right: true },
  ];
  const powder = replay(route, inputs);
  assert.equal(powder.attempt.run.deaths, 0);
  assert.equal(powder.cleared, true);
  assert.equal(powder.attempt.player.y, 166);

  const dry = replay({ ...route, powders: [] }, inputs);
  assert.equal(dry.cleared, false);
  assert.equal(dry.attempt.player.y, 226);
  assert.equal(dry.attempt.player.x, 236);
});

test("a gust crossing requires the lull and its binary window lasts half a period", () => {
  const gust: Gust = {
    x: 300,
    y: 100,
    w: 220,
    h: 160,
    direction: -1,
    strength: 100,
    period: 4,
  };
  const route = syntheticLevel({
    platforms: [
      { x: 0, y: 248, w: 360, h: 22, solid: true },
      { x: 444, y: 248, w: 420, h: 22, solid: true },
    ],
    hazards: [{ x: 360, w: 84 }],
    exit: { x: 700, y: 192, w: 36, h: 56 },
    gusts: [gust],
  });
  const inputs: Segment[] = [
    { frames: 156, right: true },
    { frames: 40, right: true, jump: true },
    { frames: 164, right: true },
  ];
  const lull = replay(route, inputs);
  assert.equal(lull.attempt.run.deaths, 0);
  assert.equal(lull.cleared, true);

  const shifted = replay(route, inputs, gust.period / 2);
  assert.equal(shifted.attempt.run.deaths, 1);
  assert.equal(shifted.cleared, false);
  assert.equal(gustBlowing(gust, 0), true);
  assert.equal(gustBlowing(gust, 1.99), true);
  assert.equal(gustBlowing(gust, 2), false);
  assert.equal(gustBlowing(gust, 3.99), false);
  assert.equal(gustBlowing(gust, 4), true);
});

test("snow enemies keep their patrol envelopes, periods, widths, and stomp guards", () => {
  const cycles = {
    "frost-hare": 2.9,
    "icicle-bat": 3.8,
    "snow-burrower": 3.6,
    "rime-ram": 4.2,
    "blizzard-wisp": 3.0,
  } as const;
  const widths = {
    "frost-hare": 24,
    "icicle-bat": 22,
    "snow-burrower": 24,
    "rime-ram": 30,
    "blizzard-wisp": 20,
  } as const;
  const guardedPhases: Record<(typeof SNOW_ENEMY_KINDS)[number], string[]> = {
    "frost-hare": [],
    "icicle-bat": ["crack", "drop"],
    "snow-burrower": ["erupt"],
    "rime-ram": ["charge"],
    "blizzard-wisp": ["flare"],
  };
  for (const kind of SNOW_ENEMY_KINDS) {
    const enemy: Enemy = { kind, x: 400, y: 248, range: 40 };
    const reach = enemyPatrolReach(enemy);
    for (let frame = 0; frame < 600; frame++) {
      const time = frame / 60;
      const bounds = enemyBounds(enemy, time);
      assert.ok(bounds.x >= enemy.x - reach.left - 1e-9, `${kind} left reach`);
      assert.ok(
        bounds.x + bounds.w <= enemy.x + reach.right + 1e-9,
        `${kind} right reach`,
      );
      assert.equal(bounds.w, widths[kind]);
      assert.equal(bounds.h, 14);
      const phaseTime = (frame + 0.25) / 60;
      const phase = snowEnemyPhase(enemy, phaseTime);
      assert.equal(
        phase,
        snowEnemyPhase(enemy, phaseTime + cycles[kind]),
        `${kind} repeats after ${cycles[kind]} seconds`,
      );
      assert.equal(
        snowStompGuarded(enemy, phaseTime),
        guardedPhases[kind].includes(phase),
        `${kind} guard during ${phase}`,
      );
    }
  }
});

test("frost hare returns to its takeoff point without snapping across the patrol range", () => {
  const hare: Enemy = { kind: "frost-hare", x: 400, y: 248, range: 40 };
  const motion = (time: number) => snowEnemyMotion(hare, time);
  const left = (time: number) => enemyBounds(hare, time).x;
  const assertContinuous = (time: number) => {
    const before = left(time - 1 / 60);
    const after = left(time);
    assert.ok(
      Math.abs(after - before) < 2,
      `frost hare moved ${Math.abs(after - before).toFixed(1)}px at ${time}s`,
    );
  };

  assert.equal(motion(0).offset, -hare.range);
  assertContinuous(0.5);
  assertContinuous(1.9);
  assertContinuous(2.9);
  assert.ok(Math.abs(motion(2.9 - 1 / 60).offset + hare.range) < 2);
  assert.equal(motion(2.9).offset, -hare.range);
  assert.equal(left(2.9), left(0));
});

test("snow guardians expose exact health, openings, and jumpable sheet windows", () => {
  const sentinel: Enemy = {
    kind: "frost-sentinel",
    x: 300,
    y: 248,
    range: 8,
  };
  const golem: Enemy = {
    kind: "glacier-golem",
    x: 500,
    y: 248,
    range: 8,
  };
  const rimewarden: Enemy = {
    kind: "rimewarden",
    x: 700,
    y: 248,
    range: 8,
  };
  assert.equal(bossHealth(sentinel), 3);
  assert.equal(bossHealth(golem), 3);
  assert.equal(bossHealth(rimewarden), 6);
  assert.equal(bossName(sentinel), "Frost Sentinel");
  assert.equal(bossName(golem), "Glacier Golem");
  assert.equal(bossName(rimewarden), "The Rimewarden");

  const openSeconds = (enemy: Enemy, hits: number, cycle: number) => {
    const steps = Math.ceil(cycle * 1000);
    let open = 0;
    for (let step = 0; step < steps; step++) {
      if (bossPhase(enemy, (step / steps) * cycle, hits) === "open") open++;
    }
    return Math.round((open / steps) * cycle * 1000) / 1000;
  };
  assert.ok(openSeconds(sentinel, 0, FROST_SENTINEL_CYCLE) >= 1.3);
  assert.ok(openSeconds(golem, 0, GLACIER_GOLEM_CYCLE) >= 1.3);
  for (const hits of [0, 2, 4])
    assert.ok(openSeconds(rimewarden, hits, RIMEWARDEN_CYCLE) >= 1.3);
  assert.equal(bossPhase(sentinel, 2.05, 2), "open");
  assert.equal(bossPhase(sentinel, 3.5, 2), "recover");
  assert.equal(bossPhase(golem, 2.7, 2), "open");
  assert.equal(bossPhase(golem, 3.95, 2), "recover");

  for (const enemy of [sentinel, golem, rimewarden]) {
    const motion =
      enemy.kind === "rimewarden"
        ? rimewardenMotion(enemy, 0)
        : snowGuardianMotion(enemy, 0);
    assert.equal(motion.x, enemy.x);
    const reach = enemyPatrolReach(enemy);
    for (let frame = 0; frame < 600; frame++) {
      const bounds = enemyBounds(enemy, frame / 60);
      assert.ok(bounds.x >= enemy.x - reach.left - 1e-9);
      assert.ok(bounds.x + bounds.w <= enemy.x + reach.right + 1e-9);
    }
  }
  assert.equal(enemyBounds(sentinel, 0).w, 40);
  assert.equal(enemyBounds(sentinel, 0).h, 34);
  assert.equal(enemyBounds(golem, 0).w, 46);
  assert.equal(enemyBounds(golem, 0).h, 36);
  assert.equal(enemyBounds(rimewarden, 0).w, 88);
  // 42 px keeps the open crown inside the stock jump envelope from the arena
  // floor; the arena perches remain an optional higher approach.
  assert.equal(enemyBounds(rimewarden, 0).h, 42);

  assert.equal(snowGuardianWaves(sentinel, 1.0, 0).length, 1);
  assert.equal(snowGuardianWaves(sentinel, 1.55, 2).length, 2);
  assert.equal(snowGuardianWaves(golem, 1.2, 0).length, 1);
  assert.equal(snowGuardianWaves(golem, 2.0, 2).length, 1);
  const earlySheets = [
    ...rimewardenWaves(rimewarden, 1.4, 0),
    ...rimewardenWaves(rimewarden, 2.2, 0),
  ];
  const lateSheets = [
    ...rimewardenWaves(rimewarden, 1.4, 4),
    ...rimewardenWaves(rimewarden, 2.2, 4),
  ];
  assert.equal(earlySheets.length, 1);
  assert.equal(lateSheets.length, 2);
  assert.equal(lateSheets[0]!.direction, -lateSheets[1]!.direction);
  for (const sheet of [...earlySheets, ...lateSheets]) {
    assert.equal(sheet.y, rimewarden.y - 10);
    assert.equal(sheet.w, 60);
    assert.equal(sheet.h, 8);
  }
});
