import type { Platform, SceneryShape } from "./model.ts";

export function drawDyeLoom(
  ctx: CanvasRenderingContext2D,
  prop: SceneryShape,
  screenX: number,
  floor: number,
) {
  const { w, h, color } = prop;
  ctx.save();
  ctx.translate(screenX, floor - h);
  ctx.fillStyle = "#282339";
  ctx.fillRect(2, 12, w - 4, h - 12);
  ctx.fillStyle = color;
  ctx.fillRect(8, 16, w - 16, h - 16);

  for (let bay = 13; bay + 12 < w; bay += 20) {
    ctx.fillStyle = "#29253c";
    ctx.fillRect(bay, 22, 13, 20);
    ctx.fillStyle = "#edaa777d";
    ctx.fillRect(bay + 2, 25, 9, 14);
    ctx.fillStyle = "#443446";
    ctx.fillRect(bay + 6, 25, 1, 14);
    ctx.fillRect(bay + 2, 32, 9, 1);
  }

  ctx.fillStyle = "#342c44";
  ctx.beginPath();
  ctx.moveTo(0, 14);
  ctx.lineTo(11, 3);
  ctx.lineTo(w - 11, 3);
  ctx.lineTo(w, 14);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = "#9c735b";
  ctx.fillRect(0, 14, w, 2);
  ctx.fillStyle = "#6f4665";
  ctx.fillRect(3, 17, w - 6, 6);
  for (let pleat = 6; pleat + 4 < w; pleat += 9) {
    ctx.fillStyle = pleat % 2 === 0 ? "#aa7184" : "#855774";
    ctx.fillRect(pleat, 17, 5, 8);
  }
  ctx.restore();
}

export function drawDyeDeck(ctx: CanvasRenderingContext2D, platform: Platform) {
  const { x, y, w, h, solid } = platform;
  ctx.save();
  ctx.translate(x, y);
  if (solid) {
    for (let row = 13; row < h - 3; row += 10) {
      ctx.fillStyle = "#24233866";
      ctx.fillRect(0, row, w, 1);
      for (let seam = row % 20 === 13 ? 13 : 27; seam < w; seam += 27)
        ctx.fillRect(seam, row, 1, Math.min(10, h - row));
    }
  } else {
    ctx.fillStyle = "#ab789e";
    ctx.fillRect(0, 1, w, 4);
    ctx.fillStyle = "#f3c990";
    for (let stitch = 4; stitch < w - 3; stitch += 6)
      ctx.fillRect(stitch, 3, 2, 1);
    ctx.fillStyle = "#704e7b";
    ctx.fillRect(1, 5, w - 2, 3);
  }
  ctx.restore();
}
