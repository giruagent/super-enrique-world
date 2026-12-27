import type { Enemy } from "./encounters.ts";
import type { Level, Platform } from "./model.ts";
import { circusEnemyPhase } from "./encounters.ts";

export function drawCircusBackdrop(
  ctx: CanvasRenderingContext2D,
  camera: number,
  width: number,
  height: number,
  time: number,
  reduced: boolean,
) {
  ctx.save();
  for (let i = 0; i < 8; i++) {
    const x =
      ((((i * 173 - camera * 0.2) % (width + 190)) + width + 190) %
        (width + 190)) -
      90;
    const y = 54 + (i % 3) * 29;
    ctx.fillStyle = i % 2 ? "#a84648" : "#d2a75f";
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x + 64, y + (i % 2 ? 28 : -22));
    ctx.lineTo(x + 128, y);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = "#f0d39a";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(x + 4, y);
    ctx.lineTo(x + 124, y);
    ctx.stroke();
    ctx.fillStyle = "#f6d986";
    ctx.beginPath();
    ctx.arc(
      x + 94,
      y + 24,
      reduced ? 4 : 4 + Math.sin(time * 3 + i) * 1.2,
      0,
      Math.PI * 2,
    );
    ctx.fill();
  }
  // Open-spoke wheel silhouette, kept above the playable floor.
  const cx = width * 0.78 - camera * 0.08,
    cy = height * 0.42,
    radius = 67;
  ctx.strokeStyle = "#e5bc72";
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.arc(cx, cy, radius, 0, Math.PI * 2);
  ctx.stroke();
  for (let i = 0; i < 12; i++) {
    const a = (i * Math.PI) / 6;
    ctx.beginPath();
    ctx.moveTo(cx, cy);
    ctx.lineTo(cx + Math.cos(a) * radius, cy + Math.sin(a) * radius);
    ctx.stroke();
  }
  ctx.restore();
}
export function drawCircusDeck(
  ctx: CanvasRenderingContext2D,
  platform: Platform,
) {
  ctx.fillStyle = "#503b42";
  ctx.fillRect(platform.x, platform.y, platform.w, platform.h);
  ctx.fillStyle = "#f1dfbd";
  ctx.fillRect(platform.x, platform.y, platform.w, Math.min(4, platform.h));
  ctx.fillStyle = "#d49b55";
  for (let x = platform.x + 14; x < platform.x + platform.w; x += 38)
    ctx.fillRect(x, platform.y + 8, 14, 2);
}
export function drawCircusEnemy(
  ctx: CanvasRenderingContext2D,
  enemy: Enemy,
  box: { x: number; y: number; w: number; h: number },
  time: number,
  hits = 0,
  reducedMotion = false,
) {
  ctx.save();
  ctx.translate(box.x, box.y);
  const guardian =
    enemy.kind === "brass-ring-marshal" || enemy.kind === "lanternwheel-keeper";
  ctx.fillStyle =
    enemy.kind === "drumroll" ? "#b94e46" : guardian ? "#c3944d" : "#365b64";
  ctx.strokeStyle = "#211f35";
  ctx.lineWidth = 2;
  if (enemy.kind === "pennant-kite") {
    ctx.beginPath();
    ctx.moveTo(box.w / 2, 0);
    ctx.lineTo(box.w, box.h / 2);
    ctx.lineTo(box.w / 2, box.h);
    ctx.lineTo(0, box.h / 2);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = "#f0d59b";
    ctx.beginPath();
    ctx.moveTo(box.w / 2, box.h * 0.72);
    ctx.lineTo(box.w / 2 + 5, box.h * 0.93);
    ctx.lineTo(box.w / 2 - 4, box.h * 0.82);
    ctx.fill();
  } else if (enemy.kind === "paper-moon-moth") {
    ctx.beginPath();
    ctx.ellipse(
      box.w / 2,
      box.h / 2,
      box.w * 0.23,
      box.h * 0.4,
      0,
      0,
      Math.PI * 2,
    );
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = "#d9bd83";
    ctx.beginPath();
    ctx.ellipse(
      box.w * 0.2,
      box.h * 0.4,
      box.w * 0.2,
      box.h * 0.34,
      -0.35,
      0,
      Math.PI * 2,
    );
    ctx.ellipse(
      box.w * 0.8,
      box.h * 0.4,
      box.w * 0.2,
      box.h * 0.34,
      0.35,
      0,
      Math.PI * 2,
    );
    ctx.fill();
  } else if (enemy.kind === "drumroll") {
    // A rolling parade barrel: the hoops, alternating stave bands, and end
    // wheels remain inside the encounter bounds used by collision and previews.
    const left = box.w * 0.12;
    const top = box.h * 0.23;
    const width = box.w * 0.76;
    const height = box.h * 0.6;
    ctx.fillStyle = "#a43e42";
    ctx.beginPath();
    ctx.ellipse(
      left + width / 2,
      top + height / 2,
      width / 2,
      height / 2,
      0,
      0,
      Math.PI * 2,
    );
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = "#e8c477";
    for (let stripe = 0; stripe < 4; stripe++) {
      const stripeX = left + width * (0.12 + stripe * 0.23);
      const stripeW = Math.max(2, width * 0.1);
      const centerOffset =
        (stripeX + stripeW / 2 - left - width / 2) / (width / 2);
      const halfHeight =
        (height / 2) * Math.sqrt(Math.max(0, 1 - centerOffset ** 2));
      ctx.fillRect(
        stripeX,
        top + height / 2 - halfHeight,
        stripeW,
        halfHeight * 2,
      );
    }
    ctx.strokeStyle = "#f3dca0";
    ctx.lineWidth = Math.max(2, box.w * 0.055);
    for (const hoopX of [left + width * 0.18, left + width * 0.82]) {
      ctx.beginPath();
      ctx.ellipse(
        hoopX,
        top + height / 2,
        width * 0.12,
        height / 2,
        0,
        0,
        Math.PI * 2,
      );
      ctx.stroke();
    }
    ctx.fillStyle = "#332b3b";
    const wheelRadius = Math.min(3, box.h * 0.12, box.w * 0.1);
    const wheelY = box.h - wheelRadius;
    for (const wheelX of [left + width * 0.13, left + width * 0.87]) {
      ctx.beginPath();
      ctx.arc(wheelX, wheelY, wheelRadius, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = "#f3dca0";
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.arc(
        wheelX,
        wheelY,
        Math.max(0.75, wheelRadius * 0.35),
        0,
        Math.PI * 2,
      );
      ctx.stroke();
    }
    ctx.fillStyle = "#fff0bf";
    ctx.beginPath();
    ctx.arc(
      box.w * 0.68,
      top + height * 0.36,
      Math.max(1.5, box.w * 0.04),
      0,
      Math.PI * 2,
    );
    ctx.fill();
  } else if (enemy.kind === "springheel-seal") {
    const phase = ((time % 1.6) + 1.6) % 1.6;
    const hopping = phase >= 1.02;
    const bodyY = hopping ? box.h * 0.25 : box.h * 0.48;
    const bodyH = hopping ? box.h * 0.45 : box.h * 0.34;
    const bodyW = box.w * (hopping ? 0.56 : 0.74);
    const bodyX = (box.w - bodyW) / 2;
    ctx.fillStyle = "#355f68";
    ctx.beginPath();
    ctx.ellipse(
      bodyX + bodyW * 0.54,
      bodyY + bodyH * 0.52,
      bodyW * 0.5,
      bodyH * 0.5,
      0,
      0,
      Math.PI * 2,
    );
    ctx.fill();
    ctx.stroke();
    // A broad muzzle, paired whiskers, and flippers make the animal read as a seal.
    ctx.fillStyle = "#d9c69d";
    ctx.beginPath();
    ctx.ellipse(
      bodyX + bodyW * 0.91,
      bodyY + bodyH * 0.57,
      bodyW * 0.2,
      bodyH * 0.18,
      0,
      0,
      Math.PI * 2,
    );
    ctx.fill();
    ctx.fillStyle = "#f3d68b";
    ctx.beginPath();
    ctx.arc(
      bodyX + bodyW * 0.91,
      bodyY + bodyH * 0.48,
      Math.max(1.5, box.w * 0.04),
      0,
      Math.PI * 2,
    );
    ctx.fill();
    ctx.strokeStyle = "#e8d9b8";
    ctx.lineWidth = 1.5;
    for (let whisker = 0; whisker < 2; whisker++) {
      const wy = bodyY + bodyH * (0.58 + whisker * 0.12);
      ctx.beginPath();
      ctx.moveTo(bodyX + bodyW * 0.94, wy);
      ctx.lineTo(box.w - 1, wy + (whisker ? 2 : -2));
      ctx.stroke();
    }
    ctx.fillStyle = "#29434c";
    for (const flipperX of [bodyX + bodyW * 0.23, bodyX + bodyW * 0.68]) {
      ctx.beginPath();
      ctx.ellipse(
        flipperX,
        bodyY + bodyH * 0.83,
        bodyW * 0.2,
        box.h * (hopping ? 0.11 : 0.08),
        hopping ? -0.35 : 0.22,
        0,
        Math.PI * 2,
      );
      ctx.fill();
      ctx.stroke();
    }
    // The spring is a stable phase marker when motion is reduced and a clear
    // compressed/extended cue otherwise; its ends stay within the collision box.
    ctx.strokeStyle = "#f3d68b";
    ctx.lineWidth = 2;
    const springTop = hopping ? box.h * 0.7 : box.h * 0.84;
    const springBottom = box.h * 0.97;
    ctx.beginPath();
    ctx.moveTo(box.w * 0.39, springBottom);
    ctx.lineTo(box.w * 0.46, springTop);
    ctx.lineTo(box.w * 0.54, springBottom);
    ctx.lineTo(box.w * 0.61, springTop);
    ctx.lineTo(box.w * 0.68, springBottom);
    ctx.stroke();
    if (reducedMotion && hopping) {
      ctx.fillStyle = "#f3d68b";
      ctx.fillRect(box.w * 0.38, box.h * 0.08, box.w * 0.24, 2);
    }
  } else if (
    enemy.kind === "lanternwheel-keeper" ||
    enemy.kind === "brass-ring-marshal"
  ) {
    const cx = box.w / 2,
      cy = box.h * 0.42,
      r = box.w * 0.43;
    ctx.beginPath();
    ctx.arc(cx, cy, r, 0, Math.PI * 2);
    ctx.stroke();
    const spokes = enemy.kind === "lanternwheel-keeper" ? 12 : 8;
    for (let i = 0; i < spokes; i++) {
      const a = (i * Math.PI * 2) / spokes;
      ctx.beginPath();
      ctx.moveTo(cx, cy);
      ctx.lineTo(cx + Math.cos(a) * r, cy + Math.sin(a) * r);
      ctx.stroke();
    }
    ctx.fillStyle = "#f6d986";
    ctx.beginPath();
    if (enemy.kind === "lanternwheel-keeper")
      ctx.ellipse(cx, cy, 5, 7, 0, 0, Math.PI * 2);
    else ctx.arc(cx, cy, 6, 0, Math.PI * 2);
    ctx.fill();
    if (hits % 2 === 1) {
      ctx.strokeStyle = "#fff0ad";
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.arc(cx, cy, r + 4, 0, Math.PI * 2);
      ctx.stroke();
    }
  } else if (enemy.kind === "velvet-strongbox") {
    ctx.fillRect(2, box.h * 0.38, box.w - 4, box.h * 0.6);
    ctx.beginPath();
    ctx.moveTo(2, box.h * 0.38);
    ctx.lineTo(box.w - 2, box.h * 0.38);
    ctx.lineTo(box.w - 2, box.h * 0.98);
    ctx.lineTo(2, box.h * 0.98);
    ctx.closePath();
    ctx.stroke();
    ctx.fillStyle =
      circusEnemyPhase(enemy, time) === "open" ? "#f3d68b" : "#70404a";
    ctx.fillRect(0, box.h * 0.2, box.w, box.h * 0.23);
  } else {
    ctx.beginPath();
    ctx.ellipse(
      box.w / 2,
      box.h * 0.63,
      box.w * 0.48,
      box.h * 0.36,
      0,
      0,
      Math.PI * 2,
    );
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = "#f3d68b";
    ctx.beginPath();
    ctx.arc(box.w * 0.68, box.h * 0.45, 2, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();
}
export function drawCircusBelt(
  ctx: CanvasRenderingContext2D,
  belt: NonNullable<Level["belts"]>[number],
) {
  ctx.fillStyle = "#a94845";
  ctx.fillRect(belt.x, belt.y, belt.w, belt.h);
  ctx.fillStyle = "#f2d395";
  for (let x = belt.x + 8; x < belt.x + belt.w; x += 26) {
    ctx.beginPath();
    ctx.moveTo(x, belt.y + 1);
    ctx.lineTo(x + (belt.direction > 0 ? 8 : -8), belt.y + 1);
    ctx.lineTo(x, belt.y + 5);
    ctx.fill();
  }
}

export function drawCircusWave(
  ctx: CanvasRenderingContext2D,
  wave: { x: number; y: number; w: number; h: number; direction: number },
) {
  ctx.save();
  ctx.fillStyle = "#f2d395";
  ctx.strokeStyle = "#783d47";
  ctx.lineWidth = 2;
  ctx.beginPath();
  const mid = wave.x + wave.w / 2;
  ctx.moveTo(wave.x, wave.y + wave.h);
  ctx.lineTo(mid, wave.y);
  ctx.lineTo(wave.x + wave.w, wave.y + wave.h);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();
  ctx.restore();
}
