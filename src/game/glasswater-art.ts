import {
  bossPhase,
  enemyBounds,
  tidekeeperMotion,
  shellbudOpen,
  tidekeeperWave,
  type Enemy,
} from "./encounters.ts";
import type { Platform } from "./model.ts";

export function drawConservatory(
  ctx: CanvasRenderingContext2D,
  camera: number,
  width: number,
  height: number,
  routeId: string,
) {
  const night =
    routeId === "reservoir-approach" || routeId === "the-tidekeeper";
  const roof = routeId === "rainbell-canopy" ? "#e6c6dc18" : "#b4e3ce12";
  ctx.fillStyle = night ? "#102f48" : "#153f48";
  ctx.fillRect(0, height * 0.76, width, height * 0.24);
  if (routeId === "turning-gardens" || routeId === "the-tidekeeper") {
    const centerX = width * 0.55 - camera * 0.06;
    const centerY = height * 0.4;
    ctx.save();
    ctx.translate(centerX, centerY);
    ctx.strokeStyle = routeId === "the-tidekeeper" ? "#e6bc7a24" : "#c6db9e25";
    ctx.lineWidth = routeId === "the-tidekeeper" ? 3 : 2;
    ctx.beginPath();
    ctx.arc(0, 0, Math.min(width, height) * 0.36, 0, Math.PI * 2);
    ctx.stroke();
    for (let spoke = 0; spoke < 8; spoke++) {
      const angle = (spoke * Math.PI) / 4;
      ctx.beginPath();
      ctx.moveTo(Math.cos(angle) * 12, Math.sin(angle) * 12);
      ctx.lineTo(
        Math.cos(angle) * Math.min(width, height) * 0.34,
        Math.sin(angle) * Math.min(width, height) * 0.34,
      );
      ctx.stroke();
    }
    ctx.restore();
  }
  if (routeId === "rainbell-canopy") {
    const drift = (camera * 0.14) % 180;
    for (let x = -70 - drift; x < width + 120; x += 180) {
      ctx.fillStyle = "#24374a66";
      ctx.fillRect(x + 26, height * 0.28, 12, height * 0.48);
      ctx.fillStyle = "#53656b88";
      ctx.beginPath();
      ctx.ellipse(x + 34, height * 0.27, 52, 22, 0, 0, Math.PI * 2);
      ctx.ellipse(x + 3, height * 0.3, 31, 15, -0.25, 0, Math.PI * 2);
      ctx.ellipse(x + 66, height * 0.31, 34, 16, 0.25, 0, Math.PI * 2);
      ctx.fill();
    }
  }
  // Distant glazed roof bays have grounded columns and quiet translucent panes.
  const offset = (camera * 0.23) % 130;
  for (let x = -130 - offset; x < width + 130; x += 130) {
    const base = height * 0.84;
    ctx.fillStyle = roof;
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
  hits = 0,
  hitAge = Number.POSITIVE_INFINITY,
) {
  const b = enemyBounds(enemy, time);
  ctx.save();
  ctx.translate(b.x, b.y);
  if (enemy.kind === "tidekeeper") {
    const phase = bossPhase(enemy, time);
    const warning = phase === "warning";
    const charging = phase === "charge";
    const open = phase === "open";
    const direction = tidekeeperMotion(enemy, time).direction;
    ctx.translate(0, reducedMotion ? 0 : Math.sin(time * 3) * 1.2);
    if (warning) {
      ctx.strokeStyle = "#ffd18d";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.ellipse(
        44,
        49,
        43 + (reducedMotion ? 0 : (time * 8) % 6),
        5,
        0,
        0,
        Math.PI * 2,
      );
      ctx.stroke();
      ctx.strokeStyle = "#ffe2ad";
      ctx.beginPath();
      ctx.moveTo(44, 48);
      ctx.lineTo(44 + direction * 24, 48);
      ctx.lineTo(44 + direction * 18, 44);
      ctx.moveTo(44 + direction * 24, 48);
      ctx.lineTo(44 + direction * 18, 52);
      ctx.stroke();
    }
    ctx.fillStyle = "#274650";
    ctx.fillRect(2, 17, 84, 30);
    ctx.fillStyle = "#e5bd83";
    ctx.beginPath();
    ctx.ellipse(44, 18, 34, 17, 0, Math.PI, 0);
    ctx.fill();
    ctx.fillStyle = "#6ea69c";
    ctx.fillRect(14, 16, 60, 8);
    ctx.fillStyle =
      hitAge < 0.42 && Math.floor(time * 4) % 2 === 0
        ? "#fff5d6"
        : warning
          ? "#ffc879"
          : charging
            ? "#ff8a76"
            : open
              ? "#aaffdf"
              : "#83aab0";
    ctx.beginPath();
    ctx.moveTo(44, 0);
    ctx.lineTo(59, 7);
    ctx.lineTo(56, 15);
    ctx.lineTo(32, 15);
    ctx.lineTo(29, 7);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = "#f5ebcf";
    ctx.fillRect(37, open ? 2 : 5, 14, open ? 3 : 2);
    ctx.fillStyle = "#c68e59";
    ctx.fillRect(charging && direction < 0 ? 0 : 4, 22, 5, 17);
    ctx.fillRect(charging && direction > 0 ? 83 : 79, 22, 5, 17);
    ctx.fillStyle = "#d1a66e";
    ctx.fillRect(11, 42, 9, 8);
    ctx.fillRect(68, 42, 9, 8);
    for (let i = 0; i < 6; i++) {
      ctx.fillStyle = i < hits ? "#53636b" : "#9affe3";
      ctx.fillRect(18 + i * 9, 38, 5, 4);
    }
  } else if (enemy.kind === "shellbud") {
    const open = shellbudOpen(enemy, time);
    ctx.fillStyle = "#314b43";
    ctx.fillRect(3, 11, 4, 4);
    ctx.fillRect(14, 11, 4, 4);
    ctx.fillStyle = open ? "#e8d3a2" : "#9cbd8e";
    ctx.beginPath();
    ctx.ellipse(10, 8, 9, 6, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "#79a985";
    ctx.beginPath();
    ctx.ellipse(5, open ? 2 : 6, 6, 4, -0.5, 0, Math.PI * 2);
    ctx.ellipse(15, open ? 2 : 6, 6, 4, 0.5, 0, Math.PI * 2);
    ctx.fill();
  } else if (enemy.kind === "moth") {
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

export function drawTidekeeperWave(
  ctx: CanvasRenderingContext2D,
  wave: NonNullable<ReturnType<typeof tidekeeperWave>>,
) {
  ctx.save();
  ctx.translate(wave.x + wave.w / 2, wave.y + wave.h / 2);
  ctx.scale(wave.direction, 1);
  ctx.fillStyle = "#9ef3e6";
  ctx.beginPath();
  ctx.moveTo(-9, 4);
  ctx.quadraticCurveTo(-2, -5, 8, -3);
  ctx.lineTo(4, 5);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = "#fff3c5";
  ctx.fillRect(-4, -1, 6, 2);
  ctx.restore();
}

export function drawUpdraft(
  ctx: CanvasRenderingContext2D,
  z: { x: number; y: number; w: number; h: number },
  time: number,
  reducedMotion: boolean,
) {
  ctx.save();
  ctx.fillStyle = "#a7ead51b";
  ctx.fillRect(z.x, z.y, z.w, z.h);
  ctx.strokeStyle = "#c7f1d887";
  ctx.lineWidth = 1;
  for (let x = z.x + 8; x < z.x + z.w; x += 14) {
    const phase = reducedMotion ? 0 : (time * 28 + x) % 28;
    ctx.beginPath();
    ctx.moveTo(x, z.y + z.h - phase);
    ctx.lineTo(x, z.y + z.h - phase - 9);
    ctx.lineTo(x - 3, z.y + z.h - phase - 5);
    ctx.moveTo(x, z.y + z.h - phase - 9);
    ctx.lineTo(x + 3, z.y + z.h - phase - 5);
    ctx.stroke();
  }
  ctx.restore();
}
