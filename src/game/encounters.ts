import { PLAYER, rectanglesOverlap, type MotionState } from "./model.ts";

export const ENEMY_KINDS = [
  "reedling",
  "moth",
  "shellbud",
  "tidekeeper",
  "winder",
  "drone",
  "skitter",
  "hopper",
  "licorice-roller",
  "sugar-hopper",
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
export type BossSupply = {
  kind: "shield" | "pulse";
  index: number;
  x: number;
  y: number;
  expiresAt: number;
};
export const SPRING_SECONDS = 5;
export const POWER_RADIUS = 9;

export const BOSS_NAMES = {
  furnace: "Copper Furnace",
  sentinel: "Night Sentinel",
  colossus: "Storm Colossus",
  tidekeeper: "The Tidekeeper",
} as const;

export function bossName(enemy: Enemy) {
  return enemy.kind === "furnace" ||
    enemy.kind === "sentinel" ||
    enemy.kind === "colossus" ||
    enemy.kind === "tidekeeper"
    ? BOSS_NAMES[enemy.kind]
    : undefined;
}

export function bossHealth(enemy: Enemy) {
  return enemy.kind === "colossus" || enemy.kind === "tidekeeper" ? 6 : 3;
}

export const COLOSSUS_CYCLE = 3.5;
export const TIDEKEEPER_CYCLE = 5.4;
export function colossusMotion(time: number) {
  const cycle = Math.floor(time / COLOSSUS_CYCLE);
  const elapsed = time - cycle * COLOSSUS_CYCLE;
  const direction = cycle % 2 === 0 ? 1 : -1;
  const travel = Math.max(0, Math.min(1, (elapsed - 0.8) / 1.25));
  const eased = travel * travel * (3 - 2 * travel);
  return { position: direction * (eased * 2 - 1), direction, elapsed };
}

export function bossPhase(enemy: Enemy, time: number) {
  if (enemy.kind === "tidekeeper") {
    const phase = time % TIDEKEEPER_CYCLE;
    return phase < 1.15
      ? "warning"
      : phase < 2.25
        ? "charge"
        : phase < 4.35
          ? "open"
          : "recover";
  }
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

export function tidekeeperMotion(enemy: Enemy, time: number) {
  const cycle = Math.floor(time / TIDEKEEPER_CYCLE);
  const phase = time - cycle * TIDEKEEPER_CYCLE;
  const direction = cycle % 2 === 0 ? 1 : -1;
  const travel =
    phase < 1.15
      ? 0
      : phase < 2.25
        ? (phase - 1.15) / 1.1
        : phase < 4.35
          ? 1
          : 1 - (phase - 4.35) / (TIDEKEEPER_CYCLE - 4.35);
  const progress = Math.max(0, Math.min(1, travel));
  const eased = progress * progress * (3 - 2 * progress);
  return {
    x: enemy.x + direction * enemy.range * eased,
    direction,
    cycle,
    phase,
  };
}

export function bossGuarded(enemy: Enemy, time: number) {
  return (
    (enemy.kind === "colossus" || enemy.kind === "tidekeeper") &&
    bossPhase(enemy, time) !== "open"
  );
}

export function tidekeeperWave(enemy: Enemy, time: number) {
  if (enemy.kind !== "tidekeeper") return undefined;
  const { cycle, phase, direction, x } = tidekeeperMotion(enemy, time);
  if (phase < 1.15 || phase >= 2.25) return undefined;
  const travel = (phase - 1.15) * 360;
  return {
    x: x + direction * (44 + travel) - 9,
    y: enemy.y - 16,
    w: 18,
    h: 10,
    direction,
    cycle,
  };
}

export function shellbudOpen(enemy: Enemy, time: number) {
  if (enemy.kind !== "shellbud") return false;
  const phase = (((time + enemy.x / 100) % 3.4) + 3.4) % 3.4;
  return phase < 1.6;
}

function licoriceLeg(time: number) {
  const roundTrip = ((time % 6.4) + 6.4) % 6.4;
  const returning = roundTrip >= 3.2;
  return {
    phase: returning ? roundTrip - 3.2 : roundTrip,
    direction: returning ? -1 : 1,
  };
}

export function candyEnemyPhase(enemy: Enemy, time: number) {
  if (enemy.kind === "licorice-roller") {
    const { phase } = licoriceLeg(time);
    return phase < 0.7 ? "windup" : phase < 2.1 ? "roll" : "rest";
  }
  if (enemy.kind === "sugar-hopper") {
    const phase = ((time % 2.8) + 2.8) % 2.8;
    return phase < 0.45 ? "compress" : phase < 1.55 ? "double-hop" : "recover";
  }
  return "patrol";
}

export function candyEnemyMotion(enemy: Enemy, time: number) {
  if (enemy.kind === "licorice-roller") {
    const { phase, direction } = licoriceLeg(time);
    const progress = Math.max(0, Math.min(1, (phase - 0.7) / 1.4));
    return {
      offset: direction * (-enemy.range + 2 * enemy.range * progress),
      lift: 0,
    };
  }
  const phase = ((time % 2.8) + 2.8) % 2.8;
  const hop = phase >= 0.45 && phase < 1.55 ? phase - 0.45 : 0;
  const lift =
    hop < 0.55
      ? 22 * Math.sin((hop / 0.55) * Math.PI)
      : 18 * Math.sin(((hop - 0.55) / 0.55) * Math.PI);
  return {
    offset: Math.sin(time * 1.3) * enemy.range,
    lift: Math.max(0, lift),
  };
}

export function enemyBounds(enemy: Enemy, time: number) {
  const boss = bossName(enemy);
  const drone = enemy.kind === "drone";
  const w =
    enemy.kind === "colossus"
      ? 76
      : enemy.kind === "tidekeeper"
        ? 88
        : boss
          ? 36
          : 20;
  const h =
    enemy.kind === "colossus"
      ? 46
      : enemy.kind === "tidekeeper"
        ? 52
        : boss
          ? 26
          : 14;
  const speed =
    enemy.kind === "skitter" ? 3.6 : drone ? 2.15 : boss ? 1.25 : 1.75;
  const phase = time * speed;
  const shellPhase = (((time + enemy.x / 100) % 3.4) + 3.4) % 3.4;
  const candyMotion =
    enemy.kind === "licorice-roller" || enemy.kind === "sugar-hopper"
      ? candyEnemyMotion(enemy, time)
      : undefined;
  const lift =
    candyMotion?.lift ??
    (enemy.kind === "hopper"
      ? 21 * Math.max(0, Math.sin(phase * 2))
      : drone || enemy.kind === "moth"
        ? -Math.sin(phase * 2) * 7
        : 0);
  return {
    x:
      enemy.kind === "colossus"
        ? enemy.x + colossusMotion(time).position * enemy.range - w / 2
        : enemy.kind === "shellbud"
          ? shellPhase < 1.9
            ? enemy.x
            : enemy.x +
              Math.sin(((shellPhase - 1.9) / 1.5) * Math.PI) * enemy.range
          : enemy.kind === "tidekeeper"
            ? tidekeeperMotion(enemy, time).x - w / 2
            : candyMotion
              ? enemy.x + candyMotion.offset - w / 2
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

export function powerTouches(
  player: MotionState,
  power: Pick<PowerUp, "x" | "y">,
) {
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
