import { stepTerrainPlayer } from "./terrain.ts";
import {
  bossGuarded,
  COLOSSUS_CYCLE,
  bossHealth,
  bossName,
  enemyContact,
  powerTouches,
  SPRING_SECONDS,
  TIDEKEEPER_CYCLE,
  shellbudOpen,
  stompBounce,
  tidekeeperWave,
  type Enemy,
  type PowerUp,
} from "./encounters.ts";
import {
  PLAYER,
  activateCheckpoint,
  collectStamp,
  makeRun,
  playerTouchesExit,
  respawn,
  touchedCheckpoint,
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
  hitGraceUntil: number;
  defeated: ReadonlySet<Enemy>;
  taken: ReadonlySet<PowerUp>;
};

export type RunEvent =
  | { kind: "jump" | "stomp" | "shield-hit" | "retry" | "stamp" | "clear" }
  | { kind: "boss"; name: string; remaining: number }
  | { kind: "exit-locked" }
  | { kind: "power"; power: PowerUp["kind"] }
  | { kind: "relay"; checkpoint: Checkpoint };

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
    hitGraceUntil: 0,
    defeated: new Set(),
    taken: new Set(),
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
  const retry = () => ({
    attempt: {
      ...makeAttempt(level, respawn(attempt.run)),
      defeated: new Set(
        [...attempt.defeated].filter((enemy) => bossName(enemy)),
      ),
      bossHits: attempt.bossHits,
    },
    events: [{ kind: "retry" }] satisfies RunEvent[],
  });
  if (player.y > 300) return retry();
  if (player.vy < attempt.player.vy - 150) events.push({ kind: "jump" });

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
    const wave = tidekeeperWave(enemy, time);
    if (
      wave &&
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
    const contact = enemyContact(
      attempt.player,
      player,
      enemy,
      attempt.time,
      time,
    );
    if (
      contact === "stomp" &&
      enemy.kind === "shellbud" &&
      !shellbudOpen(enemy, time)
    ) {
      next.player = stompBounce(player, enemy, time);
      next.hitGraceUntil = time + 0.3;
      events.push({ kind: "stomp" });
      break;
    }
    if (
      contact === "stomp" &&
      (bossGuarded(enemy, time) ||
        ((enemy.kind === "colossus" || enemy.kind === "tidekeeper") &&
          next.bossAttackCycles.get(enemy) ===
            Math.floor(
              time /
                (enemy.kind === "tidekeeper"
                  ? TIDEKEEPER_CYCLE
                  : COLOSSUS_CYCLE),
            )))
    ) {
      next.player = stompBounce(player, enemy, time);
      next.hitGraceUntil = time + 0.3;
      break;
    }
    if (contact === "stomp") {
      const boss = bossName(enemy);
      if (boss) {
        if (enemy.kind === "colossus" || enemy.kind === "tidekeeper")
          next.bossAttackCycles = new Map([
            ...next.bossAttackCycles,
            [
              enemy,
              Math.floor(
                time /
                  (enemy.kind === "tidekeeper"
                    ? TIDEKEEPER_CYCLE
                    : COLOSSUS_CYCLE),
              ),
            ],
          ]);
        const hits = (next.bossHits.get(enemy) ?? 0) + 1;
        next.bossHits = new Map([...next.bossHits, [enemy, hits]]);
        events.push({
          kind: "boss",
          name: boss,
          remaining: bossHealth(enemy) - hits,
        });
        if (hits >= bossHealth(enemy))
          next.defeated = new Set([...next.defeated, enemy]);
      } else {
        next.defeated = new Set([...next.defeated, enemy]);
        events.push({ kind: "stomp" });
      }
      next.player = stompBounce(player, enemy, time);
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
  } else if (playerTouchesExit(next.player, level)) {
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
