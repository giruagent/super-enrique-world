export type Platform = { x: number; y: number; w: number; h: number };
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
  kind: "circle" | "rect" | "line";
  x: number;
  y: number;
  w: number;
  h: number;
  color: string;
  parallax: number;
};

export type Level = {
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
};

export type Rectangle = { x: number; y: number; w: number; h: number };

export function rectanglesOverlap(first: Rectangle, second: Rectangle) {
  return (
    first.x < second.x + second.w &&
    first.x + first.w > second.x &&
    first.y < second.y + second.h &&
    first.y + first.h > second.y
  );
}

export const DYE_STEPS: Level = {
  id: "dye-steps",
  title: "Dye Steps",
  intro:
    "Cross the cloth terraces, light the relay posts, and reach the exchange. Copper stamps are yours to find, but the route is open without them.",
  palette: {
    skyTop: "#202d3b",
    skyMiddle: "#46505a",
    skyBottom: "#c17c4b",
    sun: "#f1c884",
    ridges: ["#36414b", "#303940", "#292f34"],
    platform: "#383a3b",
    platformTop: "#72705e",
    platformMark: "#b1a17c",
    platformSeam: "#474748",
    cloth: "#41415d",
    clothShadow: "#77718a",
    hazard: "#d4834a",
    checkpoint: "#efc776",
    exit: "#e7c77b",
    exitWindow: "#507569",
    stamp: "#e5a85d",
  },
  scenery: [
    {
      kind: "circle",
      x: 376,
      y: 48,
      w: 36,
      h: 36,
      color: "#f1c884",
      parallax: 0.08,
    },
    {
      kind: "line",
      x: 80,
      y: 113,
      w: 42,
      h: 12,
      color: "#c17c4b",
      parallax: 0.2,
    },
    {
      kind: "line",
      x: 250,
      y: 132,
      w: 34,
      h: 10,
      color: "#d4834a",
      parallax: 0.34,
    },
  ],
  width: 2240,
  spawn: { x: 36, y: 204 },
  platforms: [
    { x: 0, y: 230, w: 280, h: 40 },
    { x: 330, y: 210, w: 180, h: 60 },
    { x: 565, y: 185, w: 175, h: 85 },
    { x: 790, y: 220, w: 280, h: 50 },
    { x: 1120, y: 192, w: 175, h: 78 },
    { x: 1350, y: 164, w: 155, h: 106 },
    { x: 1560, y: 210, w: 220, h: 60 },
    { x: 1830, y: 185, w: 160, h: 85 },
    { x: 2040, y: 220, w: 200, h: 50 },
    { x: 395, y: 180, w: 82, h: 12 },
    { x: 1180, y: 162, w: 72, h: 12 },
    { x: 1630, y: 180, w: 86, h: 12 },
  ],
  hazards: [
    { x: 280, w: 50 },
    { x: 510, w: 55 },
    { x: 740, w: 50 },
    { x: 1070, w: 50 },
    { x: 1295, w: 55 },
    { x: 1505, w: 55 },
    { x: 1780, w: 50 },
    { x: 1990, w: 50 },
  ],
  checkpoints: [
    { id: "relay-1", x: 850, y: 220 },
    { id: "relay-2", x: 1605, y: 210 },
  ],
  stamps: [
    { id: "stamp-1", x: 438, y: 156 },
    { id: "stamp-2", x: 1216, y: 138 },
    { id: "stamp-3", x: 1673, y: 156 },
  ],
  exit: { x: 2168, y: 164, w: 34, h: 56 },
};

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
  for (const platform of level.platforms) {
    if (
      ![platform.x, platform.y, platform.w, platform.h].every(
        Number.isFinite,
      ) ||
      platform.w <= 0 ||
      platform.h <= 0 ||
      platform.x < 0 ||
      platform.x + platform.w > level.width
    ) {
      errors.push("Platform geometry is outside level bounds.");
      break;
    }
  }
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
      !["circle", "rect", "line"].includes(shape.kind)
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
  return errors;
}

export type InputState = { left: boolean; right: boolean; jump: boolean };
export type MotionState = {
  x: number;
  y: number;
  vx: number;
  vy: number;
  grounded: boolean;
  jumpHeld: boolean;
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
): MotionState {
  const seconds = Math.min(dt, 1 / 30);
  const direction = Number(input.right) - Number(input.left);
  const vx = direction * PLAYER.speed;
  let vy = state.vy + PLAYER.gravity * seconds;
  let jumpHeld = state.jumpHeld;
  if (input.jump && state.grounded && !jumpHeld) {
    vy = PLAYER.jumpVelocity;
    jumpHeld = true;
  }
  if (!input.jump) jumpHeld = false;
  if (state.vy < -40 && !input.jump) vy = Math.max(vy, -95);
  return {
    ...state,
    x: state.x + vx * seconds,
    y: state.y + vy * seconds,
    vx,
    vy,
    grounded: false,
    jumpHeld,
  };
}

export function stepPlayer(
  state: MotionState,
  input: InputState,
  dt: number,
  level: Level,
): MotionState {
  const previousBottom = state.y + PLAYER.height;
  const next = stepMotion(state, input, dt);
  next.x = Math.max(0, Math.min(level.width - PLAYER.width, next.x));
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
      next.vy = 0;
      next.grounded = true;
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
    checkpointY: level.spawn.y,
    collected: new Set(),
    banked: 0,
    deaths: 0,
  };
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
