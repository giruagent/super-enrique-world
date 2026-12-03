// Original beach silhouettes, posture before colour. Crab brace/scuttle/pause
// raises/advances/lowers claws; gull glide/fold/dive/climb spreads/narrows/
// pitches/half-opens wings. Urchin spines extend/half/retract/grow; jelly bells
// round/flatten/flatten fully/rise; spinner openings close/expose/close. Boss
// warning/charge/open/recover braces/lunges/raises a circular crown/hoods it.
import {
  beachEnemyMotion,
  beachEnemyPhase,
  bossPhase,
  enemyBounds,
  saltwardenMotion,
  type Enemy,
} from "./encounters.ts";

type BeachPhase = ReturnType<typeof beachEnemyPhase>;
type Ctx = CanvasRenderingContext2D;

const URCHIN_SPINES = [
  [4, 7, -1, 2],
  [7, 4, 3, -3],
  [11, 3, 11, -4],
  [15, 4, 19, -3],
  [18, 7, 23, 2],
] as const;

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

function beachFacing(enemy: Enemy, time: number, offset: number) {
  const ahead = beachEnemyMotion(enemy, time + 0.6).offset;
  const behind = beachEnemyMotion(enemy, time - 1 / 30).offset;
  const travel =
    Math.abs(ahead - offset) > 0.01 ? ahead - offset : offset - behind;
  return travel < -0.01 ? -1 : 1;
}

export function drawBeachEnemy(
  ctx: CanvasRenderingContext2D,
  enemy: Enemy,
  time: number,
  reducedMotion: boolean,
): void {
  const bounds = enemyBounds(enemy, time, 0);
  const phase = beachEnemyPhase(enemy, time);
  const motion = beachEnemyMotion(enemy, time);
  const directional =
    enemy.kind === "sand-crab" ||
    enemy.kind === "gull-diver" ||
    enemy.kind === "shell-spinner";
  const facing = directional ? beachFacing(enemy, time, motion.offset) : 1;
  ctx.save();
  ctx.translate(bounds.x, bounds.y);
  if (facing < 0) {
    ctx.translate(bounds.w, 0);
    ctx.scale(-1, 1);
  }
  switch (enemy.kind) {
    case "sand-crab":
      drawSandCrab(ctx, phase, reducedMotion);
      break;
    case "gull-diver":
      drawGullDiver(ctx, phase, reducedMotion);
      break;
    case "urchin-warden":
      drawUrchinWarden(ctx, phase);
      break;
    case "jelly-drifter":
      drawJellyDrifter(ctx, phase);
      break;
    case "shell-spinner":
      drawShellSpinner(ctx, phase, reducedMotion);
      break;
  }
  ctx.restore();
}

function drawPincer(ctx: Ctx, x: number, y: number) {
  polygon(
    ctx,
    [
      x - 2.5,
      y + 3,
      x - 3,
      y,
      x - 2,
      y - 3,
      x,
      y - 1,
      x + 2,
      y - 3,
      x + 3,
      y + 1,
      x + 1,
      y + 3,
    ],
    "#d98568",
    "#713f3c",
  );
}

function drawSandCrab(ctx: Ctx, phase: BeachPhase, reducedMotion: boolean) {
  const drop = phase === "pause" ? 1 : 0;
  ctx.strokeStyle = "#744741";
  ctx.lineWidth = 1.3;
  ctx.lineCap = "round";
  const legs = [5, 9, 15, 19];
  for (let index = 0; index < legs.length; index++) {
    const x = legs[index]!;
    const planted = phase === "brace" || phase === "pause";
    const footX = planted ? x : x + (index % 2 === 0 ? -2 : 2);
    ctx.beginPath();
    ctx.moveTo(x, 9 + drop);
    ctx.lineTo(footX, 12.8);
    ctx.lineTo(footX + (index < 2 ? -1 : 1), 13.2);
    ctx.stroke();
  }
  ctx.strokeStyle = "#a95e51";
  ctx.lineWidth = 2;
  ctx.beginPath();
  if (phase === "brace") {
    ctx.moveTo(6, 7);
    ctx.lineTo(2, 2);
    ctx.moveTo(18, 7);
    ctx.lineTo(22, 2);
  } else if (phase === "scuttle") {
    ctx.moveTo(14, 7);
    ctx.lineTo(18, 5);
    ctx.moveTo(18, 8);
    ctx.lineTo(22, 8);
  } else {
    ctx.moveTo(6, 8 + drop);
    ctx.lineTo(2, 10 + drop);
    ctx.moveTo(18, 8 + drop);
    ctx.lineTo(22, 10 + drop);
  }
  ctx.stroke();
  ctx.strokeStyle = "#8c5148";
  ctx.lineWidth = 1.2;
  ctx.beginPath();
  ctx.moveTo(9, 6 + drop);
  ctx.lineTo(8.5, 2 + drop);
  ctx.moveTo(15, 6 + drop);
  ctx.lineTo(15.5, 2 + drop);
  ctx.stroke();
  oval(ctx, 12, 8 + drop, 8.5, 4.1, "#c9755d", "#713f3c");
  oval(ctx, 11, 6.4 + drop, 5.8, 1.5, "#e69a74", undefined, -0.1);
  oval(ctx, 8.5, 1.8 + drop, 1.4, 1.4, "#f4e4bd");
  oval(ctx, 15.5, 1.8 + drop, 1.4, 1.4, "#f4e4bd");
  ctx.fillStyle = "#283b3d";
  ctx.fillRect(9, 1.3 + drop, 0.8, 1);
  ctx.fillRect(16, 1.3 + drop, 0.8, 1);
  if (phase === "brace") {
    drawPincer(ctx, 2, 1);
    drawPincer(ctx, 22, 1);
  } else if (phase === "scuttle") {
    drawPincer(ctx, 18, 4);
    drawPincer(ctx, 22, 8);
    if (!reducedMotion) {
      ctx.strokeStyle = "#f0c38b88";
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(1, 5);
      ctx.lineTo(4, 5);
      ctx.moveTo(0, 8);
      ctx.lineTo(3, 8);
      ctx.stroke();
    }
  } else {
    drawPincer(ctx, 2, 9 + drop);
    drawPincer(ctx, 22, 9 + drop);
  }
}

function drawGullBody(ctx: Ctx, dive: boolean) {
  if (dive) {
    polygon(ctx, [7, 5, 3, 1, 8, 2, 10, 5], "#f1eee0");
    oval(ctx, 12, 7, 6.2, 2.7, "#f1eee0", "#617078", 0.65);
    oval(ctx, 17, 10, 2.2, 2.2, "#f1eee0", "#617078");
    polygon(ctx, [18.5, 11, 20.5, 13.5, 17.5, 12], "#c58c54");
    return;
  }
  polygon(ctx, [7, 6, 2, 4, 4, 8, 8, 9], "#f1eee0");
  oval(ctx, 12, 8, 6.5, 2.8, "#f1eee0", "#617078");
  oval(ctx, 18, 6.5, 2.5, 2.5, "#f1eee0", "#617078");
  polygon(ctx, [20, 6, 23, 7, 20, 8], "#c58c54");
  ctx.fillStyle = "#263d45";
  ctx.fillRect(18.3, 5.8, 0.8, 0.8);
}

function drawGullDiver(ctx: Ctx, phase: BeachPhase, reducedMotion: boolean) {
  if (phase === "dive") {
    polygon(ctx, [8, 5, 14, 8, 12, 10, 7, 7], "#c5ccd0");
    drawGullBody(ctx, true);
    return;
  }
  if (phase === "fold") {
    polygon(ctx, [6, 7, 12, 4, 16, 6, 11, 8], "#d7d9d3");
    drawGullBody(ctx, false);
    ctx.strokeStyle = "#7c878b";
    ctx.beginPath();
    ctx.moveTo(8, 6.5);
    ctx.lineTo(14, 6);
    ctx.stroke();
    return;
  }
  const half = phase === "climb";
  polygon(
    ctx,
    [14, 6, 7, half ? 2 : 0, half ? 3 : 0, half ? 3 : 1, 7, 7],
    "#f1eee0",
    "#617078",
  );
  polygon(
    ctx,
    [12, 8, 6, half ? 11 : 13, half ? 3 : 1, half ? 10 : 13, 7, 7],
    "#f1eee0",
    "#617078",
  );
  polygon(
    ctx,
    [7, half ? 2 : 0, half ? 3 : 0, half ? 3 : 1, 4, half ? 4 : 3],
    "#a4afb1",
  );
  polygon(
    ctx,
    [6, half ? 11 : 13, half ? 3 : 1, half ? 10 : 13, 4, half ? 8 : 10],
    "#a4afb1",
  );
  drawGullBody(ctx, false);
  if (phase === "glide" && !reducedMotion) {
    ctx.strokeStyle = "#e9eddc99";
    ctx.beginPath();
    ctx.moveTo(0, 6);
    ctx.lineTo(3, 6);
    ctx.moveTo(1, 9);
    ctx.lineTo(4, 9);
    ctx.stroke();
  }
}

function drawUrchinWarden(ctx: Ctx, phase: BeachPhase) {
  const extension =
    phase === "armed"
      ? 1
      : phase === "retracting"
        ? 0.5
        : phase === "retracted"
          ? 0.08
          : 0.68;
  for (const [baseX, baseY, tipX, tipY] of URCHIN_SPINES) {
    const x = baseX + (tipX - baseX) * extension;
    const y = baseY + (tipY - baseY) * extension;
    polygon(
      ctx,
      [baseX - 1.4, baseY + 1, x, y, baseX + 1.4, baseY + 1],
      "#555e60",
      "#28383c",
    );
  }
  oval(ctx, 11, 9.2, 8, 3.8, "#424b4d", "#28383c");
  oval(ctx, 11, 9, 4.5, phase === "retracted" ? 3.7 : 3, "#e6d8b5", "#817a68");
  ctx.fillStyle = "#314348";
  ctx.fillRect(9, 8, 1, 1.3);
  ctx.fillRect(12, 8, 1, 1.3);
  ctx.strokeStyle = "#b6a98c";
  ctx.beginPath();
  ctx.arc(11, 10.5, 1.5, 0.2, Math.PI - 0.2);
  ctx.stroke();
}

function drawJellyDrifter(ctx: Ctx, phase: BeachPhase) {
  const compressed = phase === "compressed";
  const compressing = phase === "compress";
  const expanding = phase === "expand";
  const radius = compressed ? 9.8 : compressing ? 9.2 : expanding ? 8.7 : 8.3;
  const top = compressed ? 6 : compressing ? 3.5 : expanding ? 1.8 : 0.8;
  const bottom = compressed ? 10 : 10.2;
  const end = compressed ? 11.8 : compressing ? 12.3 : expanding ? 13.2 : 13.8;
  const gap = compressed || compressing ? 2.2 : 3.8;
  ctx.strokeStyle = "#b6ded0";
  ctx.lineWidth = 1.2;
  ctx.lineCap = "round";
  for (const side of [-1, 1]) {
    const x = 10 + side * gap;
    ctx.beginPath();
    ctx.moveTo(x, bottom - 0.5);
    ctx.quadraticCurveTo(x - side * 1.5, (bottom + end) / 2, x, end);
    ctx.stroke();
  }
  ctx.beginPath();
  ctx.moveTo(10 - radius, bottom);
  ctx.bezierCurveTo(10 - radius, top + 2, 10 - radius * 0.6, top, 10, top);
  ctx.bezierCurveTo(
    10 + radius * 0.6,
    top,
    10 + radius,
    top + 2,
    10 + radius,
    bottom,
  );
  ctx.quadraticCurveTo(10, bottom + 1.3, 10 - radius, bottom);
  ctx.closePath();
  finish(ctx, "#8fd3c866", "#d7efda", 1.1);
  ctx.strokeStyle = "#eff3dc";
  ctx.beginPath();
  ctx.moveTo(10 - radius + 1, bottom);
  ctx.quadraticCurveTo(10, bottom + 1, 10 + radius - 1, bottom);
  ctx.stroke();
  ctx.fillStyle = "#36565c";
  ctx.fillRect(7.8, bottom - 3, 1, 1.2);
  ctx.fillRect(11.2, bottom - 3, 1, 1.2);
}

function drawShellSpinner(ctx: Ctx, phase: BeachPhase, reducedMotion: boolean) {
  const spin = phase === "spin";
  const retract = phase === "retract";
  ctx.save();
  ctx.translate(10, 7.5);
  ctx.rotate(spin ? 0 : retract ? -0.2 : 0.22);
  oval(ctx, 0, 0, 8, 5.5, "#d7a272", "#79594c");
  ctx.strokeStyle = "#9b6c52";
  ctx.lineWidth = 1;
  ctx.beginPath();
  for (let step = 0; step <= 24; step++) {
    const angle = (step / 24) * Math.PI * 4;
    const radius = 5.8 - (step / 24) * 4.6;
    const x = Math.cos(angle) * radius;
    const y = Math.sin(angle) * radius * 0.72;
    if (step === 0) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
  }
  ctx.stroke();
  oval(ctx, -2.5, -2.4, 3.5, 1.1, "#efbe87", undefined, -0.25);
  ctx.restore();
  if (spin || retract) {
    oval(
      ctx,
      spin ? 16 : 17,
      spin ? 4.3 : 7.5,
      spin ? 3 : 1.2,
      spin ? 2.2 : 2.5,
      "#493e3b",
      spin ? "#fff0b8" : "#c18c67",
      -0.65,
    );
  }
  if (spin) {
    ctx.strokeStyle = "#fff0b8";
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.arc(10, 7, 7, Math.PI * 1.15, Math.PI * 1.85);
    ctx.stroke();
  } else if (!retract && !reducedMotion) {
    ctx.strokeStyle = "#eed0a088";
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(0, 5);
    ctx.lineTo(3, 5);
    ctx.moveTo(0, 9);
    ctx.lineTo(2, 9);
    ctx.stroke();
  }
}

export function drawSaltwarden(
  ctx: CanvasRenderingContext2D,
  enemy: Enemy,
  time: number,
  hits: number,
  reducedMotion: boolean,
  hitAge: number,
): void {
  const bounds = enemyBounds(enemy, time, hits);
  const phase = bossPhase(enemy, time, hits);
  const motion = saltwardenMotion(enemy, time);
  const struck = hitAge >= 0 && hitAge < 0.42;
  const hitProgress = struck ? Math.min(1, hitAge / 0.42) : 1;
  const shake =
    struck && !reducedMotion ? Math.sin(hitProgress * Math.PI) * 2 : 0;
  const compress = phase === "warning" ? 2 : 0;
  const open = phase === "open";
  const shellTilt = phase === "warning" ? -0.09 : phase === "charge" ? 0.13 : 0;
  const clawLift = phase === "warning" ? -4 : phase === "charge" ? 3 : 0;

  ctx.save();
  ctx.translate(bounds.x, bounds.y);
  if (motion.direction < 0) {
    ctx.translate(bounds.w, 0);
    ctx.scale(-1, 1);
  }

  // Ground contact shadow, then four basalt leg struts with brass joints.
  oval(ctx, 44, 55, 32, 2.4, "#1d2729aa");
  for (const [legX, splay] of [
    [24, -4],
    [34, -2],
    [54, 2],
    [62, 4],
  ] as const) {
    ctx.strokeStyle = "#1f2a2c";
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(legX, 40);
    ctx.lineTo(legX + splay, 52);
    ctx.lineTo(legX + splay * 1.6, 56);
    ctx.stroke();
    ctx.fillStyle = "#b98a4a";
    ctx.fillRect(legX + splay - 1.2, 49.5, 2.4, 2);
  }

  // Basalt torso with a lighter belly plate and two pale eyes.
  polygon(
    ctx,
    [
      20,
      30 + compress,
      34,
      24 + compress,
      56,
      26 + compress,
      68,
      34,
      64,
      46,
      24,
      46,
    ],
    "#2c3b3e",
    "#141e21",
  );
  polygon(ctx, [27, 36, 62, 36, 57, 45, 31, 45], "#46585c", "#22302f");
  ctx.fillStyle = "#f2e8c2";
  ctx.fillRect(44 + shake, 30 + compress, 5, 4);
  ctx.fillRect(52 + shake, 30 + compress, 4, 4);
  ctx.fillStyle = "#16211f";
  ctx.fillRect(46 + shake, 31 + compress, 2, 2);
  ctx.fillRect(53 + shake, 31 + compress, 2, 2);

  // Brass pincer on the leading side; it opens wider while bracing.
  ctx.strokeStyle = "#6d5738";
  ctx.lineWidth = 6;
  ctx.beginPath();
  ctx.moveTo(64, 34);
  ctx.quadraticCurveTo(74, 30 + clawLift, 80, 33 + clawLift);
  ctx.stroke();
  ctx.strokeStyle = "#c39a56";
  ctx.lineWidth = 3.4;
  ctx.stroke();
  const grip = phase === "warning" ? 4 : open ? 2 : 1;
  polygon(
    ctx,
    [77, 31 + clawLift, 86, 27 + clawLift - grip, 83, 33 + clawLift],
    "#d9b471",
    "#8d6b36",
  );
  polygon(
    ctx,
    [77, 35 + clawLift, 86, 39 + clawLift + grip, 82, 32 + clawLift],
    "#d9b471",
    "#8d6b36",
  );

  // Shell: the lighthouse lamp housing, worn on the back.
  ctx.save();
  ctx.translate(30, 23);
  ctx.rotate(shellTilt);
  ctx.beginPath();
  ctx.moveTo(-22, 12);
  ctx.quadraticCurveTo(-20, -14, 0, -17);
  ctx.quadraticCurveTo(20, -14, 22, 12);
  ctx.closePath();
  finish(ctx, "#1f2b2e", "#101a1c");
  ctx.fillStyle = "#b7503f";
  ctx.fillRect(-21, -1, 42, 4);
  ctx.fillRect(-19, 6, 38, 3);
  oval(ctx, 0, -6, 9, 7, open ? "#fff3c0" : "#cfe3d2", "#e8d9a4");
  if (open) {
    ctx.strokeStyle = "#fff6cf";
    ctx.lineWidth = 1.4;
    for (const spread of [-0.8, 0, 0.8]) {
      const fromX = Math.cos(spread) * 10;
      const fromY = -6 + Math.sin(spread) * 8;
      ctx.beginPath();
      ctx.moveTo(fromX, fromY);
      ctx.lineTo(fromX * 1.7, -6 + (fromY + 6) * 1.7);
      ctx.stroke();
    }
  }
  ctx.fillStyle = "#d9cba4";
  ctx.fillRect(-7, -22, 14, 6);
  ctx.fillStyle = open ? "#fff4c8" : "#8f9a8d";
  ctx.fillRect(-5, -20.5, 10, 3);
  ctx.restore();

  if (struck) {
    const progress = reducedMotion ? 0.5 : hitProgress;
    ctx.globalAlpha = 1 - hitProgress;
    ctx.strokeStyle = "#fff2c4";
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.arc(40, 20, 16 + progress * 7, 0, Math.PI * 2);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(28, 14);
    ctx.lineTo(33, 20);
    ctx.lineTo(29, 25);
    ctx.stroke();
    ctx.globalAlpha = 1;
  }
  ctx.restore();
}
