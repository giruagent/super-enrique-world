import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { test } from "node:test";
import { LEVELS } from "../src/game/levels/index.ts";

const run = (...args: string[]) =>
  spawnSync(process.execPath, ["scripts/level.ts", ...args], {
    encoding: "utf8",
  });

test("audit reports composition evidence without pretending to judge creativity", (t) => {
  const level = LEVELS.find(({ id }) => id === "candy-market")!;
  const result = run("audit", level.id);
  if ((result.error as (Error & { code?: string }) | null)?.code === "EPERM") {
    t.skip(
      "this sandbox disallows child processes; the CLI is exercised directly",
    );
    return;
  }
  assert.equal(result.status, 0);
  assert.equal(result.stderr, "");
  const elevations = [...new Set(level.platforms.map(({ y }) => y))].sort(
    (a, b) => a - b,
  );
  assert.equal(
    result.stdout,
    JSON.stringify(
      {
        id: level.id,
        width: level.width,
        platforms: level.platforms.length,
        landingElevations: elevations,
        longestFixedDeck: Math.max(
          0,
          ...level.platforms.filter((p) => !p.rebound).map(({ w }) => w),
        ),
        reboundPads: level.platforms.filter((p) => p.rebound !== undefined)
          .length,
        driftDecks: level.platforms.filter((p) => p.drift !== undefined).length,
        surgeZones: level.surges?.length ?? 0,
        mudZones: level.muds?.length ?? 0,
        vineColumns: level.vines?.length ?? 0,
        iceZones: level.ice?.length ?? 0,
        powderZones: level.powders?.length ?? 0,
        gustChannels: level.gusts?.length ?? 0,
        lavaFields: level.lavas?.length ?? 0,
        beltRuns: level.belts?.length ?? 0,
        geyserVents: level.geysers?.length ?? 0,
        gravityZones: level.gravities?.length ?? 0,
        laserGates: level.lasers?.length ?? 0,
        debrisFields: level.debris?.length ?? 0,
        enemyKinds: [...new Set(level.enemies.map(({ kind }) => kind))],
        powerKinds: [...new Set(level.powerUps.map(({ kind }) => kind))],
        checkpoints: level.checkpoints.length,
        stamps: level.stamps.length,
        hotelClues: 0,
        clueNames: [],
        exitGated: false,
        assessment:
          "Composition evidence only; inspect decisions, rewards, recovery and playability through replays and playtesting.",
      },
      null,
      2,
    ) + "\n",
  );
});

test("audit rejects a missing level without partial output", (t) => {
  const result = run("audit");
  if ((result.error as (Error & { code?: string }) | null)?.code === "EPERM") {
    t.skip(
      "this sandbox disallows child processes; the CLI is exercised directly",
    );
    return;
  }
  assert.equal(result.status, 1);
  assert.equal(result.stdout, "");
  assert.equal(
    result.stderr,
    "Provide a level JSON path or a campaign route ID.\n",
  );
});
