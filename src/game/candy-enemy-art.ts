import {
  candyEnemyMotion,
  candyEnemyPhase,
  enemyBounds,
  type Enemy,
} from "./encounters.ts";

/**
 * Candy enemies are drawn inside their exact 20×14 collision body. The
 * silhouettes stay readable at phone scale: a coiled licorice wheel that
 * compresses before it rolls, and a faceted sugar crystal that visibly
 * squashes before a double hop.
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
    ctx.translate(20, 0);
    ctx.scale(-1, 1);
  }
  // Contact shadow keeps both enemies visually planted inside the collision
  // body, including while the hopper is airborne.
  ctx.fillStyle = "#1a101e88";
  ctx.beginPath();
  ctx.ellipse(10, 13, 8, 1, 0, 0, Math.PI * 2);
  ctx.fill();
  if (enemy.kind === "licorice-roller") drawRoller(ctx, phase, reducedMotion);
  else drawSugarHopper(ctx, phase, reducedMotion);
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
