import { enemyBounds, type Enemy } from "./encounters.ts";
import type { Platform } from "./model.ts";

export function drawConservatory(
  ctx: CanvasRenderingContext2D,
  camera: number,
  width: number,
  height: number,
) {
  ctx.fillStyle = "#153f48";
  ctx.fillRect(0, height * 0.76, width, height * 0.24);
  // Distant glazed roof bays have grounded columns and quiet translucent panes.
  const offset = (camera * 0.23) % 130;
  for (let x = -130 - offset; x < width + 130; x += 130) {
    const base = height * 0.84;
    ctx.fillStyle = "#b4e3ce12";
    ctx.beginPath();
    ctx.moveTo(x, base);
    ctx.lineTo(x, base - 80);
    ctx.lineTo(x + 65, base - 127);
    ctx.lineTo(x + 130, base - 80);
    ctx.lineTo(x + 130, base);
    ctx.fill();
    ctx.strokeStyle = "#b2d7ba38";
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(x, height);
    ctx.lineTo(x, base - 80);
    ctx.lineTo(x + 65, base - 127);
    ctx.lineTo(x + 130, base - 80);
    ctx.lineTo(x + 130, height);
    ctx.moveTo(x + 65, base - 127);
    ctx.lineTo(x + 65, height);
    ctx.stroke();
  }
  // Foreground foliage stays below the playable skyline.
  for (let i = -1; i < width / 69 + 1; i++) {
    const x = i * 69 - ((camera * 0.38) % 69);
    const y = height * 0.94;
    ctx.strokeStyle = "#397367";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(x, height);
    ctx.quadraticCurveTo(x + 10, y - 25, x + 19, y - 34);
    ctx.stroke();
    ctx.fillStyle = "#448878";
    ctx.beginPath();
    ctx.ellipse(x + 8, y - 12, 14, 5, -0.65, 0, Math.PI * 2);
    ctx.ellipse(x + 22, y - 24, 14, 5, 0.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "#ffe0a4";
    ctx.fillRect(x + 16, y - 37, 5, 7);
  }
}

export function drawCanal(
  ctx: CanvasRenderingContext2D,
  x: number,
  w: number,
  time: number,
) {
  ctx.fillStyle = "#092e3c";
  ctx.fillRect(x, 237, w, 33);
  ctx.fillStyle = "#5fbcba";
  ctx.fillRect(x, 242, w, 2);
  ctx.fillStyle = "#a6e0ca88";
  for (let i = 4; i < w - 7; i += 14)
    ctx.fillRect(x + i, 247 + Math.sin(time * 2 + i) * 1.2, 8, 1);
  ctx.fillStyle = "#153f48";
  for (let i = 0; i < w; i += 12)
    ctx.fillRect(x + i, 258, Math.min(7, w - i), 12);
}

export function drawGlassDeck(
  ctx: CanvasRenderingContext2D,
  p: Platform,
  ferry = false,
) {
  ctx.fillStyle = ferry ? "#306c78" : "#54746e";
  ctx.fillRect(p.x, p.y, p.w, p.h);
  ctx.fillStyle = "#dceaca";
  ctx.fillRect(p.x, p.y, p.w, 3);
  ctx.fillStyle = "#92c9b5";
  ctx.fillRect(p.x + 2, p.y + 3, p.w - 4, 3);
  ctx.strokeStyle = ferry ? "#e1c285" : "#ffffff20";
  ctx.lineWidth = 1;
  for (let x = p.x + 12; x < p.x + p.w - 5; x += 28) {
    ctx.beginPath();
    ctx.moveTo(x, p.y + 7);
    ctx.lineTo(x, p.y + p.h);
    ctx.stroke();
  }
  if (ferry) {
    ctx.fillStyle = "#fbdca0";
    ctx.fillRect(p.x + 5, p.y + 7, 6, 3);
    ctx.fillRect(p.x + p.w - 11, p.y + 7, 6, 3);
  } else if (p.h > 20) {
    ctx.fillStyle = "#74a77d";
    for (let x = p.x + 8; x < p.x + p.w - 7; x += 31)
      ctx.fillRect(x, p.y + 6, 6, 5);
  }
}

export function drawGardenEnemy(
  ctx: CanvasRenderingContext2D,
  enemy: Enemy,
  time: number,
  reducedMotion: boolean,
) {
  const b = enemyBounds(enemy, time);
  ctx.save();
  ctx.translate(b.x, b.y);
  if (enemy.kind === "moth") {
    const spread = reducedMotion ? 1 : 0.7 + Math.sin(time * 7) * 0.3;
    ctx.fillStyle = "#c4b3e0";
    ctx.beginPath();
    ctx.ellipse(2, 5, 9, 6 * spread, -0.6, 0, Math.PI * 2);
    ctx.ellipse(18, 5, 9, 6 * spread, 0.6, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "#ffdc9b";
    ctx.fillRect(7, 1, 6, 12);
    ctx.fillStyle = "#27444b";
    ctx.fillRect(8, 3, 1, 2);
    ctx.fillRect(11, 3, 1, 2);
  } else {
    ctx.fillStyle = "#284c45";
    ctx.fillRect(3, 10, 4, 4);
    ctx.fillRect(13, 10, 4, 4);
    ctx.fillStyle = "#edc990";
    ctx.beginPath();
    ctx.ellipse(10, 7, 8, 6, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "#83ba80";
    ctx.beginPath();
    ctx.ellipse(6, 1, 7, 3, 0.5, 0, Math.PI * 2);
    ctx.ellipse(14, 1, 7, 3, -0.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "#27444b";
    ctx.fillRect(6, 6, 2, 2);
    ctx.fillRect(12, 6, 2, 2);
  }
  ctx.restore();
}
