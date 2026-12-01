import { PLAYER, rectanglesOverlap, type MotionState } from "./model.ts";

export const ENEMY_KINDS = [
  "reedling",
  "moth",
  "winder",
  "drone",
  "skitter",
  "hopper",
  "furnace",
  "sentinel",
  "colossus",
] as const;
export const POWER_KINDS = ["guard", "spring", "sail", "overdrive"] as const;

export type Enemy = {
  kind: (typeof ENEMY_KINDS)[number];
  x: number;
  y: number;
  range: number;
};
export type PowerUp = {
  kind: (typeof POWER_KINDS)[number];
  x: number;
  y: number;
};
export const SPRING_SECONDS = 5;
export const POWER_RADIUS = 9;

export const BOSS_NAMES = {
  furnace: "Copper Furnace",
  sentinel: "Night Sentinel",
  colossus: "Storm Colossus",
} as const;

export function bossName(enemy: Enemy) {
  return enemy.kind === "furnace" ||
    enemy.kind === "sentinel" ||
    enemy.kind === "colossus"
    ? BOSS_NAMES[enemy.kind]
    : undefined;
}

export function bossHealth(enemy: Enemy) {
  return enemy.kind === "colossus" ? 6 : 3;
}

export const COLOSSUS_CYCLE = 3.5;
export function colossusMotion(time: number) {
  const cycle = Math.floor(time / COLOSSUS_CYCLE);
  const elapsed = time - cycle * COLOSSUS_CYCLE;
  const direction = cycle % 2 === 0 ? 1 : -1;
  const travel = Math.max(0, Math.min(1, (elapsed - 0.8) / 1.25));
  const eased = travel * travel * (3 - 2 * travel);
  return { position: direction * (eased * 2 - 1), direction, elapsed };
}

export function bossPhase(enemy: Enemy, time: number) {
  if (enemy.kind !== "colossus") return "open";
  const { elapsed } = colossusMotion(time);
  return elapsed < 0.8
    ? "warning"
    : elapsed < 2.05
      ? "charge"
      : elapsed < 3.25
        ? "open"
        : "recover";
}

export function bossGuarded(enemy: Enemy, time: number) {
  return enemy.kind === "colossus" && bossPhase(enemy, time) !== "open";
}

export function enemyBounds(enemy: Enemy, time: number) {
  const boss = bossName(enemy);
  const drone = enemy.kind === "drone";
  const w = enemy.kind === "colossus" ? 76 : boss ? 36 : 20;
  const h = enemy.kind === "colossus" ? 46 : boss ? 26 : 14;
  const speed =
    enemy.kind === "skitter" ? 3.6 : drone ? 2.15 : boss ? 1.25 : 1.75;
  const phase = time * speed;
  const lift =
    enemy.kind === "hopper"
      ? 21 * Math.max(0, Math.sin(phase * 2))
      : drone || enemy.kind === "moth"
        ? -Math.sin(phase * 2) * 7
        : 0;
  return {
    x:
      enemy.kind === "colossus"
        ? enemy.x + colossusMotion(time).position * enemy.range - w / 2
        : enemy.x +
          (enemy.kind === "reedling" || enemy.kind === "moth"
            ? Math.max(-1, Math.min(1, Math.sin(time * 1.05) * 1.3))
            : Math.sin(phase)) *
            enemy.range -
          w / 2,
    y: enemy.y - h - lift,
    w,
    h,
  };
}

export function powerTouches(player: MotionState, power: PowerUp) {
  return rectanglesOverlap(
    { x: player.x, y: player.y, w: PLAYER.width, h: PLAYER.height },
    {
      x: power.x - POWER_RADIUS,
      y: power.y - POWER_RADIUS,
      w: POWER_RADIUS * 2,
      h: POWER_RADIUS * 2,
    },
  );
}

export function enemyContact(
  previous: MotionState,
  player: MotionState,
  enemy: Enemy,
  previousTime: number,
  time: number,
) {
  const body = enemyBounds(enemy, time);
  const oldBody = enemyBounds(enemy, previousTime);
  const bottom = player.y + PLAYER.height;
  const previousBottom = previous.y + PLAYER.height;
  const stomp =
    player.y > previous.y &&
    previousBottom <= oldBody.y + 2 &&
    bottom >= body.y &&
    player.x + PLAYER.width > body.x + 1 &&
    player.x < body.x + body.w - 1;
  if (stomp) return "stomp";
  return rectanglesOverlap(
    { x: player.x, y: player.y, w: PLAYER.width, h: PLAYER.height },
    body,
  )
    ? "hit"
    : null;
}

export function stompBounce(player: MotionState, enemy: Enemy, time: number) {
  return {
    ...player,
    y: enemyBounds(enemy, time).y - PLAYER.height,
    vy: -174,
    grounded: false,
    coyote: 0,
  };
}
