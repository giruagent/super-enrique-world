import {
  enemyContact,
  powerTouches,
  SPRING_SECONDS,
  stompBounce,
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
  stepPlayer,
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
  hitGraceUntil: number;
  defeated: ReadonlySet<Enemy>;
  taken: ReadonlySet<PowerUp>;
};

export type RunEvent =
  | { kind: "jump" | "stomp" | "shield-hit" | "retry" | "stamp" | "clear" }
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
  const player = stepPlayer(
    attempt.player,
    input,
    dt,
    level,
    attempt.springUntil > time,
  );
  const next = { ...attempt, player, time };
  const events: RunEvent[] = [];
  const retry = () => ({
    attempt: makeAttempt(level, respawn(attempt.run)),
    events: [{ kind: "retry" }] satisfies RunEvent[],
  });
  if (player.y > 300) return retry();
  if (player.vy < attempt.player.vy - 150) events.push({ kind: "jump" });

  for (const power of level.powerUps) {
    if (next.taken.has(power) || !powerTouches(player, power)) continue;
    next.taken = new Set([...next.taken, power]);
    if (power.kind === "guard") next.guard = true;
    else next.springUntil = time + SPRING_SECONDS;
    events.push({ kind: "power", power: power.kind });
  }
  for (const enemy of level.enemies) {
    if (next.defeated.has(enemy)) continue;
    const contact = enemyContact(
      attempt.player,
      player,
      enemy,
      attempt.time,
      time,
    );
    if (contact === "stomp") {
      next.defeated = new Set([...next.defeated, enemy]);
      next.player = stompBounce(player, enemy, time);
      events.push({ kind: "stomp" });
      break;
    }
    if (contact !== "hit" || next.hitGraceUntil > time) continue;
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
  if (playerTouchesExit(next.player, level)) events.push({ kind: "clear" });
  return { attempt: next, events };
}
