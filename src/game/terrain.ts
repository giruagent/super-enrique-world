import {
  PLAYER,
  geyserErupting,
  gustBlowing,
  stepPlayer,
  type InputState,
  type Level,
  type MotionState,
  type Platform,
} from "./model.ts";

export type Ferry = Platform & { travel: number; period: number };
export type Lift = Platform & { travelY: number; period: number };

function solidBlocks(level: Level, x: number, y: number) {
  return level.platforms.some(
    (platform) =>
      platform.solid &&
      x < platform.x + platform.w &&
      x + PLAYER.width > platform.x &&
      y < platform.y + platform.h &&
      y + PLAYER.height > platform.y + 0.1,
  );
}

export function liftBounds(lift: Lift, time: number): Platform {
  const phase =
    (((time % lift.period) + lift.period) % lift.period) / lift.period;
  const leg = phase < 0.5 ? phase * 2 : (1 - phase) * 2;
  const t = Math.max(0, Math.min(1, (leg - 0.18) / 0.64));
  return { ...lift, y: lift.y - lift.travelY * t * t * (3 - 2 * t) };
}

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
  const lifts = level.lifts ?? [];
  const previousLifts = lifts.map((l) => liftBounds(l, time - dt));
  const currentLifts = lifts.map((l) => liftBounds(l, time));
  const rider = previous.findIndex(
    (p) =>
      state.grounded &&
      Math.abs(state.y + PLAYER.height - p.y) < 0.1 &&
      state.x + PLAYER.width > p.x &&
      state.x < p.x + p.w,
  );
  const liftRider = previousLifts.findIndex(
    (p) =>
      state.grounded &&
      Math.abs(state.y + PLAYER.height - p.y) < 0.1 &&
      state.x + PLAYER.width > p.x &&
      state.x < p.x + p.w,
  );
  let carried = state;
  if (liftRider >= 0) {
    const dy = currentLifts[liftRider]!.y - previousLifts[liftRider]!.y;
    const candidate = { ...state, y: state.y + dy };
    const blocked = level.platforms.some(
      (p) =>
        p.solid &&
        candidate.x < p.x + p.w &&
        candidate.x + PLAYER.width > p.x &&
        candidate.y < p.y + p.h &&
        candidate.y + PLAYER.height > p.y,
    );
    if (!blocked) carried = candidate;
  }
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
  const movingLevel = {
    ...level,
    platforms: [...level.platforms, ...current, ...currentLifts],
  };
  const driftDeck = level.platforms.find(
    (p) =>
      p.drift !== undefined &&
      carried.grounded &&
      Math.abs(carried.y + PLAYER.height - p.y) < 0.1 &&
      carried.x + PLAYER.width > p.x &&
      carried.x < p.x + p.w,
  );
  let riding = carried;
  if (driftDeck?.drift) {
    const candidate = {
      ...carried,
      x: carried.x + driftDeck.drift * dt,
    };
    const blocked = level.platforms.some(
      (p) =>
        p.solid &&
        candidate.x < p.x + p.w &&
        candidate.x + PLAYER.width > p.x &&
        candidate.y < p.y + p.h &&
        candidate.y + PLAYER.height > p.y + 0.1,
    );
    if (!blocked) riding = candidate;
  }
  const direction = Number(input.right) - Number(input.left);
  const iceZone = (level.ice ?? []).find(
    (zone) =>
      carried.x + PLAYER.width > zone.x &&
      carried.x < zone.x + zone.w &&
      carried.y + PLAYER.height > zone.y &&
      carried.y < zone.y + zone.h,
  );
  let carry = carried.carry ?? 0;
  if (iceZone && carried.grounded) {
    const target = direction * PLAYER.speed * 0.34;
    const limit = 180 * dt;
    carry += Math.max(-limit, Math.min(limit, target - carry));
  } else if (!carried.grounded) {
    const decay = 260 * dt;
    carry = carry > 0 ? Math.max(0, carry - decay) : Math.min(0, carry + decay);
  } else {
    carry = 0;
  }
  const next = stepPlayer(riding, input, dt, movingLevel, spring, sail);
  next.carry = Math.abs(carry) < 0.01 ? undefined : carry;
  if (carry !== 0) {
    const candidate = Math.max(
      0,
      Math.min(level.width - PLAYER.width, next.x + carry * dt),
    );
    if (!solidBlocks(level, candidate, next.y)) next.x = candidate;
  }
  const powder = (level.powders ?? []).find(
    (zone) =>
      riding.x + PLAYER.width > zone.x &&
      riding.x < zone.x + zone.w &&
      riding.y + PLAYER.height > zone.y &&
      riding.y < zone.y + zone.h,
  );
  if (powder && next.grounded) next.x = riding.x + (next.x - riding.x) * 0.7;
  if (powder && state.grounded && input.jump && !state.jumpHeld)
    next.vy = Math.min(next.vy, PLAYER.jumpVelocity * 1.18);
  const updraft = (level.updrafts ?? []).find(
    (z) =>
      carried.x + PLAYER.width > z.x &&
      carried.x < z.x + z.w &&
      carried.y + PLAYER.height > z.y &&
      carried.y < z.y + z.h,
  );
  if (!next.grounded && updraft) next.vy = Math.min(next.vy, -updraft.strength);
  const surge = (level.surges ?? []).find(
    (z) =>
      next.x + PLAYER.width > z.x &&
      next.x < z.x + z.w &&
      next.y + PLAYER.height > z.y &&
      next.y < z.y + z.h,
  );
  if (!next.grounded && surge) {
    const phase =
      (((time % surge.period) + surge.period) % surge.period) / surge.period;
    const pulse = (1 - Math.cos(phase * Math.PI * 2)) / 2;
    next.x = Math.max(
      0,
      Math.min(
        level.width - PLAYER.width,
        next.x +
          Math.sign(surge.strength) * Math.abs(surge.strength) * pulse * dt,
      ),
    );
  }
  const mud = (level.muds ?? []).find(
    (zone) =>
      riding.x + PLAYER.width > zone.x &&
      riding.x < zone.x + zone.w &&
      riding.y + PLAYER.height > zone.y &&
      riding.y < zone.y + zone.h,
  );
  if (mud && next.grounded) {
    // Mud keeps 55% of the step just taken and shortens the jump impulse.
    next.x = riding.x + (next.x - riding.x) * 0.55;
  }
  if (mud && state.grounded && input.jump && !state.jumpHeld)
    next.vy = Math.max(next.vy, PLAYER.jumpVelocity * 0.78);
  const vine = (level.vines ?? []).find(
    (zone) =>
      next.x + PLAYER.width > zone.x &&
      next.x < zone.x + zone.w &&
      next.y + PLAYER.height > zone.y &&
      next.y < zone.y + zone.h,
  );
  if (vine && !next.grounded) {
    // A vine caps the fall and turns held Jump into a controlled climb.
    next.vy = Math.min(next.vy, 55);
    if (input.jump) next.vy = -90;
  }
  const gust = (level.gusts ?? []).find(
    (zone) =>
      next.x + PLAYER.width > zone.x &&
      next.x < zone.x + zone.w &&
      next.y + PLAYER.height > zone.y &&
      next.y < zone.y + zone.h,
  );
  if (!next.grounded && gust && gustBlowing(gust, time)) {
    const candidate = next.x + gust.direction * gust.strength * dt;
    const clamped = Math.max(
      0,
      Math.min(level.width - PLAYER.width, candidate),
    );
    if (!solidBlocks(level, clamped, next.y)) next.x = clamped;
  }
  // Low gravity: the jump impulse is untouched, only the pull is scaled, so a
  // low-gravity jump rises higher and falls slower.
  const gravity = (level.gravities ?? []).find(
    (zone) =>
      next.x + PLAYER.width > zone.x &&
      next.x < zone.x + zone.w &&
      next.y + PLAYER.height > zone.y &&
      next.y < zone.y + zone.h,
  );
  if (gravity && !next.grounded) {
    next.vy -= (1 - gravity.scale) * PLAYER.gravity * dt;
  }
  const belt = (level.belts ?? []).find(
    (zone) =>
      riding.grounded &&
      riding.x + PLAYER.width > zone.x &&
      riding.x < zone.x + zone.w &&
      riding.y + PLAYER.height > zone.y &&
      riding.y < zone.y + zone.h,
  );
  if (belt) {
    const candidate = Math.max(
      0,
      Math.min(
        level.width - PLAYER.width,
        next.x + belt.direction * belt.speed * dt,
      ),
    );
    if (!solidBlocks(level, candidate, next.y)) next.x = candidate;
  }
  const geyser = (level.geysers ?? []).find(
    (zone) =>
      riding.x + PLAYER.width > zone.x &&
      riding.x < zone.x + zone.w &&
      riding.y + PLAYER.height > zone.y &&
      riding.y < zone.y + zone.h,
  );
  if (geyser && riding.grounded && geyserErupting(geyser, time)) {
    next.vy = -geyser.strength;
    next.grounded = false;
  }
  return next;
}
