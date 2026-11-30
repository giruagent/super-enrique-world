import { enemyBounds, type Enemy, type PowerUp } from "./encounters.ts";
import type { Level, Platform } from "./model.ts";

export function drawWorkshopSkyline(
  ctx: CanvasRenderingContext2D,
  level: Level,
  camera: number,
  width: number,
  height: number,
) {
  const roofline = level.id === "roofline-exchange";
  const yard = level.id === "counterweight-yard";
  ctx.fillStyle = "#fff0c36b";
  for (let i = 0; i < 38; i++) {
    const x = (((i * 103 - camera * 0.035) % 720) + 720) % 720;
    const y = 8 + ((i * 47) % 87);
    ctx.fillRect(x, y, i % 7 === 0 ? 2 : 1, 1);
  }
  ctx.fillStyle = level.palette.sun;
  ctx.beginPath();
  ctx.arc(width * 0.77 - camera * 0.009, height * 0.22, 15, 0, Math.PI * 2);
  ctx.fill();
  for (let layer = 0; layer < 2; layer++) {
    const travel = camera * (layer ? 0.33 : 0.19);
    const start = Math.floor(travel / 43) - 1;
    const horizon = height * (layer ? 0.88 : 0.74);
    for (let i = start; i * 43 - travel < width; i++) {
      const x = Math.floor(i * 43 - travel);
      const buildingHeight = 19 + Math.abs((i * 19 + layer * 7) % 28);
      const top = Math.round(horizon - buildingHeight);
      ctx.fillStyle = level.palette.ridges[layer + 1]!;
      ctx.beginPath();
      ctx.moveTo(x, top + 6);
      ctx.lineTo(x + (roofline ? 12 : 5), top - (roofline ? 10 : 2));
      ctx.lineTo(x + 32, top + 1);
      ctx.lineTo(x + 39, top + 8);
      ctx.lineTo(x + 39, height);
      ctx.lineTo(x, height);
      ctx.fill();
      if (yard || i % 3 === 0) ctx.fillRect(x + 23, top - 11, 5, 15);
      ctx.fillStyle = layer ? "#ffc3807c" : "#ffd79b35";
      for (let window = 0; window < 3; window++) {
        if ((i + window + layer) % 4 !== 1)
          ctx.fillRect(x + 7 + window * 10, top + 13 + (window % 2) * 9, 4, 6);
      }
      if (!roofline && !yard && layer === 1 && i % 2 === 0) {
        ctx.fillStyle = level.palette.clothShadow;
        ctx.fillRect(x + 10, top + 26, 17, 7);
        ctx.fillRect(x + 13, top + 33, 10, 4);
      }
    }
  }
}

export function drawDeckDetail(
  ctx: CanvasRenderingContext2D,
  platform: Platform,
  level: Level,
) {
  const { x, y, w, h } = platform;
  ctx.fillStyle = "#fff2be55";
  ctx.fillRect(x + 1, y, w - 2, 1);
  ctx.fillStyle = "#151c2e7a";
  ctx.fillRect(x + 2, y + 5, w - 4, 2);
  if (h < 30) return;
  ctx.fillStyle = level.palette.platformSeam;
  for (let offset = 12; offset < w - 10; offset += 17) {
    const row = ((offset * 7) % 18) + 15;
    if (level.id === "counterweight-yard") {
      ctx.fillRect(x + offset, y + row, 3, 3);
    } else {
      ctx.fillRect(x + offset, y + row, 10, 2);
      if (level.id === "roofline-exchange")
        ctx.fillRect(x + offset + 5, y + row, 1, 8);
    }
  }
}

export function drawEnemy(
  ctx: CanvasRenderingContext2D,
  enemy: Enemy,
  time: number,
) {
  const { x, y, w, h } = enemyBounds(enemy, time);
  const drone = enemy.kind === "drone";
  const step = Math.floor(time * 12) % 2;
  ctx.save();
  ctx.translate(Math.round(x), Math.round(y));
  ctx.fillStyle = "#171937";
  ctx.fillRect(1, 4, w - 2, h - 4);
  ctx.fillStyle = drone ? "#a288e9" : "#f3875c";
  ctx.fillRect(0, 5, w, 6);
  ctx.fillRect(3, 2, w - 6, 8);
  ctx.fillStyle = drone ? "#e0c8ff" : "#ffd08b";
  ctx.fillRect(4, 2, w - 8, 2);
  ctx.fillStyle = "#242039";
  ctx.fillRect(6, 6, 8, 4);
  ctx.fillStyle = "#fff3bf";
  ctx.fillRect(7, 6, 2, 2);
  ctx.fillRect(12, 6, 2, 2);
  if (drone) {
    ctx.fillStyle = "#aaf8f2";
    ctx.fillRect(2 + step, 0, 16 - step * 2, 1);
    ctx.fillRect(7, 12, 6, 1 + step);
  } else {
    ctx.fillStyle = "#eab279";
    ctx.fillRect(2 + step, 12, 5, 2);
    ctx.fillRect(13 - step, 12, 5, 2);
  }
  ctx.restore();
}

export function drawPowerUp(
  ctx: CanvasRenderingContext2D,
  power: PowerUp,
  time: number,
) {
  const guard = power.kind === "guard";
  ctx.save();
  ctx.translate(power.x, power.y + Math.sin(time * 4) * 1.5);
  ctx.fillStyle = "#191e36";
  ctx.beginPath();
  ctx.arc(0, 0, 8, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = guard ? "#8af3eb" : "#f7dd85";
  ctx.lineWidth = 2;
  ctx.stroke();
  ctx.beginPath();
  if (guard) {
    ctx.moveTo(-4, -3);
    ctx.lineTo(4, -3);
    ctx.lineTo(3, 2);
    ctx.lineTo(0, 5);
    ctx.lineTo(-3, 2);
    ctx.closePath();
  } else {
    ctx.moveTo(-4, 4);
    ctx.lineTo(3, 4);
    ctx.lineTo(-3, 0);
    ctx.lineTo(3, 0);
    ctx.lineTo(-2, -4);
    ctx.lineTo(4, -4);
  }
  ctx.stroke();
  ctx.restore();
}

export function drawExchange(
  ctx: CanvasRenderingContext2D,
  level: Level,
  restored: boolean,
) {
  const { x, y, w, h } = level.exit;
  ctx.save();
  ctx.translate(x, y);
  ctx.fillStyle = "#181b30";
  ctx.fillRect(-3, 0, w + 6, h);
  ctx.fillStyle = level.palette.exit;
  ctx.fillRect(0, 0, w, 5);
  ctx.fillRect(1, 5, 4, h - 5);
  ctx.fillRect(w - 5, 5, 4, h - 5);
  ctx.fillStyle = level.palette.exitWindow;
  ctx.fillRect(7, 11, w - 14, h - 11);
  ctx.fillStyle = "#1b2632";
  ctx.fillRect(9, 29, w - 18, h - 29);
  ctx.fillStyle = restored ? "#99f2c8" : level.palette.sun;
  ctx.fillRect(12, 15, w - 24, 6);
  ctx.fillRect(Math.floor(w / 2) - 1, -21, 2, 21);
  ctx.beginPath();
  ctx.arc(w / 2, -22, 3, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = restored ? "#99f2c884" : "#f4c77d7d";
  ctx.lineWidth = 1;
  for (const radius of [8, 13]) {
    ctx.beginPath();
    ctx.arc(w / 2, -22, radius, Math.PI * 1.12, Math.PI * 1.88);
    ctx.stroke();
  }
  ctx.restore();
}
