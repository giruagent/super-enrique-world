import { drawGardenEnemy } from "./glasswater-art.ts";
import { drawCandyEnemy, drawMoldmaster } from "./candy-enemy-art.ts";
import { drawBeachEnemy, drawSaltwarden } from "./beach-enemy-art.ts";
import { drawJungleEnemy, drawStrangler } from "./jungle-enemy-art.ts";
import {
  drawGlacierGolem,
  drawRimewarden,
  drawSnowEnemy,
  drawSnowSentinel,
} from "./snow-enemy-art.ts";
import {
  drawEmberEnemy,
  drawEmberwright,
  drawForgeSentinel,
  drawSlagGolem,
} from "./ember-enemy-art.ts";
import {
  drawBroodmind,
  drawHiveGuardian,
  drawSentinelDrone,
  drawStarEnemy,
} from "./star-enemy-art.ts";
import { drawCircusEnemy } from "./circus-art.ts";
import {
  colossusMotion,
  bossGuarded,
  bossHealth,
  bossPhase,
  bossName,
  enemyBounds,
  isBeachEnemy,
  isCandyEnemy,
  isCircusEnemy,
  isEmberEnemy,
  isJungleEnemy,
  isSnowEnemy,
  isStarEnemy,
  starStompGuarded,
  type Enemy,
  type BossSupply,
  type PowerUp,
} from "./encounters.ts";
import type { Checkpoint, Level, Platform, SceneryShape } from "./model.ts";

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
  hits = 0,
  reducedMotion = false,
  hitAge = Number.POSITIVE_INFINITY,
) {
  if (
    enemy.kind === "reedling" ||
    enemy.kind === "moth" ||
    enemy.kind === "shellbud" ||
    enemy.kind === "tidekeeper"
  ) {
    drawGardenEnemy(ctx, enemy, time, reducedMotion, hits, hitAge);
    return;
  }
  if (isCandyEnemy(enemy)) {
    drawCandyEnemy(ctx, enemy, time, reducedMotion);
    return;
  }
  if (isBeachEnemy(enemy)) {
    drawBeachEnemy(ctx, enemy, time, reducedMotion);
    return;
  }
  if (enemy.kind === "saltwarden") {
    drawSaltwarden(ctx, enemy, time, hits, reducedMotion, hitAge);
    return;
  }
  if (isJungleEnemy(enemy)) {
    drawJungleEnemy(ctx, enemy, time, reducedMotion);
    return;
  }
  if (enemy.kind === "frost-sentinel") {
    drawSnowSentinel(ctx, enemy, time, hits, reducedMotion, hitAge);
    return;
  }
  if (enemy.kind === "glacier-golem") {
    drawGlacierGolem(ctx, enemy, time, hits, reducedMotion, hitAge);
    return;
  }
  if (enemy.kind === "rimewarden") {
    drawRimewarden(ctx, enemy, time, hits, reducedMotion, hitAge);
    return;
  }
  if (isSnowEnemy(enemy)) {
    drawSnowEnemy(ctx, enemy, time, reducedMotion);
    return;
  }
  if (enemy.kind === "forge-sentinel") {
    drawForgeSentinel(ctx, enemy, time, hits, reducedMotion, hitAge);
    return;
  }
  if (enemy.kind === "slag-golem") {
    drawSlagGolem(ctx, enemy, time, hits, reducedMotion, hitAge);
    return;
  }
  if (enemy.kind === "emberwright") {
    drawEmberwright(ctx, enemy, time, hits, reducedMotion, hitAge);
    return;
  }
  if (isEmberEnemy(enemy)) {
    drawEmberEnemy(ctx, enemy, time, reducedMotion);
    return;
  }
  if (enemy.kind === "sentinel-drone") {
    drawSentinelDrone(ctx, enemy, time, hits, reducedMotion, hitAge);
    return;
  }
  if (enemy.kind === "hive-guardian") {
    drawHiveGuardian(ctx, enemy, time, hits, reducedMotion, hitAge);
    return;
  }
  if (enemy.kind === "broodmind") {
    drawBroodmind(ctx, enemy, time, hits, reducedMotion, hitAge);
    return;
  }
  if (isStarEnemy(enemy)) {
    drawStarEnemy(ctx, enemy, time, starStompGuarded(enemy, time));
    return;
  }
  if (isCircusEnemy(enemy)) {
    drawCircusEnemy(
      ctx,
      enemy,
      enemyBounds(enemy, time, hits),
      time,
      hits,
      reducedMotion,
    );
    return;
  }
  if (enemy.kind === "strangler") {
    drawStrangler(ctx, enemy, time, hits, reducedMotion, hitAge);
    return;
  }
  const { x, y, w, h } = enemyBounds(enemy, time);
  const step = Math.floor(time * 12) % 2;
  ctx.save();
  ctx.translate(Math.round(x), Math.round(y));
  if (bossName(enemy)) {
    const guarded = bossGuarded(enemy, time);
    if (enemy.kind === "moldmaster") {
      drawMoldmaster(ctx, enemy, time, hits, reducedMotion, hitAge);
      ctx.restore();
      return;
    }
    if (enemy.kind === "colossus") {
      const phase = bossPhase(enemy, time);
      const motion = colossusMotion(time);
      const compression = reducedMotion
        ? 0
        : phase === "warning"
          ? Math.sin((motion.elapsed / 0.8) * Math.PI) * 3
          : phase === "recover"
            ? 2
            : 0;
      const impact = Math.max(0, 1 - hitAge / 0.42);
      const recoil = reducedMotion ? 0 : Math.sin(impact * Math.PI) * 5;
      ctx.translate(-motion.direction * recoil, 0);
      ctx.translate(w / 2, h);
      ctx.scale(
        motion.direction * (1 + (reducedMotion ? 0 : impact * 0.12)),
        1,
      );
      ctx.translate(-w / 2, -h);
      ctx.translate(0, h);
      ctx.scale(1, 1 - compression / h - (reducedMotion ? 0 : impact * 0.16));
      ctx.translate(0, -h);
      ctx.fillStyle = "#14182d";
      ctx.beginPath();
      ctx.ellipse(w / 2, h, w / 2 + 5, 3, 0, 0, Math.PI * 2);
      ctx.fill();
      if (phase === "charge" && !reducedMotion) {
        ctx.fillStyle = "#eea5768a";
        for (let trail = 0; trail < 3; trail++)
          ctx.fillRect(-9 - trail * 6, h - 5 - trail * 3, 4, 2);
      }

      ctx.fillStyle = "#1d243c";
      ctx.fillRect(-7, 14, w + 14, h - 17);
      ctx.fillStyle =
        impact > 0.72
          ? "#fff6d9"
          : phase === "warning"
            ? "#ffb76b"
            : phase === "charge"
              ? "#ff6e82"
              : "#9affe3";
      ctx.fillRect(9, 3, w - 18, 8);
      ctx.fillRect(-4, h - 4, 26, 5);
      ctx.fillRect(w - 22, h - 4, 26, 5);
      ctx.fillStyle = "#776b9e";
      for (let rib = 0; rib < 4; rib++) ctx.fillRect(8 + rib * 17, 23, 10, 13);
      ctx.fillStyle = "#ffe1a1";
      ctx.fillRect(31, 12, 14, 14);
      ctx.fillStyle = "#16192e";
      ctx.fillRect(51, 15, 14, 5);
      ctx.fillStyle = "#ffebbb";
      ctx.fillRect(60, 15, 3, 3);
      for (let cell = 0; cell < 6; cell++) {
        ctx.fillStyle = cell < 6 - hits ? "#9affe3" : "#3d4058";
        ctx.fillRect(13 + cell * 9, 34, 5, 3);
      }
      if (impact > 0) {
        ctx.globalAlpha = impact;
        ctx.strokeStyle = "#fff0b1";
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(
          w / 2,
          13,
          17 + (reducedMotion ? 0 : (1 - impact) * 13),
          0,
          Math.PI * 2,
        );
        ctx.stroke();
        ctx.fillStyle = "#fff4c7";
        for (let shard = 0; shard < 8; shard++) {
          const angle =
            (shard * Math.PI) / 4 + (reducedMotion ? 0 : hitAge * 2);
          const distance = 17 + (reducedMotion ? 0 : (1 - impact) * 10);
          const sx = w / 2 + Math.cos(angle) * distance;
          const sy = 13 + Math.sin(angle) * distance * 0.68;
          ctx.beginPath();
          ctx.moveTo(sx, sy - 3);
          ctx.lineTo(sx + 2, sy);
          ctx.lineTo(sx, sy + 3);
          ctx.lineTo(sx - 2, sy);
          ctx.closePath();
          ctx.fill();
        }
        ctx.globalAlpha = 1;
      }
      ctx.restore();
      return;
    }
    ctx.fillStyle = "#21162f";
    ctx.beginPath();
    ctx.roundRect(0, 0, w, h, [11, 11, 4, 4]);
    ctx.fill();
    ctx.fillStyle = enemy.kind === "furnace" ? "#dc7958" : "#a683dc";
    ctx.fillRect(4, 6, w - 8, 9);
    ctx.fillStyle = guarded ? "#94f6f0" : "#ffd37f";
    ctx.fillRect(6, 1, w - 12, 4);
    for (let cell = 0; cell < bossHealth(enemy); cell++) {
      ctx.fillStyle = cell < bossHealth(enemy) - hits ? "#fff1a2" : "#533e64";
      ctx.fillRect(8 + cell * 8, 18, 4, 4);
    }
    if (guarded) {
      ctx.strokeStyle = "#94f6f0";
      ctx.beginPath();
      ctx.roundRect(-1, -1, w + 2, h + 2, 9);
      ctx.stroke();
    }
    ctx.restore();
    return;
  }
  drawWorkshopEnemy(ctx, enemy, time, reducedMotion, step);
  ctx.restore();
}

function drawWorkshopEnemy(
  ctx: CanvasRenderingContext2D,
  enemy: Enemy,
  time: number,
  reducedMotion: boolean,
  step: number,
) {
  const direction =
    enemyBounds(enemy, time + 1 / 30).x - enemyBounds(enemy, time).x;
  const facing = direction < -0.2 ? -1 : 1;
  ctx.save();
  if (facing < 0) {
    ctx.translate(20, 0);
    ctx.scale(-1, 1);
  }
  if (enemy.kind === "drone") {
    drawDrone(ctx, time, reducedMotion);
  } else {
    // Grounded workshop machines share a copper frame but keep distinct
    // silhouettes: a winding beetle, a spring flea, and a coil hopper.
    ctx.fillStyle = "#160f2466";
    ctx.beginPath();
    ctx.ellipse(10, 13.2, 8, 1, 0, 0, Math.PI * 2);
    ctx.fill();
    if (enemy.kind === "winder") drawWinder(ctx, time, step);
    else if (enemy.kind === "skitter") drawSkitter(ctx, step);
    else drawHopper(ctx, time, step, reducedMotion);
  }
  ctx.restore();
}

function drawWinder(ctx: CanvasRenderingContext2D, time: number, step: number) {
  // Three soft legs keep the silhouette grounded.
  ctx.fillStyle = "#3a2b38";
  for (let leg = 0; leg < 3; leg++) {
    const lift = (leg + step) % 2;
    ctx.fillRect(4.2 + leg * 5.2, 11, 1.4, 1.8 + lift * 0.7);
  }
  // Wind-up key on the back.
  ctx.strokeStyle = "#f0c27a";
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(3.4, 4.2);
  ctx.lineTo(1.8, 4.2);
  ctx.ellipse(1.9, 3.4, 1.7, 1.3, 0, 0, Math.PI * 2);
  ctx.stroke();
  // Copper shell with a dark rim for separation from the skyline.
  ctx.fillStyle = "#b96f42";
  ctx.strokeStyle = "#6b3a2a";
  ctx.lineWidth = 0.9;
  ctx.beginPath();
  ctx.ellipse(10, 8, 7.6, 4.7, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = "#f0b56f";
  ctx.beginPath();
  ctx.ellipse(9.5, 6.6, 6.2, 2.8, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = "#7b4536";
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(5, 10.5);
  ctx.lineTo(15, 10.5);
  ctx.stroke();
  ctx.fillStyle = "#61372f";
  for (let rivet = 0; rivet < 3; rivet++)
    ctx.fillRect(5.5 + rivet * 3.2, 8.6, 1, 1);
  // Head, antenna, and a bright eye.
  ctx.fillStyle = "#e08b4f";
  ctx.strokeStyle = "#6b3a2a";
  ctx.beginPath();
  ctx.ellipse(16.6, 8, 2.9, 2.7, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();
  ctx.strokeStyle = "#f6d18a";
  ctx.beginPath();
  ctx.moveTo(17.4, 5.4);
  ctx.lineTo(18.6, 3.8);
  ctx.stroke();
  ctx.fillStyle = "#fff2bf";
  ctx.beginPath();
  ctx.ellipse(17.4, 7.6, 1.3, 1.5, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = "#2b1a24";
  ctx.fillRect(17.7, 7.2, 0.9, 1.1);
  // Turning key cap.
  ctx.fillStyle = "#f7d78f";
  ctx.fillRect(1.4, 2.4, 0.8, 0.8);
  if (Math.floor(time * 6) % 2 === 0) ctx.fillRect(10.6, 4.2, 1, 1);
}

function drawDrone(
  ctx: CanvasRenderingContext2D,
  time: number,
  reducedMotion: boolean,
) {
  const rotor = reducedMotion ? 0 : Math.floor(time * 18) % 2;
  // Rotor mast and spinning blade.
  ctx.fillStyle = "#6f5c86";
  ctx.fillRect(9.3, 1, 1.4, 3);
  ctx.fillStyle = "#e8d3ff";
  ctx.fillRect(2 + rotor, 0.2, 16 - rotor * 2, 0.9);
  ctx.fillStyle = "#a98fe0";
  ctx.fillRect(1.4 + rotor, 1.1, 3, 0.6);
  ctx.fillRect(15.6 - rotor, 1.1, 3, 0.6);
  // Enamel bell body.
  ctx.fillStyle = "#5d4a78";
  ctx.strokeStyle = "#c9b6ff";
  ctx.lineWidth = 0.8;
  ctx.beginPath();
  ctx.ellipse(10, 7, 6.4, 4.4, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = "#a98fe0";
  ctx.beginPath();
  ctx.ellipse(10, 5.6, 5.2, 2.5, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = "#3b2d52";
  ctx.beginPath();
  ctx.ellipse(10, 10.2, 6.6, 1.4, 0, 0, Math.PI * 2);
  ctx.fill();
  // Single latch lens and hanging claw.
  ctx.fillStyle = "#1c1726";
  ctx.beginPath();
  ctx.ellipse(10, 7.2, 2.7, 2.2, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = "#9df6e4";
  ctx.beginPath();
  ctx.ellipse(10, 7.2, 1.5, 1.2, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = "#e7fff9";
  ctx.fillRect(9.4, 6.5, 0.7, 0.7);
  ctx.strokeStyle = "#d9b77e";
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(8.4, 10.8);
  ctx.lineTo(7.6, 12.8);
  ctx.lineTo(9, 13.4);
  ctx.moveTo(11.6, 10.8);
  ctx.lineTo(12.4, 12.8);
  ctx.lineTo(11, 13.4);
  ctx.stroke();
  // Warning lamp.
  ctx.fillStyle = "#ffca78";
  ctx.fillRect(15.4, 4.8, 1.2, 1.2);
}

function drawSkitter(ctx: CanvasRenderingContext2D, step: number) {
  // Four spring legs and a low segmented carapace.
  ctx.strokeStyle = "#2b6f68";
  ctx.lineWidth = 1;
  for (let leg = 0; leg < 4; leg++) {
    const x = 2.4 + leg * 4.7;
    const lift = (leg + step) % 2;
    ctx.beginPath();
    ctx.moveTo(x, 10);
    ctx.lineTo(x - 1.2, 12 + lift);
    ctx.lineTo(x + 0.6, 13.4);
    ctx.stroke();
  }
  ctx.fillStyle = "#2f867c";
  ctx.strokeStyle = "#1b5c54";
  ctx.lineWidth = 0.9;
  ctx.beginPath();
  ctx.ellipse(10, 7.8, 8, 3.8, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = "#83e0c8";
  ctx.beginPath();
  ctx.ellipse(9, 6.4, 6.2, 2.2, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = "#1c5653";
  ctx.fillRect(7.2, 5.2, 1, 4);
  ctx.fillRect(11.4, 5.2, 1, 4);
  // Head with alert antennae.
  ctx.fillStyle = "#3c9e8d";
  ctx.beginPath();
  ctx.ellipse(16.6, 7.2, 3, 2.8, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = "#fff7c4";
  ctx.beginPath();
  ctx.ellipse(17.4, 6.8, 1.2, 1.2, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = "#173f3d";
  ctx.fillRect(17.8, 6.5, 0.8, 0.9);
  ctx.strokeStyle = "#b9ffee";
  ctx.lineWidth = 0.8;
  ctx.beginPath();
  ctx.moveTo(18.2, 4.8);
  ctx.lineTo(19.2, 2.8);
  ctx.moveTo(15.6, 4.6);
  ctx.lineTo(14.6, 2.6);
  ctx.stroke();
}

function drawHopper(
  ctx: CanvasRenderingContext2D,
  time: number,
  step: number,
  reducedMotion: boolean,
) {
  // Coil base.
  ctx.strokeStyle = "#a95f7d";
  ctx.lineWidth = 1;
  for (let coil = 0; coil < 2; coil++) {
    ctx.beginPath();
    ctx.ellipse(10, 11.6 - coil * 0.9, 4.2 - coil, 1.2, 0, 0, Math.PI * 2);
    ctx.stroke();
  }
  ctx.fillStyle = "#d97b9e";
  ctx.fillRect(3 + step, 12.6, 5, 1.2);
  ctx.fillRect(12 - step, 12.6, 5, 1.2);
  // Body and pale belly.
  ctx.fillStyle = "#c96086";
  ctx.strokeStyle = "#7b3c55";
  ctx.lineWidth = 0.9;
  ctx.beginPath();
  ctx.ellipse(10, 7.6, 7, 4.7, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = "#f5aec7";
  ctx.beginPath();
  ctx.ellipse(10, 6.3, 5.6, 2.6, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = "#ffe0ea";
  ctx.beginPath();
  ctx.ellipse(10, 9.4, 4.2, 2, 0, 0, Math.PI * 2);
  ctx.fill();
  // Sugar tuft.
  ctx.fillStyle = "#ffe3b0";
  ctx.beginPath();
  ctx.moveTo(7, 3.4);
  ctx.lineTo(8.8, 1.2);
  ctx.lineTo(10, 3);
  ctx.lineTo(11.6, 1.1);
  ctx.lineTo(13.2, 3.3);
  ctx.closePath();
  ctx.fill();
  // Eyes and tiny cheek sparkles.
  ctx.fillStyle = "#472533";
  ctx.fillRect(7.2, 6.3, 1.5, 1.7);
  ctx.fillRect(11.4, 6.3, 1.5, 1.7);
  ctx.fillStyle = "#fff7d6";
  ctx.fillRect(7.4, 6.4, 0.7, 0.7);
  ctx.fillRect(11.6, 6.4, 0.7, 0.7);
  if (!reducedMotion && Math.floor(time * 8) % 2 === 0)
    ctx.fillRect(15.6, 3.2, 1, 1);
}

export function drawPowerUp(
  ctx: CanvasRenderingContext2D,
  power: PowerUp,
  time: number,
  hotelTheme = false,
) {
  const guard = power.kind === "guard";
  ctx.save();
  ctx.translate(power.x, power.y + Math.sin(time * 4) * 1.5);
  ctx.fillStyle = "#191e36";
  ctx.beginPath();
  ctx.arc(0, 0, 8, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = hotelTheme
    ? "#e1c77b"
    : {
        guard: "#8af3eb",
        spring: "#f7dd85",
        sail: "#f7a9da",
        overdrive: "#ffe5a6",
      }[power.kind];
  ctx.lineWidth = 2;
  ctx.stroke();
  ctx.beginPath();
  if (hotelTheme && guard) {
    ctx.moveTo(0, -5);
    ctx.lineTo(5, -2);
    ctx.lineTo(4, 3);
    ctx.lineTo(0, 5);
    ctx.lineTo(-4, 3);
    ctx.lineTo(-5, -2);
    ctx.closePath();
    ctx.stroke();
    ctx.fillStyle = "#f3e4b7";
    ctx.fillRect(-1, -3, 2, 6);
    ctx.fillRect(-3, -1, 6, 2);
    ctx.restore();
    return;
  }
  if (hotelTheme && power.kind === "spring") {
    ctx.moveTo(-5, -3);
    ctx.lineTo(-1, -3);
    ctx.lineTo(-1, 1);
    ctx.lineTo(4, 1);
    ctx.lineTo(5, 4);
    ctx.lineTo(-5, 4);
    ctx.closePath();
    ctx.moveTo(-5, 1);
    ctx.lineTo(1, 1);
    ctx.moveTo(-4, -5);
    ctx.lineTo(4, -5);
  } else if (hotelTheme && power.kind === "sail") {
    ctx.moveTo(-5, 4);
    ctx.lineTo(-4, -4);
    ctx.lineTo(4, -5);
    ctx.lineTo(5, 4);
    ctx.closePath();
    ctx.moveTo(-3, 1);
    ctx.lineTo(3, -2);
  } else if (hotelTheme && power.kind === "overdrive") {
    ctx.moveTo(-3, -5);
    ctx.lineTo(3, -5);
    ctx.lineTo(4, 4);
    ctx.lineTo(-4, 4);
    ctx.closePath();
    ctx.moveTo(3, -2);
    ctx.lineTo(6, -2);
    ctx.lineTo(6, 1);
    ctx.lineTo(4, 1);
    ctx.moveTo(-2, -7);
    ctx.lineTo(2, -7);
  } else if (guard) {
    ctx.moveTo(-4, -3);
    ctx.lineTo(4, -3);
    ctx.lineTo(3, 2);
    ctx.lineTo(0, 5);
    ctx.lineTo(-3, 2);
    ctx.closePath();
  } else if (power.kind === "sail") {
    ctx.moveTo(-5, 3);
    ctx.quadraticCurveTo(-2, -6, 5, -4);
    ctx.lineTo(2, 3);
    ctx.closePath();
  } else if (power.kind === "overdrive") {
    ctx.moveTo(1, -5);
    ctx.lineTo(-3, 1);
    ctx.lineTo(3, 0);
    ctx.lineTo(-1, 5);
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

export function drawBossSupply(
  ctx: CanvasRenderingContext2D,
  supply: BossSupply,
  time: number,
  reducedMotion: boolean,
) {
  const bob = reducedMotion ? 0 : Math.sin(time * 4.2 + supply.index) * 2;
  const shield = supply.kind === "shield";
  const tint = shield ? "#9af8ed" : "#ffdc89";
  ctx.save();
  ctx.translate(supply.x, supply.y + bob);
  ctx.shadowColor = tint;
  ctx.shadowBlur = reducedMotion ? 5 : 11;
  ctx.fillStyle = "#172338";
  ctx.beginPath();
  ctx.moveTo(0, -11);
  ctx.lineTo(9, -5);
  ctx.lineTo(8, 5);
  ctx.lineTo(0, 11);
  ctx.lineTo(-8, 5);
  ctx.lineTo(-9, -5);
  ctx.closePath();
  ctx.fill();
  ctx.shadowBlur = 0;
  ctx.strokeStyle = tint;
  ctx.lineWidth = 2;
  ctx.stroke();
  ctx.beginPath();
  if (shield) {
    ctx.moveTo(-4, -4);
    ctx.lineTo(4, -4);
    ctx.lineTo(3, 1);
    ctx.lineTo(0, 5);
    ctx.lineTo(-3, 1);
    ctx.closePath();
  } else {
    ctx.moveTo(-4, 3);
    ctx.lineTo(0, -4);
    ctx.lineTo(1, 0);
    ctx.lineTo(5, -1);
    ctx.lineTo(0, 5);
    ctx.lineTo(-1, 1);
    ctx.closePath();
  }
  ctx.fillStyle = tint;
  ctx.fill();
  ctx.restore();
}

export function drawRelayLantern(
  ctx: CanvasRenderingContext2D,
  checkpoint: Checkpoint,
  active: boolean,
  time: number,
) {
  ctx.save();
  ctx.translate(checkpoint.x, checkpoint.y);
  ctx.fillStyle = "#1d1634";
  ctx.fillRect(-11, -4, 22, 4);
  ctx.fillRect(-3, -29, 6, 27);
  ctx.strokeStyle = active ? "#75f8db" : "#c29289";
  ctx.lineWidth = 2;
  for (const direction of [-1, 1]) {
    ctx.beginPath();
    ctx.moveTo(0, -12);
    ctx.quadraticCurveTo(direction * 19, -16, direction * 10, -30);
    ctx.stroke();
  }
  if (active) {
    const glow = ctx.createRadialGradient(0, -30, 2, 0, -30, 21);
    glow.addColorStop(0, "#9bfff1a0");
    glow.addColorStop(1, "#9bfff100");
    ctx.fillStyle = glow;
    ctx.fillRect(-22, -52, 44, 44);
  }
  ctx.fillStyle = active ? "#c5ffee" : "#e5a883";
  ctx.beginPath();
  ctx.moveTo(0, -43);
  ctx.lineTo(8, -31);
  ctx.lineTo(0, -22);
  ctx.lineTo(-8, -31);
  ctx.closePath();
  ctx.fill();
  if (active) {
    ctx.globalAlpha = 0.7;
    ctx.fillRect(-10, -39 - ((time * 10) % 9), 2, 2);
    ctx.fillRect(9, -43 - ((time * 8) % 10), 2, 2);
  }
  ctx.restore();
}

export function drawExchange(
  ctx: CanvasRenderingContext2D,
  level: Level,
  restored: boolean,
  clearTime: number,
) {
  const { x, y, w, h } = level.exit;
  ctx.save();
  ctx.translate(x + w / 2, y + h);
  ctx.fillStyle = "#211932";
  ctx.beginPath();
  ctx.moveTo(-w / 2, 0);
  ctx.lineTo(-w / 3, -h + 13);
  ctx.lineTo(w / 3, -h + 13);
  ctx.lineTo(w / 2, 0);
  ctx.fill();
  ctx.strokeStyle = "#b88576";
  ctx.lineWidth = 2;
  for (const side of [-1, 1]) {
    ctx.beginPath();
    ctx.moveTo(side * (w / 2 - 2), -3);
    ctx.lineTo(side * 8, -h + 12);
    ctx.lineTo(side * 13, -h - 2);
    ctx.stroke();
  }
  ctx.fillStyle = restored ? "#a0ffe5" : "#ffc574";
  ctx.fillRect(-6, -19, 12, 19);
  ctx.fillRect(-w / 2, -h + 11, w, 4);
  const rise = restored ? Math.min(90, Math.max(0, clearTime) * 85) : 0;
  ctx.translate(0, -h - rise);
  ctx.fillStyle = "#fae7bd";
  ctx.beginPath();
  ctx.moveTo(0, -15);
  ctx.quadraticCurveTo(13, -5, 6, 12);
  ctx.lineTo(-6, 12);
  ctx.quadraticCurveTo(-13, -5, 0, -15);
  ctx.fill();
  ctx.fillStyle = restored ? "#9affe7" : "#7d4f89";
  ctx.fillRect(-3, -4, 6, 9);
  if (restored) {
    ctx.strokeStyle = "#a0ffe5a0";
    ctx.beginPath();
    ctx.moveTo(0, 15);
    ctx.lineTo(0, 26 + rise / 3);
    ctx.stroke();
  }
  ctx.restore();
}

export function drawHoist(
  ctx: CanvasRenderingContext2D,
  shape: SceneryShape,
  x: number,
  y: number,
) {
  ctx.save();
  ctx.translate(x, y - shape.h);
  ctx.fillStyle = "#253b48";
  ctx.fillRect(7, 0, 8, shape.h);
  ctx.fillRect(shape.w - 15, 0, 8, shape.h);
  ctx.fillStyle = shape.color;
  ctx.fillRect(2, 0, shape.w - 4, 5);
  ctx.fillRect(7, 5, 3, shape.h - 5);
  ctx.fillRect(shape.w - 15, 5, 3, shape.h - 5);
  ctx.strokeStyle = "#e1b985";
  ctx.lineWidth = 1;
  for (let beam = 16; beam < shape.w - 14; beam += 16) {
    ctx.beginPath();
    ctx.moveTo(beam, 0);
    ctx.lineTo(beam + 12, 11);
    ctx.lineTo(beam + 12, 0);
    ctx.stroke();
  }
  const center = shape.w * 0.56;
  ctx.fillStyle = "#24323e";
  ctx.fillRect(center - 7, 3, 14, 8);
  ctx.fillStyle = "#bba17d";
  ctx.fillRect(center - 1, 11, 2, shape.h * 0.5);
  ctx.fillStyle = "#845c55";
  ctx.fillRect(center - 12, shape.h * 0.5, 24, 21);
  ctx.fillStyle = "#e1b985";
  ctx.fillRect(center - 9, shape.h * 0.5 + 3, 18, 2);
  ctx.restore();
}

export function drawShaft(
  ctx: CanvasRenderingContext2D,
  x: number,
  width: number,
  color: string,
) {
  ctx.fillStyle = "#171527";
  ctx.fillRect(x, 237, width, 33);
  ctx.strokeStyle = color;
  ctx.lineWidth = 2;
  for (let mark = 5; mark < width - 4; mark += 12) {
    ctx.beginPath();
    ctx.moveTo(x + mark - 3, 244);
    ctx.lineTo(x + mark, 247);
    ctx.lineTo(x + mark + 3, 244);
    ctx.stroke();
  }
  ctx.fillStyle = color + "40";
  ctx.fillRect(x, 265, width, 5);
}
