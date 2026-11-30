import { PLAYER, rectanglesOverlap, type MotionState } from "./model.ts";

export type Enemy = {
  kind: "winder" | "drone";
  x: number;
  y: number;
  range: number;
};
export type PowerUp = {
  kind: "guard" | "spring";
  x: number;
  y: number;
};
export const SPRING_SECONDS = 5;
export const POWER_RADIUS = 9;

export function enemyBounds(enemy: Enemy, time: number) {
  const drone = enemy.kind === "drone";
  const phase = time * (drone ? 2.15 : 1.75);
  return {
    x: enemy.x + Math.sin(phase) * enemy.range - 10,
    y: enemy.y - 14 + (drone ? Math.sin(phase * 2) * 7 : 0),
    w: 20,
    h: 14,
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
