import assert from "node:assert/strict";
import { test } from "node:test";
import {
  BROODMIND_CYCLE,
  STAR_ENEMY_KINDS,
  bossPhase,
  broodmindWaves,
  starEnemyPhase,
  starStompGuarded,
  type Enemy,
} from "../src/game/encounters.ts";
import { ROOTFALL_TRAIL } from "../src/game/levels/rootfall-trail.ts";
import {
  debrisY,
  laserOn,
  type Debris,
  type Laser,
  type Level,
} from "../src/game/model.ts";
import { makeAttempt } from "../src/game/run.ts";
import { stepTerrainPlayer } from "../src/game/terrain.ts";

function syntheticLevel(overrides: Partial<Level> = {}): Level {
  return {
    id: "star-synthetic",
    title: "Star Synthetic",
    intro: "Exercise the deterministic Starfall Expanse engine contracts.",
    palette: ROOTFALL_TRAIL.palette,
    scenery: ROOTFALL_TRAIL.scenery,
    width: 900,
    spawn: { x: 42, y: 226 },
    platforms: [{ x: 0, y: 248, w: 900, h: 22, solid: true }],
    hazards: [],
    checkpoints: [],
    stamps: [
      { id: "star-synthetic-stamp-1", x: 700, y: 170 },
      { id: "star-synthetic-stamp-2", x: 740, y: 170 },
      { id: "star-synthetic-stamp-3", x: 780, y: 170 },
    ],
    enemies: [],
    powerUps: [],
    exit: { x: 820, y: 192, w: 36, h: 56 },
    ...overrides,
  };
}

test("laser gates are on for the first half and off for the second half", () => {
  const laser: Laser = { x: 100, y: 80, w: 12, h: 120, period: 3.4 };
  assert.equal(laserOn(laser, laser.period * 0.49), true);
  assert.equal(laserOn(laser, laser.period * 0.51), false);
  const fourSecondGate = { ...laser, period: 4 };
  assert.equal(laserOn(fourSecondGate, 0), true);
  assert.equal(laserOn(fourSecondGate, 2), false);
});

test("debris falls monotonically and resets above its column", () => {
  const zone: Debris = { x: 100, y: 40, w: 80, h: 140, period: 4 };
  let previous = debrisY(zone, 0);
  for (let time = 0.1; time < zone.period * 0.7; time += 0.1) {
    const current = debrisY(zone, time);
    assert.ok(current > previous, `debris advances at ${time}`);
    previous = current;
  }
  assert.equal(debrisY(zone, zone.period * 0.7), zone.y - 18 * 2);
  assert.ok(debrisY(zone, zone.period * 0.8) < zone.y);
});

test("low gravity makes a held jump rise at least one and a half times higher", () => {
  const apex = (level: Level) => {
    let attempt = makeAttempt(level);
    let highest = attempt.player.y;
    for (let frame = 0; frame < 240; frame++) {
      const player = stepTerrainPlayer(
        attempt.player,
        { left: false, right: false, jump: true },
        1 / 60,
        level,
        frame / 60,
        false,
        false,
      );
      attempt = { ...attempt, player };
      highest = Math.min(highest, player.y);
      if (frame > 1 && player.grounded) break;
    }
    return level.spawn.y - highest;
  };
  const normal = apex(syntheticLevel());
  const lowGravity = apex(
    syntheticLevel({
      gravities: [{ x: 0, y: 0, w: 900, h: 248, scale: 0.35 }],
    }),
  );
  assert.ok(
    lowGravity >= normal * 1.5,
    `low-gravity apex ${lowGravity} must exceed 1.5x normal apex ${normal}`,
  );
});

test("star enemies guard stomps only during their guarded phases", () => {
  const guardedPhases: Record<
    (typeof STAR_ENEMY_KINDS)[number],
    string | undefined
  > = {
    "void-mite": undefined,
    "prism-ray": "dive",
    "tentacle-grub": "strike",
    "gravity-jelly": "bloom",
    "alien-stalker": undefined,
  };
  for (const kind of STAR_ENEMY_KINDS) {
    const enemy: Enemy = { kind, x: 400, y: 248, range: 40 };
    for (let frame = 0; frame < 600; frame++) {
      const time = frame / 60;
      const phase = starEnemyPhase(enemy, time);
      assert.equal(
        starStompGuarded(enemy, time),
        phase === guardedPhases[kind],
        `${kind} guard during ${phase}`,
      );
    }
  }
});

test("the Broodmind adds a second wave and shortens its open window by stage", () => {
  const enemy: Enemy = { kind: "broodmind", x: 700, y: 248, range: 8 };
  for (const hits of [0, 1, 2]) {
    const waves = [
      ...broodmindWaves(enemy, 1.5, hits),
      ...broodmindWaves(enemy, 2.4, hits),
    ];
    assert.equal(waves.length, 1);
  }
  for (const hits of [4, 5]) {
    const waves = [
      ...broodmindWaves(enemy, 1.5, hits),
      ...broodmindWaves(enemy, 2.4, hits),
    ];
    assert.equal(waves.length, 2);
  }
  for (const [hits, openSeconds] of [
    [0, 2.2],
    [2, 2.0],
    [4, 1.8],
  ] as const) {
    let openFrames = 0;
    const steps = BROODMIND_CYCLE * 1000;
    for (let step = 0; step < steps; step++) {
      if (bossPhase(enemy, step / 1000, hits) === "open") openFrames++;
    }
    assert.equal(openFrames / 1000, openSeconds);
  }
});
