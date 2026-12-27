import type { Ferry } from "./terrain.ts";
import {
  ENEMY_KINDS,
  POWER_KINDS,
  enemyPatrolReach,
  isFlyingEnemy,
  type Enemy,
  type PowerUp,
} from "./encounters.ts";

export type Platform = {
  x: number;
  y: number;
  w: number;
  h: number;
  solid?: boolean;
  rebound?: number;
  /** Signed horizontal carry in logical pixels per second while standing. */
  drift?: number;
};
export type Pickup = { id: string; x: number; y: number };
export type Checkpoint = { id: string; x: number; y: number };
export type LevelPalette = {
  skyTop: string;
  skyMiddle: string;
  skyBottom: string;
  sun: string;
  ridges: [string, string, string];
  platform: string;
  platformTop: string;
  platformMark: string;
  platformSeam: string;
  cloth: string;
  clothShadow: string;
  hazard: string;
  checkpoint: string;
  exit: string;
  exitWindow: string;
  stamp: string;
};
export type SceneryShape = {
  kind: "circle" | "rect" | "line" | "loom" | "hoist";
  x: number;
  y: number;
  w: number;
  h: number;
  color: string;
  parallax: number;
};

export type Surge = {
  x: number;
  y: number;
  w: number;
  h: number;
  strength: number;
  period: number;
};

/** Ground drag zone: damped movement and a shorter jump while standing inside. */
export type Mud = { x: number; y: number; w: number; h: number };

/** Slick deck: builds signed horizontal carry while the player is grounded on it. */
export type Ice = { x: number; y: number; w: number; h: number };
/** Deep powder: damped ground step and a higher jump impulse. */
export type Powder = { x: number; y: number; w: number; h: number };
/** Blizzard channel: airborne push during the first half of its period only. */
export type Gust = {
  x: number;
  y: number;
  w: number;
  h: number;
  direction: 1 | -1;
  strength: number;
  period: number;
};

/** Molten field whose surface rises and falls on a fixed period. */
export type Lava = {
  x: number;
  y: number;
  w: number;
  h: number;
  rise: number;
  period: number;
};
/** Moving floor: shifts a grounded player along `direction` at `speed` px/s. */
export type Belt = {
  x: number;
  y: number;
  w: number;
  h: number;
  direction: 1 | -1;
  speed: number;
};
/** Timed steam vent that launches a grounded player while erupting. */
export type Geyser = {
  x: number;
  y: number;
  w: number;
  h: number;
  period: number;
  strength: number;
};
/** Low-gravity volume: airborne gravity is multiplied by `scale` inside it. */
export type Gravity = {
  x: number;
  y: number;
  w: number;
  h: number;
  scale: number;
};
/** Vertical laser gate: on for the first half of `period`, off for the second half. */
export type Laser = {
  x: number;
  y: number;
  w: number;
  h: number;
  period: number;
};
/** One falling rock per column: falls for 70 % of `period`, then respawns at the top. */
export type Debris = {
  x: number;
  y: number;
  w: number;
  h: number;
  period: number;
};

/** Climbable column: capped fall speed, and Jump climbs instead of jumping. */
export type Vine = { x: number; y: number; w: number; h: number };

export type Level = {
  hotel?: { clues: HotelClue[] };
  ferries?: Ferry[];
  lifts?: (Platform & { travelY: number; period: number })[];
  updrafts?: { x: number; y: number; w: number; h: number; strength: number }[];
  surges?: Surge[];
  muds?: Mud[];
  vines?: Vine[];
  ice?: Ice[];
  powders?: Powder[];
  gusts?: Gust[];
  lavas?: Lava[];
  belts?: Belt[];
  geysers?: Geyser[];
  gravities?: Gravity[];
  lasers?: Laser[];
  debris?: Debris[];
  completion?: "exit" | "guardians";
  id: string;
  title: string;
  intro: string;
  palette: LevelPalette;
  scenery: SceneryShape[];
  width: number;
  spawn: { x: number; y: number };
  platforms: Platform[];
  hazards: { x: number; w: number }[];
  checkpoints: Checkpoint[];
  stamps: Pickup[];
  exit: { x: number; y: number; w: number; h: number };
  enemies: Enemy[];
  powerUps: PowerUp[];
};

export type HotelClue = {
  id: string;
  name: string;
  text: string;
  x: number;
  y: number;
  kind: "staff" | "guest";
};

export function hotelClueInRange(clue: HotelClue, player: MotionState) {
  return (
    Math.hypot(
      player.x + PLAYER.width / 2 - clue.x,
      player.y + PLAYER.height / 2 - clue.y,
    ) <= 48
  );
}

export function hotelExitRevealed(
  level: Level,
  foundClues: ReadonlySet<string>,
) {
  return Boolean(
    level.hotel && level.hotel.clues.every((clue) => foundClues.has(clue.id)),
  );
}

export type Rectangle = { x: number; y: number; w: number; h: number };

export function rectanglesOverlap(first: Rectangle, second: Rectangle) {
  return (
    first.x < second.x + second.w &&
    first.x + first.w > second.x &&
    first.y < second.y + second.h &&
    first.y + first.h > second.y
  );
}

export function gustBlowing(gust: Gust, time: number) {
  const phase =
    (((time % gust.period) + gust.period) % gust.period) / gust.period;
  return phase < 0.5;
}

export function lavaSurface(lava: Lava, time: number) {
  const phase =
    (((time % lava.period) + lava.period) % lava.period) / lava.period;
  return (
    lava.y + lava.h - (lava.rise * (1 - Math.cos(phase * Math.PI * 2))) / 2
  );
}

export function geyserErupting(geyser: Geyser, time: number) {
  const phase =
    (((time % geyser.period) + geyser.period) % geyser.period) / geyser.period;
  return phase < 0.5;
}

export function laserOn(laser: Laser, time: number) {
  return time % laser.period < laser.period / 2;
}

export const DEBRIS_SIZE = 18;

export function debrisY(zone: Debris, time: number) {
  const phase = ((time % zone.period) + zone.period) % zone.period;
  const fall = zone.period * 0.7;
  if (phase >= fall) return zone.y - DEBRIS_SIZE * 2;
  return zone.y + ((zone.h - DEBRIS_SIZE) * phase) / fall;
}

export function validateLevel(level: Level): string[] {
  const errors: string[] = [];
  if (!level.id || !Number.isFinite(level.width) || level.width <= 0) {
    errors.push("Level needs an id and positive width.");
  }
  if (
    !level.title?.trim() ||
    !level.intro?.trim() ||
    !level.palette ||
    !Array.isArray(level.scenery)
  ) {
    errors.push(
      "Level needs a title, introduction, palette, and scenery data.",
    );
  }
  const ids = [
    ...level.checkpoints.map((item) => item.id),
    ...level.stamps.map((item) => item.id),
  ];
  if (new Set(ids).size !== ids.length)
    errors.push("Pickup and checkpoint ids must be unique.");
  if (level.stamps.length !== 3)
    errors.push("A route must define exactly three copper stamps.");
  if (level.hotel) {
    const clueIds = level.hotel.clues.map(({ id }) => id);
    if (
      (clueIds.length !== 2 && clueIds.length !== 3) ||
      new Set(clueIds).size !== clueIds.length ||
      level.hotel.clues.some(
        (clue) =>
          !clue.id.startsWith(`${level.id}-`) ||
          !clue.name.trim() ||
          !clue.text.trim() ||
          !Number.isFinite(clue.x) ||
          !Number.isFinite(clue.y),
      )
    )
      errors.push(
        "Hotel routes need two or three unique, route-prefixed clues.",
      );
    if (
      level.hotel.clues.some(
        (clue) =>
          clue.x < 0 ||
          clue.x > level.width ||
          !level.platforms.some(
            (platform) =>
              platform.solid &&
              platform.x <= clue.x &&
              clue.x <= platform.x + platform.w &&
              platform.y === clue.y,
          ),
      )
    )
      errors.push("Hotel clues must stand on reachable permanent route decks.");
  }
  for (const platform of level.platforms) {
    if (
      ![platform.x, platform.y, platform.w, platform.h].every(
        Number.isFinite,
      ) ||
      platform.w <= 0 ||
      platform.h <= 0 ||
      (platform.rebound !== undefined &&
        (!Number.isFinite(platform.rebound) || platform.rebound <= 0)) ||
      (platform.drift !== undefined &&
        (!Number.isFinite(platform.drift) ||
          platform.drift === 0 ||
          Math.abs(platform.drift) > 60)) ||
      platform.x < 0 ||
      platform.x + platform.w > level.width
    ) {
      errors.push("Platform geometry is outside level bounds.");
      break;
    }
  }
  for (const ferry of level.ferries ?? []) {
    if (
      ![ferry.x, ferry.y, ferry.w, ferry.h, ferry.travel, ferry.period].every(
        Number.isFinite,
      ) ||
      ferry.period < 2 ||
      ferry.travel <= 0 ||
      ferry.w < 44 ||
      ferry.h <= 0 ||
      ferry.x < 0 ||
      ferry.x + ferry.w + ferry.travel > level.width ||
      ferry.y < 30 ||
      ferry.y > 260 ||
      ferry.solid
    )
      errors.push("Ferry geometry or timing is invalid.");
  }
  for (const lift of level.lifts ?? [])
    if (
      ![lift.x, lift.y, lift.w, lift.h, lift.travelY, lift.period].every(
        Number.isFinite,
      ) ||
      lift.w < 44 ||
      lift.travelY <= 0 ||
      lift.period < 2 ||
      lift.x < 0 ||
      lift.x + lift.w > level.width ||
      lift.solid ||
      lift.y - lift.travelY < 24 ||
      lift.y + lift.h > 270
    )
      errors.push("Lift geometry or timing is invalid.");
  for (const zone of level.updrafts ?? [])
    if (
      ![zone.x, zone.y, zone.w, zone.h, zone.strength].every(Number.isFinite) ||
      zone.x < 0 ||
      zone.x + zone.w > level.width ||
      zone.y < 0 ||
      zone.y + zone.h > 300 ||
      zone.w <= 0 ||
      zone.h <= 0 ||
      zone.strength <= 0 ||
      zone.strength > 300
    )
      errors.push("Updraft geometry or strength is invalid.");
  for (const surge of level.surges ?? [])
    if (
      ![surge.x, surge.y, surge.w, surge.h, surge.strength, surge.period].every(
        Number.isFinite,
      ) ||
      surge.x < 0 ||
      surge.x + surge.w > level.width ||
      surge.y < 0 ||
      surge.y + surge.h > 300 ||
      surge.w <= 0 ||
      surge.h <= 0 ||
      surge.strength === 0 ||
      Math.abs(surge.strength) > 240 ||
      surge.period < 2
    )
      errors.push("Surge geometry, strength, or period is invalid.");
  for (const mud of level.muds ?? [])
    if (
      ![mud.x, mud.y, mud.w, mud.h].every(Number.isFinite) ||
      mud.x < 0 ||
      mud.x + mud.w > level.width ||
      mud.y < 0 ||
      mud.y + mud.h > 300 ||
      mud.w < 60 ||
      mud.h <= 0
    )
      errors.push("Mud geometry is invalid or narrower than 60px.");
  for (const vine of level.vines ?? [])
    if (
      ![vine.x, vine.y, vine.w, vine.h].every(Number.isFinite) ||
      vine.x < 0 ||
      vine.x + vine.w > level.width ||
      vine.y < 0 ||
      vine.y + vine.h > 300 ||
      vine.w < 44 ||
      vine.h < 40
    )
      errors.push("Vine geometry is invalid or smaller than 44x40px.");
  for (const zone of level.ice ?? [])
    if (
      ![zone.x, zone.y, zone.w, zone.h].every(Number.isFinite) ||
      zone.x < 0 ||
      zone.x + zone.w > level.width ||
      zone.y < 0 ||
      zone.y + zone.h > 300 ||
      zone.w < 60 ||
      zone.h <= 0
    )
      errors.push("Ice zone geometry is invalid or narrower than 60px.");
  for (const zone of level.powders ?? [])
    if (
      ![zone.x, zone.y, zone.w, zone.h].every(Number.isFinite) ||
      zone.x < 0 ||
      zone.x + zone.w > level.width ||
      zone.y < 0 ||
      zone.y + zone.h > 300 ||
      zone.w < 60 ||
      zone.h <= 0
    )
      errors.push("Powder zone geometry is invalid or narrower than 60px.");
  for (const gust of level.gusts ?? [])
    if (
      ![
        gust.x,
        gust.y,
        gust.w,
        gust.h,
        gust.direction,
        gust.strength,
        gust.period,
      ].every(Number.isFinite) ||
      gust.x < 0 ||
      gust.x + gust.w > level.width ||
      gust.y < 0 ||
      gust.y + gust.h > 300 ||
      gust.w < 80 ||
      gust.h <= 0 ||
      (gust.direction !== 1 && gust.direction !== -1) ||
      gust.strength < 20 ||
      gust.strength > 140 ||
      gust.period < 2.6
    )
      errors.push(
        "Gust channel geometry, direction, strength, or period is invalid.",
      );
  for (const lava of level.lavas ?? [])
    if (
      ![lava.x, lava.y, lava.w, lava.h, lava.rise, lava.period].every(
        Number.isFinite,
      ) ||
      lava.x < 0 ||
      lava.x + lava.w > level.width ||
      lava.y < 0 ||
      lava.y + lava.h > 300 ||
      lava.w < 120 ||
      lava.h < 30 ||
      lava.rise < 20 ||
      lava.rise > 80 ||
      lava.period < 4
    )
      errors.push("Lava field geometry, rise, or period is invalid.");
  for (const belt of level.belts ?? [])
    if (
      ![belt.x, belt.y, belt.w, belt.h, belt.direction, belt.speed].every(
        Number.isFinite,
      ) ||
      belt.x < 0 ||
      belt.x + belt.w > level.width ||
      belt.y < 0 ||
      belt.y + belt.h > 300 ||
      belt.w < 80 ||
      belt.h <= 0 ||
      (belt.direction !== 1 && belt.direction !== -1) ||
      belt.speed < 30 ||
      belt.speed > 90
    )
      errors.push("Belt geometry, direction, or speed is invalid.");
  for (const geyser of level.geysers ?? [])
    if (
      ![
        geyser.x,
        geyser.y,
        geyser.w,
        geyser.h,
        geyser.period,
        geyser.strength,
      ].every(Number.isFinite) ||
      geyser.x < 0 ||
      geyser.x + geyser.w > level.width ||
      geyser.y < 0 ||
      geyser.y + geyser.h > 300 ||
      geyser.w < 60 ||
      geyser.h < 40 ||
      geyser.period < 3 ||
      geyser.period > 6 ||
      geyser.strength < 300 ||
      geyser.strength > 380
    )
      errors.push("Geyser geometry, period, or strength is invalid.");
  for (const zone of level.gravities ?? [])
    if (
      ![zone.x, zone.y, zone.w, zone.h, zone.scale].every(Number.isFinite) ||
      zone.x < 0 ||
      zone.x + zone.w > level.width ||
      zone.y < 0 ||
      zone.y + zone.h > 270 ||
      zone.w < 80 ||
      zone.h < 60 ||
      zone.scale < 0.35 ||
      zone.scale > 0.7
    )
      errors.push("Gravity zone geometry or scale is invalid.");
  for (const laser of level.lasers ?? [])
    if (
      ![laser.x, laser.y, laser.w, laser.h, laser.period].every(
        Number.isFinite,
      ) ||
      laser.x < 0 ||
      laser.x + laser.w > level.width ||
      laser.y < 0 ||
      laser.y + laser.h > 270 ||
      laser.w < 6 ||
      laser.w > 24 ||
      laser.h < 80 ||
      laser.period < 2 ||
      laser.period > 6
    )
      errors.push("Laser gate geometry or period is invalid.");
  for (const zone of level.debris ?? [])
    if (
      ![zone.x, zone.y, zone.w, zone.h, zone.period].every(Number.isFinite) ||
      zone.x < 0 ||
      zone.x + zone.w > level.width ||
      zone.y < 0 ||
      zone.y + zone.h > 270 ||
      zone.w < 60 ||
      zone.h < 100 ||
      zone.period < 2 ||
      zone.period > 5
    )
      errors.push("Debris field geometry or period is invalid.");
  for (const hazard of level.hazards) {
    if (
      !Number.isFinite(hazard.x) ||
      !Number.isFinite(hazard.w) ||
      hazard.x < 0 ||
      hazard.w <= 0 ||
      hazard.x + hazard.w > level.width
    ) {
      errors.push("Hazard geometry is outside level bounds.");
      break;
    }
  }
  for (const shape of level.scenery) {
    if (
      ![shape.x, shape.y, shape.w, shape.h, shape.parallax].every(
        Number.isFinite,
      ) ||
      shape.w <= 0 ||
      shape.h <= 0 ||
      !shape.color ||
      !["circle", "rect", "line", "loom", "hoist"].includes(shape.kind)
    ) {
      errors.push("Scenery geometry is invalid.");
      break;
    }
  }
  for (const checkpoint of level.checkpoints) {
    if (
      checkpoint.x < 0 ||
      checkpoint.x > level.width ||
      !Number.isFinite(checkpoint.y) ||
      !level.platforms.some(
        (platform) =>
          checkpoint.x >= platform.x &&
          checkpoint.x <= platform.x + platform.w &&
          checkpoint.y === platform.y,
      )
    ) {
      errors.push("Checkpoint must stand on a platform inside level bounds.");
      break;
    }
  }
  for (const stamp of level.stamps) {
    if (stamp.x < 0 || stamp.x > level.width || !Number.isFinite(stamp.y)) {
      errors.push("Stamp is outside level bounds.");
      break;
    }
  }
  if (
    !level.platforms.some(
      (p) =>
        level.spawn.x >= p.x &&
        level.spawn.x <= p.x + p.w &&
        Math.abs(level.spawn.y + 22 - p.y) <= 5,
    )
  ) {
    errors.push("Spawn must stand on a platform.");
  }
  if (
    ![level.exit.x, level.exit.y, level.exit.w, level.exit.h].every(
      Number.isFinite,
    ) ||
    level.exit.x < 0 ||
    level.exit.y < 0 ||
    level.exit.w <= 0 ||
    level.exit.h <= 0 ||
    level.exit.x + level.exit.w > level.width
  ) {
    errors.push("Exit is outside level bounds.");
  }
  if (level.id === "lanternwheel-last-lantern") {
    const keeper = level.enemies.find(
      (enemy) => enemy.kind === "lanternwheel-keeper",
    );
    const arenaStart = (keeper?.x ?? level.exit.x) - 100;
    if (
      !keeper ||
      !level.platforms.some(
        (platform) =>
          platform.solid &&
          platform.x <= arenaStart &&
          platform.x + platform.w >= level.exit.x + level.exit.w,
      )
    )
      errors.push(
        "Lanternwheel Keeper needs one continuous permanent arena deck through the exit.",
      );
    if (
      [
        ...(level.belts ?? []),
        ...(level.lifts ?? []),
        ...(level.updrafts ?? []),
      ].some(
        (terrain) =>
          terrain.x < level.exit.x + level.exit.w &&
          terrain.x + terrain.w > arenaStart,
      )
    )
      errors.push(
        "Lanternwheel Keeper arena must stay dry and free of moving traversal terrain.",
      );
    if (
      [...level.stamps, ...level.powerUps].some(
        (pickup) => pickup.x >= arenaStart,
      )
    )
      errors.push("Lanternwheel Keeper rewards must stay before the arena.");
  }
  return [...errors, ...validateEncounters(level)];
}

function validateEncounters(level: Level) {
  const errors: string[] = [];
  for (const enemy of level.enemies) {
    const reach = enemyPatrolReach(enemy);
    const left = enemy.x - reach.left;
    const right = enemy.x + reach.right;
    if (
      !ENEMY_KINDS.includes(enemy.kind) ||
      ![enemy.x, enemy.y, enemy.range].every(Number.isFinite) ||
      enemy.range <= 0 ||
      left < 0 ||
      right > level.width ||
      enemy.y < 21 ||
      enemy.y > 270 ||
      (!isFlyingEnemy(enemy) &&
        !level.platforms.some(
          (p) => p.y === enemy.y && p.x <= left && p.x + p.w >= right,
        ))
    )
      errors.push("Enemy patrol must be supported and within the route.");
  }
  for (const power of level.powerUps) {
    if (
      !POWER_KINDS.includes(power.kind) ||
      ![power.x, power.y].every(Number.isFinite) ||
      power.x < 9 ||
      power.x > level.width - 9 ||
      power.y < 9 ||
      power.y > 270 - 9
    )
      errors.push("Power-up must fit within the route.");
  }
  return errors;
}

export type InputState = {
  left: boolean;
  right: boolean;
  jump: boolean;
  jumpPressed?: boolean;
  attackPressed?: boolean;
  talkPressed?: boolean;
};
export type MotionState = {
  x: number;
  y: number;
  vx: number;
  vy: number;
  grounded: boolean;
  jumpHeld: boolean;
  coyote?: number;
  jumpBuffer?: number;
  reboundPhase?: "launch" | "ascent";
  /** Signed ice carry in px/s, absent when zero. */
  carry?: number;
};
export const PLAYER = {
  width: 14,
  height: 22,
  speed: 118,
  gravity: 580,
  jumpVelocity: -245,
};

export function stepMotion(
  state: MotionState,
  input: InputState,
  dt: number,
  springActive = false,
  sailActive = false,
): MotionState {
  const seconds = Math.min(dt, 1 / 30);
  const direction = Number(input.right) - Number(input.left);
  const vx = direction * PLAYER.speed;
  let vy = state.vy + PLAYER.gravity * seconds;
  let coyote = state.grounded
    ? 0.1
    : Math.max(0, (state.coyote ?? 0) - seconds);
  let jumpBuffer =
    (input.jumpPressed ?? (input.jump && !state.jumpHeld))
      ? 0.12
      : Math.max(0, (state.jumpBuffer ?? 0) - seconds);
  if (jumpBuffer > 0 && coyote > 0) {
    vy = input.jump ? PLAYER.jumpVelocity : -174;
    if (springActive) vy -= input.jump ? 55 : 30;
    coyote = 0;
    jumpBuffer = 0;
  } else if (
    !state.reboundPhase &&
    state.jumpHeld &&
    state.vy < -40 &&
    !input.jump
  ) {
    vy = Math.max(vy, -95);
  }
  if (sailActive && input.jump) vy = Math.min(vy, 75);
  return {
    ...state,
    x: state.x + vx * seconds,
    y: state.y + vy * seconds,
    vx,
    vy,
    grounded: false,
    jumpHeld: input.jump,
    coyote,
    jumpBuffer,
    ...(state.reboundPhase && { reboundPhase: vy < 0 ? "ascent" : undefined }),
  };
}

export function stepPlayer(
  state: MotionState,
  input: InputState,
  dt: number,
  level: Level,
  springActive = false,
  sailActive = false,
): MotionState {
  const previousBottom = state.y + PLAYER.height;
  const next = stepMotion(state, input, dt, springActive, sailActive);
  next.x = Math.max(0, Math.min(level.width - PLAYER.width, next.x));
  for (const platform of level.platforms) {
    if (
      !platform.solid ||
      Math.min(previousBottom, next.y + PLAYER.height) <= platform.y ||
      Math.max(state.y, next.y) >= platform.y + platform.h
    )
      continue;
    if (
      state.x + PLAYER.width <= platform.x &&
      next.x + PLAYER.width > platform.x
    ) {
      next.x = platform.x - PLAYER.width;
      next.vx = 0;
    } else if (
      state.x >= platform.x + platform.w &&
      next.x < platform.x + platform.w
    ) {
      next.x = platform.x + platform.w;
      next.vx = 0;
    }
  }
  for (const platform of level.platforms) {
    const bottom = next.y + PLAYER.height;
    if (
      next.vy >= 0 &&
      previousBottom <= platform.y + 3 &&
      bottom >= platform.y &&
      next.x + PLAYER.width > platform.x &&
      next.x < platform.x + platform.w
    ) {
      next.y = platform.y - PLAYER.height;
      if (platform.rebound !== undefined) {
        next.vy = -platform.rebound;
        next.grounded = false;
        next.coyote = 0;
        next.jumpBuffer = 0;
        next.reboundPhase = "launch";
      } else {
        next.vy = 0;
        next.grounded = true;
      }
    }
  }
  return next;
}

export function playerTouchesExit(player: MotionState, level: Level) {
  return rectanglesOverlap(
    {
      x: player.x,
      y: player.y,
      w: PLAYER.width,
      h: PLAYER.height,
    },
    level.exit,
  );
}

export type RunState = {
  checkpoint: string;
  checkpointX: number;
  checkpointY: number;
  collected: Set<string>;
  banked: number;
  deaths: number;
};
export function makeRun(level: Level): RunState {
  return {
    checkpoint: "entrance",
    checkpointX: level.spawn.x,
    checkpointY: level.spawn.y + PLAYER.height,
    collected: new Set(),
    banked: 0,
    deaths: 0,
  };
}
export function touchedCheckpoint(
  level: Level,
  run: RunState,
  player: MotionState,
) {
  const active = level.checkpoints.findIndex(
    (checkpoint) => checkpoint.id === run.checkpoint,
  );
  const center = player.x + PLAYER.width / 2;
  return level.checkpoints.find(
    (checkpoint, index) =>
      index > active &&
      Math.abs(center - checkpoint.x) < 14 &&
      player.y + PLAYER.height > checkpoint.y - 44 &&
      player.y < checkpoint.y,
  );
}

export function activateCheckpoint(
  run: RunState,
  checkpoint: Checkpoint,
): RunState {
  return {
    ...run,
    checkpoint: checkpoint.id,
    checkpointX: checkpoint.x,
    checkpointY: checkpoint.y,
  };
}
export function collectStamp(run: RunState, stamp: Pickup): RunState {
  const collected = new Set(run.collected);
  collected.add(stamp.id);
  return { ...run, collected };
}
export function respawn(run: RunState): RunState {
  return { ...run, collected: new Set(), deaths: run.deaths + 1 };
}
export function clearRun(run: RunState): RunState {
  return {
    ...run,
    banked: run.banked + run.collected.size,
    collected: new Set(),
  };
}
