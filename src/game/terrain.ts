import {
  PLAYER,
  stepPlayer,
  type InputState,
  type Level,
  type MotionState,
  type Platform,
} from "./model.ts";

export type Ferry = Platform & { travel: number; period: number };

// Flat endpoints leave time to board; interpolation has zero velocity at reversal.
export function ferryBounds(ferry: Ferry, time: number): Platform {
  const phase =
    (((time % ferry.period) + ferry.period) % ferry.period) / ferry.period;
  const leg = phase < 0.5 ? phase * 2 : (1 - phase) * 2;
  const t = Math.max(0, Math.min(1, (leg - 0.14) / 0.72));
  return { ...ferry, x: ferry.x + ferry.travel * t * t * (3 - 2 * t) };
}

export function stepTerrainPlayer(
  state: MotionState,
  input: InputState,
  dt: number,
  level: Level,
  time: number,
  spring: boolean,
  sail: boolean,
) {
  const ferries = level.ferries ?? [];
  const previous = ferries.map((f) => ferryBounds(f, time - dt));
  const current = ferries.map((f) => ferryBounds(f, time));
  const rider = previous.findIndex(
    (p) =>
      state.grounded &&
      Math.abs(state.y + PLAYER.height - p.y) < 0.1 &&
      state.x + PLAYER.width > p.x &&
      state.x < p.x + p.w,
  );
  let carried = state;
  if (rider >= 0) {
    const dx = current[rider]!.x - previous[rider]!.x;
    const candidate = { ...state, x: state.x + dx };
    const blocked = level.platforms.some(
      (p) =>
        p.solid &&
        candidate.x < p.x + p.w &&
        candidate.x + PLAYER.width > p.x &&
        candidate.y < p.y + p.h &&
        candidate.y + PLAYER.height > p.y + 0.1,
    );
    if (!blocked) carried = candidate;
  }
  return stepPlayer(
    carried,
    input,
    dt,
    { ...level, platforms: [...level.platforms, ...current] },
    spring,
    sail,
  );
}
