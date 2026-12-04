// Original Ember Caldera silhouettes. Phase is carried by posture: folded bat
// blades, opening crab seams, flaring wisp rings, compressed hounds, and the
// guardians' moving hammer, cage and anvil crown remain readable without hue.
import {
  bossPhase,
  emberEnemyMotion,
  emberEnemyPhase,
  emberGuardianMotion,
  emberwrightMotion,
  enemyBounds,
  type Enemy,
} from "./encounters.ts";

type Ctx = CanvasRenderingContext2D;
type EmberPhase = ReturnType<typeof emberEnemyPhase>;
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

function facing(enemy: Enemy, time: number) {
  if (
    enemy.kind !== "ember-slug" &&
    enemy.kind !== "cinder-bat" &&
    enemy.kind !== "obsidian-hound"
  )
    return 1;
  const current = emberEnemyMotion(enemy, time).offset;
  const ahead = emberEnemyMotion(enemy, time + 1 / 30).offset;
  const behind = emberEnemyMotion(enemy, time - 1 / 30).offset;
  const travel =
    Math.abs(ahead - current) > 0.001 ? ahead - current : current - behind;
  return travel < -0.001 ? -1 : 1;
}

export function drawEmberEnemy(
  ctx: Ctx,
  enemy: Enemy,
  time: number,
  reducedMotion: boolean,
): void {
  const bounds = enemyBounds(enemy, time, 0);
  const phase = emberEnemyPhase(enemy, time);
  ctx.save();
  ctx.translate(bounds.x, bounds.y);
  if (facing(enemy, time) < 0) {
    ctx.translate(bounds.w, 0);
    ctx.scale(-1, 1);
  }
  switch (enemy.kind) {
    case "ember-slug":
      drawEmberSlug(ctx, phase, reducedMotion);
      break;
    case "cinder-bat":
      drawCinderBat(ctx, phase, reducedMotion);
      break;
    case "magma-crab":
      drawMagmaCrab(ctx, phase);
      break;
    case "ash-wisp":
      drawAshWisp(ctx, phase, reducedMotion);
      break;
    case "obsidian-hound":
      drawObsidianHound(ctx, phase, time, reducedMotion);
      break;
  }
  ctx.restore();
}

function drawEmberSlug(ctx: Ctx, phase: EmberPhase, reducedMotion: boolean) {
  const pulse = phase === "pulse";
  ctx.strokeStyle = "#241813";
  ctx.lineWidth = 1.3;
  ctx.beginPath();
  for (let foot = 0; foot < 4; foot++) {
    const x = 4 + foot * 5;
    const lift = !reducedMotion && !pulse && foot % 2 ? 0.7 : 0;
    ctx.moveTo(x, 11);
    ctx.lineTo(x - 1, 13.5 - lift);
  }
  ctx.stroke();

  for (let segment = 0; segment < 4; segment++)
    oval(
      ctx,
      5 + segment * 5,
      9 - (segment % 2) * 0.5,
      4.2,
      3.6,
      segment % 2 ? "#4b3025" : "#3c2922",
      "#1c1411",
    );
  oval(ctx, 22, 9, 3.5, 3.2, "#58382a", "#1c1411");
  ctx.fillStyle = "#16110f";
  ctx.fillRect(22.5, 8, 1, 1);
  ctx.strokeStyle = "#886147";
  ctx.lineWidth = 0.8;
  ctx.beginPath();
  ctx.moveTo(23, 6.5);
  ctx.lineTo(24, 4.5);
  ctx.moveTo(20.5, 6.5);
  ctx.lineTo(20, 4.5);
  ctx.stroke();

  for (const x of [8, 15]) {
    oval(
      ctx,
      x,
      6.5,
      pulse ? 2 : 1.3,
      pulse ? 1.8 : 1.1,
      pulse ? "#fff0b0" : "#c87938",
      "#2a1b15",
    );
    if (pulse) {
      ctx.fillStyle = "#fff8db";
      ctx.fillRect(x - 0.5, 5.5, 1, 1);
    }
  }
}

function drawCinderBat(ctx: Ctx, phase: EmberPhase, reducedMotion: boolean) {
  const swoop = phase === "swoop";
  const crack = phase === "crack";
  const climbing = phase === "climb";
  const wingLift = climbing && !reducedMotion ? -1 : 0;

  if (swoop) {
    polygon(ctx, [8, 5, 1, 1, 4, 11, 9, 13], "#332a27", "#140f0e");
    polygon(ctx, [14, 5, 21, 1, 18, 11, 13, 13], "#332a27", "#140f0e");
    ctx.strokeStyle = "#8d6a52";
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(3, 3);
    ctx.lineTo(6, 10);
    ctx.moveTo(19, 3);
    ctx.lineTo(16, 10);
    ctx.stroke();
  } else {
    polygon(
      ctx,
      [8, 6, 3, 2 + wingLift, 0, 7 + wingLift, 4, 12, 9, 10],
      "#42332c",
      "#160f0d",
    );
    polygon(
      ctx,
      [14, 6, 19, 2 + wingLift, 22, 7 + wingLift, 18, 12, 13, 10],
      "#42332c",
      "#160f0d",
    );
    ctx.strokeStyle = "#765443";
    ctx.lineWidth = 0.8;
    ctx.beginPath();
    ctx.moveTo(2, 6 + wingLift);
    ctx.lineTo(7, 8);
    ctx.moveTo(20, 6 + wingLift);
    ctx.lineTo(15, 8);
    ctx.stroke();
  }

  oval(ctx, 11, 8, 4, 5, "#292321", "#100c0b");
  polygon(
    ctx,
    [7, 5, 7, 1, 10, 4, 11, 0, 13, 4, 16, 1, 15, 6],
    "#4b3730",
    "#160f0d",
  );
  ctx.fillStyle = "#f0b76c";
  ctx.fillRect(9, 7, 1, 1);
  ctx.fillRect(12.5, 7, 1, 1);
  ctx.strokeStyle = crack ? "#fff0b0" : "#9b5937";
  ctx.lineWidth = crack ? 1.3 : 0.9;
  ctx.beginPath();
  ctx.moveTo(11, 3);
  ctx.lineTo(9.5, 6);
  ctx.lineTo(12, 8.5);
  ctx.lineTo(10, 12);
  if (crack) {
    ctx.moveTo(8, 9);
    ctx.lineTo(5, 11);
    ctx.moveTo(14, 8);
    ctx.lineTo(17, 10);
  }
  ctx.stroke();
}

function drawMagmaCrab(ctx: Ctx, phase: EmberPhase) {
  const closed = phase === "closed";
  const venting = phase === "vent";
  const gap = closed ? 0.5 : venting ? 2.5 : 4;
  ctx.strokeStyle = "#241712";
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  for (const [x, direction] of [
    [5, -1],
    [10, -1],
    [18, 1],
    [23, 1],
  ] as const) {
    ctx.moveTo(x, 9);
    ctx.lineTo(x + direction * 2, 13);
    ctx.lineTo(x + direction * 3, 13.5);
  }
  ctx.stroke();

  if (!closed)
    polygon(
      ctx,
      [14 - gap, 7, 14 + gap, 7, 14 + gap * 0.7, 12, 14 - gap * 0.7, 12],
      venting ? "#e78a42" : "#fff0b0",
      "#5e2c18",
    );
  polygon(
    ctx,
    [1, 10, 3, 5, 8, 2, 14 - gap, 4, 14 - gap, 11, 7, 12],
    closed ? "#45352d" : "#573a2c",
    "#1b1210",
  );
  polygon(
    ctx,
    [14 + gap, 4, 20, 2, 25, 5, 27, 10, 21, 12, 14 + gap, 11],
    closed ? "#45352d" : "#573a2c",
    "#1b1210",
  );
  ctx.strokeStyle = closed ? "#7a5a45" : "#ffd18a";
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(14 - gap, 4);
  ctx.lineTo(14 - gap, 11);
  ctx.moveTo(14 + gap, 4);
  ctx.lineTo(14 + gap, 11);
  ctx.stroke();

  polygon(ctx, [0, 7, 4, 5, 5, 9, 1, 11], "#5b4032", "#1b1210");
  polygon(ctx, [28, 7, 24, 5, 23, 9, 27, 11], "#5b4032", "#1b1210");
  ctx.fillStyle = "#d9b086";
  ctx.fillRect(8, 6, 1, 1);
  ctx.fillRect(19, 6, 1, 1);
  if (!closed) {
    ctx.strokeStyle = "#fff0b0";
    ctx.beginPath();
    ctx.moveTo(12, 1);
    ctx.lineTo(13, 3);
    ctx.moveTo(16, 1);
    ctx.lineTo(15, 3);
    ctx.stroke();
  }
}

function drawAshWisp(ctx: Ctx, phase: EmberPhase, reducedMotion: boolean) {
  const flare = phase === "flare";
  if (flare) {
    for (let spark = 0; spark < 6; spark++) {
      const angle = (spark * Math.PI) / 3;
      const x = 10 + Math.cos(angle) * 7;
      const y = 7 + Math.sin(angle) * 5;
      polygon(
        ctx,
        [
          x - Math.sin(angle),
          y + Math.cos(angle),
          10 + Math.cos(angle) * 9,
          7 + Math.sin(angle) * 6,
          x + Math.sin(angle),
          y - Math.cos(angle),
        ],
        "#f2b567",
        "#3b2419",
      );
    }
    oval(ctx, 10, 7, 3.5, 3, "#30221c", "#d38746");
    ctx.strokeStyle = "#ffe0a0";
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.arc(10, 7, 5, 0.2, Math.PI * 1.55);
    ctx.stroke();
    return;
  }

  polygon(
    ctx,
    [10, 0, 15, 5, 18, 13, 10, 11, 2, 13, 5, 5],
    "#51463d",
    "#1c1713",
  );
  polygon(ctx, [10, 1, 12, 8, 8, 10, 6, 6], "#716052");
  oval(ctx, 10, 7, 3, 3.5, "#ffe0a0", "#6e3c22");
  ctx.fillStyle = "#fff5d1";
  ctx.fillRect(9.5, 5.5, 1, 2);
  ctx.strokeStyle = "#aa9580";
  ctx.lineWidth = 0.8;
  ctx.beginPath();
  ctx.moveTo(4, 11);
  ctx.lineTo(7, 9);
  ctx.moveTo(13, 10);
  ctx.lineTo(16, 12);
  ctx.stroke();
  if (!reducedMotion) {
    ctx.fillStyle = "#c5ad8c";
    ctx.fillRect(3, 4, 1, 1);
    ctx.fillRect(16, 3, 1, 1);
  }
}

function drawObsidianHound(
  ctx: Ctx,
  phase: EmberPhase,
  time: number,
  reducedMotion: boolean,
) {
  const crouch = phase === "crouch";
  const leap = phase === "leap";
  const land = phase === "land";
  ctx.save();
  ctx.translate(0, 14);
  ctx.scale(1, crouch || land ? 12 / 14 : leap ? 16 / 14 : 1);
  ctx.translate(0, -14);

  const step = reducedMotion || leap ? 0 : Math.floor(time * 8) % 2;
  ctx.strokeStyle = "#181516";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(7, 9);
  ctx.lineTo(5 + step, 13.5);
  ctx.moveTo(13, 10);
  ctx.lineTo(15 - step, 13.5);
  ctx.moveTo(21, 9);
  ctx.lineTo(23 + step, 13.5);
  ctx.stroke();
  polygon(ctx, [2, 7, 0, 4, 6, 6, 9, 9], "#2b292c", "#111012");
  polygon(
    ctx,
    [5, 8, 8, 3, 14, 1, 20, 4, 23, 9, 17, 12, 8, 11],
    "#302e32",
    "#111012",
  );
  polygon(ctx, [9, 4, 14, 2, 18, 4, 13, 7], "#625a61", "#19161a");
  polygon(ctx, [16, 5, 21, 3, 24, 7, 20, 9], "#49444b", "#151316");
  polygon(
    ctx,
    [20, 5, 25, 4, 30, 8, 29, 11, 23, 10, 19, 8],
    "#39353a",
    "#111012",
  );
  polygon(ctx, [22, 4, 24, 2, 26, 5], "#565057", "#151316");
  ctx.fillStyle = "#e2c9a0";
  ctx.fillRect(24, 6, 1, 1);
  ctx.fillStyle = "#111012";
  ctx.fillRect(28, 8, 1, 1);
  ctx.strokeStyle = "#a39aa4";
  ctx.lineWidth = 0.7;
  ctx.beginPath();
  ctx.moveTo(9, 4);
  ctx.lineTo(13, 7);
  ctx.lineTo(11, 10);
  ctx.moveTo(17, 5);
  ctx.lineTo(20, 8);
  ctx.stroke();
  ctx.restore();
}

function drawHitCracks(ctx: Ctx, x: number, y: number, impact: number) {
  if (impact <= 0) return;
  ctx.save();
  ctx.globalAlpha = impact;
  ctx.strokeStyle = "#fff3c4";
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(x - 7, y - 7);
  ctx.lineTo(x - 2, y - 1);
  ctx.lineTo(x - 6, y + 6);
  ctx.moveTo(x + 7, y - 6);
  ctx.lineTo(x + 2, y);
  ctx.lineTo(x + 6, y + 7);
  ctx.moveTo(x - 2, y - 1);
  ctx.lineTo(x + 2, y);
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
  crackX: number,
  crackY: number,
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
  drawHitCracks(ctx, crackX, crackY, impact);
  ctx.restore();
}

export function drawForgeSentinel(
  ctx: Ctx,
  enemy: Enemy,
  time: number,
  hits: number,
  reducedMotion: boolean,
  hitAge: number,
): void {
  const direction = emberGuardianMotion(enemy, time, hits).direction;
  drawGuardian(
    ctx,
    enemy,
    time,
    hits,
    reducedMotion,
    hitAge,
    direction,
    22,
    20,
    (local, phase) => drawSentinelBody(local, phase),
  );
}

function drawSentinelBody(ctx: Ctx, phase: BossPhase) {
  const open = phase === "open";
  const wind = phase === "warning";
  const slam = phase === "charge";
  ctx.save();
  if (slam) {
    ctx.translate(22, 36);
    ctx.rotate(0.08);
    ctx.translate(-22, -36);
  }

  oval(ctx, 22, 37, 16, 1, "#100d0c88");
  ctx.strokeStyle = "#211b18";
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(16, 26);
  ctx.lineTo(13, 36);
  ctx.moveTo(28, 26);
  ctx.lineTo(31, 36);
  ctx.stroke();
  ctx.strokeStyle = "#6b5b4c";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(10, 36);
  ctx.lineTo(16, 36);
  ctx.moveTo(28, 36);
  ctx.lineTo(34, 36);
  ctx.stroke();

  polygon(
    ctx,
    [11, 10, 30, 10, 35, 27, 29, 31, 22, 28, 15, 31, 8, 27],
    "#413a34",
    "#171210",
  );
  polygon(ctx, [12, 12, 18, 9, 27, 10, 31, 15, 28, 18, 13, 17], "#685648");
  oval(ctx, 21, 8, 8, 5, "#4e443c", "#191410");
  polygon(ctx, [13, 6, 15, 1, 21, 3, 27, 1, 30, 7], "#6a5949", "#1b1512");
  ctx.fillStyle = "#17120f";
  ctx.fillRect(16, 7, 3, 1);
  ctx.fillRect(24, 7, 3, 1);

  ctx.strokeStyle = "#332820";
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(11, 14);
  ctx.lineTo(5, 25);
  ctx.stroke();
  polygon(ctx, [2, 23, 8, 22, 9, 28, 3, 30], "#514237", "#1a1411");

  ctx.strokeStyle = "#3a2c22";
  ctx.lineWidth = 4;
  ctx.beginPath();
  if (wind) {
    ctx.moveTo(31, 14);
    ctx.lineTo(38, 5);
  } else if (slam) {
    ctx.moveTo(31, 14);
    ctx.lineTo(38, 29);
  } else {
    ctx.moveTo(31, 14);
    ctx.lineTo(39, 21);
  }
  ctx.stroke();
  if (wind)
    polygon(ctx, [34, 0, 43, 1, 44, 7, 37, 9, 33, 5], "#766353", "#201712");
  else if (slam)
    polygon(
      ctx,
      [34, 27, 43, 28, 44, 35, 37, 37, 33, 33],
      "#766353",
      "#201712",
    );
  else
    polygon(
      ctx,
      [36, 17, 44, 19, 43, 25, 35, 26, 33, 21],
      "#766353",
      "#201712",
    );

  if (open) {
    polygon(ctx, [14, 17, 18, 16, 18, 27, 13, 25], "#756250", "#1c1511");
    polygon(ctx, [26, 16, 30, 17, 31, 25, 26, 27], "#756250", "#1c1511");
    polygon(ctx, [18, 16, 26, 16, 26, 27, 18, 27], "#ffb55e", "#fff0b0");
    ctx.fillStyle = "#fff5cf";
    ctx.fillRect(20, 18, 4, 6);
  } else {
    ctx.fillStyle = "#211b17";
    ctx.fillRect(15, 16, 14, 11);
    ctx.strokeStyle = "#766250";
    ctx.lineWidth = 1;
    ctx.strokeRect(15, 16, 14, 11);
    ctx.beginPath();
    ctx.moveTo(22, 16);
    ctx.lineTo(22, 27);
    ctx.stroke();
  }
  ctx.restore();
}

export function drawSlagGolem(
  ctx: Ctx,
  enemy: Enemy,
  time: number,
  hits: number,
  reducedMotion: boolean,
  hitAge: number,
): void {
  const direction = emberGuardianMotion(enemy, time, hits).direction;
  drawGuardian(
    ctx,
    enemy,
    time,
    hits,
    reducedMotion,
    hitAge,
    direction,
    24,
    20,
    (local, phase) => drawGolemBody(local, phase),
  );
}

function drawGolemBody(ctx: Ctx, phase: BossPhase) {
  const open = phase === "open";
  const pour = phase === "charge";
  const armDrop = pour ? 5 : 0;
  ctx.save();
  if (pour) {
    ctx.translate(24, 37);
    ctx.rotate(0.08);
    ctx.translate(-24, -37);
  }

  oval(ctx, 24, 39, 18, 1, "#100d0c88");
  polygon(ctx, [12, 28, 21, 28, 20, 39, 10, 39], "#332a25", "#15110f");
  polygon(ctx, [27, 28, 36, 28, 38, 39, 28, 39], "#332a25", "#15110f");
  polygon(
    ctx,
    [10, 10, 16, 5, 32, 5, 39, 11, 40, 29, 33, 35, 15, 35, 7, 28],
    "#42342b",
    "#17110e",
  );
  polygon(ctx, [13, 17, 20, 12, 34, 16, 35, 30, 27, 33, 14, 29], "#5b4130");
  ctx.strokeStyle = "#93704e";
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(14, 20);
  ctx.lineTo(20, 24);
  ctx.lineTo(17, 30);
  ctx.moveTo(33, 18);
  ctx.lineTo(28, 23);
  ctx.lineTo(31, 29);
  ctx.stroke();

  for (const side of [-1, 1]) {
    const x = side < 0 ? 2 : 39;
    polygon(
      ctx,
      side < 0
        ? [
            8,
            14 + armDrop,
            12,
            18 + armDrop,
            10,
            31,
            3,
            34,
            0,
            28,
            2,
            19 + armDrop,
          ]
        : [
            36,
            18 + armDrop,
            40,
            14 + armDrop,
            46,
            19 + armDrop,
            48,
            28,
            45,
            34,
            38,
            31,
          ],
      pour ? "#8f4a27" : "#45352b",
      "#1a120f",
    );
    if (pour) {
      ctx.fillStyle = "#ffb55e";
      ctx.fillRect(x + 2, 29, 3, 8);
      polygon(ctx, [x + 1, 36, x + 6, 36, x + 4, 40, x + 2, 40], "#ffd184");
    }
  }

  if (open) {
    oval(ctx, 24, 10, 6, 7, "#ffd184", "#fff0b0");
    ctx.fillStyle = "#fff5cf";
    ctx.fillRect(22, 7, 4, 6);
  }

  ctx.strokeStyle = "#211c19";
  ctx.lineWidth = 3;
  for (const x of [10, 17, 31, 38]) {
    const direction = x < 24 ? -1 : 1;
    const split = open ? direction * 3 : 0;
    ctx.beginPath();
    ctx.moveTo(x + split, open ? 3 : 5);
    ctx.lineTo(x + split, 32);
    ctx.stroke();
  }
  ctx.strokeStyle = "#766557";
  ctx.lineWidth = 1;
  for (const x of [10, 17, 31, 38]) {
    const direction = x < 24 ? -1 : 1;
    const split = open ? direction * 3 : 0;
    ctx.beginPath();
    ctx.moveTo(x + split - 0.5, open ? 3 : 5);
    ctx.lineTo(x + split - 0.5, 32);
    ctx.stroke();
  }
  ctx.strokeStyle = "#2b2320";
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(8, open ? 15 : 13);
  ctx.lineTo(open ? 17 : 40, open ? 15 : 13);
  ctx.moveTo(open ? 31 : 8, open ? 15 : 27);
  ctx.lineTo(40, open ? 15 : 27);
  ctx.stroke();
  ctx.restore();
}

export function drawEmberwright(
  ctx: Ctx,
  enemy: Enemy,
  time: number,
  hits: number,
  reducedMotion: boolean,
  hitAge: number,
): void {
  const direction = emberwrightMotion(enemy, time).direction;
  drawGuardian(
    ctx,
    enemy,
    time,
    hits,
    reducedMotion,
    hitAge,
    direction,
    45,
    25,
    (local, phase) => drawEmberwrightBody(local, phase),
  );
}

function drawEmberwrightBody(ctx: Ctx, phase: BossPhase) {
  const open = phase === "open";
  const wind = phase === "warning";
  const slam = phase === "charge";
  ctx.save();
  if (wind) {
    ctx.translate(0, 44);
    ctx.scale(1, 42 / 44);
    ctx.translate(0, -44);
  }
  if (slam) {
    ctx.translate(46, 42);
    ctx.rotate(0.08);
    ctx.translate(-46, -42);
  }

  oval(ctx, 46, 43, 31, 1, "#0f0c0b99");
  polygon(ctx, [26, 30, 39, 30, 37, 43, 23, 43], "#302724", "#130f0e");
  polygon(ctx, [51, 30, 64, 30, 69, 43, 54, 43], "#302724", "#130f0e");
  polygon(
    ctx,
    [23, 14, 33, 9, 58, 9, 69, 15, 72, 34, 61, 39, 46, 35, 30, 39, 19, 33],
    "#40332d",
    "#140f0d",
  );
  polygon(ctx, [29, 18, 43, 14, 61, 18, 58, 32, 45, 35, 31, 30], "#5b4132");
  ctx.strokeStyle = "#9b704e";
  ctx.lineWidth = 1.2;
  ctx.beginPath();
  ctx.moveTo(31, 21);
  ctx.lineTo(39, 25);
  ctx.lineTo(35, 31);
  ctx.moveTo(58, 20);
  ctx.lineTo(52, 26);
  ctx.lineTo(57, 31);
  ctx.stroke();

  polygon(ctx, [22, 16, 12, 17, 7, 31, 14, 37, 22, 29], "#49372d", "#160f0d");
  polygon(ctx, [9, 29, 17, 30, 17, 38, 8, 39, 4, 34], "#67503e", "#1b1310");

  ctx.strokeStyle = "#39291f";
  ctx.lineWidth = 7;
  ctx.beginPath();
  if (wind) {
    ctx.moveTo(65, 17);
    ctx.lineTo(77, 6);
  } else if (slam) {
    ctx.moveTo(66, 17);
    ctx.lineTo(79, 33);
  } else {
    ctx.moveTo(66, 17);
    ctx.lineTo(79, 25);
  }
  ctx.stroke();
  if (wind)
    polygon(ctx, [72, 0, 88, 1, 91, 8, 81, 13, 70, 8], "#766252", "#1c1410");
  else if (slam)
    polygon(
      ctx,
      [75, 30, 90, 31, 92, 39, 82, 43, 72, 38],
      "#766252",
      "#1c1410",
    );
  else
    polygon(
      ctx,
      [77, 19, 91, 22, 90, 30, 77, 31, 72, 25],
      "#766252",
      "#1c1410",
    );

  const crownY = open ? 0 : 4;
  polygon(
    ctx,
    [
      20,
      crownY + 4,
      58,
      crownY + 4,
      72,
      crownY,
      69,
      crownY + 8,
      58,
      crownY + 11,
      53,
      crownY + 16,
      34,
      crownY + 16,
      31,
      crownY + 11,
      20,
      crownY + 9,
    ],
    open ? "#ffd184" : "#4c4139",
    open ? "#fff0b0" : "#1b1512",
  );
  ctx.fillStyle = open ? "#fff5cf" : "#201a17";
  ctx.fillRect(33, crownY + 5, 23, 2);
  if (open) {
    ctx.strokeStyle = "#fff5cf";
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.moveTo(25, crownY + 2);
    ctx.lineTo(32, crownY - 1);
    ctx.moveTo(62, crownY + 1);
    ctx.lineTo(67, crownY - 2);
    ctx.stroke();
  }
  ctx.restore();
}
