import { stepTerrainPlayer } from "./terrain.ts";
import {
  beachStompGuarded,
  jungleStompGuarded,
  bossGuarded,
  COLOSSUS_CYCLE,
  bossHealth,
  bossName,
  isSixHitBoss,
  candyStompGuarded,
  moldmasterMotion,
  moldmasterWaves,
  MOLDMASTER_CYCLE,
  enemyBounds,
  enemyContact,
  powerTouches,
  SALTWARDEN_CYCLE,
  saltwardenWaves,
  STRANGLER_CYCLE,
  stranglerWaves,
  SPRING_SECONDS,
  TIDEKEEPER_CYCLE,
  FROST_SENTINEL_CYCLE,
  GLACIER_GOLEM_CYCLE,
  RIMEWARDEN_CYCLE,
  FORGE_SENTINEL_CYCLE,
  SLAG_GOLEM_CYCLE,
  EMBERWRIGHT_CYCLE,
  SENTINEL_DRONE_CYCLE,
  HIVE_GUARDIAN_CYCLE,
  BROODMIND_CYCLE,
  HOTEL_BOSS_CYCLE,
  HOTEL_GUARDIAN_CYCLE,
  hotelBossWaves,
  circusBossWaves,
  circusBossCycle,
  circusStompGuarded,
  hotelEnemyStompGuarded,
  isHotelEnemy,
  isHotelGuardian,
  shellbudOpen,
  snowGuardianWaves,
  snowStompGuarded,
  emberGuardianWaves,
  emberStompGuarded,
  emberwrightWaves,
  starGuardianWaves,
  starStompGuarded,
  broodmindWaves,
  rimewardenWaves,
  stompBounce,
  tidekeeperWave,
  type Enemy,
  type BossSupply,
  type PowerUp,
} from "./encounters.ts";
import {
  DEBRIS_SIZE,
  PLAYER,
  activateCheckpoint,
  collectStamp,
  debrisY,
  laserOn,
  lavaSurface,
  makeRun,
  playerTouchesExit,
  respawn,
  touchedCheckpoint,
  hotelClueInRange,
  hotelExitRevealed,
  type Checkpoint,
  type InputState,
  type Level,
  type MotionState,
  type RunState,
} from "./model.ts";

export type Attempt = {
  player: MotionState;
  run: RunState;
  time: number;
  guard: boolean;
  springUntil: number;
  sailUntil: number;
  overdriveUntil: number;
  bossHits: ReadonlyMap<Enemy, number>;
  bossAttackCycles: ReadonlyMap<Enemy, number>;
  bossSupply?: BossSupply;
  bossSupplyIndex: number;
  nextBossSupplyAt?: number;
  pulseCharges: number;
  hitGraceUntil: number;
  defeated: ReadonlySet<Enemy>;
  taken: ReadonlySet<PowerUp>;
  foundClues: ReadonlySet<string>;
};

export type RunEvent =
  | {
      kind:
        | "jump"
        | "bounce"
        | "stomp"
        | "shield-hit"
        | "retry"
        | "stamp"
        | "clear";
    }
  | { kind: "boss"; name: string; remaining: number }
  | { kind: "exit-locked" }
  | { kind: "power"; power: PowerUp["kind"] }
  | { kind: "boss-supply"; state: "spawned" | "collected"; supply: BossSupply }
  | {
      kind: "boss-shot";
      name: string;
      x: number;
      y: number;
      toX: number;
      toY: number;
    }
  | { kind: "relay"; checkpoint: Checkpoint }
  | {
      kind: "clue" | "conversation";
      clue: NonNullable<Level["hotel"]>["clues"][number];
    };

export function makeAttempt(level: Level, run = makeRun(level)): Attempt {
  const player = {
    x: run.checkpointX,
    y: run.checkpointY - PLAYER.height,
    vx: 0,
    vy: 0,
    grounded: level.platforms.some(
      ({ x, y, w }) =>
        x <= run.checkpointX &&
        run.checkpointX < x + w &&
        y === run.checkpointY,
    ),
    jumpHeld: false,
  };
  return {
    run,
    player,
    time: 0,
    guard: false,
    springUntil: 0,
    sailUntil: 0,
    overdriveUntil: 0,
    bossHits: new Map(),
    bossAttackCycles: new Map(),
    bossSupplyIndex: 0,
    pulseCharges: 0,
    hitGraceUntil: 0,
    defeated: new Set(),
    taken: new Set(),
    foundClues: new Set(),
  };
}

export function stepRun(
  attempt: Attempt,
  level: Level,
  input: InputState,
  dt: number,
) {
  const time = attempt.time + dt;
  const player = stepTerrainPlayer(
    attempt.player,
    input,
    dt,
    level,
    time,
    attempt.springUntil > time,
    attempt.sailUntil > time,
  );
  const next = { ...attempt, player, time };
  const events: RunEvent[] = [];
  const damageBoss = (enemy: Enemy, source: "stomp" | "pulse") => {
    const name = bossName(enemy);
    if (!name) return;
    if (isSixHitBoss(enemy) || isHotelGuardian(enemy))
      next.bossAttackCycles = new Map([
        ...next.bossAttackCycles,
        [enemy, Math.floor(time / bossCycleSeconds(enemy))],
      ]);
    const hits = (next.bossHits.get(enemy) ?? 0) + 1;
    next.bossHits = new Map([...next.bossHits, [enemy, hits]]);
    events.push({ kind: "boss", name, remaining: bossHealth(enemy) - hits });
    if (source === "pulse") {
      const bounds = enemyBounds(enemy, time);
      events.push({
        kind: "boss-shot",
        name,
        x: player.x + PLAYER.width / 2,
        y: player.y + PLAYER.height / 2,
        toX: bounds.x + bounds.w / 2,
        toY: bounds.y + bounds.h / 2,
      });
    }
    if (hits >= bossHealth(enemy))
      next.defeated = new Set([...next.defeated, enemy]);
  };
  const retry = () => ({
    attempt: {
      ...makeAttempt(level, respawn(attempt.run)),
      defeated: new Set(
        [...attempt.defeated].filter((enemy) => bossName(enemy)),
      ),
      bossHits: attempt.bossHits,
      foundClues: attempt.foundClues,
    },
    events: [{ kind: "retry" }] satisfies RunEvent[],
  });
  if (player.y > 300) return retry();
  if (
    lavaBurns(player, level, time) ||
    laserBurns(player, level, time) ||
    debrisCrushes(player, level, time)
  )
    return retry();
  if (player.reboundPhase === "launch") events.push({ kind: "bounce" });
  else if (player.vy < attempt.player.vy - 150) events.push({ kind: "jump" });

  if (input.talkPressed && level.hotel) {
    const clue = level.hotel.clues
      .filter((candidate) => hotelClueInRange(candidate, next.player))
      .sort(
        (first, second) =>
          Math.hypot(
            next.player.x + PLAYER.width / 2 - first.x,
            next.player.y + PLAYER.height / 2 - first.y,
          ) -
          Math.hypot(
            next.player.x + PLAYER.width / 2 - second.x,
            next.player.y + PLAYER.height / 2 - second.y,
          ),
      )[0];
    if (clue) {
      if (!next.foundClues.has(clue.id)) {
        next.foundClues = new Set([...next.foundClues, clue.id]);
        events.push({ kind: "clue", clue });
      } else events.push({ kind: "conversation", clue });
    }
  }

  const livingBosses = level.enemies.filter(
    (enemy) => bossName(enemy) && !next.defeated.has(enemy),
  );
  if (livingBosses.length === 0) {
    next.bossSupply = undefined;
    next.nextBossSupplyAt = undefined;
  } else {
    const nearestBoss = livingBosses
      .map((enemy) => {
        const bounds = enemyBounds(enemy, time, next.bossHits.get(enemy) ?? 0);
        return { enemy, center: bounds.x + bounds.w / 2 };
      })
      .sort(
        (first, second) =>
          Math.abs(first.center - (player.x + PLAYER.width / 2)) -
          Math.abs(second.center - (player.x + PLAYER.width / 2)),
      )[0]!;
    if (Math.abs(nearestBoss.center - (player.x + PLAYER.width / 2)) <= 340) {
      if (next.nextBossSupplyAt === undefined)
        next.nextBossSupplyAt = time + 2.5;
      if (!next.bossSupply && time >= next.nextBossSupplyAt) {
        const index = next.bossSupplyIndex;
        const platform = level.platforms
          .filter((item) => item.y === nearestBoss.enemy.y)
          .sort(
            (first, second) =>
              Math.abs(first.x + first.w / 2 - nearestBoss.center) -
              Math.abs(second.x + second.w / 2 - nearestBoss.center),
          )[0];
        if (platform) {
          const side =
            stableRoll(level.id, nearestBoss.enemy.kind, index, "side") < 0.5
              ? -1
              : 1;
          const x = Math.max(
            platform.x + 26,
            Math.min(
              platform.x + platform.w - 26,
              nearestBoss.center + side * 92,
            ),
          );
          const kind = next.guard
            ? "pulse"
            : stableRoll(level.id, nearestBoss.enemy.kind, index, "kind") < 0.5
              ? "shield"
              : "pulse";
          next.bossSupply = {
            kind,
            index,
            x,
            y: platform.y - 12,
            expiresAt: time + 8,
          };
          next.bossSupplyIndex += 1;
          events.push({
            kind: "boss-supply",
            state: "spawned",
            supply: next.bossSupply,
          });
        }
        next.nextBossSupplyAt =
          time +
          12 +
          stableRoll(level.id, nearestBoss.enemy.kind, index, "delay") * 5;
      }
    }
  }
  if (next.bossSupply && time >= next.bossSupply.expiresAt) {
    next.bossSupply = undefined;
  } else if (
    next.bossSupply &&
    powerTouches(player, next.bossSupply) &&
    (next.bossSupply.kind !== "shield" || !next.guard) &&
    (next.bossSupply.kind !== "pulse" || next.pulseCharges < 3)
  ) {
    const supply = next.bossSupply;
    if (supply.kind === "shield") next.guard = true;
    else next.pulseCharges = Math.min(3, next.pulseCharges + 2);
    next.bossSupply = undefined;
    events.push({ kind: "boss-supply", state: "collected", supply });
  }
  if (input.attackPressed && next.pulseCharges > 0) {
    const target = livingBosses
      .map((enemy) => {
        const bounds = enemyBounds(enemy, time, next.bossHits.get(enemy) ?? 0);
        return {
          enemy,
          bounds,
          centerX: bounds.x + bounds.w / 2,
          centerY: bounds.y + bounds.h / 2,
        };
      })
      .filter(
        ({ centerX, centerY }) =>
          Math.abs(centerX - (player.x + PLAYER.width / 2)) <= 330 &&
          Math.abs(centerY - (player.y + PLAYER.height / 2)) <= 100,
      )
      .sort(
        (first, second) =>
          Math.abs(first.centerX - (player.x + PLAYER.width / 2)) -
          Math.abs(second.centerX - (player.x + PLAYER.width / 2)),
      )[0];
    if (
      target &&
      !bossGuarded(target.enemy, time, next.bossHits.get(target.enemy) ?? 0) &&
      !(
        (isSixHitBoss(target.enemy) || isHotelGuardian(target.enemy)) &&
        next.bossAttackCycles.get(target.enemy) ===
          Math.floor(time / bossCycleSeconds(target.enemy))
      )
    ) {
      next.pulseCharges -= 1;
      damageBoss(target.enemy, "pulse");
    }
  }

  for (const power of level.powerUps) {
    if (next.taken.has(power) || !powerTouches(player, power)) continue;
    next.taken = new Set([...next.taken, power]);
    if (power.kind === "guard") next.guard = true;
    else if (power.kind === "spring") next.springUntil = time + SPRING_SECONDS;
    else if (power.kind === "sail") next.sailUntil = time + 7;
    else next.overdriveUntil = time + 5;
    events.push({ kind: "power", power: power.kind });
  }
  for (const enemy of level.enemies) {
    if (next.defeated.has(enemy)) continue;
    const bossHits = next.bossHits.get(enemy) ?? 0;
    const waves = [
      ...(tidekeeperWave(enemy, time) ? [tidekeeperWave(enemy, time)!] : []),
      ...moldmasterWaves(enemy, time, bossHits),
      ...saltwardenWaves(enemy, time, bossHits),
      ...stranglerWaves(enemy, time, bossHits),
      ...snowGuardianWaves(enemy, time, bossHits),
      ...rimewardenWaves(enemy, time, bossHits),
      ...emberGuardianWaves(enemy, time, bossHits),
      ...emberwrightWaves(enemy, time, bossHits),
      ...starGuardianWaves(enemy, time, bossHits),
      ...broodmindWaves(enemy, time, bossHits),
      ...hotelBossWaves(enemy, time, bossHits),
      ...circusBossWaves(enemy, time, bossHits),
    ];
    for (const wave of waves) {
      if (
        player.x < wave.x + wave.w &&
        player.x + PLAYER.width > wave.x &&
        player.y < wave.y + wave.h &&
        player.y + PLAYER.height > wave.y &&
        Math.max(next.hitGraceUntil, next.overdriveUntil) <= time
      ) {
        if (!next.guard) return retry();
        next.guard = false;
        next.hitGraceUntil = time + 1.2;
        events.push({ kind: "shield-hit" });
      }
    }
    const airborneMold =
      enemy.kind === "moldmaster" &&
      moldmasterMotion(enemy, time, bossHits).airborne;
    if (airborneMold) continue;
    const contact = enemyContact(
      attempt.player,
      player,
      enemy,
      attempt.time,
      time,
      bossHits,
    );
    if (
      contact === "stomp" &&
      ((enemy.kind === "shellbud" && !shellbudOpen(enemy, time)) ||
        (isHotelEnemy(enemy) && hotelEnemyStompGuarded(enemy, time)) ||
        circusStompGuarded(enemy, time) ||
        candyStompGuarded(enemy, time) ||
        beachStompGuarded(enemy, time) ||
        jungleStompGuarded(enemy, time) ||
        snowStompGuarded(enemy, time) ||
        emberStompGuarded(enemy, time) ||
        starStompGuarded(enemy, time))
    ) {
      next.player = stompBounce(player, enemy, time, bossHits);
      next.hitGraceUntil = time + 0.3;
      events.push({ kind: "stomp" });
      break;
    }
    if (
      contact === "stomp" &&
      (bossGuarded(enemy, time, bossHits) ||
        ((isSixHitBoss(enemy) || isHotelGuardian(enemy)) &&
          next.bossAttackCycles.get(enemy) ===
            Math.floor(time / bossCycleSeconds(enemy))))
    ) {
      next.player = stompBounce(player, enemy, time, bossHits);
      next.hitGraceUntil = time + 0.3;
      break;
    }
    if (contact === "stomp") {
      const boss = bossName(enemy);
      if (boss) {
        damageBoss(enemy, "stomp");
      } else {
        next.defeated = new Set([...next.defeated, enemy]);
        events.push({ kind: "stomp" });
      }
      next.player = stompBounce(player, enemy, time, bossHits);
      break;
    }
    if (contact === "hit" && isHotelGuardian(enemy)) {
      const bounds = enemyBounds(enemy, time, bossHits);
      const movingLeft = player.x + PLAYER.width / 2 < bounds.x + bounds.w / 2;
      next.player = {
        ...player,
        x: player.x + (movingLeft ? -3 : 3),
        vx: movingLeft ? -110 : 110,
        vy: -105,
        grounded: false,
        jumpHeld: false,
      };
      next.hitGraceUntil = time + 0.45;
      break;
    }
    if (
      contact === null ||
      Math.max(next.hitGraceUntil, next.overdriveUntil) > time
    )
      continue;
    if (!next.guard) return retry();
    next.guard = false;
    next.hitGraceUntil = time + 1.2;
    events.push({ kind: "shield-hit" });
    break;
  }

  const checkpoint = touchedCheckpoint(level, next.run, next.player);
  if (checkpoint) {
    next.run = activateCheckpoint(next.run, checkpoint);
    events.push({ kind: "relay", checkpoint });
  }
  for (const stamp of level.stamps) {
    if (
      next.run.collected.has(stamp.id) ||
      Math.hypot(
        next.player.x + PLAYER.width / 2 - stamp.x,
        next.player.y + PLAYER.height / 2 - stamp.y,
      ) >= 19
    )
      continue;
    next.run = collectStamp(next.run, stamp);
    events.push({ kind: "stamp" });
  }
  const guardians = level.enemies.filter((enemy) => bossName(enemy));
  const guardiansCleared =
    guardians.length > 0 &&
    guardians.every((enemy) => next.defeated.has(enemy));
  if (level.completion === "guardians" && guardiansCleared) {
    events.push({ kind: "clear" });
  } else if (
    (!level.hotel || hotelExitRevealed(level, next.foundClues)) &&
    playerTouchesExit(next.player, level)
  ) {
    if (
      level.enemies.some(
        (enemy) => bossName(enemy) && !next.defeated.has(enemy),
      )
    ) {
      if (!playerTouchesExit(attempt.player, level))
        events.push({ kind: "exit-locked" });
    } else events.push({ kind: "clear" });
  }
  return { attempt: next, events };
}

const BOSS_CYCLE_SECONDS: Partial<Record<Enemy["kind"], number>> = {
  colossus: COLOSSUS_CYCLE,
  tidekeeper: TIDEKEEPER_CYCLE,
  moldmaster: MOLDMASTER_CYCLE,
  saltwarden: SALTWARDEN_CYCLE,
  strangler: STRANGLER_CYCLE,
  "frost-sentinel": FROST_SENTINEL_CYCLE,
  "glacier-golem": GLACIER_GOLEM_CYCLE,
  rimewarden: RIMEWARDEN_CYCLE,
  "forge-sentinel": FORGE_SENTINEL_CYCLE,
  "slag-golem": SLAG_GOLEM_CYCLE,
  emberwright: EMBERWRIGHT_CYCLE,
  "sentinel-drone": SENTINEL_DRONE_CYCLE,
  "hive-guardian": HIVE_GUARDIAN_CYCLE,
  broodmind: BROODMIND_CYCLE,
  "night-manager": HOTEL_BOSS_CYCLE,
  "bell-captain": HOTEL_GUARDIAN_CYCLE,
  "night-porter": HOTEL_GUARDIAN_CYCLE,
};

function bossCycleSeconds(enemy: Enemy) {
  return enemy.kind === "brass-ring-marshal" ||
    enemy.kind === "lanternwheel-keeper"
    ? circusBossCycle(enemy)
    : (BOSS_CYCLE_SECONDS[enemy.kind] ?? COLOSSUS_CYCLE);
}

function lavaBurns(player: MotionState, level: Level, time: number) {
  return (level.lavas ?? []).some(
    (lava) =>
      player.x + PLAYER.width > lava.x &&
      player.x < lava.x + lava.w &&
      player.y + PLAYER.height > lavaSurface(lava, time),
  );
}

function laserBurns(player: MotionState, level: Level, time: number) {
  return (level.lasers ?? []).some(
    (laser) =>
      laserOn(laser, time) &&
      player.x + PLAYER.width > laser.x &&
      player.x < laser.x + laser.w &&
      player.y + PLAYER.height > laser.y &&
      player.y < laser.y + laser.h,
  );
}

function debrisCrushes(player: MotionState, level: Level, time: number) {
  return (level.debris ?? []).some((zone) => {
    if (player.x + PLAYER.width < zone.x || player.x > zone.x + zone.w)
      return false;
    const top = debrisY(zone, time);
    return (
      player.y + PLAYER.height > top &&
      player.y < top + DEBRIS_SIZE &&
      player.y + PLAYER.height > zone.y
    );
  });
}

function stableRoll(
  levelId: string,
  bossKind: string,
  index: number,
  salt: string,
) {
  let hash = 2166136261;
  for (const character of `${levelId}:${bossKind}:${index}:${salt}`) {
    hash ^= character.charCodeAt(0);
    hash = Math.imul(hash, 16777619);
  }
  return (hash >>> 0) / 4294967296;
}
