import { PLAYER, type MotionState } from "./model.ts";

type PowerLook = {
  player: MotionState;
  shield: boolean;
  spring: boolean;
  sail: boolean;
  overdrive: boolean;
  grace: boolean;
  facingLeft: boolean;
  time: number;
  reducedMotion: boolean;
};

// Small equipment silhouettes leave the face and landing surface readable.
export function drawPowerEquipment(
  ctx: CanvasRenderingContext2D,
  look: PowerLook,
) {
  const { player, reducedMotion } = look;
  const t = reducedMotion ? 0 : look.time;
  const direction = look.facingLeft ? -1 : 1;
  const foot = PLAYER.height;
  const flutter = Math.sin(t * 5) * 1.4;
  ctx.save();
  ctx.translate(player.x + PLAYER.width / 2, player.y);
  ctx.lineWidth = 1;

  if (look.overdrive) {
    // Copper exhaust feathers point away from the direction of travel.
    const travel = reducedMotion ? 0 : (t * 16) % 6;
    for (let i = 0; i < 3; i++) {
      const x = -direction * (10 + i * 6 + travel);
      ctx.globalAlpha = 0.75 - i * 0.19;
      ctx.fillStyle = i === 0 ? "#fff1b3" : "#ff9863";
      ctx.beginPath();
      ctx.moveTo(x, 9 + i * 2);
      ctx.lineTo(x - direction * 7, 7 + i * 2);
      ctx.lineTo(x - direction * 4, 12 + i * 2);
      ctx.closePath();
      ctx.fill();
    }
    ctx.globalAlpha = 1;
    ctx.fillStyle = "#ffd580";
    ctx.fillRect(-5, foot - 3, 4, 2);
    ctx.fillRect(2, foot - 3, 4, 2);
  }

  if (look.sail) {
    const deployed = !player.grounded && player.vy > 0 && player.jumpHeld;
    ctx.fillStyle = "#dd83b8";
    ctx.strokeStyle = "#ffe3d9";
    if (deployed) {
      // A stitched silk wing opens only during the actual glide.
      ctx.beginPath();
      ctx.moveTo(-19, -5);
      ctx.quadraticCurveTo(0, -18 + flutter, 19, -5);
      ctx.lineTo(9, -2);
      ctx.lineTo(0, -5);
      ctx.lineTo(-9, -2);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(-17, -4);
      ctx.lineTo(-4, 8);
      ctx.moveTo(17, -4);
      ctx.lineTo(4, 8);
      ctx.moveTo(0, -13 + flutter / 2);
      ctx.lineTo(0, -5);
      ctx.stroke();
    } else {
      ctx.beginPath();
      ctx.moveTo(-direction * 3, 5);
      ctx.lineTo(-direction * 17, 7 + flutter);
      ctx.lineTo(-direction * 13, 10 + flutter);
      ctx.lineTo(-direction * 19, 13 + flutter);
      ctx.lineTo(-direction * 4, 10);
      ctx.closePath();
      ctx.fill();
    }
  }

  if (look.shield) {
    // Two hovering relay plates replace the enclosing bubble.
    ctx.strokeStyle = "#b8fff0";
    for (const side of [-1, 1]) {
      const y = 9 + side * flutter;
      ctx.fillStyle = "#276a72";
      ctx.beginPath();
      ctx.moveTo(side * 10, y - 6);
      ctx.lineTo(side * 15, y - 3);
      ctx.lineTo(side * 14, y + 5);
      ctx.lineTo(side * 10, y + 8);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = "#c6ffde";
      ctx.fillRect(side * 12 - 1, y - 1, 2, 4);
    }
  }

  if (look.spring) {
    const stretch = player.grounded
      ? 0
      : Math.min(3, Math.abs(player.vy) / 100);
    ctx.strokeStyle = "#ffe8a6";
    for (const x of [-4, 4]) {
      ctx.beginPath();
      ctx.moveTo(x - 3, foot - 5 - stretch);
      ctx.lineTo(x + 2, foot - 4 - stretch);
      ctx.lineTo(x - 2, foot - 2 - stretch / 2);
      ctx.lineTo(x + 3, foot - 1);
      ctx.stroke();
      ctx.fillStyle = "#d58e51";
      ctx.fillRect(x - 3, foot - 1, 6, 2);
    }
  }

  if (look.grace && !look.shield) {
    ctx.fillStyle = "#c5fff1";
    for (const side of [-1, 1]) {
      const x = side * 11;
      ctx.fillRect(x - 2, 9, 5, 1);
      ctx.fillRect(x, 7, 1, 5);
    }
  }
  ctx.restore();
}
