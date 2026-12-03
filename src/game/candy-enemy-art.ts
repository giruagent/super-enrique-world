import { candyEnemyPhase, enemyBounds, type Enemy } from "./encounters.ts";

export function drawCandyEnemy(
  ctx: CanvasRenderingContext2D,
  enemy: Enemy,
  time: number,
  reducedMotion = false,
) {
  const bounds = enemyBounds(enemy, time);
  const phase = candyEnemyPhase(enemy, time);
  ctx.save();
  ctx.translate(Math.round(bounds.x), Math.round(bounds.y));
  if (enemy.kind === "licorice-roller") {
    const winding = phase === "windup";
    ctx.fillStyle = "#24172d";
    ctx.beginPath();
    ctx.ellipse(10, 7, winding ? 8 : 10, winding ? 4 : 6, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = "#f3d6a0";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.ellipse(10, 7, 5, 3, 0, 0, Math.PI * 2);
    ctx.stroke();
    ctx.fillStyle = "#d94765";
    ctx.fillRect(7, 5, 2, 2);
    ctx.fillRect(12, 5, 2, 2);
    if (winding) {
      ctx.strokeStyle = "#fff0bd";
      ctx.beginPath();
      ctx.moveTo(2, 0);
      ctx.lineTo(5, 2);
      ctx.moveTo(18, 0);
      ctx.lineTo(15, 2);
      ctx.stroke();
    }
  } else {
    const compressed = phase === "compress";
    ctx.fillStyle = "#3b2548";
    ctx.beginPath();
    ctx.ellipse(
      10,
      compressed ? 10 : 7,
      compressed ? 9 : 7,
      compressed ? 4 : 7,
      0,
      0,
      Math.PI * 2,
    );
    ctx.fill();
    ctx.fillStyle = "#f4c7dc";
    ctx.beginPath();
    ctx.moveTo(4, 8);
    ctx.lineTo(7, 0);
    ctx.lineTo(10, 7);
    ctx.lineTo(13, 0);
    ctx.lineTo(16, 8);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = "#ffdf8e";
    ctx.fillRect(7, 8, 2, 2);
    ctx.fillRect(12, 8, 2, 2);
    if (!reducedMotion && phase === "double-hop") {
      ctx.fillStyle = "#ffd2e7";
      ctx.fillRect(1, 12, 3, 2);
      ctx.fillRect(16, 12, 3, 2);
    }
  }
  ctx.restore();
}
