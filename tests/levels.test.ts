import assert from "node:assert/strict";
import { test } from "node:test";
import candyMainReplay from "./fixtures/candy-market-main.json" with { type: "json" };
import cookieMainReplay from "./fixtures/cookie-ovens-main.json" with { type: "json" };
import syrupMainReplay from "./fixtures/syrup-canals-main.json" with { type: "json" };
import spunMainReplay from "./fixtures/spun-sugar-tower-main.json" with { type: "json" };
import moldmasterReplay from "./fixtures/the-moldmaster-replay.json" with { type: "json" };
import foamstepReplay from "./fixtures/foamstep-beach-main.json" with { type: "json" };
import driftwoodReplay from "./fixtures/driftwood-row-main.json" with { type: "json" };
import tidepoolReplay from "./fixtures/tidepool-terrace-main.json" with { type: "json" };
import saltglassReplay from "./fixtures/saltglass-lighthouse-main.json" with { type: "json" };
import saltwardenReplay from "./fixtures/the-saltwarden-main.json" with { type: "json" };
import rootfallReplay from "./fixtures/rootfall-trail-main.json" with { type: "json" };
import fernReplay from "./fixtures/fern-gully-main.json" with { type: "json" };
import thornReplay from "./fixtures/thorn-terrace-main.json" with { type: "json" };
import shrineReplay from "./fixtures/sunken-shrine-main.json" with { type: "json" };
import stranglerReplay from "./fixtures/the-strangler-main.json" with { type: "json" };
import powderPassReplay from "./fixtures/powder-pass-main.json" with { type: "json" };
import icicleHollowReplay from "./fixtures/icicle-hollow-main.json" with { type: "json" };
import whiteoutBasinReplay from "./fixtures/whiteout-basin-main.json" with { type: "json" };
import glacierVaultReplay from "./fixtures/glacier-vault-main.json" with { type: "json" };
import rimewardenReplay from "./fixtures/the-rimewarden-main.json" with { type: "json" };
import cinderSlopeReplay from "./fixtures/cinder-slope-main.json" with { type: "json" };
import basaltGalleriesReplay from "./fixtures/basalt-galleries-main.json" with { type: "json" };
import fumaroleFlatsReplay from "./fixtures/fumarole-flats-main.json" with { type: "json" };
import slagworksReplay from "./fixtures/slagworks-main.json" with { type: "json" };
import emberwrightReplay from "./fixtures/the-emberwright-main.json" with { type: "json" };
import ionRidgeReplay from "./fixtures/ion-ridge-main.json" with { type: "json" };
import asteroidRunReplay from "./fixtures/asteroid-run-main.json" with { type: "json" };
import nebulaReefReplay from "./fixtures/nebula-reef-main.json" with { type: "json" };
import orbitalWreckReplay from "./fixtures/orbital-wreck-main.json" with { type: "json" };
import broodmindReplay from "./fixtures/the-broodmind-main.json" with { type: "json" };
import grandLobbyReplay from "./fixtures/nightbell-grand-lobby-main.json" with { type: "json" };
import serviceStairwellReplay from "./fixtures/nightbell-service-stairwell-main.json" with { type: "json" };
import gildedBallroomReplay from "./fixtures/nightbell-gilded-ballroom-main.json" with { type: "json" };
import quietWingReplay from "./fixtures/nightbell-quiet-wing-main.json" with { type: "json" };
import thirteenthFloorReplay from "./fixtures/nightbell-thirteenth-floor-main.json" with { type: "json" };
import circusCausewayReplay from "./fixtures/lanternwheel-calliope-causeway-main.json" with { type: "json" };
import circusRiggingReplay from "./fixtures/lanternwheel-rigging-arcade-main.json" with { type: "json" };
import circusMidwayReplay from "./fixtures/lanternwheel-mirror-midway-main.json" with { type: "json" };
import circusBigTopReplay from "./fixtures/lanternwheel-painted-bigtop-main.json" with { type: "json" };
import circusLastReplay from "./fixtures/lanternwheel-last-lantern-main.json" with { type: "json" };
import { makeAttempt, stepRun } from "../src/game/run.ts";
import {
  LEVELS,
  getNextLevel,
  getUnlockPrerequisite,
  isLevelUnlocked,
} from "../src/game/levels/index.ts";
import {
  PLAYER,
  playerTouchesExit,
  stepPlayer,
  validateLevel,
} from "../src/game/model.ts";

test("campaign lists the planned districts and unlocks them in order", () => {
  assert.deepEqual(
    LEVELS.map(({ id }) => id),
    [
      "dye-steps",
      "counterweight-yard",
      "roofline-exchange",
      "ember-terminal",
      "storm-crown",
      "lantern-landing",
      "turning-gardens",
      "rainbell-canopy",
      "reservoir-approach",
      "the-tidekeeper",
      "candy-market",
      "cookie-ovens",
      "syrup-canals",
      "spun-sugar-tower",
      "the-moldmaster",
      "foamstep-beach",
      "driftwood-row",
      "tidepool-terrace",
      "saltglass-lighthouse",
      "the-saltwarden",
      "rootfall-trail",
      "fern-gully",
      "thorn-terrace",
      "sunken-shrine",
      "the-strangler",
      "powder-pass",
      "icicle-hollow",
      "whiteout-basin",
      "glacier-vault",
      "the-rimewarden",
      "cinder-slope",
      "basalt-galleries",
      "fumarole-flats",
      "slagworks",
      "the-emberwright",
      "ion-ridge",
      "asteroid-run",
      "nebula-reef",
      "orbital-wreck",
      "the-broodmind",
      "nightbell-grand-lobby",
      "nightbell-service-stairwell",
      "nightbell-gilded-ballroom",
      "nightbell-quiet-wing",
      "nightbell-thirteenth-floor",
      "lanternwheel-calliope-causeway",
      "lanternwheel-rigging-arcade",
      "lanternwheel-mirror-midway",
      "lanternwheel-painted-bigtop",
      "lanternwheel-last-lantern",
    ],
  );
  assert.equal(isLevelUnlocked("dye-steps", []), true);
  assert.equal(isLevelUnlocked("counterweight-yard", []), false);
  assert.equal(isLevelUnlocked("counterweight-yard", ["dye-steps"]), true);
  assert.equal(isLevelUnlocked("roofline-exchange", ["dye-steps"]), false);
  assert.equal(
    isLevelUnlocked("roofline-exchange", ["dye-steps", "counterweight-yard"]),
    true,
  );
  assert.equal(getNextLevel("dye-steps")?.id, "counterweight-yard");
  assert.equal(getNextLevel("counterweight-yard")?.id, "roofline-exchange");
  assert.equal(getNextLevel("storm-crown")?.id, "lantern-landing");
  assert.equal(getNextLevel("the-broodmind")?.id, "nightbell-grand-lobby");
  assert.equal(
    getNextLevel("nightbell-thirteenth-floor")?.id,
    "lanternwheel-calliope-causeway",
  );
  assert.equal(
    isLevelUnlocked("nightbell-grand-lobby", ["the-broodmind"]),
    true,
  );
  assert.equal(getUnlockPrerequisite("dye-steps"), undefined);
  assert.equal(getUnlockPrerequisite("counterweight-yard")?.id, "dye-steps");
  assert.equal(
    getUnlockPrerequisite("roofline-exchange")?.id,
    "counterweight-yard",
  );
  assert.equal(getUnlockPrerequisite("unknown-route"), undefined);
});

test("each route has valid geometry, relays, stamps, namespaced IDs, and its own palette", () => {
  assert.equal(LEVELS.length, 50);
  for (const level of LEVELS) {
    assert.ok(level.title.trim());
    assert.ok(level.intro.trim());
    assert.ok(
      level.scenery.length > 0,
      `${level.id} has original scenery data`,
    );
    assert.deepEqual(validateLevel(level), [], `${level.id} geometry is valid`);
    assert.ok(
      level.checkpoints.length >= 2,
      `${level.id} has safe relay points`,
    );
    assert.equal(
      level.stamps.length,
      3,
      `${level.id} has three optional stamps`,
    );
  }

  const persistentIds = LEVELS.flatMap((level) => [
    ...level.checkpoints.map((checkpoint) => checkpoint.id),
    ...level.stamps.map((stamp) => stamp.id),
  ]);
  assert.equal(new Set(persistentIds).size, persistentIds.length);
  assert.equal(
    new Set(LEVELS.map((level) => level.palette.skyTop)).size,
    LEVELS.length,
    "each district has a distinct sky palette",
  );
});

test("every route has a deterministic no-stamp path to its exit", () => {
  const idle = { left: false, right: false, jump: false };
  const right = { left: false, right: true, jump: false };
  const jumpRight = { left: false, right: true, jump: true };

  for (const level of LEVELS) {
    if (level.id === "the-moldmaster") {
      let attempt = makeAttempt(level);
      let cleared = false;
      for (const segment of moldmasterReplay) {
        for (let frame = 0; frame < segment.frames && !cleared; frame++) {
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
          cleared = result.events.some((event) => event.kind === "clear");
        }
      }
      assert.ok(cleared, `${level.id}: defeats the guardian in simulation`);
      assert.equal(attempt.run.deaths, 0);
      assert.deepEqual([...attempt.bossHits.values()], [6]);
      continue;
    }
    const replayFixtures: Record<
      string,
      readonly {
        frames: number;
        left?: boolean;
        right?: boolean;
        jump?: boolean;
        talk?: boolean;
      }[]
    > = {
      "candy-market": candyMainReplay,
      "cookie-ovens": cookieMainReplay,
      "syrup-canals": syrupMainReplay,
      "spun-sugar-tower": spunMainReplay,
      "foamstep-beach": foamstepReplay,
      "driftwood-row": driftwoodReplay,
      "tidepool-terrace": tidepoolReplay,
      "saltglass-lighthouse": saltglassReplay,
      "the-saltwarden": saltwardenReplay,
      "rootfall-trail": rootfallReplay,
      "fern-gully": fernReplay,
      "thorn-terrace": thornReplay,
      "sunken-shrine": shrineReplay,
      "the-strangler": stranglerReplay,
      "powder-pass": powderPassReplay,
      "icicle-hollow": icicleHollowReplay,
      "whiteout-basin": whiteoutBasinReplay,
      "glacier-vault": glacierVaultReplay,
      "the-rimewarden": rimewardenReplay,
      "cinder-slope": cinderSlopeReplay,
      "basalt-galleries": basaltGalleriesReplay,
      "fumarole-flats": fumaroleFlatsReplay,
      slagworks: slagworksReplay,
      "the-emberwright": emberwrightReplay,
      "ion-ridge": ionRidgeReplay,
      "asteroid-run": asteroidRunReplay,
      "nebula-reef": nebulaReefReplay,
      "orbital-wreck": orbitalWreckReplay,
      "the-broodmind": broodmindReplay,
      "nightbell-grand-lobby": grandLobbyReplay,
      "nightbell-service-stairwell": serviceStairwellReplay,
      "nightbell-gilded-ballroom": gildedBallroomReplay,
      "nightbell-quiet-wing": quietWingReplay,
      "nightbell-thirteenth-floor": thirteenthFloorReplay,
      "lanternwheel-calliope-causeway": circusCausewayReplay,
      "lanternwheel-rigging-arcade": circusRiggingReplay,
      "lanternwheel-mirror-midway": circusMidwayReplay,
      "lanternwheel-painted-bigtop": circusBigTopReplay,
      "lanternwheel-last-lantern": circusLastReplay,
    };
    const fixture = replayFixtures[level.id];
    if (fixture) {
      // These routes combine gummies, short decks, and candy patrols rather
      // than tall terraces. Verify their actual exits through simulation.
      let attempt = makeAttempt(level);
      let cleared = false;
      for (const segment of fixture) {
        for (let frame = 0; frame < segment.frames && !cleared; frame++) {
          const result = stepRun(
            attempt,
            level,
            {
              ...idle,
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
      }
      assert.ok(
        cleared,
        `${level.id}: reaches the exit through the simulation`,
      );
      assert.equal(attempt.run.deaths, 0);
      assert.equal(attempt.run.collected.size, 0);
      if (level.hotel) {
        assert.equal(attempt.foundClues.size, level.hotel.clues.length);
        assert.equal(attempt.taken.size, 0);
      }
      continue;
    }
    const mainPlatforms = level.platforms.filter(
      (platform) => platform.h >= 38,
    );
    assert.ok(mainPlatforms.length >= 2, `${level.id} has a traversable route`);
    let player = {
      x: level.spawn.x,
      y: level.spawn.y,
      vx: 0,
      vy: 0,
      grounded: false,
      jumpHeld: false,
    };
    for (let frame = 0; frame < 30 && !player.grounded; frame++) {
      player = stepPlayer(player, idle, 1 / 60, level);
    }
    assert.ok(player.grounded, `${level.id}: spawn lands on the entrance`);

    for (let index = 0; index < mainPlatforms.length - 1; index++) {
      const platform = mainPlatforms[index]!;
      const launchX = platform.x + platform.w - PLAYER.width - 3;
      for (let frame = 0; frame < 240 && player.x < launchX; frame++) {
        player = stepPlayer(player, right, 1 / 60, level);
      }
      assert.ok(
        player.grounded,
        `${level.id}: reaches launch point ${index + 1}`,
      );
      for (let frame = 0; frame < 36; frame++) {
        player = stepPlayer(player, jumpRight, 1 / 60, level);
      }
      for (let frame = 0; frame < 120 && !player.grounded; frame++) {
        player = stepPlayer(player, right, 1 / 60, level);
      }
      const next = mainPlatforms[index + 1]!;
      assert.ok(
        player.grounded &&
          player.x + PLAYER.width > next.x &&
          player.x < next.x + next.w,
        `${level.id}: lands on route terrace ${index + 2}`,
      );
    }

    for (
      let frame = 0;
      frame < Math.ceil((level.width * 60) / PLAYER.speed) &&
      !playerTouchesExit(player, level);
      frame++
    ) {
      player = stepPlayer(player, right, 1 / 60, level);
    }
    assert.ok(
      playerTouchesExit(player, level),
      `${level.id}: reaches the exit`,
    );
  }
});
