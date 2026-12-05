import { WORLDS } from "../src/game/worlds.ts";
import { readFileSync, writeFileSync } from "node:fs";
import { LEVELS } from "../src/game/levels/index.ts";
import { ENEMY_KINDS, POWER_KINDS, bossName } from "../src/game/encounters.ts";
import {
  DEBRIS_SIZE,
  PLAYER,
  debrisY,
  laserOn,
  validateLevel,
  type Level,
  type MotionState,
} from "../src/game/model.ts";
import { makeAttempt, stepRun } from "../src/game/run.ts";

const [command, input, output] = process.argv.slice(2);

function load(file: string): Level {
  return JSON.parse(readFileSync(file, "utf8")) as Level;
}

function replayUsage(player: MotionState, level: Level, time: number) {
  const overlaps = (zone: { x: number; y: number; w: number; h: number }) =>
    player.x + PLAYER.width > zone.x &&
    player.x < zone.x + zone.w &&
    player.y + PLAYER.height > zone.y &&
    player.y < zone.y + zone.h;
  return {
    lowGravityFrames: Number(
      !player.grounded && (level.gravities ?? []).some(overlaps),
    ),
    laserOffFrames: Number(
      (level.lasers ?? []).some(
        (laser) => !laserOn(laser, time) && overlaps(laser),
      ),
    ),
    debrisOverheadFrames: Number(
      (level.debris ?? []).some(
        (zone) =>
          overlaps(zone) && debrisY(zone, time) + DEBRIS_SIZE <= player.y,
      ),
    ),
  };
}

try {
  switch (command) {
    case "catalog":
      console.log(
        JSON.stringify(
          {
            player: PLAYER,
            worlds: WORLDS,
            terrain: {
              ferry: {
                required: ["x", "y", "w", "h", "travel", "period"],
                minPeriod: 2,
                oneWay: true,
              },
              lift: {
                required: ["x", "y", "w", "h", "travelY", "period"],
                minPeriod: 2,
                oneWay: true,
                easedStops: true,
              },
              updraft: {
                required: ["x", "y", "w", "h", "strength"],
                effect: "upward acceleration while airborne",
                gliding: "hold Jump for the existing sail behavior",
              },
              drift: {
                required: ["x", "y", "w", "h", "drift"],
                effect: "horizontal carry while standing on the deck",
                limit: "absolute drift at most 60 logical pixels per second",
              },
              surge: {
                required: ["x", "y", "w", "h", "strength", "period"],
                effect: "eased horizontal push while airborne",
                minPeriod: 2,
                limit:
                  "absolute strength at most 240 logical pixels per second",
              },
              ice: {
                required: ["x", "y", "w", "h"],
                effect: "signed horizontal carry on a slick grounded deck",
                minWidth: 60,
              },
              powder: {
                required: ["x", "y", "w", "h"],
                effect: "70% ground step and 118% jump impulse",
                minWidth: 60,
              },
              gust: {
                required: [
                  "x",
                  "y",
                  "w",
                  "h",
                  "direction",
                  "strength",
                  "period",
                ],
                effect: "airborne push during the first half of each period",
                minWidth: 80,
                directions: [1, -1],
                minStrength: 20,
                maxStrength: 140,
                minPeriod: 2.6,
              },
              lava: {
                required: ["x", "y", "w", "h", "rise", "period"],
                effect: "lethal molten surface with a fixed swell",
                minWidth: 120,
                minHeight: 30,
                minRise: 20,
                maxRise: 80,
                minPeriod: 4,
              },
              belt: {
                required: ["x", "y", "w", "h", "direction", "speed"],
                effect: "horizontal carry while grounded",
                minWidth: 80,
                positiveHeight: true,
                directions: [1, -1],
                minSpeed: 30,
                maxSpeed: 90,
              },
              geyser: {
                required: ["x", "y", "w", "h", "period", "strength"],
                effect: "grounded launch during the eruption half",
                minWidth: 60,
                minHeight: 40,
                minPeriod: 3,
                maxPeriod: 6,
                minStrength: 300,
                maxStrength: 380,
              },
              gravity: {
                required: ["x", "y", "w", "h", "scale"],
                effect: "scaled airborne gravity inside the zone",
                minWidth: 80,
                minHeight: 60,
                minScale: 0.35,
                maxScale: 0.7,
              },
              laser: {
                required: ["x", "y", "w", "h", "period"],
                effect: "lethal vertical gate during the first half",
                minWidth: 6,
                maxWidth: 24,
                minHeight: 80,
                minPeriod: 2,
                maxPeriod: 6,
              },
              debris: {
                required: ["x", "y", "w", "h", "period"],
                effect: "one falling rock per column with a hidden reset",
                minWidth: 60,
                minHeight: 100,
                minPeriod: 2,
                maxPeriod: 5,
              },
            },
            world: { floor: 270, retryBelow: 300, tickHz: 60 },
            enemies: ENEMY_KINDS,
            powers: POWER_KINDS,
            routes: LEVELS.map(
              ({
                id,
                title,
                width,
                palette,
                platforms,
                lifts,
                ferries,
                updrafts,
                surges,
                muds,
                vines,
                ice,
                powders,
                gusts,
                lavas,
                belts,
                geysers,
                gravities,
                lasers,
                debris,
                enemies,
                powerUps,
                hotel,
              }) => ({
                id,
                title,
                width,
                palette,
                mechanics: {
                  ferry: (ferries?.length ?? 0) > 0,
                  lift: (lifts?.length ?? 0) > 0,
                  updraft: (updrafts?.length ?? 0) > 0,
                  drift: platforms.some(
                    (platform) => platform.drift !== undefined,
                  ),
                  surge: (surges?.length ?? 0) > 0,
                  mud: (muds?.length ?? 0) > 0,
                  vine: (vines?.length ?? 0) > 0,
                  ice: (ice?.length ?? 0) > 0,
                  powder: (powders?.length ?? 0) > 0,
                  gust: (gusts?.length ?? 0) > 0,
                  lava: (lavas?.length ?? 0) > 0,
                  belt: (belts?.length ?? 0) > 0,
                  geyser: (geysers?.length ?? 0) > 0,
                  gravity: (gravities?.length ?? 0) > 0,
                  laser: (lasers?.length ?? 0) > 0,
                  debris: (debris?.length ?? 0) > 0,
                  gravityZones: gravities?.length ?? 0,
                  laserGates: lasers?.length ?? 0,
                  debrisFields: debris?.length ?? 0,
                  enemies: [...new Set(enemies.map(({ kind }) => kind))],
                  powerUps: [...new Set(powerUps.map(({ kind }) => kind))],
                  hotelClues: hotel?.clues.length ?? 0,
                  clueNames: hotel?.clues.map(({ name }) => name) ?? [],
                  exitGated: Boolean(hotel),
                },
              }),
            ),
          },
          null,
          2,
        ),
      );
      break;
    case "new": {
      if (
        !input ||
        !/^[a-z][a-z0-9]*(?:-[a-z0-9]+)*$/.test(input) ||
        !output ||
        LEVELS.some((level) => level.id === input)
      )
        throw new Error("Use a new kebab-case ID and an output JSON path.");
      const template = structuredClone(LEVELS[0]!);
      template.id = input;
      template.title = input
        .split("-")
        .map((word) => word[0]!.toUpperCase() + word.slice(1))
        .join(" ");
      template.intro = "Follow the relay lanterns to the signal launch tower.";
      template.checkpoints.forEach(
        (item, index) => (item.id = `${input}-relay-${index + 1}`),
      );
      template.stamps.forEach(
        (item, index) => (item.id = `${input}-stamp-${index + 1}`),
      );
      writeFileSync(output, JSON.stringify(template, null, 2) + "\n", {
        flag: "wx",
      });
      console.log(
        `Starter geometry written to ${output}. Redesign the route before adding it to the campaign.`,
      );
      break;
    }
    case "audit": {
      if (!input)
        throw new Error("Provide a level JSON path or a campaign route ID.");
      const level = LEVELS.find((route) => route.id === input) ?? load(input);
      const errors = validateLevel(level);
      if (errors.length) throw new Error(errors.join("\n"));
      console.log(
        JSON.stringify(
          {
            id: level.id,
            width: level.width,
            platforms: level.platforms.length,
            landingElevations: [
              ...new Set(level.platforms.map(({ y }) => y)),
            ].sort((a, b) => a - b),
            longestFixedDeck: Math.max(
              0,
              ...level.platforms
                .filter((platform) => !platform.rebound)
                .map(({ w }) => w),
            ),
            reboundPads: level.platforms.filter(
              (platform) => platform.rebound !== undefined,
            ).length,
            driftDecks: level.platforms.filter(
              (platform) => platform.drift !== undefined,
            ).length,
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
            hotelClues: level.hotel?.clues.length ?? 0,
            clueNames: level.hotel?.clues.map(({ name }) => name) ?? [],
            exitGated: Boolean(level.hotel),
            assessment:
              "Composition evidence only; inspect decisions, rewards, recovery and playability through replays and playtesting.",
          },
          null,
          2,
        ),
      );
      break;
    }
    case "validate":
    case "replay": {
      if (!input)
        throw new Error("Provide a level JSON path or a campaign route ID.");
      const existing = LEVELS.find((level) => level.id === input);
      const level = existing ?? load(input);
      const errors = validateLevel(level);
      if (!existing) {
        const ids = LEVELS.flatMap((route) =>
          [...route.checkpoints, ...route.stamps].map((item) => item.id),
        );
        if (LEVELS.some((route) => route.id === level.id))
          errors.push("Route ID already exists.");
        for (const item of [...level.checkpoints, ...level.stamps]) {
          if (!item.id.startsWith(level.id + "-") || ids.includes(item.id))
            errors.push(`Invalid or reused ID: ${item.id}`);
        }
      }
      if (errors.length) throw new Error(errors.join("\n"));
      if (command === "validate") {
        console.log(
          JSON.stringify(
            {
              id: level.id,
              gravityZones: level.gravities?.length ?? 0,
              laserGates: level.lasers?.length ?? 0,
              debrisFields: level.debris?.length ?? 0,
              hotelClues: level.hotel?.clues.length ?? 0,
              exitGatedByAllClues: Boolean(level.hotel),
              requiredClueCount: level.hotel?.clues.length ?? 0,
              terrain: level.platforms.map(({ x, y, w, solid }) => ({
                from: x,
                to: x + w,
                y,
                solid: Boolean(solid),
              })),
              movingTerrain: {
                ferries: (level.ferries ?? []).map(
                  ({ x, y, w, h, travel, period }) => ({
                    from: x,
                    to: x + w + travel,
                    y,
                    h,
                    period,
                  }),
                ),
                lifts: (level.lifts ?? []).map(
                  ({ x, y, w, h, travelY, period }) => ({
                    from: x,
                    to: x + w,
                    highestY: y - travelY,
                    lowestY: y,
                    h,
                    period,
                  }),
                ),
              },
              updrafts: (level.updrafts ?? []).map(
                ({ x, y, w, h, strength }) => ({
                  x,
                  y,
                  w,
                  h,
                  strength,
                }),
              ),
              drifts: level.platforms
                .filter((platform) => platform.drift !== undefined)
                .map(({ x, y, w, drift }) => ({ x, y, w, drift })),
              muds: (level.muds ?? []).map(({ x, y, w, h }) => ({
                x,
                y,
                w,
                h,
              })),
              vines: (level.vines ?? []).map(({ x, y, w, h }) => ({
                x,
                y,
                w,
                h,
              })),
              ice: (level.ice ?? []).map(({ x, y, w, h }) => ({
                x,
                y,
                w,
                h,
              })),
              powders: (level.powders ?? []).map(({ x, y, w, h }) => ({
                x,
                y,
                w,
                h,
              })),
              gusts: (level.gusts ?? []).map(
                ({ x, y, w, h, direction, strength, period }) => ({
                  x,
                  y,
                  w,
                  h,
                  direction,
                  strength,
                  period,
                }),
              ),
              lavas: (level.lavas ?? []).map(
                ({ x, y, w, h, rise, period }) => ({
                  x,
                  y,
                  w,
                  h,
                  rise,
                  period,
                }),
              ),
              belts: (level.belts ?? []).map(
                ({ x, y, w, h, direction, speed }) => ({
                  x,
                  y,
                  w,
                  h,
                  direction,
                  speed,
                }),
              ),
              geysers: (level.geysers ?? []).map(
                ({ x, y, w, h, period, strength }) => ({
                  x,
                  y,
                  w,
                  h,
                  period,
                  strength,
                }),
              ),
              gravities: (level.gravities ?? []).map(
                ({ x, y, w, h, scale }) => ({ x, y, w, h, scale }),
              ),
              lasers: (level.lasers ?? []).map(({ x, y, w, h, period }) => ({
                x,
                y,
                w,
                h,
                period,
              })),
              debris: (level.debris ?? []).map(({ x, y, w, h, period }) => ({
                x,
                y,
                w,
                h,
                period,
              })),
              surges: (level.surges ?? []).map(
                ({ x, y, w, h, strength, period }) => ({
                  x,
                  y,
                  w,
                  h,
                  strength,
                  period,
                }),
              ),
              gaps: level.hazards.map(({ x, w }) => ({ from: x, to: x + w })),
              guardians: level.enemies.flatMap(
                (enemy) => bossName(enemy) ?? [],
              ),
            },
            null,
            2,
          ),
        );
        break;
      }
      if (!output) throw new Error("Provide a replay JSON path.");
      const segments: unknown = JSON.parse(readFileSync(output, "utf8"));
      if (!Array.isArray(segments))
        throw new Error("Replay must contain an array of input segments.");
      let attempt = makeAttempt(level);
      let frames = 0;
      let cleared = false;
      const usage = {
        lowGravityFrames: 0,
        laserOffFrames: 0,
        debrisOverheadFrames: 0,
      };
      for (const {
        frames: count,
        left = false,
        right = false,
        jump = false,
        talk = false,
      } of segments) {
        if (
          !Number.isInteger(count) ||
          count < 1 ||
          frames + count > 36000 ||
          ![left, right, jump, talk].every(
            (value) => typeof value === "boolean",
          )
        )
          throw new Error("Invalid replay input or frame budget exceeded.");
        for (let frame = 0; frame < count; frame++) {
          frames++;
          const result = stepRun(
            attempt,
            level,
            { left, right, jump, talkPressed: talk },
            1 / 60,
          );
          attempt = result.attempt;
          const frameUsage = replayUsage(attempt.player, level, attempt.time);
          usage.lowGravityFrames += frameUsage.lowGravityFrames;
          usage.laserOffFrames += frameUsage.laserOffFrames;
          usage.debrisOverheadFrames += frameUsage.debrisOverheadFrames;
          cleared = result.events.some((event) => event.kind === "clear");
          if (cleared) break;
        }
        if (cleared) break;
      }
      console.log(
        JSON.stringify(
          {
            cleared,
            frames,
            retries: attempt.run.deaths,
            ...usage,
            stamps: [...attempt.run.collected],
            clues: [...attempt.foundClues],
            defeated: [...attempt.defeated].map(
              (enemy) => bossName(enemy) ?? enemy.kind,
            ),
            player: { x: attempt.player.x, y: attempt.player.y },
          },
          null,
          2,
        ),
      );
      process.exitCode = cleared ? 0 : 1;
      break;
    }
    default:
      throw new Error(
        "Usage: npm run level -- catalog | new ID FILE | audit LEVEL | validate LEVEL | replay LEVEL INPUTS",
      );
  }
} catch (error) {
  console.error(error instanceof Error ? error.message : error);
  process.exitCode = 1;
}
