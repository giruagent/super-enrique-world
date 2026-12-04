// Original Starfall Expanse silhouettes. Tucked legs, edge-on crystal fins,
// extended whips and widening pod rims make guarded posture readable by shape.
import {
  bossPhase,
  broodmindMotion,
  enemyBounds,
  starEnemyMotion,
  starEnemyPhase,
  starGuardianMotion,
  type Enemy,
} from "./encounters.ts";

type Ctx = CanvasRenderingContext2D;
type StarPhase = ReturnType<typeof starEnemyPhase>;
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
  if (enemy.kind !== "void-mite" && enemy.kind !== "alien-stalker") return 1;
  const current = starEnemyMotion(enemy, time).offset;
  const ahead = starEnemyMotion(enemy, time + 1 / 30).offset;
  const behind = starEnemyMotion(enemy, time - 1 / 30).offset;
  const travel =
    Math.abs(ahead - current) > 0.001 ? ahead - current : current - behind;
  return travel < -0.001 ? -1 : 1;
}

export function drawStarEnemy(
  ctx: Ctx,
  enemy: Enemy,
  time: number,
  guarded: boolean,
): void {
  const bounds = enemyBounds(enemy, time, 0);
  const phase = starEnemyPhase(enemy, time);
  ctx.save();
  ctx.translate(bounds.x, bounds.y);
  if (facing(enemy, time) < 0) {
    ctx.translate(bounds.w, 0);
    ctx.scale(-1, 1);
  }
  switch (enemy.kind) {
    case "void-mite":
      drawVoidMite(ctx, phase);
      break;
    case "prism-ray":
      drawPrismRay(ctx, phase, guarded);
      break;
    case "tentacle-grub":
      drawTentacleGrub(ctx, phase, guarded);
      break;
    case "gravity-jelly":
      drawGravityJelly(ctx, phase, guarded);
      break;
    case "alien-stalker":
      drawAlienStalker(ctx, phase);
      break;
  }
  if (guarded) {
    // The open-bottom crown bracket adds a silhouette cue even in monochrome.
    ctx.strokeStyle = "#f0e7ff";
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(2, bounds.h - 2);
    ctx.lineTo(2, 2);
    ctx.lineTo(bounds.w - 2, 2);
    ctx.lineTo(bounds.w - 2, bounds.h - 2);
    ctx.stroke();
  }
  ctx.restore();
}

function drawVoidMite(ctx: Ctx, phase: StarPhase) {
  const hop = phase === "hop";
  const bodyY = hop ? 6.5 : 8;
  ctx.strokeStyle = "#2b203d";
  ctx.lineWidth = 1.2;
  ctx.beginPath();
  for (let leg = 0; leg < 6; leg++) {
    const x = 3 + leg * 3.2;
    const direction = x < 11 ? -1 : 1;
    const kneeY = hop ? 10.5 : 11.5;
    const footY = hop ? 11.5 : 13.5;
    ctx.moveTo(x, bodyY + 2);
    ctx.lineTo(x + direction * 1.2, kneeY);
    ctx.lineTo(x + direction * 1.8, footY);
  }
  ctx.stroke();

  ctx.strokeStyle = "#a88bc5";
  ctx.lineWidth = 0.9;
  ctx.beginPath();
  ctx.moveTo(7, bodyY - 3);
  ctx.quadraticCurveTo(5, bodyY - 5, 5, hop ? 2 : 0.5);
  ctx.moveTo(15, bodyY - 3);
  ctx.quadraticCurveTo(17, bodyY - 5, 17, hop ? 2 : 0.5);
  ctx.stroke();
  oval(ctx, 11, bodyY, 8, 4.8, "#55446e", "#1d172b");
  polygon(
    ctx,
    [4, bodyY - 1, 8, bodyY - 4, 11, bodyY - 4.5, 9, bodyY - 1],
    "#8972a5",
  );
  oval(ctx, 7.5, bodyY + 0.5, 1.4, 1.2, "#d7f8ff");
  oval(ctx, 14.5, bodyY + 0.5, 1.4, 1.2, "#d7f8ff");
  ctx.fillStyle = "#1c2030";
  ctx.fillRect(7.5, bodyY + 0.2, 0.8, 0.8);
  ctx.fillRect(14.5, bodyY + 0.2, 0.8, 0.8);
  ctx.strokeStyle = "#b49ad0";
  ctx.beginPath();
  ctx.arc(11, bodyY + 1, 5, 0.3, Math.PI - 0.3);
  ctx.stroke();
}

function drawPrismRay(ctx: Ctx, phase: StarPhase, guarded: boolean) {
  const diving = phase === "dive" || guarded;
  const banking = phase === "bank";
  if (diving) {
    polygon(ctx, [3, 7, 11, 6, 14, 8, 8, 9], "#776a9e", "#241b3c");
    polygon(ctx, [27, 7, 19, 6, 16, 8, 22, 9], "#776a9e", "#241b3c");
    ctx.strokeStyle = "#e4d9ff";
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(3, 7);
    ctx.lineTo(13, 8);
    ctx.moveTo(27, 7);
    ctx.lineTo(17, 8);
    ctx.stroke();
  } else {
    const tip = banking ? 2 : 0.5;
    const lower = banking ? 12 : 13.5;
    polygon(ctx, [10, 5, 5, tip, 7, 7, 14, 8], "#8173aa", "#241b3c");
    polygon(ctx, [20, 5, 25, tip, 23, 7, 16, 8], "#8173aa", "#241b3c");
    polygon(ctx, [9, 9, 7, lower, 14, 10], "#554a7b", "#241b3c");
    polygon(ctx, [21, 9, 23, lower, 16, 10], "#554a7b", "#241b3c");
    ctx.strokeStyle = "#d8c8ff";
    ctx.beginPath();
    ctx.moveTo(5, tip + 1);
    ctx.lineTo(10, 5);
    ctx.moveTo(25, tip + 1);
    ctx.lineTo(20, 5);
    ctx.stroke();
  }

  polygon(
    ctx,
    [0, 8, 9, 4, 15, 5, 21, 4, 30, 8, 21, 11, 15, 9, 9, 11],
    diving ? "#493c68" : "#625382",
    "#1d1730",
  );
  polygon(
    ctx,
    [9, 5, 15, 1.5, 21, 5, 15, 8],
    diving ? "#8d78b2" : "#b8a5df",
    "#33264e",
  );
  polygon(ctx, [15, 2, 18, 5, 15, 7, 13, 5], "#e5d8ff");
  ctx.fillStyle = diving ? "#ffffff" : "#bdf7ff";
  ctx.fillRect(13, 7, 1.5, 1);
  ctx.fillRect(16, 7, 1.5, 1);
}

function drawTentacleGrub(ctx: Ctx, phase: StarPhase, guarded: boolean) {
  const striking = phase === "strike" || guarded;
  const recovering = phase === "recover";
  oval(ctx, 7, 12.5, 7, 1.2, "#17152688");
  polygon(
    ctx,
    [1, 12, 4, 7, 8, 5, 13, 7, 15, 12, 11, 14, 4, 14],
    "#4d3b67",
    "#1c162b",
  );
  oval(ctx, 8, 8, 6, 5, "#675080", "#251b36");
  polygon(ctx, [3, 7, 6, 3, 10, 4, 13, 8, 8, 6], "#8e72a5");
  ctx.fillStyle = "#d5f8f1";
  ctx.fillRect(6, 7, 1.4, 1.4);
  ctx.fillRect(10, 7, 1.4, 1.4);
  ctx.fillStyle = "#241b33";
  ctx.fillRect(6.4, 7.3, 0.7, 0.7);
  ctx.fillRect(10.4, 7.3, 0.7, 0.7);

  ctx.strokeStyle = striking ? "#ead6ff" : "#9b7db6";
  ctx.lineWidth = striking ? 1.8 : 1.4;
  ctx.lineCap = "round";
  ctx.beginPath();
  if (striking) {
    // The forty-pixel lash straightens through a tight zigzag inside its rooted
    // collision silhouette instead of becoming an invisible contact region.
    ctx.moveTo(11, 10);
    ctx.lineTo(23, 12);
    ctx.lineTo(16, 6);
    ctx.lineTo(25, 3);
    ctx.lineTo(20, 0.5);
  } else if (recovering) {
    ctx.moveTo(12, 10);
    ctx.bezierCurveTo(23, 13, 24, 7, 18, 8);
    ctx.bezierCurveTo(14, 9, 19, 12, 22, 10);
  } else {
    ctx.moveTo(12, 10);
    ctx.bezierCurveTo(23, 12, 23, 4, 17, 5);
    ctx.bezierCurveTo(12, 6, 18, 10, 20, 7);
    ctx.bezierCurveTo(21, 5, 18, 4, 17, 6);
  }
  ctx.stroke();
  ctx.strokeStyle = "#b39ac5";
  ctx.lineWidth = 0.8;
  ctx.beginPath();
  for (const root of [3, 7, 11]) {
    ctx.moveTo(root, 11);
    ctx.lineTo(root - 1.5, 14);
  }
  ctx.stroke();
}

function drawGravityJelly(ctx: Ctx, phase: StarPhase, guarded: boolean) {
  const bloom = phase === "bloom" || guarded;
  const rimHalf = bloom ? 11 : 8;
  ctx.strokeStyle = "#a58bc2";
  ctx.lineWidth = 1;
  ctx.beginPath();
  for (let tendril = 0; tendril < 4; tendril++) {
    const x = 7 + tendril * 3.3;
    ctx.moveTo(x, 10);
    ctx.quadraticCurveTo(x - 1.5, 12, x + (tendril % 2 ? 1 : -1), 13.5);
  }
  ctx.stroke();

  ctx.globalAlpha = 0.72;
  ctx.beginPath();
  ctx.moveTo(12 - rimHalf, 9);
  ctx.bezierCurveTo(11 - rimHalf, 4, 8, 0.5, 12, 0.5);
  ctx.bezierCurveTo(16, 0.5, 13 + rimHalf, 4, 12 + rimHalf, 9);
  ctx.quadraticCurveTo(12, 12, 12 - rimHalf, 9);
  ctx.closePath();
  finish(ctx, bloom ? "#a684c9" : "#65547f", bloom ? "#f2e5ff" : "#a48fba");
  ctx.globalAlpha = 1;
  oval(
    ctx,
    12,
    6.5,
    bloom ? 4 : 3,
    bloom ? 3.5 : 3,
    bloom ? "#e9d6ff" : "#9c87b8",
  );

  for (let pod = 0; pod < 7; pod++) {
    const portion = pod / 6;
    const x = 12 - rimHalf + portion * rimHalf * 2;
    const y = 9 + Math.sin(portion * Math.PI) * 1.7;
    oval(
      ctx,
      x,
      y,
      bloom ? 1.7 : 1.25,
      bloom ? 1.5 : 1.1,
      bloom ? "#f3faff" : "#8d80a8",
      "#392b4c",
    );
  }
  ctx.strokeStyle = bloom ? "#ffffff" : "#6d5c84";
  ctx.lineWidth = bloom ? 1.4 : 0.8;
  ctx.beginPath();
  ctx.moveTo(12 - rimHalf, 8.5);
  ctx.quadraticCurveTo(12, 13, 12 + rimHalf, 8.5);
  ctx.stroke();
}

function drawAlienStalker(ctx: Ctx, phase: StarPhase) {
  const pounce = phase === "pounce";
  const settle = phase === "settle";
  const recover = phase === "recover";
  const bodyY = pounce ? 7.5 : settle ? 8 : 6;
  if (settle) {
    ctx.strokeStyle = "#c1a6cb88";
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.ellipse(15, 13, 14, 1, 0, 0, Math.PI * 2);
    ctx.stroke();
    ctx.beginPath();
    ctx.ellipse(15, 12.5, 9, 0.7, 0, 0, Math.PI * 2);
    ctx.stroke();
  }

  ctx.strokeStyle = "#2a1e38";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(11, bodyY + 2);
  ctx.lineTo(pounce ? 6 : 8, 10);
  ctx.lineTo(pounce ? 2 : 5, 13.5);
  ctx.moveTo(17, bodyY + 2);
  ctx.lineTo(pounce ? 23 : 21, 10);
  ctx.lineTo(pounce ? 28 : 25, 13.5);
  ctx.moveTo(13, bodyY + 1);
  ctx.lineTo(pounce ? 3 : 7, bodyY + 4);
  ctx.lineTo(pounce ? 0.8 : 3, bodyY + 7);
  ctx.moveTo(18, bodyY + 1);
  ctx.lineTo(pounce ? 27 : 24, bodyY + 3);
  ctx.lineTo(pounce ? 29 : 28, bodyY + 6);
  ctx.stroke();

  oval(
    ctx,
    15,
    bodyY,
    pounce ? 8 : 6.5,
    pounce ? 3.2 : 4,
    "#51405f",
    "#1c1527",
  );
  polygon(
    ctx,
    [9, bodyY - 1, 12, bodyY - 4, 18, bodyY - 3, 21, bodyY, 15, bodyY - 1],
    "#80698f",
  );
  polygon(
    ctx,
    [20, bodyY - 2, 27, bodyY, 29, bodyY + 3, 22, bodyY + 3, 18, bodyY + 1],
    "#45334f",
    "#1b1424",
  );
  polygon(ctx, [23, bodyY - 1, 25, bodyY - 4, 26, bodyY], "#80698f", "#21172c");
  ctx.fillStyle = recover ? "#a78fb6" : "#d9fff2";
  ctx.fillRect(24, bodyY, 2, 1);
  ctx.fillStyle = "#17121e";
  ctx.fillRect(27, bodyY + 2, 1, 1);
  ctx.strokeStyle = "#b59cc3";
  ctx.lineWidth = 0.8;
  ctx.beginPath();
  ctx.moveTo(10, bodyY);
  ctx.lineTo(14, bodyY + 2);
  ctx.lineTo(18, bodyY);
  ctx.stroke();
}

function drawHitCracks(ctx: Ctx, x: number, y: number, impact: number) {
  if (impact <= 0) return;
  ctx.save();
  ctx.globalAlpha = impact;
  ctx.strokeStyle = "#f4e9ff";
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

export function drawSentinelDrone(
  ctx: Ctx,
  enemy: Enemy,
  time: number,
  hits: number,
  reducedMotion: boolean,
  hitAge: number,
): void {
  const direction = starGuardianMotion(enemy, time, hits).direction;
  drawGuardian(
    ctx,
    enemy,
    time,
    hits,
    reducedMotion,
    hitAge,
    direction,
    22,
    19,
    (local, phase) => drawSentinelBody(local, phase),
  );
}

function drawSentinelBody(ctx: Ctx, phase: BossPhase) {
  const open = phase === "open";
  const scan = phase === "warning";
  const beam = phase === "charge";
  ctx.save();
  if (beam) {
    ctx.translate(22, 35);
    ctx.rotate(0.06);
    ctx.translate(-22, -35);
  }

  oval(ctx, 22, 36.5, 17, 1, "#0a0c1688");
  if (beam) {
    polygon(ctx, [18, 20, 26, 20, 36, 36, 8, 36], "#a9eaff35", "#a9eaff88");
    ctx.strokeStyle = "#efffff";
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(22, 22);
    ctx.lineTo(22, 36);
    ctx.stroke();
  }

  oval(ctx, 22, 20, 18, 15, "#293042", "#101522");
  oval(ctx, 22, 20, 13, 10, "#101629", "#8295ad");
  ctx.strokeStyle = "#a4b9c9";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.arc(22, 20, 16, 0.2, Math.PI * 0.9);
  ctx.arc(22, 20, 16, Math.PI * 1.15, Math.PI * 1.85);
  ctx.stroke();
  for (const [x, y] of [
    [8, 14],
    [36, 14],
    [8, 26],
    [36, 26],
  ] as const) {
    polygon(
      ctx,
      [x - 2, y, x, y - 3, x + 2, y, x, y + 3],
      "#71869c",
      "#182131",
    );
  }

  oval(ctx, 22, 20, 8, scan ? 2 : beam ? 7 : 5, "#d8f8ff", "#11192b");
  oval(ctx, 22, 20, scan ? 5 : 3, scan ? 0.8 : beam ? 5 : 3.5, "#23344d");
  ctx.fillStyle = "#ffffff";
  ctx.fillRect(20, beam ? 16 : 18, 2, scan ? 1 : 2);

  if (open) {
    polygon(ctx, [9, 10, 14, 5, 19, 6, 17, 11], "#66798f", "#142031");
    polygon(ctx, [35, 10, 30, 5, 25, 6, 27, 11], "#66798f", "#142031");
    polygon(
      ctx,
      [16, 4, 20, 0.5, 24, 0.5, 28, 4, 25, 9, 19, 9],
      "#e2d4ff",
      "#ffffff",
    );
    ctx.fillStyle = "#ffffff";
    ctx.fillRect(19, 3, 6, 2);
  } else {
    polygon(
      ctx,
      [10, 9, 15, 3, 22, 5, 29, 3, 34, 9, 28, 12, 16, 12],
      "#46576d",
      "#111a29",
    );
    ctx.strokeStyle = "#94a8b8";
    ctx.beginPath();
    ctx.moveTo(15, 5);
    ctx.lineTo(22, 8);
    ctx.lineTo(29, 5);
    ctx.stroke();
  }
  ctx.restore();
}

export function drawHiveGuardian(
  ctx: Ctx,
  enemy: Enemy,
  time: number,
  hits: number,
  reducedMotion: boolean,
  hitAge: number,
): void {
  const direction = starGuardianMotion(enemy, time, hits).direction;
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
    (local, phase) => drawHiveBody(local, phase),
  );
}

function drawHiveBody(ctx: Ctx, phase: BossPhase) {
  const open = phase === "open";
  const brace = phase === "warning";
  const slam = phase === "charge";
  ctx.save();
  if (slam) {
    ctx.translate(24, 38);
    ctx.rotate(0.09);
    ctx.translate(-24, -38);
  }
  if (brace) {
    ctx.translate(0, 39);
    ctx.scale(1, 38 / 40);
    ctx.translate(0, -39);
  }

  oval(ctx, 24, 39, 19, 1, "#100b1688");
  polygon(ctx, [12, 28, 21, 28, 19, 39, 9, 39], "#392944", "#160f20");
  polygon(ctx, [28, 28, 37, 28, 40, 39, 30, 39], "#392944", "#160f20");
  ctx.strokeStyle = "#b28fc0";
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(9, 38);
  ctx.lineTo(19, 38);
  ctx.moveTo(30, 38);
  ctx.lineTo(40, 38);
  ctx.stroke();

  polygon(
    ctx,
    [11, 12, 18, 7, 31, 7, 38, 13, 39, 29, 32, 35, 16, 35, 8, 28],
    "#503456",
    "#1a1022",
  );
  polygon(ctx, [14, 16, 21, 12, 33, 16, 34, 29, 25, 33, 14, 28], "#744b76");
  ctx.strokeStyle = "#bd8ebb";
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(16, 18);
  ctx.lineTo(23, 23);
  ctx.lineTo(18, 29);
  ctx.moveTo(32, 17);
  ctx.lineTo(27, 23);
  ctx.lineTo(32, 28);
  ctx.stroke();

  for (const side of [-1, 1]) {
    const x = side < 0 ? 5 : 40;
    polygon(
      ctx,
      side < 0
        ? [10, 15, 13, 20, 10, 31, 3, 34, 1, 29, 5, 18]
        : [37, 15, 35, 20, 38, 31, 45, 34, 47, 29, 43, 18],
      slam ? "#936080" : "#49314f",
      "#190f21",
    );
    ctx.fillStyle = "#d4b4d4";
    ctx.fillRect(x, 30, 3, 5);
  }

  if (open) {
    polygon(
      ctx,
      [15, 9, 18, 3, 22, 5, 24, 0.5, 27, 5, 31, 3, 34, 9, 30, 14, 18, 14],
      "#e5b9e4",
      "#ffe6ff",
    );
    ctx.fillStyle = "#fff1ff";
    ctx.fillRect(18, 6, 13, 2);
    polygon(
      ctx,
      [34, 12, 43, 10, 47, 15, 45, 28, 38, 25],
      "#705174",
      "#1b1224",
    );
    ctx.strokeStyle = "#d1a8cc";
    ctx.beginPath();
    ctx.moveTo(39, 14);
    ctx.lineTo(43, 24);
    ctx.stroke();
  } else {
    polygon(
      ctx,
      [7, 11, 12, 3, 20, 5, 24, 0.5, 29, 5, 37, 3, 42, 11, 37, 18, 12, 18],
      "#68466d",
      "#1b1124",
    );
    polygon(
      ctx,
      [12, 8, 20, 7, 24, 3, 29, 7, 37, 8, 34, 13, 15, 13],
      "#967097",
    );
    ctx.strokeStyle = "#d0a6ca";
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(12, 11);
    ctx.lineTo(37, 11);
    ctx.moveTo(24, 4);
    ctx.lineTo(24, 15);
    ctx.stroke();
  }
  ctx.restore();
}

export function drawBroodmind(
  ctx: Ctx,
  enemy: Enemy,
  time: number,
  hits: number,
  reducedMotion: boolean,
  hitAge: number,
): void {
  const direction = broodmindMotion(enemy, time).direction;
  drawGuardian(
    ctx,
    enemy,
    time,
    hits,
    reducedMotion,
    hitAge,
    direction,
    46,
    21,
    (local, phase) => drawBroodmindBody(local, phase),
  );
}

function drawBroodmindBody(ctx: Ctx, phase: BossPhase) {
  const open = phase === "open";
  const pulse = phase === "warning";
  const sweep = phase === "charge";
  ctx.save();
  if (pulse) {
    ctx.translate(46, 43);
    ctx.scale(1, 42 / 44);
    ctx.translate(-46, -43);
  }
  if (sweep) {
    ctx.translate(46, 42);
    ctx.rotate(0.055);
    ctx.translate(-46, -42);
  }

  oval(ctx, 46, 43, 34, 1, "#10081499");
  polygon(ctx, [20, 27, 35, 29, 32, 43, 15, 43], "#39213f", "#160d1d");
  polygon(ctx, [57, 29, 72, 27, 78, 43, 60, 43], "#39213f", "#160d1d");
  polygon(
    ctx,
    [18, 17, 29, 10, 62, 10, 75, 18, 77, 34, 63, 40, 46, 36, 28, 40, 15, 33],
    "#4b2851",
    "#180d20",
  );
  polygon(
    ctx,
    [26, 21, 39, 16, 55, 16, 68, 22, 62, 34, 46, 32, 30, 35],
    "#713b70",
  );
  ctx.strokeStyle = "#b475ac";
  ctx.lineWidth = 1.2;
  ctx.beginPath();
  ctx.moveTo(25, 24);
  ctx.lineTo(37, 28);
  ctx.lineTo(32, 34);
  ctx.moveTo(66, 23);
  ctx.lineTo(55, 28);
  ctx.lineTo(61, 34);
  ctx.stroke();

  for (const side of [-1, 1]) {
    const x = side < 0 ? 15 : 77;
    ctx.strokeStyle = "#452248";
    ctx.lineWidth = 6;
    ctx.beginPath();
    ctx.moveTo(x, 21);
    ctx.bezierCurveTo(x + side * 9, 20, x + side * 10, 31, x + side * 5, 37);
    ctx.stroke();
    ctx.strokeStyle = "#a16398";
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(x, 20);
    ctx.bezierCurveTo(x + side * 8, 21, x + side * 8, 30, x + side * 5, 35);
    ctx.stroke();
  }

  // The brain remains cradled, but only the open phase parts the armored crown
  // and exposes the flat, pale stomp ridge along the body's top edge.
  for (const [x, y, rx, ry] of [
    [31, 17, 11, 9],
    [43, 14, 12, 11],
    [56, 15, 12, 10],
    [64, 21, 9, 8],
    [45, 24, 17, 8],
  ] as const)
    oval(ctx, x, y, rx, ry, open ? "#ce6ca9" : "#995483", "#4b254d");
  ctx.strokeStyle = open ? "#ffd2ed" : "#c17fb0";
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(31, 13);
  ctx.bezierCurveTo(36, 9, 38, 20, 43, 15);
  ctx.moveTo(46, 10);
  ctx.bezierCurveTo(50, 17, 54, 8, 58, 15);
  ctx.moveTo(35, 23);
  ctx.bezierCurveTo(43, 17, 48, 29, 57, 21);
  ctx.stroke();

  if (open) {
    polygon(
      ctx,
      [17, 12, 20, 4, 29, 2, 38, 5, 36, 10, 26, 9],
      "#694064",
      "#24132c",
    );
    polygon(
      ctx,
      [75, 12, 72, 4, 63, 2, 54, 5, 56, 10, 66, 9],
      "#694064",
      "#24132c",
    );
    polygon(
      ctx,
      [28, 4, 35, 0.5, 43, 2, 46, 0, 50, 2, 58, 0.5, 64, 4, 59, 8, 33, 8],
      "#f0c6eb",
      "#fff0ff",
    );
    ctx.fillStyle = "#fff5ff";
    ctx.fillRect(34, 3, 24, 2);
  } else {
    polygon(
      ctx,
      [
        15, 13, 20, 4, 31, 5, 38, 0.5, 46, 4, 54, 0.5, 62, 5, 73, 4, 78, 13, 67,
        17, 25, 17,
      ],
      "#60355f",
      "#1c1025",
    );
    polygon(
      ctx,
      [23, 8, 34, 7, 39, 3, 46, 7, 54, 3, 60, 7, 70, 8, 64, 12, 29, 12],
      "#96608c",
    );
    ctx.strokeStyle = "#d29ac2";
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(25, 12);
    ctx.lineTo(67, 12);
    for (const x of [32, 46, 60]) {
      ctx.moveTo(x, 6);
      ctx.lineTo(x, 14);
    }
    ctx.stroke();
  }
  ctx.restore();
}
