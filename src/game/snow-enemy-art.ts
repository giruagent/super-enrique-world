// Original Frostfall Range silhouettes. Shape and posture communicate every
// stomp window; cold colour and brief flashes only reinforce those cues.
import {
  bossPhase,
  enemyBounds,
  rimewardenMotion,
  snowEnemyPhase,
  snowGuardianMotion,
  type Enemy,
} from "./encounters.ts";

type Ctx = CanvasRenderingContext2D;
type SnowPhase = ReturnType<typeof snowEnemyPhase>;
type BossPhase = ReturnType<typeof bossPhase>;

function finish(ctx: Ctx, fill: string, outline?: string, width = 0.8) {
  ctx.fillStyle = fill;
  ctx.fill();
  if (outline) {
    ctx.strokeStyle = outline;
    ctx.lineWidth = width;
    ctx.stroke();
  }
}

function oval(
  ctx: Ctx,
  x: number,
  y: number,
  rx: number,
  ry: number,
  fill: string,
  outline?: string,
  rotation = 0,
) {
  ctx.beginPath();
  ctx.ellipse(x, y, rx, ry, rotation, 0, Math.PI * 2);
  finish(ctx, fill, outline);
}

function polygon(
  ctx: Ctx,
  points: readonly number[],
  fill: string,
  outline?: string,
) {
  ctx.beginPath();
  ctx.moveTo(points[0]!, points[1]!);
  for (let index = 2; index < points.length; index += 2)
    ctx.lineTo(points[index]!, points[index + 1]!);
  ctx.closePath();
  finish(ctx, fill, outline);
}

export function drawSnowEnemy(
  ctx: Ctx,
  enemy: Enemy,
  time: number,
  reducedMotion: boolean,
): void {
  const bounds = enemyBounds(enemy, time, 0);
  const phase = snowEnemyPhase(enemy, time);
  const facing =
    enemy.kind === "frost-hare"
      ? phase === "retreat"
        ? -1
        : 1
      : enemy.kind === "rime-ram" &&
          enemyBounds(enemy, time + 1 / 30).x -
            enemyBounds(enemy, time - 1 / 30).x <
            0
        ? -1
        : 1;
  ctx.save();
  ctx.translate(bounds.x, bounds.y);
  if (facing < 0) {
    ctx.translate(bounds.w, 0);
    ctx.scale(-1, 1);
  }
  switch (enemy.kind) {
    case "frost-hare":
      drawFrostHare(ctx, phase, time, reducedMotion);
      break;
    case "icicle-bat":
      drawIcicleBat(ctx, phase, time, reducedMotion);
      break;
    case "snow-burrower":
      drawSnowBurrower(ctx, phase, time, reducedMotion);
      break;
    case "rime-ram":
      drawRimeRam(ctx, phase, reducedMotion);
      break;
    case "blizzard-wisp":
      drawBlizzardWisp(ctx, phase);
      break;
  }
  ctx.restore();
}

function drawFrostHare(
  ctx: Ctx,
  phase: SnowPhase,
  time: number,
  reducedMotion: boolean,
) {
  const crouch = phase === "crouch";
  const bound = phase === "bound";
  const retreat = phase === "retreat";
  const stride = retreat && !reducedMotion ? Math.sin(time * 18) * 1.5 : 0;
  const bodyY =
    (crouch ? 9 : bound ? 6 : 8) +
    (retreat && !reducedMotion ? Math.abs(Math.sin(time * 18)) * 0.35 : 0);
  const outline = "#263d4b";

  if ((bound || retreat) && !reducedMotion) {
    oval(ctx, 1.5, bodyY + 4.1, 1.6, 0.8, "#d6e5e999");
    oval(ctx, 4.1, bodyY + 5, 1.2, 0.6, "#b8ced799");
  }

  if (bound || retreat) {
    polygon(
      ctx,
      [
        16,
        bodyY - 1,
        12.4,
        bodyY - 2,
        12,
        bodyY - 4.5,
        13.8,
        bodyY - 4.1,
        18,
        bodyY - 0.4,
      ],
      "#738d98",
      outline,
    );
    polygon(
      ctx,
      [
        19,
        bodyY - 1,
        16.8,
        bodyY - 2.2,
        16.7,
        bodyY - 4.5,
        18.4,
        bodyY - 4,
        21.6,
        bodyY - 0.1,
      ],
      "#829aa3",
      outline,
    );
    polygon(
      ctx,
      [
        13.1,
        bodyY - 2.2,
        12.8,
        bodyY - 4.2,
        13.8,
        bodyY - 3.8,
        16.7,
        bodyY - 0.8,
      ],
      "#d9eff1",
    );
    polygon(
      ctx,
      [
        17.5,
        bodyY - 2.4,
        17.4,
        bodyY - 4.2,
        18.4,
        bodyY - 3.8,
        20.1,
        bodyY - 0.8,
      ],
      "#d9eff1",
    );
  } else {
    polygon(
      ctx,
      [16, bodyY - 0.7, 15.4, bodyY - 5.5, 16.9, bodyY - 6, 18.4, bodyY - 0.3],
      "#738d98",
      outline,
    );
    polygon(
      ctx,
      [
        19,
        bodyY - 0.6,
        19.4,
        bodyY - 5.9,
        21.4,
        bodyY - 5.4,
        22.1,
        bodyY + 0.1,
      ],
      "#829aa3",
      outline,
    );
    polygon(
      ctx,
      [16, bodyY - 1.4, 15.9, bodyY - 5, 16.7, bodyY - 5.5, 17.4, bodyY - 0.8],
      "#d9eff1",
    );
    polygon(
      ctx,
      [19.8, bodyY - 1.2, 20.1, bodyY - 5.3, 21, bodyY - 5, 21.3, bodyY - 0.6],
      "#d9eff1",
    );
  }

  oval(ctx, 3.4, bodyY + 1.5, 2, 1.9, "#e4eef0", outline);
  oval(ctx, 7.6, bodyY + 1.1, 4.2, 3, "#8299a3", undefined, bound ? -0.12 : 0);
  oval(
    ctx,
    13,
    bodyY,
    bound ? 7.2 : 6.8,
    bound ? 2.8 : 3.1,
    "#a8bdc5",
    outline,
    bound ? -0.1 : 0,
  );
  oval(ctx, 14, bodyY + 1.45, 4.1, 1.15, "#dce8ea");
  oval(ctx, 18.7, bodyY - 0.2, 3.2, 2.7, "#c5d5da", outline);
  oval(ctx, 20.1, bodyY + 0.8, 1.8, 1.2, "#e7eff1");
  polygon(
    ctx,
    [11, bodyY - 0.4, 12, bodyY - 1.2, 13, bodyY - 0.4, 12, bodyY + 0.4],
    "#e2f4f4",
  );

  ctx.fillStyle = "#172c38";
  ctx.fillRect(19.5, bodyY - 0.7, 1, 1);
  ctx.fillStyle = "#f5fbfa";
  ctx.fillRect(19.8, bodyY - 0.5, 0.35, 0.35);
  polygon(
    ctx,
    [21.6, bodyY + 0.8, 23.4, bodyY + 1.2, 21.6, bodyY + 1.6],
    "#d4a0ad",
    outline,
  );
  ctx.strokeStyle = "#405c6b";
  ctx.lineWidth = 0.65;
  ctx.lineCap = "round";
  ctx.beginPath();
  ctx.moveTo(20.7, bodyY + 1.7);
  ctx.lineTo(23.5, bodyY + 2.2);
  ctx.moveTo(20.7, bodyY + 2);
  ctx.lineTo(23, bodyY + 2.8);

  if (bound) {
    ctx.moveTo(8, bodyY + 2.1);
    ctx.lineTo(5, bodyY + 4.7);
    ctx.lineTo(2, bodyY + 5.2);
    ctx.moveTo(16, bodyY + 1.8);
    ctx.lineTo(19, bodyY + 3.8);
    ctx.lineTo(21, bodyY + 4.1);
  } else {
    ctx.moveTo(7.5, bodyY + 2.2);
    ctx.lineTo(6 + stride, 12.6);
    ctx.lineTo(9 + stride, 13.4);
    ctx.moveTo(9.4, bodyY + 2.1);
    ctx.lineTo(11 - stride, 12.5);
    ctx.lineTo(14 - stride, 13.3);
    ctx.moveTo(16.3, bodyY + 1.8);
    ctx.lineTo(17 + stride, 11.5);
    ctx.lineTo(19 + stride, 12.7);
    ctx.moveTo(17.8, bodyY + 1.7);
    ctx.lineTo(19 - stride, 11.8);
    ctx.lineTo(21 - stride, 12.8);
  }
  ctx.stroke();

  if (bound) {
    oval(ctx, 2.8, bodyY + 5.2, 1.8, 0.8, "#647f8b", outline, -0.2);
    oval(ctx, 21, bodyY + 4.1, 1.8, 0.8, "#647f8b", outline, 0.2);
  } else {
    oval(ctx, 7.5 + stride, 13, 2, 0.7, "#647f8b", outline, -0.08);
    oval(ctx, 12.2 - stride, 13, 1.9, 0.7, "#647f8b", outline, 0.08);
    oval(ctx, 18 + stride, 12.5, 1.5, 0.65, "#647f8b", outline, -0.05);
    oval(ctx, 20 - stride, 12.7, 1.4, 0.6, "#647f8b", outline, 0.05);
  }
}

function drawIcicleBat(
  ctx: Ctx,
  phase: SnowPhase,
  time: number,
  reducedMotion: boolean,
) {
  const drop = phase === "drop";
  const crack = phase === "crack";
  const climb = phase === "climb";
  const climbPhase = climb ? ((time % 3.8) - 2.3) / 1.5 : 0;
  const wingLift =
    climb && !reducedMotion && Math.sin(climbPhase * Math.PI * 4) > 0 ? -1 : 0;
  const wingY = drop ? -2 : wingLift;
  polygon(
    ctx,
    drop
      ? [8, 8, 1, 1, 3, 8, 8, 12]
      : [8, 7, 2, 4 + wingY, 1, 9 + wingY, 6, 13, 9, 11],
    "#526f80",
    "#1b3444",
  );
  polygon(
    ctx,
    drop
      ? [14, 8, 21, 1, 19, 8, 14, 12]
      : [14, 7, 20, 4 + wingY, 21, 9 + wingY, 16, 13, 13, 11],
    "#526f80",
    "#1b3444",
  );
  oval(ctx, 11, 9, 3.3, 4.2, "#7994a3", "#1b3444");
  ctx.fillStyle = "#d5e8ee";
  ctx.fillRect(9.5, 8, 1, 1);
  ctx.fillRect(12, 8, 1, 1);
  const left = crack ? 4 : 6;
  const right = crack ? 18 : 16;
  if (drop) {
    polygon(
      ctx,
      [left, 2, right, 2, 15, 7, 12, 3, 10, 8, 8, 3, 6, 6],
      "#b9dce8",
      "#35576a",
    );
  } else {
    polygon(
      ctx,
      [left, 5, left + 1, 1, 9, 4, 11, 0, 13, 4, right - 1, 1, right, 5],
      "#b9dce8",
      "#35576a",
    );
  }
  ctx.strokeStyle = crack ? "#f0fbff" : "#55788b";
  ctx.lineWidth = crack ? 1.2 : 0.8;
  ctx.beginPath();
  ctx.moveTo(11, drop ? 2 : 1);
  ctx.lineTo(10, 4);
  ctx.lineTo(12, 6);
  ctx.moveTo(8, 11);
  ctx.lineTo(7, 13);
  ctx.moveTo(14, 11);
  ctx.lineTo(15, 13);
  ctx.stroke();
}

function drawSnowBurrower(
  ctx: Ctx,
  phase: SnowPhase,
  time: number,
  reducedMotion: boolean,
) {
  const erupt = phase === "erupt";
  const sink = phase === "sink";
  if (erupt || sink) {
    const tip = sink ? 6 : 0;
    polygon(
      ctx,
      [6, 13, 9, tip + 4, 12, tip, 14, tip + 4, 18, 13],
      "#a9c6d2",
      "#29495c",
    );
    polygon(ctx, [3, 11, 2, 6, 6, 9], "#d4e8ee", "#416274");
    polygon(ctx, [17, 8, 21, 4, 21, 10], "#c2dce5", "#416274");
    polygon(ctx, [13, 5, 17, 1, 17, 7], "#e0eef2", "#416274");
    ctx.strokeStyle = "#638a9d";
    ctx.beginPath();
    ctx.moveTo(11, tip + 5);
    ctx.lineTo(9, 11);
    ctx.moveTo(14, tip + 6);
    ctx.lineTo(15, 12);
    ctx.stroke();
    return;
  }
  const rumble = phase === "rumble";
  const shake =
    rumble && !reducedMotion ? (Math.floor(time * 20) % 2 === 0 ? -1 : 1) : 0;
  const lift = rumble ? -1 : 0;
  ctx.save();
  ctx.translate(shake, 0);
  ctx.fillStyle = rumble ? "#a5bac3" : "#91a8b2";
  ctx.beginPath();
  ctx.moveTo(1, 13);
  ctx.quadraticCurveTo(3, 7 + lift, 9, 8 + lift);
  ctx.quadraticCurveTo(12, 6 + lift, 15, 8 + lift);
  ctx.quadraticCurveTo(21, 7 + lift, 23, 13);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = "#365362";
  ctx.lineWidth = 1;
  ctx.stroke();
  const dentBreath = reducedMotion ? 0 : Math.sin(time * 2) * 0.25;
  for (const x of [8, 16]) {
    ctx.beginPath();
    ctx.ellipse(x, 9 + lift, 2.2, 0.9 + dentBreath, 0, 0, Math.PI);
    ctx.stroke();
  }
  ctx.beginPath();
  ctx.moveTo(4, 12);
  ctx.lineTo(7, 11);
  ctx.moveTo(17, 11);
  ctx.lineTo(20, 12);
  if (rumble) {
    ctx.moveTo(11, 7);
    ctx.lineTo(12, 10);
    ctx.lineTo(13, 8);
  }
  ctx.stroke();
  ctx.restore();
}

function drawRimeRam(ctx: Ctx, phase: SnowPhase, reducedMotion: boolean) {
  const paw = phase === "paw";
  const charge = phase === "charge";
  const winded = phase === "winded";
  if (paw && !reducedMotion) {
    oval(ctx, 1.5, 12, 1.5, 1, "#d2e2e799");
    oval(ctx, 4, 10, 1.2, 1, "#b8cfd899");
  }
  if (winded) {
    oval(ctx, 13, 11, 11.5, 2.5, "#718793", "#263f4e");
    oval(ctx, 23, 11, 4.5, 2.2, "#8fa5ae", "#263f4e");
    polygon(ctx, [21, 9, 29, 13, 24, 13, 20, 11], "#c6e1e9", "#395b6c");
    polygon(ctx, [23, 8, 27, 12, 25, 13, 21, 10], "#a9ccd9", "#395b6c");
    ctx.strokeStyle = "#2d4654";
    ctx.beginPath();
    ctx.moveTo(5, 12);
    ctx.lineTo(9, 13);
    ctx.moveTo(12, 12);
    ctx.lineTo(16, 13);
    ctx.stroke();
    return;
  }
  const headY = paw ? 10 : 8;
  oval(
    ctx,
    charge ? 13 : 12,
    charge ? 8 : 7,
    charge ? 12.5 : 10,
    charge ? 4 : 5,
    charge ? "#78909d" : "#8299a4",
    "#263f4e",
  );
  ctx.strokeStyle = "#304b5a";
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(6, 10);
  ctx.lineTo(paw ? 4 : 6, 13.5);
  ctx.moveTo(12, 10);
  ctx.lineTo(charge ? 16 : 13, 13.5);
  ctx.moveTo(17, 10);
  ctx.lineTo(charge ? 20 : 18, 13.5);
  ctx.stroke();
  oval(ctx, 23, headY, 5, 3.4, "#9fb2ba", "#263f4e");
  polygon(
    ctx,
    [21, headY - 3, 29, headY - 6, 26, headY - 1, 29, headY, 23, headY + 1],
    "#c8e5ec",
    "#395b6c",
  );
  polygon(
    ctx,
    [20, headY - 2, 24, headY - 7, 25, headY - 3, 23, headY + 1],
    "#a9d1de",
    "#395b6c",
  );
  ctx.fillStyle = "#152d3a";
  ctx.fillRect(24, headY - 1, 1, 1);
  ctx.strokeStyle = "#c0d2d8";
  ctx.lineWidth = 0.8;
  ctx.beginPath();
  ctx.moveTo(5, 4);
  ctx.quadraticCurveTo(11, 1, 17, 4);
  ctx.moveTo(8, 6);
  ctx.lineTo(15, 6);
  ctx.stroke();
}

function drawBlizzardWisp(ctx: Ctx, phase: SnowPhase) {
  const flare = phase === "flare";
  if (flare) {
    for (let shard = 0; shard < 6; shard++) {
      const angle = (shard * Math.PI) / 3;
      const cos = Math.cos(angle);
      const sin = Math.sin(angle);
      const innerX = 10 + cos * 4;
      const innerY = 7 + sin * 3;
      const tangentX = -sin * 1.3;
      const tangentY = cos * 1.3;
      polygon(
        ctx,
        [
          innerX + tangentX,
          innerY + tangentY,
          10 + cos * 8,
          7 + sin * 6,
          innerX - tangentX,
          innerY - tangentY,
        ],
        "#c4e2ea",
        "#36586a",
      );
    }
    oval(ctx, 10, 7, 2.5, 2, "#476273", "#263f50");
    ctx.strokeStyle = "#789cab";
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.arc(10, 7, 5, 0.2, Math.PI * 1.3);
    ctx.stroke();
    return;
  }
  ctx.strokeStyle = "#a9d8e2";
  ctx.lineWidth = 1.6;
  ctx.lineCap = "round";
  ctx.beginPath();
  ctx.arc(10, 7, 7, -0.4, Math.PI * 0.85);
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(10, 7, 5, Math.PI * 0.75, Math.PI * 1.9);
  ctx.stroke();
  ctx.strokeStyle = "#658b9d";
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.arc(10, 7, 3.5, -0.2, Math.PI * 1.1);
  ctx.stroke();
  oval(ctx, 10, 7, 2.5, 2.2, "#f2fbff", "#658b9d");
  ctx.fillStyle = "#ffffff";
  ctx.fillRect(9.5, 6, 1, 1);
  oval(ctx, 3, 5, 1, 1, "#b7d7e0");
  oval(ctx, 16, 11, 1, 1, "#b7d7e0");
}

function drawCrownFlash(ctx: Ctx, x: number, y: number, impact: number) {
  ctx.save();
  ctx.globalAlpha = impact;
  ctx.strokeStyle = "#f4fdff";
  ctx.lineWidth = 1.4;
  ctx.beginPath();
  ctx.moveTo(x - 7, y);
  ctx.lineTo(x - 2, y + 3);
  ctx.lineTo(x - 5, y + 7);
  ctx.moveTo(x + 6, y + 1);
  ctx.lineTo(x + 1, y + 4);
  ctx.lineTo(x + 5, y + 8);
  ctx.moveTo(x - 2, y + 3);
  ctx.lineTo(x + 1, y + 4);
  ctx.stroke();
  ctx.restore();
}

function drawGuardian(
  ctx: Ctx,
  enemy: Enemy,
  time: number,
  hits: number,
  reducedMotion: boolean,
  hitAge: number,
  direction: number,
  crownX: number,
  crownY: number,
  crownRise: number,
  drawBody: (ctx: Ctx, phase: BossPhase) => void,
) {
  const bounds = enemyBounds(enemy, time, hits);
  const phase = bossPhase(enemy, time, hits);
  const impact =
    hitAge >= 0 && hitAge < 0.42 ? Math.max(0, 1 - hitAge / 0.42) : 0;
  const recoil = reducedMotion ? 0 : -direction * 3 * impact;
  ctx.save();
  ctx.translate(bounds.x + recoil, bounds.y);
  if (direction < 0) {
    ctx.translate(bounds.w, 0);
    ctx.scale(-1, 1);
  }
  drawBody(ctx, phase);
  if (impact > 0)
    drawCrownFlash(
      ctx,
      crownX,
      crownY - (phase === "open" ? crownRise : 0),
      impact,
    );
  ctx.restore();
}

export function drawSnowSentinel(
  ctx: Ctx,
  enemy: Enemy,
  time: number,
  hits: number,
  reducedMotion: boolean,
  hitAge: number,
): void {
  const direction = snowGuardianMotion(enemy, time).direction;
  drawGuardian(
    ctx,
    enemy,
    time,
    hits,
    reducedMotion,
    hitAge,
    direction,
    20,
    3,
    3,
    (local, phase) => drawSentinelBody(local, phase, time, reducedMotion),
  );
}

function drawSentinelBody(
  ctx: Ctx,
  phase: BossPhase,
  time: number,
  reducedMotion: boolean,
) {
  const open = phase === "open";
  const sweep = phase === "charge";
  const crownY = open ? 0 : 3;
  ctx.save();
  if (sweep) {
    ctx.translate(20, 34);
    ctx.rotate(0.08);
    ctx.translate(-20, -34);
  }
  if (phase === "warning") ctx.translate(0, 1);
  ctx.strokeStyle = "#263e4e";
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(14, 25);
  ctx.lineTo(13, 33);
  ctx.moveTo(26, 25);
  ctx.lineTo(27, 33);
  ctx.stroke();
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  if (sweep) {
    ctx.moveTo(29, 13);
    ctx.lineTo(38, 17);
    ctx.moveTo(11, 14);
    ctx.lineTo(7, 22);
  } else {
    ctx.moveTo(11, 13);
    ctx.lineTo(6, 23);
    ctx.moveTo(29, 13);
    ctx.lineTo(34, 23);
  }
  ctx.stroke();
  polygon(
    ctx,
    [12, 9, 28, 9, 32, 27, 25, 29, 20, 27, 15, 29, 8, 27],
    "#6f8b9b",
    "#213b4c",
  );
  for (const [x, y] of [
    [11, 19],
    [17, 20],
    [23, 19],
  ] as const)
    polygon(ctx, [x, y, x + 5, y, x + 3, 31, x + 1, 28], "#a7c4d0", "#36576a");
  oval(ctx, 20, 9, 7, 5.5, "#8da8b4", "#263f50");
  polygon(
    ctx,
    [
      12,
      crownY + 5,
      14,
      crownY,
      18,
      crownY + 4,
      20,
      crownY,
      23,
      crownY + 4,
      27,
      crownY,
      28,
      crownY + 5,
    ],
    open ? "#d8f2f8" : "#91b2c1",
    "#315467",
  );
  ctx.fillStyle = open ? "#fff0b8" : "#263e4a";
  if (open) {
    ctx.shadowColor = "#ffd58a";
    ctx.shadowBlur = reducedMotion ? 4 : 5 + Math.sin(time * 4);
  }
  ctx.fillRect(17, 14, 6, 7);
  ctx.shadowBlur = 0;
  ctx.strokeStyle = open ? "#fff4ca" : "#58717e";
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(16.5, 13.5);
  ctx.lineTo(23.5, 13.5);
  ctx.lineTo(23.5, 21.5);
  ctx.lineTo(16.5, 21.5);
  ctx.closePath();
  ctx.stroke();
  ctx.fillStyle = "#172e3b";
  ctx.fillRect(16, 8, 2, 1);
  ctx.fillRect(22, 8, 2, 1);
  ctx.restore();
}

export function drawGlacierGolem(
  ctx: Ctx,
  enemy: Enemy,
  time: number,
  hits: number,
  reducedMotion: boolean,
  hitAge: number,
): void {
  const direction = snowGuardianMotion(enemy, time).direction;
  drawGuardian(
    ctx,
    enemy,
    time,
    hits,
    reducedMotion,
    hitAge,
    direction,
    23,
    4,
    0,
    (local, phase) => drawGolemBody(local, phase),
  );
}

function drawGolemBody(ctx: Ctx, phase: BossPhase) {
  const open = phase === "open";
  const slam = phase === "charge";
  const armDrop = slam ? 5 : 0;
  ctx.save();
  if (slam) {
    ctx.translate(23, 35);
    ctx.rotate(0.07);
    ctx.translate(-23, -35);
  }
  polygon(
    ctx,
    [5, 15 + armDrop, 12, 13 + armDrop, 14, 25, 8, 30, 2, 27, 1, 21],
    "#7895a5",
    "#263f50",
  );
  polygon(
    ctx,
    [34, 13 + armDrop, 41, 15 + armDrop, 45, 21, 44, 27, 38, 30, 32, 25],
    "#7895a5",
    "#263f50",
  );
  polygon(
    ctx,
    [10, 12, 16, 7, 30, 7, 37, 13, 39, 29, 32, 34, 14, 34, 7, 28],
    "#465761",
    "#203746",
  );
  polygon(
    ctx,
    [12, 19, 20, 15, 34, 18, 35, 30, 27, 33, 14, 30],
    "#596b74",
    "#2c4655",
  );
  if (open) {
    polygon(ctx, [8, 13, 13, 4, 20, 2, 18, 11, 13, 16], "#b5d7e2", "#355a6d");
    polygon(ctx, [26, 2, 34, 5, 39, 14, 32, 16, 27, 11], "#b5d7e2", "#355a6d");
    oval(ctx, 23, 12, 5, 6, "#ffd58a", "#fff0b8");
    ctx.fillStyle = "#fff4ca";
    ctx.fillRect(21, 9, 3, 4);
  } else {
    polygon(
      ctx,
      [8, 13, 13, 4, 23, 1, 34, 5, 39, 14, 30, 12, 23, 8, 16, 12],
      "#9fc4d2",
      "#355a6d",
    );
    ctx.strokeStyle = "#d0e7ed";
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(23, 2);
    ctx.lineTo(21, 7);
    ctx.lineTo(24, 10);
    ctx.stroke();
  }
  ctx.strokeStyle = "#7d9ba9";
  ctx.beginPath();
  ctx.moveTo(12, 22);
  ctx.lineTo(18, 25);
  ctx.lineTo(15, 30);
  ctx.moveTo(33, 20);
  ctx.lineTo(28, 24);
  ctx.lineTo(31, 29);
  ctx.stroke();
  ctx.restore();
}

export function drawRimewarden(
  ctx: Ctx,
  enemy: Enemy,
  time: number,
  hits: number,
  reducedMotion: boolean,
  hitAge: number,
): void {
  const direction = rimewardenMotion(enemy, time).direction;
  drawGuardian(
    ctx,
    enemy,
    time,
    hits,
    reducedMotion,
    hitAge,
    direction,
    44,
    4,
    0,
    (local, phase) => drawRimewardenBody(local, phase, time, reducedMotion),
  );
}

function drawRimewardenBody(
  ctx: Ctx,
  phase: BossPhase,
  time: number,
  reducedMotion: boolean,
) {
  const open = phase === "open";
  const toll = phase === "warning";
  const sweep = phase === "charge";
  ctx.save();
  if (toll) {
    ctx.translate(0, 42);
    ctx.scale(1, 40 / 42);
    ctx.translate(0, -42);
  }
  if (sweep) {
    ctx.translate(44, 41);
    ctx.rotate(0.07);
    ctx.translate(-44, -41);
  }
  ctx.fillStyle = "#8dc6d833";
  ctx.strokeStyle = "#b9e5ef";
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(18, 36);
  ctx.quadraticCurveTo(25, 29, 28, 13);
  ctx.quadraticCurveTo(31, 7, 44, 7);
  ctx.quadraticCurveTo(57, 7, 60, 13);
  ctx.quadraticCurveTo(63, 29, 70, 36);
  ctx.lineTo(73, 40);
  ctx.quadraticCurveTo(44, 42, 15, 40);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();
  ctx.strokeStyle = "#6e9fb366";
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(35, 11);
  ctx.quadraticCurveTo(31, 26, 26, 37);
  ctx.moveTo(53, 11);
  ctx.quadraticCurveTo(57, 26, 62, 37);
  ctx.moveTo(44, 12);
  ctx.lineTo(44, 36);
  ctx.stroke();
  ctx.strokeStyle = open ? "#d8f5fa" : "#8fb9c8";
  ctx.beginPath();
  ctx.ellipse(44, 6, 25, 3, 0, 0, Math.PI * 2);
  ctx.stroke();
  for (let icicle = 0; icicle < 6; icicle++) {
    const x = 24 + icicle * 8;
    const trail = sweep ? -2 : 0;
    polygon(
      ctx,
      [x - 2, 7, x + 2, 7, x + trail, 13 + (icicle % 2)],
      icicle % 2 === 0 ? "#c5e5ed" : "#9fc9d8",
      "#41687b",
    );
  }
  if (open) {
    ctx.shadowColor = "#ffd58a";
    ctx.shadowBlur = reducedMotion ? 5 : 7 + Math.sin(time * 3);
    oval(ctx, 44, 25, 6, 8, "#ffd58a", "#fff0b8");
    ctx.shadowBlur = 0;
    ctx.fillStyle = "#fff4ca";
    ctx.fillRect(42, 20, 3, 7);
  } else {
    oval(ctx, 44, 25, 4, 6, "#294958", "#618a9b");
  }
  if (toll && !reducedMotion) {
    const spread = 34 + (time % 0.9) * 10;
    ctx.strokeStyle = "#b9dce588";
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.arc(44, 24, spread, -0.65, 0.65);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(44, 24, spread, Math.PI - 0.65, Math.PI + 0.65);
    ctx.stroke();
  }
  ctx.restore();
}
