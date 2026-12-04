// Original Jade Canopy silhouettes, posture before colour. Beetle brace/charge/
// pause → compressed horn-down/tilted four-leg/lifted horn-up; frog squat/leap/
// land → folded/stretched/splayed; vine retracted/extending/lash/retracting →
// coiled/half-arm/straight bright thorn/curl; moth drift/flutter → open/half
// wings; pod closed/opening/open/closing → spiked bud/quarter/flat/half petals.
// Boss warning/charge/open/recover → tight dim coil/leaning lash/flat bright
// bloom/half-closed lamp. Recent hit → chest cracks and an impact ring.
import {
  bossPhase,
  enemyBounds,
  jungleEnemyMotion,
  jungleEnemyPhase,
  stranglerMotion,
  type Enemy,
} from "./encounters.ts";

type Ctx = CanvasRenderingContext2D;
type JunglePhase = ReturnType<typeof jungleEnemyPhase>;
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

function jungleFacing(enemy: Enemy, time: number, offset: number) {
  const ahead = jungleEnemyMotion(enemy, time + 1 / 30).offset;
  const behind = jungleEnemyMotion(enemy, time - 1 / 30).offset;
  const travel =
    Math.abs(ahead - offset) > 0.01 ? ahead - offset : offset - behind;
  return travel < -0.01 ? -1 : 1;
}

export function drawJungleEnemy(
  ctx: Ctx,
  enemy: Enemy,
  time: number,
  reducedMotion: boolean,
): void {
  const bounds = enemyBounds(enemy, time, 0);
  const phase = jungleEnemyPhase(enemy, time);
  const motion = jungleEnemyMotion(enemy, time);
  const directional =
    enemy.kind === "beetle-charger" || enemy.kind === "frog-leaper";
  const facing = directional ? jungleFacing(enemy, time, motion.offset) : 1;
  ctx.save();
  ctx.translate(bounds.x, bounds.y);
  if (facing < 0) {
    ctx.translate(bounds.w, 0);
    ctx.scale(-1, 1);
  }
  switch (enemy.kind) {
    case "beetle-charger":
      drawBeetle(ctx, phase, reducedMotion);
      break;
    case "frog-leaper":
      drawFrog(ctx, phase, time);
      break;
    case "vine-lash":
      drawVineLash(ctx, phase);
      break;
    case "spore-moth":
      drawSporeMoth(ctx, phase);
      break;
    case "thorn-pod":
      drawThornPod(ctx, phase);
      break;
  }
  ctx.restore();
}

function drawBeetle(ctx: Ctx, phase: JunglePhase, reducedMotion: boolean) {
  const brace = phase === "brace";
  const charge = phase === "charge";
  const lift = phase === "pause" ? -1 : 0;
  const drop = brace ? 2 : lift;
  const legs = charge ? [6, 10, 16, 20] : [4, 8, 12, 16, 20, 23];
  ctx.strokeStyle = "#263722";
  ctx.lineWidth = charge ? 1.8 : 1.3;
  ctx.lineCap = "round";
  for (let index = 0; index < legs.length; index++) {
    const x = legs[index]!;
    const foot = charge ? x + (index % 2 === 0 ? -2 : 2) : x;
    ctx.beginPath();
    ctx.moveTo(x, 9 + lift);
    ctx.lineTo(foot, 13.5);
    ctx.stroke();
  }
  if (charge && !reducedMotion) {
    ctx.strokeStyle = "#b4bd7388";
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(-2, 7);
    ctx.lineTo(2, 7);
    ctx.moveTo(-1, 11);
    ctx.lineTo(3, 11);
    ctx.stroke();
  }

  ctx.save();
  if (charge) {
    ctx.translate(22, 10);
    ctx.rotate(0.12);
    ctx.translate(-22, -10);
  }
  ctx.beginPath();
  ctx.moveTo(1, 10 + lift);
  ctx.bezierCurveTo(2, 3 + drop, 7, 1 + drop, 13, 1 + drop);
  ctx.bezierCurveTo(20, 1 + drop, 24, 4 + drop, 25, 10 + lift);
  ctx.quadraticCurveTo(13, 13 + lift, 1, 10 + lift);
  ctx.closePath();
  finish(ctx, "#526b3d", "#17291d", 1);
  ctx.strokeStyle = "#c2c79a";
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(13, 2 + drop);
  ctx.quadraticCurveTo(12, 7 + drop, 13, 11 + lift);
  ctx.stroke();
  ctx.fillStyle = "#8da363";
  ctx.fillRect(5, 5 + drop, 4, 1.3);
  oval(ctx, 20, 6 + drop, 1.2, 1, "#e0ddb0");
  ctx.fillStyle = "#17291d";
  ctx.fillRect(20.5, 5.7 + drop, 0.7, 0.8);
  ctx.restore();

  const hornY = brace
    ? 9 + drop
    : phase === "pause"
      ? 1
      : charge
        ? 7
        : 5 + drop;
  polygon(
    ctx,
    brace
      ? [20, hornY - 2, 27, hornY + 1, 21, hornY + 2]
      : phase === "pause"
        ? [20, 6, 24, -2, 25, 6]
        : [20, hornY + 2, 27, hornY - 2, 23, hornY + 4],
    "#d0c998",
    "#4b5738",
  );
}

function drawFrog(ctx: Ctx, phase: JunglePhase, time: number) {
  const squat = phase === "squat";
  const leap = phase === "leap";
  const retreat = phase === "retreat";
  const bodyY = leap ? 6 : squat || retreat ? 9 : 10;
  if (leap) {
    ctx.strokeStyle = "#405c35";
    ctx.lineWidth = 3.5;
    ctx.lineCap = "round";
    for (const [x, y, footX] of [
      [6, 8, -1],
      [10, 10, 4],
    ] as const) {
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.lineTo(footX, 14);
      ctx.stroke();
    }
    polygon(ctx, [16, 8, 21, 11, 23, 13, 19, 12], "#66834b", "#263d29");
  } else if (retreat) {
    const step = Math.sin(time * 18) * 2;
    ctx.strokeStyle = "#405c35";
    ctx.lineWidth = 3.5;
    ctx.lineCap = "round";
    for (const [x, kneeX, footX, direction] of [
      [5, 3, 0, 1],
      [19, 21, 24, -1],
    ] as const) {
      const stride = step * direction;
      ctx.beginPath();
      ctx.moveTo(x, 8.5);
      ctx.lineTo(kneeX + stride * 0.35, 11);
      ctx.lineTo(footX + stride, 14);
      ctx.stroke();
    }
  } else if (squat) {
    oval(ctx, 5, 11, 5, 2.5, "#587342", "#263d29", -0.2);
    oval(ctx, 19, 11, 5, 2.5, "#587342", "#263d29", 0.2);
  } else {
    polygon(ctx, [8, 8, 4, 10, -1, 14, 8, 12], "#66834b", "#263d29");
    polygon(ctx, [16, 8, 20, 10, 25, 14, 16, 12], "#66834b", "#263d29");
  }
  oval(
    ctx,
    12,
    bodyY,
    leap ? 8.5 : squat || retreat ? 10 : 11,
    leap ? 5 : squat || retreat ? 4 : 3.5,
    "#6f8b50",
    "#263d29",
    leap ? -0.12 : 0,
  );
  oval(ctx, 8, bodyY - 3.5, 2.3, 2.1, "#87a15e", "#263d29");
  oval(ctx, 16, bodyY - 3.5, 2.3, 2.1, "#87a15e", "#263d29");
  ctx.fillStyle = "#16291e";
  ctx.fillRect(8, bodyY - 4, 1, 1.2);
  ctx.fillRect(16, bodyY - 4, 1, 1.2);
  ctx.strokeStyle = "#263d29";
  ctx.lineWidth = 1;
  ctx.beginPath();
  if (leap) {
    ctx.moveTo(15, bodyY + 1);
    ctx.lineTo(19, bodyY + 1);
  } else {
    ctx.moveTo(7, bodyY + 0.5);
    ctx.quadraticCurveTo(13, bodyY + 4, 21, bodyY);
  }
  ctx.stroke();
  if (!leap) {
    ctx.fillStyle = "#c4b27b";
    ctx.fillRect(13, bodyY + 1.5, 4, 1);
  }
}

function drawVineArm(ctx: Ctx, phase: JunglePhase) {
  ctx.lineCap = "round";
  ctx.strokeStyle = "#25452b";
  ctx.lineWidth = 4.5;
  ctx.beginPath();
  if (phase === "retracted") {
    ctx.arc(13, 9, 4, -Math.PI * 0.6, Math.PI * 1.25);
  } else if (phase === "extending") {
    ctx.moveTo(9, 9);
    ctx.quadraticCurveTo(15, 5, 20, 8);
  } else if (phase === "lash") {
    ctx.moveTo(9, 9);
    ctx.lineTo(24, 8);
  } else {
    ctx.moveTo(9, 9);
    ctx.quadraticCurveTo(23, 1, 17, 6);
  }
  ctx.stroke();
  ctx.strokeStyle = "#65824a";
  ctx.lineWidth = 1.5;
  ctx.stroke();
}

function drawVineLash(ctx: Ctx, phase: JunglePhase) {
  ctx.strokeStyle = "#304a2c";
  ctx.lineWidth = 1.5;
  for (const rootX of [3, 7, 11]) {
    ctx.beginPath();
    ctx.moveTo(7, 10);
    ctx.lineTo(rootX, 14);
    ctx.stroke();
  }
  oval(ctx, 7, 9, 6, 4.8, "#5b713d", "#213824");
  ctx.fillStyle = "#8a9b5e";
  ctx.fillRect(4, 6, 3, 1);
  drawVineArm(ctx, phase);
  if (phase === "extending") {
    for (const [x, y, direction] of [
      [13, 6, -1],
      [16, 7, 1],
      [19, 7, -1],
    ] as const)
      polygon(
        ctx,
        [x - 1, y, x + 1, y + direction * 4, x + 2, y + 1],
        "#a8ad6d",
        "#35472e",
      );
  }
  if (phase === "lash")
    polygon(ctx, [22, 7, 27, 5, 25, 9, 27, 11], "#e0d998", "#435333");
}

function drawSporeMoth(ctx: Ctx, phase: JunglePhase) {
  const flutter = phase === "flutter";
  ctx.save();
  if (flutter) {
    ctx.translate(11, 7);
    ctx.rotate(0.16);
    ctx.translate(-11, -7);
  }
  const wingFill = "#dedfc2";
  if (flutter) {
    polygon(ctx, [10, 6, 5, 0, 4, 5, 7, 11, 10, 9], wingFill, "#768273");
    polygon(ctx, [12, 6, 17, 0, 18, 5, 15, 11, 12, 9], wingFill, "#768273");
  } else {
    polygon(ctx, [10, 6, 4, 0, 0, 2, 2, 10, 8, 12, 11, 9], wingFill, "#768273");
    polygon(
      ctx,
      [12, 6, 18, 0, 22, 2, 20, 10, 14, 12, 11, 9],
      wingFill,
      "#768273",
    );
  }
  ctx.strokeStyle = "#b1b895";
  ctx.lineWidth = 0.8;
  ctx.beginPath();
  ctx.moveTo(9, 5);
  ctx.lineTo(7, 0);
  ctx.moveTo(13, 5);
  ctx.lineTo(15, 0);
  ctx.stroke();
  oval(ctx, 11, 8, 2.3, 5, "#eeebce", "#6b7563");
  ctx.strokeStyle = "#f4efda";
  ctx.lineWidth = 1;
  for (const y of [5, 8, 11]) {
    ctx.beginPath();
    ctx.moveTo(8.5, y);
    ctx.lineTo(7.5, y - 1);
    ctx.moveTo(13.5, y);
    ctx.lineTo(14.5, y - 1);
    ctx.stroke();
  }
  ctx.fillStyle = "#68725f";
  ctx.fillRect(9.5, 5, 0.8, 0.8);
  ctx.fillRect(12, 5, 0.8, 0.8);
  ctx.restore();
}

function podPetal(
  ctx: Ctx,
  cx: number,
  cy: number,
  tipX: number,
  tipY: number,
  width: number,
  fill: string,
) {
  const angle = Math.atan2(tipY - cy, tipX - cx);
  const nx = Math.cos(angle + Math.PI / 2) * width;
  const ny = Math.sin(angle + Math.PI / 2) * width;
  ctx.beginPath();
  ctx.moveTo(cx, cy);
  ctx.quadraticCurveTo((cx + tipX) / 2 + nx, (cy + tipY) / 2 + ny, tipX, tipY);
  ctx.quadraticCurveTo((cx + tipX) / 2 - nx, (cy + tipY) / 2 - ny, cx, cy);
  ctx.closePath();
  finish(ctx, fill, "#35452e");
}

function drawThornPod(ctx: Ctx, phase: JunglePhase) {
  const openness =
    phase === "open"
      ? 1
      : phase === "opening"
        ? 0.25
        : phase === "closing"
          ? 0.55
          : 0;
  const tips = [
    [0, 8, 7, 3],
    [24, 8, 17, 3],
    [12, 3, 12, 0],
    [12, 13, 12, 12],
  ] as const;
  for (let index = 0; index < tips.length; index++) {
    const [tipX, tipY, closedX, closedY] = tips[index]!;
    podPetal(
      ctx,
      12,
      9,
      closedX + (tipX - closedX) * openness,
      closedY + (tipY - closedY) * openness,
      3.5,
      index % 2 === 0 ? "#657743" : "#77894e",
    );
  }
  const spikeLength = (1 - openness) * 4;
  if (spikeLength > 0.2) {
    for (const [x, y, dx, dy] of [
      [6, 6, -1, -1],
      [9, 2, -0.4, -1],
      [12, 1, 0, -1],
      [15, 2, 0.4, -1],
      [18, 6, 1, -1],
    ] as const)
      polygon(
        ctx,
        [
          x - 1,
          y + 1,
          x + dx * spikeLength,
          y + dy * spikeLength,
          x + 1,
          y + 1,
        ],
        "#c3bd7d",
        "#3d492f",
      );
  }
  if (openness > 0.6) {
    oval(ctx, 12, 8.5, 4.2, 3.1, "#e2dca7", "#596344");
    ctx.fillStyle = "#a9a168";
    ctx.fillRect(11, 7.5, 1, 1);
    ctx.fillRect(13, 9, 1, 1);
  } else {
    ctx.strokeStyle = "#b1b477";
    ctx.lineWidth = 0.8;
    ctx.beginPath();
    ctx.moveTo(12, 2 + openness * 3);
    ctx.lineTo(12, 11);
    ctx.stroke();
  }
}

export function drawStrangler(
  ctx: Ctx,
  enemy: Enemy,
  time: number,
  hits: number,
  reducedMotion: boolean,
  hitAge: number,
): void {
  const bounds = enemyBounds(enemy, time, hits);
  const phase = bossPhase(enemy, time, hits);
  const motion = stranglerMotion(enemy, time);
  const struck = hitAge >= 0 && hitAge < 0.42;
  const hitProgress = struck ? Math.min(1, hitAge / 0.42) : 1;
  const recoil =
    struck && !reducedMotion ? -Math.sin(hitProgress * Math.PI) * 2 : 0;
  const compress = phase === "warning" ? 2 : 0;
  const lean = phase === "charge" ? 3 : 0;

  ctx.save();
  ctx.translate(bounds.x, bounds.y);
  if (motion.direction < 0) {
    ctx.translate(bounds.w, 0);
    ctx.scale(-1, 1);
  }
  ctx.translate(recoil, 0);
  oval(ctx, 44, 54.5, 34, 1.5, "#14241c99");

  // Two carved stone arms; the leading arm becomes the lash during charge.
  polygon(
    ctx,
    [25, 24 + compress, 33, 27 + compress, 28, 49, 19, 52, 17, 46],
    "#455449",
    "#1c2c24",
  );
  if (phase === "charge") {
    polygon(
      ctx,
      [59, 25, 69, 23, 85, 26, 85, 32, 67, 33, 60, 37],
      "#48564a",
      "#1c2c24",
    );
    ctx.strokeStyle = "#3e693d";
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(82, 29);
    ctx.quadraticCurveTo(89, 25, 87, 43);
    ctx.stroke();
    ctx.strokeStyle = "#a0b66e";
    ctx.lineWidth = 1;
    ctx.stroke();
  } else {
    polygon(
      ctx,
      [56, 27 + compress, 64, 24 + compress, 72, 46, 69, 52, 60, 49],
      "#455449",
      "#1c2c24",
    );
  }

  // Plain block chest, shifted at its upper edge to make the three-pixel lean.
  polygon(
    ctx,
    [27 + lean, 20 + compress, 61 + lean, 20 + compress, 63, 52, 25, 52],
    "#4b594c",
    "#1a2a22",
  );
  ctx.fillStyle = "#34473b";
  ctx.fillRect(31, 34 + compress, 26, 2);
  ctx.fillRect(30, 44, 28, 2);
  ctx.fillRect(42, 36 + compress, 2, 8);
  ctx.fillStyle = "#819078";
  ctx.fillRect(34 + lean, 25 + compress, 3, 2);
  ctx.fillRect(51 + lean, 25 + compress, 3, 2);

  // The living fig wraps the stone, tightening into two close coils on warning.
  ctx.strokeStyle = phase === "warning" ? "#6e8249" : "#476a3d";
  ctx.lineWidth = phase === "warning" ? 3 : 2;
  ctx.lineCap = "round";
  for (const y of phase === "warning" ? [31, 38] : [29, 42]) {
    ctx.beginPath();
    ctx.moveTo(25, y + compress);
    ctx.quadraticCurveTo(44, y + 7 + compress, 63, y + compress);
    ctx.stroke();
  }
  ctx.strokeStyle = "#7e9657";
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(31 + lean, 19 + compress);
  ctx.quadraticCurveTo(23, 33, 30, 52);
  ctx.moveTo(56 + lean, 19 + compress);
  ctx.quadraticCurveTo(66, 35, 58, 52);
  ctx.stroke();

  drawBloom(ctx, 44 + lean, 11 + compress, phase);

  if (struck) {
    ctx.strokeStyle = "#d4d0a0";
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.moveTo(31, 27);
    ctx.lineTo(39, 33);
    ctx.lineTo(35, 39);
    ctx.moveTo(57, 28);
    ctx.lineTo(49, 34);
    ctx.lineTo(54, 41);
    ctx.moveTo(39, 33);
    ctx.lineTo(49, 34);
    ctx.stroke();
    const ringProgress = reducedMotion ? 0.5 : hitProgress;
    ctx.globalAlpha = reducedMotion ? 0.8 : 1 - hitProgress;
    ctx.strokeStyle = "#f0e5ae";
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.arc(44, 30, 17 + ringProgress * 8, 0, Math.PI * 2);
    ctx.stroke();
    ctx.globalAlpha = 1;
  }
  ctx.restore();
}

function drawBloom(ctx: Ctx, cx: number, cy: number, phase: BossPhase) {
  const open = phase === "open";
  const closed = phase === "warning";
  const spread = open ? 1 : closed ? 0.12 : phase === "recover" ? 0.48 : 0.3;
  const petalFill = open ? "#80945b" : closed ? "#415b38" : "#627b48";
  const petals = [
    [-1, 0, 19, 5],
    [1, 0, 19, 5],
    [0, -1, 10, 4],
    [0, 1, 9, 4],
  ] as const;
  for (const [dx, dy, length, halfWidth] of petals) {
    const reach = 5 + (length - 5) * spread;
    const tipX = cx + dx * reach;
    const tipY = cy + dy * reach * 0.55 - (closed ? 7 : 0);
    podPetal(
      ctx,
      cx,
      cy,
      tipX,
      tipY,
      halfWidth * (0.55 + spread * 0.45),
      petalFill,
    );
  }
  const lamp = open ? "#ffe6a1" : closed ? "#807b4d" : "#b5a56a";
  oval(
    ctx,
    cx,
    cy,
    open ? 6 : 4,
    open ? 4.5 : 4,
    lamp,
    open ? "#fff0bd" : "#4c583b",
  );
  if (open) {
    ctx.fillStyle = "#fff4c8";
    ctx.fillRect(cx - 2, cy - 2, 4, 3);
    ctx.strokeStyle = "#d8c67e";
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(cx - 9, cy);
    ctx.lineTo(cx - 7, cy);
    ctx.moveTo(cx + 7, cy);
    ctx.lineTo(cx + 9, cy);
    ctx.stroke();
  }
}
