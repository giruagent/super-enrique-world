import {
  bossHealth,
  bossPhase,
  candyEnemyMotion,
  candyEnemyPhase,
  enemyBounds,
  moldmasterMotion,
  type Enemy,
} from "./encounters.ts";

const FLYERS = new Set([
  "marshmallow-bobber",
  "licorice-eel",
  "cotton-drifter",
  "wafer-glider",
]);

/**
 * Candy enemies are drawn inside their exact collision body. Width grows for
 * the stretching taffy and inflating meringue; the rest stay at 20×14. Each
 * silhouette uses a different material language so the player can read the
 * threat before colour or sound.
 */
export function drawCandyEnemy(
  ctx: CanvasRenderingContext2D,
  enemy: Enemy,
  time: number,
  reducedMotion = false,
) {
  const bounds = enemyBounds(enemy, time);
  const phase = candyEnemyPhase(enemy, time);
  const motion = candyEnemyMotion(enemy, time);
  const ahead = candyEnemyMotion(enemy, time + 1 / 30).offset;
  const facing = ahead < motion.offset - 0.01 ? -1 : 1;
  ctx.save();
  ctx.translate(Math.round(bounds.x), Math.round(bounds.y));
  if (facing < 0) {
    ctx.translate(bounds.w, 0);
    ctx.scale(-1, 1);
  }
  if (!FLYERS.has(enemy.kind)) {
    ctx.fillStyle = "#1a101e88";
    ctx.beginPath();
    ctx.ellipse(bounds.w / 2, 13, bounds.w / 2 - 1, 1, 0, 0, Math.PI * 2);
    ctx.fill();
  }
  switch (enemy.kind) {
    case "licorice-roller":
      drawRoller(ctx, phase, reducedMotion);
      break;
    case "sugar-hopper":
      drawSugarHopper(ctx, phase, reducedMotion);
      break;
    case "taffy-puller":
      drawTaffyPuller(ctx, bounds.w, phase, reducedMotion);
      break;
    case "caramel-drip":
      drawCaramelDrip(ctx, phase, reducedMotion);
      break;
    case "marshmallow-bobber":
      drawMarshmallow(ctx, phase, reducedMotion);
      break;
    case "licorice-eel":
      drawLicoriceEel(ctx, phase, reducedMotion);
      break;
    case "gumdrop-sentry":
      drawGumdropSentry(ctx, phase);
      break;
    case "lollipop-sentry":
      drawLollipopSentry(ctx, phase);
      break;
    case "cotton-drifter":
      drawCottonDrifter(ctx, phase, reducedMotion);
      break;
    case "wafer-glider":
      drawWaferGlider(ctx, phase, reducedMotion);
      break;
    case "meringue-puffer":
      drawMeringuePuffer(ctx, bounds.w, phase, reducedMotion);
      break;
    case "jawbreaker-skipper":
      drawJawbreaker(ctx, phase, reducedMotion);
      break;
  }
  ctx.restore();
}

function drawRoller(
  ctx: CanvasRenderingContext2D,
  phase: ReturnType<typeof candyEnemyPhase>,
  reducedMotion: boolean,
) {
  const winding = phase === "windup";
  const rolling = phase === "roll";
  const squash = winding ? 1.2 : 0;
  const centerY = 8 + squash;
  const radiusX = winding ? 9 : 7.5;
  const radiusY = winding ? 4.2 : 5.5;

  if (rolling && !reducedMotion) {
    ctx.strokeStyle = "#f3d6a066";
    ctx.lineWidth = 1;
    for (let trail = 0; trail < 2; trail++) {
      ctx.beginPath();
      ctx.moveTo(1, 6 + trail * 3);
      ctx.lineTo(4 - trail, 6 + trail * 3);
      ctx.stroke();
    }
  }

  // Licorice rope tail and the compact wheel body.
  ctx.strokeStyle = "#180f20";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(2, 4);
  ctx.quadraticCurveTo(0.2, 6 + (winding ? 0 : 2), 2, 10);
  ctx.stroke();
  ctx.fillStyle = "#211425";
  ctx.beginPath();
  ctx.ellipse(10, centerY, radiusX, radiusY, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = "#4d2d49";
  ctx.lineWidth = 1;
  ctx.stroke();

  // Two coiled sugar bands read as a spiral even at 20×14.
  ctx.strokeStyle = "#f0d4a2";
  ctx.lineWidth = 1.4;
  ctx.beginPath();
  ctx.ellipse(10, centerY, radiusX - 2.4, radiusY - 1.4, 0, 0, Math.PI * 2);
  ctx.stroke();
  ctx.strokeStyle = "#c9445f";
  ctx.lineWidth = 1.1;
  ctx.beginPath();
  ctx.ellipse(10, centerY - 0.4, radiusX - 4.8, radiusY - 3, 0, 0, Math.PI * 2);
  ctx.stroke();

  // Face plate and eyes sit on the leading edge.
  ctx.fillStyle = "#f8e2b2";
  ctx.beginPath();
  ctx.ellipse(14.5, centerY - 1, 3, 2.4, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = "#2a1729";
  ctx.beginPath();
  ctx.ellipse(15.6, centerY - 1.4, 0.9, 1.2, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = "#c9445f";
  ctx.fillRect(14.8, centerY + 0.7, 1.6, 0.8);

  // Gloss and winding brace communicate the warning without color alone.
  ctx.fillStyle = "#fff2c8aa";
  ctx.beginPath();
  ctx.ellipse(7, centerY - 2.6, 2.6, 1.1, -0.5, 0, Math.PI * 2);
  ctx.fill();
  if (winding) {
    ctx.strokeStyle = "#ffe7a8";
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(5, 1);
    ctx.lineTo(7, 3);
    ctx.moveTo(15, 1);
    ctx.lineTo(13, 3);
    ctx.stroke();
  }
}

function drawSugarHopper(
  ctx: CanvasRenderingContext2D,
  phase: ReturnType<typeof candyEnemyPhase>,
  reducedMotion: boolean,
) {
  const compressed = phase === "compress";
  const hopping = phase === "double-hop";
  const squash = compressed ? 1.5 : hopping ? -0.6 : 0;
  const top = 4 + squash;
  const bottom = 11;

  // Spring-loaded feet stay on the ground while the crystal body reacts.
  ctx.strokeStyle = "#7e3c58";
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(6, bottom);
  ctx.lineTo(5, 12.5);
  ctx.lineTo(7.5, 12.5);
  ctx.moveTo(14, bottom);
  ctx.lineTo(15, 12.5);
  ctx.lineTo(12.5, 12.5);
  ctx.stroke();

  // Faceted sugar body: a pale crystal core with a rose sugar shell.
  ctx.fillStyle = "#f2b7ce";
  ctx.strokeStyle = "#9c4a6e";
  ctx.lineWidth = 0.8;
  ctx.beginPath();
  ctx.moveTo(10, top - 1);
  ctx.lineTo(16, top + 1.8);
  ctx.lineTo(17, 8);
  ctx.lineTo(13, bottom);
  ctx.lineTo(7, bottom);
  ctx.lineTo(3, 8);
  ctx.lineTo(4, top + 1.8);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = "#d9739c";
  ctx.beginPath();
  ctx.moveTo(10, top - 1);
  ctx.lineTo(16, top + 1.8);
  ctx.lineTo(12.4, 6.2);
  ctx.lineTo(10, 8.6);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = "#ffe1ed";
  ctx.beginPath();
  ctx.moveTo(10, top - 1);
  ctx.lineTo(10, 8.6);
  ctx.lineTo(6.4, 6.1);
  ctx.lineTo(4, top + 1.8);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = "#fff3d3";
  ctx.beginPath();
  ctx.moveTo(8.4, 8.8);
  ctx.lineTo(10, 10.6);
  ctx.lineTo(11.6, 8.8);
  ctx.lineTo(10, 7.6);
  ctx.closePath();
  ctx.fill();

  // Eyes and sugar freckles.
  ctx.fillStyle = "#3a223c";
  ctx.fillRect(8, 6.8, 1.4, 1.6);
  ctx.fillRect(11, 6.8, 1.4, 1.6);
  ctx.fillStyle = "#fff6dc";
  ctx.fillRect(8.2, 6.9, 0.6, 0.6);
  ctx.fillRect(11.2, 6.9, 0.6, 0.6);
  ctx.fillStyle = "#fbe6a8";
  ctx.fillRect(5.4, 9, 1, 1);
  ctx.fillRect(13.8, 9.4, 1, 1);

  if (hopping && !reducedMotion) {
    ctx.fillStyle = "#ffe3a1";
    ctx.fillRect(1, 6, 1.4, 1.4);
    ctx.fillRect(18, 4.4, 1.2, 1.2);
    ctx.fillRect(16.6, 11.4, 1, 1);
  }
  if (compressed) {
    // Braced corner ticks make the wind-up readable without motion.
    ctx.strokeStyle = "#ffe7c2";
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(1.5, 4.5);
    ctx.lineTo(3, 6);
    ctx.moveTo(18.5, 4.5);
    ctx.lineTo(17, 6);
    ctx.stroke();
  }
}

function drawTaffyPuller(
  ctx: CanvasRenderingContext2D,
  width: number,
  phase: ReturnType<typeof candyEnemyPhase>,
  reducedMotion: boolean,
) {
  const stretch = (width - 20) / 24;
  const left = 4;
  const right = width - 4;
  const sag = 8 + (reducedMotion ? 0 : Math.sin(stretch * Math.PI) * 1.5);
  // Ribbon between two knots.
  ctx.strokeStyle = "#c9445f";
  ctx.lineWidth = 2.4;
  ctx.beginPath();
  ctx.moveTo(left, sag);
  ctx.quadraticCurveTo(width / 2, sag - 3 + stretch * 2, right, sag);
  ctx.stroke();
  ctx.strokeStyle = "#f7d9a4";
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(left + 1, sag - 1);
  ctx.quadraticCurveTo(width / 2, sag - 4 + stretch * 2, right - 1, sag - 1);
  ctx.stroke();
  // Chewy knots and a face on the leading knot.
  ctx.fillStyle = "#f2c6d4";
  ctx.strokeStyle = "#8c3553";
  ctx.lineWidth = 0.8;
  ctx.beginPath();
  ctx.ellipse(left, sag, 3.2, 3, 0, 0, Math.PI * 2);
  ctx.ellipse(right, sag, 3.2, 3, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = "#4a2338";
  ctx.fillRect(right - 0.6, sag - 1.6, 1, 1.2);
  ctx.fillStyle = "#fff2cf";
  ctx.fillRect(right - 0.4, sag - 1.5, 0.4, 0.4);
  if (phase === "tense") {
    ctx.strokeStyle = "#ffe7a8";
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(left + 1, 2);
    ctx.lineTo(left + 3, 4);
    ctx.moveTo(right - 1, 2);
    ctx.lineTo(right - 3, 4);
    ctx.stroke();
  }
  if (phase === "hold" && !reducedMotion) {
    ctx.fillStyle = "#ffe6a1";
    ctx.fillRect(width / 2 - 0.5, 2, 1, 1);
  }
}

function drawCaramelDrip(
  ctx: CanvasRenderingContext2D,
  phase: ReturnType<typeof candyEnemyPhase>,
  reducedMotion: boolean,
) {
  const puddle = phase === "puddle";
  if (puddle) {
    // Flattened puddle with a glossy rim.
    ctx.fillStyle = "#a85a32";
    ctx.beginPath();
    ctx.ellipse(10, 11.5, 8.6, 2.5, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "#e0a061";
    ctx.beginPath();
    ctx.ellipse(9.4, 10.6, 5.6, 1.4, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "#7d3c27";
    ctx.fillRect(6.6, 10.2, 1.2, 1.2);
    ctx.fillRect(12.2, 10.2, 1.2, 1.2);
    ctx.fillStyle = "#fff0bd";
    ctx.fillRect(5.2, 10.4, 1.6, 0.6);
    return;
  }
  const falling = phase === "fall";
  const top = falling ? 1.5 : 2.5;
  const bottom = falling ? 13.4 : 11.6;
  ctx.fillStyle = "#a85a32";
  ctx.strokeStyle = "#6f3522";
  ctx.lineWidth = 0.8;
  ctx.beginPath();
  ctx.moveTo(10, bottom);
  ctx.quadraticCurveTo(3.2, 10.4, 6.2, 6.6);
  ctx.quadraticCurveTo(7.2, top, 10, top);
  ctx.quadraticCurveTo(12.8, top, 13.8, 6.6);
  ctx.quadraticCurveTo(16.8, 10.4, 10, bottom);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = "#e0a061";
  ctx.beginPath();
  ctx.ellipse(8.6, 6.4, 2.4, 2, -0.4, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = "#fff0bd";
  ctx.fillRect(7.4, 6.2, 1.4, 0.7);
  ctx.fillStyle = "#4b2417";
  ctx.fillRect(9.4, 7.6, 1.2, 1.4);
  if (falling && !reducedMotion) {
    ctx.strokeStyle = "#e0a06188";
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(4, 4);
    ctx.lineTo(4, 7);
    ctx.moveTo(16, 3);
    ctx.lineTo(16, 6);
    ctx.stroke();
  }
}

function drawMarshmallow(
  ctx: CanvasRenderingContext2D,
  phase: ReturnType<typeof candyEnemyPhase>,
  reducedMotion: boolean,
) {
  const squish = phase === "sink" ? 1 : 0;
  ctx.fillStyle = "#f7e6da";
  ctx.strokeStyle = "#b9869a";
  ctx.lineWidth = 0.8;
  ctx.beginPath();
  ctx.ellipse(6, 7.4 + squish, 4.6, 3.6, 0, 0, Math.PI * 2);
  ctx.ellipse(14, 7.4 + squish, 4.6, 3.6, 0, 0, Math.PI * 2);
  ctx.ellipse(10, 6.2 + squish, 5.6, 4.3, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = "#f3c7d3";
  ctx.beginPath();
  ctx.ellipse(10, 8.6 + squish, 4, 2.4, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = "#4a2b38";
  ctx.fillRect(7.6, 7, 1.3, 1.4);
  ctx.fillRect(11.1, 7, 1.3, 1.4);
  ctx.fillStyle = "#fff9ef";
  ctx.fillRect(7.8, 7.1, 0.6, 0.5);
  ctx.fillRect(11.3, 7.1, 0.6, 0.5);
  ctx.fillStyle = "#e9aebd";
  if (!reducedMotion)
    ctx.fillRect(5.2 + (phase === "float" ? 0 : 1), 9.4, 1, 1);
  ctx.fillStyle = "#fff2e3";
  ctx.fillRect(2.6, 4.2, 1.2, 1.2);
  ctx.fillRect(16.4, 5.2, 1, 1);
}

function drawLicoriceEel(
  ctx: CanvasRenderingContext2D,
  phase: ReturnType<typeof candyEnemyPhase>,
  reducedMotion: boolean,
) {
  const hidden = phase === "hidden";
  const bodyY = hidden ? 11.4 : 8.2;
  ctx.strokeStyle = "#1c1122";
  ctx.lineWidth = 3.4;
  ctx.beginPath();
  ctx.moveTo(1.4, bodyY + 2);
  ctx.quadraticCurveTo(6, bodyY - 3.6, 12, bodyY);
  ctx.quadraticCurveTo(16.4, bodyY + 2.4, 18.6, bodyY - 1.2);
  ctx.stroke();
  ctx.strokeStyle = "#d8b370";
  ctx.lineWidth = 1.2;
  ctx.beginPath();
  ctx.moveTo(2.4, bodyY + 1.4);
  ctx.quadraticCurveTo(6.4, bodyY - 2.4, 11.6, bodyY - 0.4);
  ctx.stroke();
  ctx.fillStyle = "#211425";
  ctx.beginPath();
  ctx.ellipse(16.4, bodyY - 2.2, 3.2, 2.6, 0.2, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = "#fff0bd";
  ctx.beginPath();
  ctx.ellipse(17.2, bodyY - 2.6, 1.1, 1, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = "#4a2338";
  ctx.fillRect(17.6, bodyY - 2.9, 0.7, 0.8);
  ctx.strokeStyle = "#d8b370";
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(14.8, bodyY - 4);
  ctx.lineTo(15.4, bodyY - 5.6);
  ctx.moveTo(18.2, bodyY - 4);
  ctx.lineTo(18.8, bodyY - 5.4);
  ctx.stroke();
  if (!hidden && !reducedMotion && phase === "surface") {
    ctx.fillStyle = "#f5cfa2";
    ctx.fillRect(2, 3.4, 1, 1);
    ctx.fillRect(5, 2.6, 0.8, 0.8);
  }
  if (hidden) {
    ctx.fillStyle = "#6f4c56";
    ctx.fillRect(1.4, 13, 3, 0.8);
    ctx.fillRect(16, 13, 3, 0.8);
  }
}

function drawGumdropSentry(
  ctx: CanvasRenderingContext2D,
  phase: ReturnType<typeof candyEnemyPhase>,
) {
  const open = phase === "open" || phase === "opening" || phase === "closing";
  const spread = phase === "open" ? 1 : phase === "opening" ? 0.6 : 0;
  if (open) {
    ctx.fillStyle = "#c75f7e";
    ctx.strokeStyle = "#7b3550";
    ctx.lineWidth = 0.8;
    ctx.beginPath();
    ctx.ellipse(5.6 - spread * 0.6, 8, 4.8, 4.2, -0.35, 0, Math.PI * 2);
    ctx.ellipse(14.4 + spread * 0.6, 8, 4.8, 4.2, 0.35, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = "#f5d6a5";
    ctx.beginPath();
    ctx.ellipse(10, 8, 4.6, 4, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "#4a2b38";
    ctx.fillRect(8.2, 7, 1.2, 1.5);
    ctx.fillRect(10.8, 7, 1.2, 1.5);
    ctx.fillStyle = "#fff2cf";
    ctx.fillRect(8.4, 7.1, 0.5, 0.5);
    ctx.fillRect(11, 7.1, 0.5, 0.5);
    ctx.fillStyle = "#fff0b0";
    for (let sugar = 0; sugar < 4; sugar++)
      ctx.fillRect(3 + sugar * 4.4, 5 + (sugar % 2), 0.9, 0.9);
  } else {
    ctx.fillStyle = "#c75f7e";
    ctx.strokeStyle = "#7b3550";
    ctx.lineWidth = 0.9;
    ctx.beginPath();
    ctx.ellipse(10, 8, 8, 5.3, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.strokeStyle = "#8e3f5d";
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(10, 2.8);
    ctx.lineTo(10, 13.2);
    ctx.stroke();
    ctx.fillStyle = "#f8dfb0";
    for (let sugar = 0; sugar < 5; sugar++)
      ctx.fillRect(3.4 + sugar * 3.2, 4.2 + (sugar % 2) * 1.4, 0.9, 0.9);
    ctx.strokeStyle = "#ffe7a8";
    ctx.lineWidth = 0.8;
    ctx.beginPath();
    ctx.moveTo(5, 1.6);
    ctx.lineTo(7, 3.1);
    ctx.moveTo(15, 1.6);
    ctx.lineTo(13, 3.1);
    ctx.stroke();
  }
}

function drawLollipopSentry(
  ctx: CanvasRenderingContext2D,
  phase: ReturnType<typeof candyEnemyPhase>,
) {
  const edge = phase === "edge";
  const turning = phase === "turn" || phase === "return";
  const radiusX = edge ? 1.9 : turning ? 3.7 : 5;
  // Stick and candy head.
  ctx.fillStyle = "#e7d3a2";
  ctx.fillRect(9.6, 10.2, 1.2, 3.6);
  ctx.fillStyle = edge ? "#8e3f5d" : "#f3b9ca";
  ctx.strokeStyle = "#7b3550";
  ctx.lineWidth = 0.9;
  ctx.beginPath();
  ctx.ellipse(10, 6, radiusX, 5, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();
  if (!edge) {
    ctx.strokeStyle = "#fff1cf";
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.ellipse(10, 6, radiusX - 1.4, 3.6, 0, 0, Math.PI * 2);
    ctx.stroke();
    ctx.fillStyle = "#4a2338";
    ctx.fillRect(8.5, 5, 1.1, 1.3);
    ctx.fillRect(10.4, 5, 1.1, 1.3);
    ctx.fillStyle = "#fff6dc";
    ctx.fillRect(8.7, 5.1, 0.4, 0.4);
    ctx.fillRect(10.6, 5.1, 0.4, 0.4);
  } else {
    ctx.fillStyle = "#ffe7a8";
    ctx.fillRect(9.4, 2.4, 1.2, 1);
    ctx.fillRect(9.4, 8.6, 1.2, 1);
  }
  if (turning) {
    ctx.strokeStyle = "#ffe7a8";
    ctx.lineWidth = 0.8;
    ctx.beginPath();
    ctx.moveTo(3, 3.6);
    ctx.lineTo(5, 4.4);
    ctx.moveTo(17, 3.6);
    ctx.lineTo(15, 4.4);
    ctx.stroke();
  }
}

function drawCottonDrifter(
  ctx: CanvasRenderingContext2D,
  phase: ReturnType<typeof candyEnemyPhase>,
  reducedMotion: boolean,
) {
  ctx.fillStyle = "#e8d7f2";
  ctx.strokeStyle = "#b99acb";
  ctx.lineWidth = 0.8;
  ctx.beginPath();
  ctx.ellipse(5.2, 7.4, 4.4, 3.4, -0.3, 0, Math.PI * 2);
  ctx.ellipse(10, 6.2, 5.6, 4.2, 0, 0, Math.PI * 2);
  ctx.ellipse(14.8, 7.4, 4.4, 3.4, 0.3, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = "#6f4d86";
  ctx.beginPath();
  ctx.ellipse(10, 8.4, 2.2, 2, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = "#fff3c4";
  ctx.beginPath();
  ctx.ellipse(10, 8.2, 1, 0.9, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = "#3e2c4f";
  ctx.fillRect(9.6, 8, 0.7, 0.7);
  if (!reducedMotion && phase === "drift") {
    ctx.fillStyle = "#fff0d0";
    ctx.fillRect(1.6, 5.4, 1.2, 1);
    ctx.fillRect(17.2, 9.6, 1, 0.8);
  }
}

function drawWaferGlider(
  ctx: CanvasRenderingContext2D,
  phase: ReturnType<typeof candyEnemyPhase>,
  reducedMotion: boolean,
) {
  const folded = phase === "fold";
  const top = folded ? 3.2 : 5;
  const bottom = folded ? 10.4 : 11.4;
  ctx.fillStyle = "#d9a96b";
  ctx.strokeStyle = "#8b5a38";
  ctx.lineWidth = 0.9;
  ctx.beginPath();
  ctx.moveTo(1.6, top + 1);
  ctx.lineTo(18.4, top);
  ctx.lineTo(16.8, bottom);
  ctx.lineTo(3.2, bottom);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = "#f2cf94";
  ctx.fillRect(3, top + 1.4, 14, 1.4);
  ctx.strokeStyle = "#a57548";
  ctx.lineWidth = 0.7;
  for (let line = 0; line < 4; line++) {
    ctx.beginPath();
    ctx.moveTo(4 + line * 4, top + 1.8);
    ctx.lineTo(4 + line * 4, bottom - 0.8);
    ctx.stroke();
  }
  ctx.beginPath();
  ctx.moveTo(2.4, Math.round((top + bottom) / 2));
  ctx.lineTo(17.6, Math.round((top + bottom) / 2));
  ctx.stroke();
  ctx.fillStyle = "#4a2b38";
  ctx.fillRect(8.2, Math.round((top + bottom) / 2) - 1.4, 1.1, 1.3);
  ctx.fillRect(10.8, Math.round((top + bottom) / 2) - 1.4, 1.1, 1.3);
  if (!reducedMotion && !folded) {
    ctx.fillStyle = "#f7ddb0";
    ctx.fillRect(0.8, top - 1.2, 1.5, 0.7);
  }
}

function drawMeringuePuffer(
  ctx: CanvasRenderingContext2D,
  width: number,
  phase: ReturnType<typeof candyEnemyPhase>,
  reducedMotion: boolean,
) {
  const puff = (width - 20) / 10;
  const half = width / 2;
  ctx.fillStyle = "#f7d9c2";
  ctx.strokeStyle = "#b77b74";
  ctx.lineWidth = 0.9;
  ctx.beginPath();
  ctx.ellipse(half, 8.6, half - 1.4, 4.8, 0, 0, Math.PI * 2);
  ctx.ellipse(half, 5.4 - puff * 0.6, half - 3.4, 3 + puff, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();
  // Swirled peak.
  ctx.strokeStyle = "#fff0dd";
  ctx.lineWidth = 1.2;
  ctx.beginPath();
  ctx.ellipse(half, 2.4 - puff, 2.2 + puff, 1.2, 0, Math.PI, 0);
  ctx.stroke();
  ctx.fillStyle = "#8c4b47";
  ctx.fillRect(half - 2.6, 7.4, 1.3, 1.4);
  ctx.fillRect(half + 1.3, 7.4, 1.3, 1.4);
  ctx.fillStyle = "#fff8ec";
  ctx.fillRect(half - 2.4, 7.5, 0.5, 0.5);
  ctx.fillRect(half + 1.5, 7.5, 0.5, 0.5);
  if (phase === "inflate" && !reducedMotion) {
    ctx.fillStyle = "#fff0d4";
    ctx.fillRect(1, 3, 1, 1);
    ctx.fillRect(width - 2, 5.4, 1, 1);
  }
  if (phase === "puffed") {
    ctx.strokeStyle = "#ffe7c9";
    ctx.lineWidth = 0.8;
    ctx.beginPath();
    ctx.moveTo(1.2, 10.4);
    ctx.lineTo(3, 9.2);
    ctx.moveTo(width - 1.2, 10.4);
    ctx.lineTo(width - 3, 9.2);
    ctx.stroke();
  }
}

function drawJawbreaker(
  ctx: CanvasRenderingContext2D,
  phase: ReturnType<typeof candyEnemyPhase>,
  reducedMotion: boolean,
) {
  const bounce = phase === "bounce";
  const squash = phase === "rest" ? 1 : 0;
  ctx.fillStyle = "#d65c78";
  ctx.strokeStyle = "#7b2f47";
  ctx.lineWidth = 0.9;
  ctx.beginPath();
  ctx.ellipse(10, 7.6 + squash, 7.2 + squash, 5.8 - squash, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();
  // Faceted sugar bands.
  ctx.fillStyle = "#f2a7ba";
  ctx.beginPath();
  ctx.moveTo(10, 2);
  ctx.lineTo(15.2, 4.6);
  ctx.lineTo(10, 7.4);
  ctx.lineTo(4.8, 4.6);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = "#ffe0e8";
  ctx.beginPath();
  ctx.moveTo(4.8, 7.4);
  ctx.lineTo(10, 10.6);
  ctx.lineTo(8.2, 13);
  ctx.lineTo(3.4, 9.4);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = "#b5405c";
  ctx.beginPath();
  ctx.moveTo(15.2, 7.4);
  ctx.lineTo(10, 10.6);
  ctx.lineTo(11.8, 13);
  ctx.lineTo(16.6, 9.4);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = "#fff0b8";
  ctx.beginPath();
  ctx.ellipse(6.8, 5.2, 1.8, 1.1, -0.4, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = "#4a2338";
  ctx.fillRect(8.2, 6.6, 1.2, 1.4);
  ctx.fillRect(10.8, 6.6, 1.2, 1.4);
  if (bounce && !reducedMotion) {
    ctx.fillStyle = "#ffe3a1";
    ctx.fillRect(1, 4, 1, 1);
    ctx.fillRect(18, 3.4, 0.9, 0.9);
  }
}

export function drawMoldmaster(
  ctx: CanvasRenderingContext2D,
  enemy: Enemy,
  time: number,
  hits = 0,
  reducedMotion = false,
  hitAge = Number.POSITIVE_INFINITY,
) {
  const phase = bossPhase(enemy, time, hits);
  const motion = moldmasterMotion(enemy, time, hits);
  const stage = motion.stage;
  const airborne = motion.lift > 4;
  const impact = Math.max(0, 1 - hitAge / 0.42);
  const wobble = reducedMotion ? 0 : Math.sin(time * 3.2) * 1.2;
  const compress = reducedMotion
    ? 0
    : phase === "warning"
      ? 2.5
      : phase === "recover"
        ? 1.5
        : 0;
  ctx.save();
  ctx.translate(44, 52);
  ctx.scale(motion.direction, 1);
  ctx.translate(-44, -52);

  // Copper mold cradle and feet.
  ctx.fillStyle = "#1d1724";
  ctx.beginPath();
  ctx.ellipse(44, 51, 36, 3, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = "#7b4b3d";
  ctx.fillRect(12, 40, 10, 11);
  ctx.fillRect(66, 40, 10, 11);
  ctx.fillStyle = "#c7865a";
  ctx.fillRect(10, 39, 14, 4);
  ctx.fillRect(64, 39, 14, 4);

  // Steam jets and mold wings read the airborne stages.
  if (airborne && !reducedMotion) {
    ctx.fillStyle = "#cfe9dc88";
    for (let jet = 0; jet < 3; jet++) {
      const width = 5 - jet;
      ctx.fillRect(16 + jet * 6, 46 + jet * 2, width, 4);
      ctx.fillRect(60 + jet * 5, 46 + jet * 2, width, 4);
    }
  }
  if (stage >= 1) {
    ctx.fillStyle = "#9fbd9a";
    ctx.beginPath();
    ctx.ellipse(12, 28, 5, 10, -0.5, 0, Math.PI * 2);
    ctx.ellipse(76, 28, 5, 10, 0.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = "#55755f";
    ctx.lineWidth = 1;
    ctx.stroke();
  }

  // Gelatin dome, squashed during warning and slack after an impact.
  const squash = compress + (reducedMotion ? 0 : impact * 3);
  ctx.fillStyle = impact > 0.72 ? "#fff4cf" : "#8fbca4";
  ctx.strokeStyle = "#3f6d63";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.ellipse(
    44,
    32 + squash + wobble,
    32,
    19 - squash * 0.4,
    0,
    0,
    Math.PI * 2,
  );
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = "#cfe0b8";
  ctx.beginPath();
  ctx.ellipse(40, 26 + wobble, 20, 9, -0.08, 0, Math.PI * 2);
  ctx.fill();

  // Mold ridges and copper bands.
  ctx.strokeStyle = "#5d8a76";
  ctx.lineWidth = 2;
  for (let ridge = -2; ridge <= 2; ridge++) {
    ctx.beginPath();
    ctx.moveTo(44 + ridge * 11, 14 + wobble);
    ctx.quadraticCurveTo(44 + ridge * 13, 30, 44 + ridge * 10, 47 + squash);
    ctx.stroke();
  }
  ctx.fillStyle = "#b9774f";
  ctx.fillRect(12, 33 + wobble, 64, 3);
  ctx.fillStyle = "#e0a66f";
  ctx.fillRect(12, 33 + wobble, 64, 1);
  if (stage === 2) {
    ctx.strokeStyle = "#ffcf8a";
    ctx.lineWidth = 1;
    for (let band = 0; band < 2; band++) {
      ctx.beginPath();
      ctx.moveTo(18 + band * 46, 20);
      ctx.lineTo(22 + band * 42, 44);
      ctx.stroke();
    }
  }

  // Crown opening exposes a bright core only during the open window.
  const open = phase === "open";
  ctx.fillStyle =
    phase === "warning"
      ? "#ffb36f"
      : phase === "charge"
        ? "#ff7d78"
        : open
          ? "#a6ffe1"
          : "#6d7a72";
  ctx.beginPath();
  ctx.ellipse(44, 14 + wobble, 19, 7, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = "#8d5b45";
  ctx.lineWidth = 2;
  ctx.stroke();
  if (open) {
    ctx.fillStyle = "#f4ffe0";
    ctx.beginPath();
    ctx.ellipse(44, 13 + wobble, 10, 4, 0, 0, Math.PI * 2);
    ctx.fill();
    if (!reducedMotion) {
      ctx.fillStyle = "#fff4b8";
      ctx.fillRect(24, 4, 1.5, 1.5);
      ctx.fillRect(62, 3, 1.5, 1.5);
    }
  } else {
    ctx.fillStyle = "#4a6057";
    ctx.fillRect(34, 12 + wobble, 20, 3);
  }

  // Six mold cells show remaining hits.
  for (let cell = 0; cell < bossHealth(enemy); cell++) {
    ctx.fillStyle = cell < bossHealth(enemy) - hits ? "#b8ffe3" : "#4b5a53";
    ctx.fillRect(17 + cell * 9, 37, 5, 3);
  }

  // Warning posture: drip marks and a floor arrow.
  if (phase === "warning" && !reducedMotion) {
    ctx.fillStyle = "#ffd29a";
    for (let drip = 0; drip < 3; drip++)
      ctx.fillRect(18 + drip * 24, 8 + (drip % 2) * 3, 2, 5);
  }
  if (phase === "charge" && !reducedMotion) {
    ctx.fillStyle = "#e8a47688";
    for (let trail = 0; trail < 3; trail++)
      ctx.fillRect(4 - trail * 6, 43 - trail * 3, 5, 2);
  }
  if (impact > 0) {
    ctx.globalAlpha = impact;
    ctx.strokeStyle = "#fff0b1";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(
      44,
      16,
      18 + (reducedMotion ? 0 : (1 - impact) * 12),
      0,
      Math.PI * 2,
    );
    ctx.stroke();
    ctx.globalAlpha = 1;
  }
  ctx.restore();
}
