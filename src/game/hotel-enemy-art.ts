import { bossPhase, hotelEnemyPhase, type Enemy } from "./encounters.ts";
import type { Rectangle } from "./model.ts";

const gold = "#e0be6d";
const dark = "#28252d";
const ivory = "#f3e6cb";

export function drawHotelEnemy(
  context: CanvasRenderingContext2D,
  enemy: Enemy,
  bounds: Rectangle,
  time: number,
  hits: number,
  reducedMotion: boolean,
) {
  const boss =
    enemy.kind === "bell-captain" ||
    enemy.kind === "night-porter" ||
    enemy.kind === "night-manager";
  const phase = boss
    ? bossPhase(enemy, time, hits)
    : hotelEnemyPhase(enemy, time);
  const opened = boss && phase === "open";
  context.save();
  context.translate(bounds.x, bounds.y);
  context.fillStyle = "#131d26";
  context.fillRect(2, bounds.h - 3, bounds.w - 4, 3);
  if (enemy.kind === "lost-luggage") {
    context.fillStyle = "#875143";
    context.fillRect(2, bounds.h * 0.28, bounds.w - 4, bounds.h * 0.62);
    context.fillStyle = "#d9b16a";
    context.fillRect(
      bounds.w * 0.42,
      bounds.h * 0.15,
      bounds.w * 0.16,
      bounds.h * 0.16,
    );
    context.fillRect(bounds.w * 0.28, bounds.h * 0.54, bounds.w * 0.44, 2);
    context.fillStyle = "#32262a";
    context.beginPath();
    context.arc(bounds.w * 0.25, bounds.h - 2, 3, 0, Math.PI * 2);
    context.fill();
    context.beginPath();
    context.arc(bounds.w * 0.75, bounds.h - 2, 3, 0, Math.PI * 2);
    context.fill();
    if (phase === "latch") {
      context.fillStyle = ivory;
      context.fillRect(bounds.w * 0.35, bounds.h * 0.28, bounds.w * 0.3, 3);
    }
  } else if (enemy.kind === "linen-wisp") {
    context.fillStyle = ivory;
    if (phase === "folded") {
      context.fillRect(bounds.w * 0.4, 2, bounds.w * 0.2, bounds.h - 4);
      context.fillRect(bounds.w * 0.22, bounds.h * 0.46, bounds.w * 0.56, 3);
    } else {
      context.beginPath();
      context.moveTo(bounds.w * 0.08, bounds.h * 0.78);
      context.quadraticCurveTo(
        bounds.w * 0.18,
        0,
        bounds.w * 0.5,
        bounds.h * 0.2,
      );
      context.quadraticCurveTo(
        bounds.w * 0.82,
        0,
        bounds.w * 0.92,
        bounds.h * 0.78,
      );
      context.lineTo(bounds.w * 0.7, bounds.h * 0.68);
      context.lineTo(bounds.w * 0.5, bounds.h * 0.9);
      context.lineTo(bounds.w * 0.3, bounds.h * 0.68);
      context.closePath();
      context.fill();
      context.fillStyle = "#c2a872";
      context.fillRect(bounds.w * 0.26, bounds.h * 0.48, bounds.w * 0.48, 2);
    }
  } else if (enemy.kind === "bell-cart") {
    context.strokeStyle = gold;
    context.lineWidth = 2;
    context.beginPath();
    context.moveTo(bounds.w * 0.24, bounds.h * 0.2);
    context.lineTo(bounds.w * 0.16, bounds.h * 0.8);
    context.lineTo(bounds.w * 0.82, bounds.h * 0.8);
    context.lineTo(bounds.w * 0.75, bounds.h * 0.2);
    context.stroke();
    context.fillStyle = phase === "braked" ? "#89704a" : "#914b3c";
    context.fillRect(
      bounds.w * 0.25,
      bounds.h * 0.32,
      bounds.w * 0.48,
      bounds.h * 0.4,
    );
    context.fillStyle = gold;
    context.beginPath();
    context.arc(bounds.w * 0.26, bounds.h * 0.88, 3, 0, Math.PI * 2);
    context.fill();
    context.beginPath();
    context.arc(bounds.w * 0.72, bounds.h * 0.88, 3, 0, Math.PI * 2);
    context.fill();
    if (phase === "brake-warning") {
      context.fillStyle = ivory;
      context.fillRect(bounds.w * 0.42, 0, 4, 4);
    }
  } else if (enemy.kind === "keyhole-mimic") {
    context.fillStyle = "#ab8752";
    context.fillRect(2, 2, bounds.w - 4, bounds.h - 4);
    context.fillStyle = dark;
    context.beginPath();
    context.arc(bounds.w / 2, bounds.h * 0.4, 4, 0, Math.PI * 2);
    context.fill();
    context.fillRect(bounds.w / 2 - 2, bounds.h * 0.4, 4, bounds.h * 0.3);
    context.strokeStyle = ivory;
    context.lineWidth = 2;
    context.beginPath();
    context.moveTo(bounds.w / 2, bounds.h * 0.15);
    context.lineTo(
      bounds.w / 2 +
        (phase === "key-turn" && !reducedMotion ? Math.sin(time * 8) * 5 : 0),
      bounds.h * 0.3,
    );
    context.stroke();
    if (phase === "latch-open") {
      context.fillStyle = "#8dd6b5";
      context.fillRect(bounds.w * 0.22, bounds.h * 0.78, bounds.w * 0.56, 2);
    }
  } else if (enemy.kind === "sleepwalker-guest") {
    context.fillStyle = "#727f94";
    context.fillRect(
      bounds.w * 0.22,
      bounds.h * 0.35,
      bounds.w * 0.58,
      bounds.h * 0.55,
    );
    context.fillStyle = "#e5bd96";
    context.beginPath();
    context.arc(
      bounds.w * 0.5,
      bounds.h * 0.25,
      Math.min(7, bounds.w * 0.22),
      0,
      Math.PI * 2,
    );
    context.fill();
    context.fillStyle = "#3d3341";
    context.fillRect(bounds.w * 0.26, bounds.h * 0.07, bounds.w * 0.48, 3);
    context.fillStyle = ivory;
    context.fillRect(0, bounds.h * 0.8, bounds.w * 0.38, 4);
    if (phase === "drowse") {
      context.fillStyle = gold;
      context.fillText("z", bounds.w * 0.76, 5);
    }
  } else if (enemy.kind === "bell-captain") {
    context.fillStyle = "#733a42";
    context.fillRect(
      bounds.w * 0.18,
      bounds.h * 0.25,
      bounds.w * 0.64,
      bounds.h * 0.7,
    );
    context.fillStyle = gold;
    context.fillRect(bounds.w * 0.12, bounds.h * 0.28, bounds.w * 0.76, 5);
    context.fillStyle = "#e8d3a1";
    context.fillRect(
      bounds.w * 0.34,
      bounds.h * 0.05,
      bounds.w * 0.32,
      bounds.h * 0.24,
    );
    context.fillStyle = opened ? "#fff4bd" : "#ad873d";
    if (opened) {
      context.beginPath();
      context.arc(bounds.w / 2, bounds.h * 0.08, 7, Math.PI, Math.PI * 2);
      context.fill();
    } else
      context.fillRect(bounds.w * 0.39, bounds.h * 0.02, bounds.w * 0.22, 6);
    if (phase === "charge") {
      context.fillStyle = gold;
      context.fillRect(0, bounds.h - 5, bounds.w, 3);
    }
  } else if (enemy.kind === "night-porter") {
    context.fillStyle = "#35454a";
    context.fillRect(
      bounds.w * 0.2,
      bounds.h * 0.18,
      bounds.w * 0.6,
      bounds.h * 0.78,
    );
    context.fillStyle = "#bd9c58";
    context.fillRect(bounds.w * 0.28, bounds.h * 0.05, bounds.w * 0.44, 5);
    context.strokeStyle = gold;
    context.lineWidth = 2;
    context.beginPath();
    context.arc(bounds.w * 0.82, bounds.h * 0.52, 7, 0, Math.PI * 2);
    context.stroke();
    context.fillStyle = gold;
    for (let index = 0; index < 3; index++)
      context.fillRect(
        bounds.w * 0.82 + index * 2,
        bounds.h * 0.52 + 6 + index * 4,
        2,
        5,
      );
    if (opened) {
      context.fillStyle = "#a8d9bc";
      context.fillRect(bounds.w * 0.34, bounds.h * 0.48, bounds.w * 0.32, 3);
    }
  } else {
    context.fillStyle = "#323842";
    context.fillRect(
      bounds.w * 0.18,
      bounds.h * 0.12,
      bounds.w * 0.64,
      bounds.h * 0.85,
    );
    context.fillStyle = gold;
    context.fillRect(bounds.w * 0.12, bounds.h * 0.1, bounds.w * 0.76, 5);
    context.fillStyle = "#b9a578";
    context.beginPath();
    context.arc(bounds.w / 2, bounds.h * 0.35, 12, 0, Math.PI * 2);
    context.fill();
    context.fillStyle = dark;
    context.beginPath();
    context.arc(bounds.w / 2, bounds.h * 0.35, 9, 0, Math.PI * 2);
    context.fill();
    context.strokeStyle = ivory;
    context.lineWidth = 1;
    context.beginPath();
    context.moveTo(bounds.w / 2, bounds.h * 0.35);
    context.lineTo(bounds.w / 2, bounds.h * 0.25);
    context.moveTo(bounds.w / 2, bounds.h * 0.35);
    context.lineTo(bounds.w * 0.6, bounds.h * 0.4);
    context.stroke();
    if (opened) {
      context.fillStyle = "#f6e59c";
      context.beginPath();
      context.arc(bounds.w / 2, 4, 10, Math.PI, Math.PI * 2);
      context.fill();
    }
    if (phase === "charge" && !reducedMotion) {
      context.fillStyle = "#d8bd73";
      context.fillRect(0, bounds.h - 3, bounds.w, 2);
    }
  }
  context.restore();
}

export function drawHotelWave(
  context: CanvasRenderingContext2D,
  wave: Rectangle,
) {
  context.fillStyle = "#e9d48e";
  context.fillRect(wave.x, wave.y, wave.w, wave.h);
  context.fillStyle = "#fff5cb";
  context.fillRect(wave.x + 4, wave.y + 2, wave.w - 8, 2);
}
