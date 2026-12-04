import assert from "node:assert/strict";
import { test } from "node:test";
import { ROOTFALL_TRAIL } from "../src/game/levels/rootfall-trail.ts";
import {
  EMBERWRIGHT_CYCLE,
  EMBER_ENEMY_KINDS,
  FORGE_SENTINEL_CYCLE,
  SLAG_GOLEM_CYCLE,
  bossHealth,
  bossName,
  bossPhase,
  emberEnemyMotion,
  emberEnemyPhase,
  emberGuardianMotion,
  emberGuardianWaves,
  emberStompGuarded,
  emberwrightMotion,
  emberwrightWaves,
  enemyBounds,
  enemyPatrolReach,
  isEmberEnemy,
  isFlyingEnemy,
  type Enemy,
} from "../src/game/encounters.ts";
import {
  geyserErupting,
  lavaSurface,
  validateLevel,
  type Belt,
  type Level,
} from "../src/game/model.ts";
import { makeAttempt, stepRun } from "../src/game/run.ts";
import { stepTerrainPlayer } from "../src/game/terrain.ts";

function syntheticLevel(overrides: Partial<Level> = {}): Level {
  const level: Level = {
    id: "ember-synthetic",
    title: "Ember Synthetic",
    intro: "Exercise the deterministic Ember Caldera engine contracts.",
    palette: ROOTFALL_TRAIL.palette,
    scenery: ROOTFALL_TRAIL.scenery,
    width: 900,
    spawn: { x: 42, y: 226 },
    platforms: [{ x: 0, y: 248, w: 900, h: 22, solid: true }],
    hazards: [],
    checkpoints: [],
    stamps: [
      { id: "ember-synthetic-stamp-1", x: 700, y: 170 },
      { id: "ember-synthetic-stamp-2", x: 740, y: 170 },
      { id: "ember-synthetic-stamp-3", x: 780, y: 170 },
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

test("validation accepts clean ember zones and rejects every invalid contract", () => {
  const clean = syntheticLevel({
    lavas: [{ x: 100, y: 230, w: 120, h: 40, rise: 40, period: 4 }],
    belts: [{ x: 300, y: 240, w: 100, h: 18, direction: -1, speed: 60 }],
    geysers: [{ x: 500, y: 200, w: 80, h: 60, period: 4, strength: 340 }],
  });
  assert.deepEqual(validateLevel(clean), []);

  const narrowLava = structuredClone(clean);
  narrowLava.lavas![0]!.w = 100;
  const lavaError = "Lava field geometry, rise, or period is invalid.";
  assert.ok(validateLevel(narrowLava).includes(lavaError));
  const highLava = structuredClone(clean);
  highLava.lavas![0]!.rise = 120;
  assert.ok(validateLevel(highLava).includes(lavaError));

  const slowBelt = structuredClone(clean);
  slowBelt.belts![0]!.speed = 10;
  const beltError = "Belt geometry, direction, or speed is invalid.";
  assert.ok(validateLevel(slowBelt).includes(beltError));
  const wrongDirection = structuredClone(clean) as unknown as {
    belts: (Omit<Belt, "direction"> & { direction: number })[];
  };
  wrongDirection.belts[0]!.direction = 2;
  assert.ok(
    validateLevel(wrongDirection as unknown as Level).includes(beltError),
  );

  const longGeyser = structuredClone(clean);
  longGeyser.geysers![0]!.period = 8;
  const geyserError = "Geyser geometry, period, or strength is invalid.";
  assert.ok(validateLevel(longGeyser).includes(geyserError));

  const outsideLava = structuredClone(clean);
  outsideLava.lavas![0]!.x = 800;
  assert.ok(validateLevel(outsideLava).includes(lavaError));
  const outsideBelt = structuredClone(clean);
  outsideBelt.belts![0]!.x = 850;
  assert.ok(validateLevel(outsideBelt).includes(beltError));
  const outsideGeyser = structuredClone(clean);
  outsideGeyser.geysers![0]!.x = 850;
  assert.ok(validateLevel(outsideGeyser).includes(geyserError));
});

test("lava swells on its period and burns into the same relay retry as a fall", () => {
  const lava = { x: 100, y: 210, w: 160, h: 40, rise: 50, period: 4 };
  assert.equal(lavaSurface(lava, 0), 250);
  assert.equal(lavaSurface(lava, 2), 200);
  assert.equal(lavaSurface(lava, 4), 250);

  const level = syntheticLevel({
    checkpoints: [{ id: "ember-relay", x: 500, y: 248 }],
    lavas: [lava],
  });
  const run = {
    ...makeAttempt(level).run,
    checkpoint: "ember-relay",
    checkpointX: 500,
    checkpointY: 248,
  };
  const attempt = makeAttempt(level, run);
  attempt.player.x = 150;
  attempt.time = 2 - 1 / 60;
  const result = stepRun(
    attempt,
    level,
    { left: false, right: false, jump: false },
    1 / 60,
  );
  assert.equal(result.attempt.run.deaths, 1);
  assert.deepEqual(result.events, [{ kind: "retry" }]);
  assert.equal(result.attempt.player.x, 500);
  assert.equal(result.attempt.player.y, 226);
  assert.equal(result.attempt.run.checkpoint, "ember-relay");
});

test("a belt carries a grounded idle player and leaves an airborne player alone", () => {
  const level = syntheticLevel({
    belts: [{ x: 300, y: 240, w: 100, h: 18, direction: -1, speed: 60 }],
  });
  const input = { left: false, right: false, jump: false };
  const grounded = { ...makeAttempt(level).player, x: 350 };
  const carried = stepTerrainPlayer(
    grounded,
    input,
    1 / 60,
    level,
    0.1,
    false,
    false,
  );
  assert.ok(Math.abs(carried.x - 349) < 1e-9);
  assert.equal(carried.grounded, true);

  const airborne = stepTerrainPlayer(
    { ...grounded, y: 220, grounded: false },
    input,
    1 / 60,
    level,
    0.1,
    false,
    false,
  );
  assert.equal(airborne.x, 350);
  assert.equal(airborne.grounded, false);
});

test("a geyser reaches the shelf only when its launch lands in the eruption half", () => {
  const geyser = {
    x: 20,
    y: 208,
    w: 100,
    h: 60,
    period: 4,
    strength: 340,
  };
  const level = syntheticLevel({
    platforms: [
      { x: 0, y: 248, w: 400, h: 22, solid: true },
      { x: 110, y: 158, w: 180, h: 12 },
      { x: 400, y: 248, w: 500, h: 22, solid: true },
    ],
    geysers: [geyser],
  });
  const inputs = [{ frames: 60, right: true }];
  const eruption = replay(level, inputs, 0);
  assert.equal(eruption.attempt.run.deaths, 0);
  assert.equal(eruption.attempt.player.y, 136);
  assert.equal(eruption.attempt.player.grounded, true);

  const calm = replay(level, inputs, geyser.period / 2);
  assert.equal(calm.attempt.run.deaths, 0);
  assert.equal(calm.attempt.player.y, 226);
  assert.equal(calm.attempt.player.grounded, true);
  assert.equal(geyserErupting(geyser, 0), true);
  assert.equal(geyserErupting(geyser, 1.99), true);
  assert.equal(geyserErupting(geyser, 2), false);
  assert.equal(geyserErupting(geyser, 4), true);
});

test("ember enemies keep their patrol envelopes, periods, widths, and stomp guards", () => {
  const cycles = {
    "ember-slug": 3.4,
    "cinder-bat": 3.6,
    "magma-crab": 3.8,
    "ash-wisp": 2.8,
    "obsidian-hound": 4.6,
  } as const;
  const widths = {
    "ember-slug": 26,
    "cinder-bat": 22,
    "magma-crab": 28,
    "ash-wisp": 20,
    "obsidian-hound": 30,
  } as const;
  const guardedPhases: Record<(typeof EMBER_ENEMY_KINDS)[number], string[]> = {
    "ember-slug": [],
    "cinder-bat": ["crack", "swoop"],
    "magma-crab": ["closed", "vent"],
    "ash-wisp": ["flare"],
    "obsidian-hound": [],
  };
  for (const kind of EMBER_ENEMY_KINDS) {
    const enemy: Enemy = { kind, x: 400, y: 248, range: 40 };
    const reach = enemyPatrolReach(enemy);
    assert.equal(isEmberEnemy(enemy), true);
    assert.equal(
      isFlyingEnemy(enemy),
      kind === "cinder-bat" || kind === "ash-wisp",
    );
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
      const phase = emberEnemyPhase(enemy, phaseTime);
      assert.equal(
        phase,
        emberEnemyPhase(enemy, phaseTime + cycles[kind]),
        `${kind} repeats after ${cycles[kind]} seconds`,
      );
      assert.equal(
        emberStompGuarded(enemy, phaseTime),
        guardedPhases[kind].includes(phase),
        `${kind} guard during ${phase}`,
      );
    }
  }

  const slug: Enemy = { kind: "ember-slug", x: 400, y: 248, range: 40 };
  assert.equal(emberEnemyMotion(slug, 0).offset, -40);
  assert.equal(emberEnemyMotion(slug, 2.4).offset, 40);
  assert.equal(emberEnemyMotion(slug, 3).offset, 40);
  const bat: Enemy = { kind: "cinder-bat", x: 400, y: 248, range: 40 };
  assert.equal(emberEnemyMotion(bat, 0).lift, 24);
  assert.ok(Math.abs(emberEnemyMotion(bat, 2).lift - 15) < 1e-9);
  assert.equal(emberEnemyMotion(bat, 2.6).lift, 6);
  assert.equal(emberEnemyMotion(bat, 3.6).lift, 24);
  const crab: Enemy = { kind: "magma-crab", x: 400, y: 248, range: 40 };
  assert.equal(emberEnemyMotion(crab, 1).lift, 0);
  assert.equal(emberEnemyMotion(crab, 2.4).lift, 2);
  assert.equal(emberEnemyMotion(crab, 3).lift, 0);
  const hound: Enemy = { kind: "obsidian-hound", x: 400, y: 248, range: 40 };
  assert.equal(emberEnemyMotion(hound, 0.8).offset, -40);
  assert.ok(Math.abs(emberEnemyMotion(hound, 1.7).offset) < 1e-9);
  assert.equal(emberEnemyMotion(hound, 1.7).lift, 26);
  assert.ok(Math.abs(emberEnemyMotion(hound, 2.6).offset - 40) < 1e-9);
});

test("ember guardians expose exact health, openings, and jumpable shockwaves", () => {
  const sentinel: Enemy = {
    kind: "forge-sentinel",
    x: 300,
    y: 248,
    range: 8,
  };
  const golem: Enemy = { kind: "slag-golem", x: 500, y: 248, range: 8 };
  const emberwright: Enemy = {
    kind: "emberwright",
    x: 700,
    y: 248,
    range: 8,
  };
  assert.equal(bossHealth(sentinel), 3);
  assert.equal(bossHealth(golem), 3);
  assert.equal(bossHealth(emberwright), 6);
  assert.equal(bossName(sentinel), "Forge Sentinel");
  assert.equal(bossName(golem), "Slag Golem");
  assert.equal(bossName(emberwright), "The Emberwright");

  const openSeconds = (enemy: Enemy, hits: number, cycle: number) => {
    const steps = Math.ceil(cycle * 1000);
    let open = 0;
    for (let step = 0; step < steps; step++) {
      if (bossPhase(enemy, (step / steps) * cycle, hits) === "open") open++;
    }
    return Math.round((open / steps) * cycle * 1000) / 1000;
  };
  for (const hits of [0, 2]) {
    assert.ok(openSeconds(sentinel, hits, FORGE_SENTINEL_CYCLE) >= 1.35);
    assert.ok(openSeconds(golem, hits, SLAG_GOLEM_CYCLE) >= 1.35);
  }
  for (const hits of [0, 2, 4])
    assert.ok(openSeconds(emberwright, hits, EMBERWRIGHT_CYCLE) >= 1.8);
  assert.equal(bossPhase(sentinel, 2.4, 0), "open");
  assert.equal(bossPhase(sentinel, 3.8, 0), "recover");
  assert.equal(bossPhase(sentinel, 2.25, 2), "open");
  assert.equal(bossPhase(sentinel, 3.6, 2), "recover");
  assert.equal(bossPhase(golem, 2.9, 0), "open");
  assert.equal(bossPhase(golem, 4.3, 0), "recover");
  assert.equal(bossPhase(golem, 2.75, 2), "open");
  assert.equal(bossPhase(golem, 4.1, 2), "recover");
  assert.equal(bossPhase(emberwright, 2.8, 0), "open");
  assert.equal(bossPhase(emberwright, 5.0, 0), "recover");
  assert.equal(bossPhase(emberwright, 4.8, 2), "recover");
  assert.equal(bossPhase(emberwright, 4.6, 4), "recover");

  for (const enemy of [sentinel, golem, emberwright]) {
    const motion =
      enemy.kind === "emberwright"
        ? emberwrightMotion(enemy, 0)
        : emberGuardianMotion(enemy, 0);
    assert.equal(motion.x, enemy.x);
    const reach = enemyPatrolReach(enemy);
    for (const hits of [0, 2, 4]) {
      for (let frame = 0; frame < 600; frame++) {
        const bounds = enemyBounds(enemy, frame / 60, hits);
        assert.ok(bounds.x >= enemy.x - reach.left - 1e-9);
        assert.ok(bounds.x + bounds.w <= enemy.x + reach.right + 1e-9);
      }
    }
  }
  assert.equal(enemyBounds(sentinel, 0).w, 44);
  assert.equal(enemyBounds(sentinel, 0).h, 38);
  assert.equal(enemyBounds(golem, 0).w, 48);
  assert.equal(enemyBounds(golem, 0).h, 40);
  assert.equal(enemyBounds(emberwright, 0).w, 92);
  assert.equal(enemyBounds(emberwright, 0).h, 44);
  assert.equal(enemyBounds(emberwright, 0).y, emberwright.y - 44);

  const earlySentinel = emberGuardianWaves(sentinel, 1.0, 0);
  const lateSentinel = [
    ...emberGuardianWaves(sentinel, 1.0, 2),
    ...emberGuardianWaves(sentinel, 1.7, 2),
  ];
  const earlyGolem = [
    ...emberGuardianWaves(golem, 1.2, 0),
    ...emberGuardianWaves(golem, 1.9, 0),
  ];
  const lateGolem = [
    ...emberGuardianWaves(golem, 1.2, 2),
    ...emberGuardianWaves(golem, 1.9, 2),
  ];
  const earlyEmberwright = [
    ...emberwrightWaves(emberwright, 1.5, 0),
    ...emberwrightWaves(emberwright, 2.4, 0),
  ];
  const lateEmberwright = [
    ...emberwrightWaves(emberwright, 1.5, 4),
    ...emberwrightWaves(emberwright, 2.4, 4),
  ];
  assert.equal(earlySentinel.length, 1);
  assert.equal(lateSentinel.length, 2);
  assert.equal(earlyGolem.length, 1);
  assert.equal(lateGolem.length, 2);
  assert.equal(earlyEmberwright.length, 1);
  assert.equal(lateEmberwright.length, 2);
  assert.equal(lateSentinel[0]!.direction, -lateSentinel[1]!.direction);
  assert.equal(lateGolem[0]!.direction, -lateGolem[1]!.direction);
  assert.equal(lateEmberwright[0]!.direction, -lateEmberwright[1]!.direction);
  const travelling = emberGuardianWaves(sentinel, 1.35, 0)[0]!;
  const initialOrigin = emberGuardianMotion(sentinel, 1.0, 0).x;
  const travellingOrigin = emberGuardianMotion(sentinel, 1.35, 0).x;
  const initialOffset = earlySentinel[0]!.x - initialOrigin;
  const travellingOffset = travelling.x - travellingOrigin;
  assert.ok(Math.abs(Math.abs(travellingOffset - initialOffset) - 150) < 1e-9);
  for (const [enemy, waves] of [
    [sentinel, [...earlySentinel, ...lateSentinel]],
    [golem, [...earlyGolem, ...lateGolem]],
    [emberwright, [...earlyEmberwright, ...lateEmberwright]],
  ] as const) {
    for (const wave of waves) {
      assert.equal(wave.y, enemy.y - 12);
      assert.equal(wave.w, 72);
      assert.equal(wave.h, 10);
    }
  }
});
