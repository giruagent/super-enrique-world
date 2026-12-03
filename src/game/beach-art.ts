// Original Sunspray Coast art: quiet sea-air silhouettes behind bold coral
// landing edges. Surge streaks follow the signed current; reduced motion holds
// their posture and position while retaining the direction cue.
import type { Platform } from "./model.ts";

type Ctx = CanvasRenderingContext2D;
type BeachLevel =
  | "foamstep-beach"
  | "driftwood-row"
  | "tidepool-terrace"
  | "saltglass-lighthouse"
  | "the-saltwarden";

const mod = (value: number, divisor: number) =>
  ((value % divisor) + divisor) % divisor;

function levelName(levelId: string): BeachLevel {
  switch (levelId) {
    case "driftwood-row":
    case "tidepool-terrace":
    case "saltglass-lighthouse":
    case "the-saltwarden":
      return levelId;
    default:
      return "foamstep-beach";
  }
}

function look(levelId: string) {
  switch (levelName(levelId)) {
    case "driftwood-row":
      return {
        deck: "#72594b",
        stud: "#b77c60",
        surf: "#247f83",
        depth: "#175e69",
        foam: "#d8ead1",
        underside: "#43322a",
        strata: "#5e473b",
        pit: "#4d3a31",
        crest: "#a37d5e",
        edge: "#f6dbaa",
        chevron: "#553d31",
      };
    case "tidepool-terrace":
      return {
        deck: "#4e5551",
        stud: "#93877a",
        surf: "#286f72",
        depth: "#194e59",
        foam: "#b8d9ca",
        underside: "#2f3531",
        strata: "#414743",
        pit: "#3a403c",
        crest: "#78817a",
        edge: "#ecdcb0",
        chevron: "#3a413d",
      };
    case "saltglass-lighthouse":
      return {
        deck: "#71534e",
        stud: "#c27b68",
        surf: "#197884",
        depth: "#124e61",
        foam: "#e0edd5",
        underside: "#452f2c",
        strata: "#5d4340",
        pit: "#4c3734",
        crest: "#a6746a",
        edge: "#f7dfae",
        chevron: "#543a34",
      };
    default:
      return {
        deck: "#79574e",
        stud: "#c48068",
        surf: "#21898b",
        depth: "#155d6b",
        foam: "#e4edcf",
        underside: "#4a3730",
        strata: "#67483f",
        pit: "#573f38",
        crest: "#a98268",
        edge: "#ffe4a8",
        chevron: "#5d4238",
      };
  }
}

function visibleRange(offset: number, spacing: number, width: number) {
  return [
    Math.floor(offset / spacing) - 1,
    Math.ceil((offset + width) / spacing) + 1,
  ] as const;
}

function roundedRect(
  ctx: Ctx,
  x: number,
  y: number,
  w: number,
  h: number,
  radius: number,
) {
  const r = Math.max(0, Math.min(radius, w / 2, h / 2));
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.lineTo(x + w - r, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + r);
  ctx.lineTo(x + w, y + h - r);
  ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  ctx.lineTo(x + r, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - r);
  ctx.lineTo(x, y + r);
  ctx.quadraticCurveTo(x, y, x + r, y);
  ctx.closePath();
}

function drawSea(
  ctx: Ctx,
  camera: number,
  width: number,
  height: number,
  horizon: number,
  calm: boolean,
) {
  ctx.fillStyle = "#65b5ad";
  ctx.fillRect(0, horizon, width, height - horizon);
  ctx.fillStyle = "#438f91";
  ctx.fillRect(0, height * 0.84, width, height * 0.16);
  const offset = camera * 0.05;
  const [first, last] = visibleRange(offset, 82, width);
  ctx.strokeStyle = "#c0ded088";
  ctx.lineWidth = 1;
  for (let line = 0; line < (calm ? 2 : 3); line++) {
    const y = Math.min(height * 0.79, horizon + 13 + line * 18);
    for (let index = first; index <= last; index++) {
      const x = index * 82 - offset + line * 23;
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.quadraticCurveTo(x + 15, y - 2, x + 31, y);
      ctx.stroke();
    }
  }
}

function drawCoast(
  ctx: Ctx,
  camera: number,
  width: number,
  height: number,
  levelId: BeachLevel,
) {
  const horizon = height * 0.6;
  const arena = levelId === "the-saltwarden";
  const sky = ctx.createLinearGradient(0, 0, 0, horizon);
  sky.addColorStop(0, "#f7c56b");
  sky.addColorStop(0.58, "#ffe9b8");
  sky.addColorStop(1, "#bfe8e0");
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, width, horizon + 1);

  const sunRadius = Math.min(width, height) * (arena ? 0.16 : 0.085);
  const sunX = width * (arena ? 0.75 : 0.79) - camera * 0.02;
  const sunY = horizon - sunRadius * (arena ? 0.38 : 0.7);
  ctx.fillStyle = arena ? "#ffe2a1" : "#ffe8ad";
  ctx.beginPath();
  ctx.arc(sunX, sunY, sunRadius, 0, Math.PI * 2);
  ctx.fill();
  drawSea(ctx, camera, width, height, horizon, arena);

  if (arena) {
    drawArenaBase(ctx, width, height);
    return;
  }
  if (levelId === "driftwood-row") drawPiers(ctx, camera, width, height);
  else if (levelId === "tidepool-terrace")
    drawBasalt(ctx, camera, width, height);
  else if (levelId === "saltglass-lighthouse")
    drawLighthouseCoast(ctx, camera, width, height);
  else drawDunes(ctx, camera, width, height);
}

function drawDunes(ctx: Ctx, camera: number, width: number, height: number) {
  const spacing = 190;
  const offset = camera * 0.1;
  const [first, last] = visibleRange(offset, spacing, width);
  for (let index = first; index <= last; index++) {
    const x = index * spacing - offset;
    const base = height * 0.94;
    const rise = 37 + mod(index, 3) * 8;
    ctx.fillStyle = "#ddd5b4";
    ctx.beginPath();
    ctx.moveTo(x - 105, base);
    ctx.quadraticCurveTo(x - 48, base - rise, x + 4, base - 24);
    ctx.quadraticCurveTo(x + 63, base - rise - 9, x + 112, base);
    ctx.lineTo(x + 112, height);
    ctx.lineTo(x - 105, height);
    ctx.closePath();
    ctx.fill();
  }
  const rockOffset = camera * 0.22;
  const [rockFirst, rockLast] = visibleRange(rockOffset, 137, width);
  ctx.fillStyle = "#789188";
  for (let index = rockFirst; index <= rockLast; index++) {
    const x = index * 137 - rockOffset;
    const base = height * 0.96;
    ctx.beginPath();
    ctx.moveTo(x, base);
    ctx.lineTo(x + 8, base - 21 - mod(index, 2) * 8);
    ctx.lineTo(x + 24, base - 29);
    ctx.lineTo(x + 39, base);
    ctx.closePath();
    ctx.fill();
  }
}

function drawPiers(ctx: Ctx, camera: number, width: number, height: number) {
  const hullOffset = camera * 0.14;
  const [hullFirst, hullLast] = visibleRange(hullOffset, 176, width);
  for (let index = hullFirst; index <= hullLast; index++) {
    const x = index * 176 - hullOffset;
    const y = height * 0.74 + mod(index, 2) * 8;
    ctx.fillStyle = "#82988a";
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x + 76, y);
    ctx.lineTo(x + 61, y + 17);
    ctx.quadraticCurveTo(x + 34, y + 24, x + 12, y + 15);
    ctx.closePath();
    ctx.fill();
  }
  const offset = camera * 0.3;
  const [first, last] = visibleRange(offset, 154, width);
  ctx.strokeStyle = "#71867b";
  ctx.lineWidth = 2;
  for (let index = first; index <= last; index++) {
    const x = index * 154 - offset;
    const top = height * 0.64 + mod(index, 3) * 7;
    const nextX = x + 154;
    ctx.fillStyle = "#62796f";
    ctx.fillRect(x, top, 8, height - top);
    ctx.fillRect(x + 68, top + 13, 7, height - top - 13);
    ctx.beginPath();
    ctx.moveTo(x + 4, top + 9);
    ctx.quadraticCurveTo(x + 77, top + 46, nextX + 4, top + 12);
    ctx.stroke();
  }
}

function drawBasalt(ctx: Ctx, camera: number, width: number, height: number) {
  const offset = camera * 0.12;
  const [first, last] = visibleRange(offset, 118, width);
  for (let index = first; index <= last; index++) {
    const x = index * 118 - offset;
    for (let column = 0; column < 4; column++) {
      const left = x + column * 27;
      const top = height * 0.65 + mod(index + column, 4) * 9;
      ctx.fillStyle = column % 2 === 0 ? "#405955" : "#374e4d";
      ctx.fillRect(left, top, 25, height - top);
      ctx.fillStyle = "#b6c9b488";
      ctx.fillRect(left + 4, Math.min(height * 0.835, top + 28), 15, 1);
    }
  }
  const waterOffset = camera * 0.26;
  ctx.strokeStyle = "#a9c9bb77";
  for (let index = 0; index < width / 72 + 2; index++) {
    const x = index * 72 - mod(waterOffset, 72);
    const y = height * 0.82 + (index % 2) * 3;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x + 31, y);
    ctx.stroke();
  }
}

function drawLighthouseCoast(
  ctx: Ctx,
  camera: number,
  width: number,
  height: number,
) {
  const archOffset = camera * 0.08;
  const [first, last] = visibleRange(archOffset, 246, width);
  ctx.fillStyle = "#718e83";
  for (let index = first; index <= last; index++) {
    const x = index * 246 - archOffset;
    const base = height * 0.94;
    const top = height * 0.66 + mod(index, 2) * 9;
    ctx.beginPath();
    ctx.moveTo(x, base);
    ctx.lineTo(x, top + 31);
    ctx.quadraticCurveTo(x + 43, top - 18, x + 88, top + 31);
    ctx.lineTo(x + 88, base);
    ctx.closePath();
    ctx.moveTo(x + 20, base);
    ctx.lineTo(x + 20, top + 35);
    ctx.quadraticCurveTo(x + 43, top + 5, x + 68, top + 35);
    ctx.lineTo(x + 68, base);
    ctx.closePath();
    ctx.fill("evenodd");
  }

  const spacing = 920;
  const offset = camera * 0.24;
  const [towerFirst, towerLast] = visibleRange(offset, spacing, width);
  for (let index = towerFirst; index <= towerLast; index++) {
    const x = index * spacing - offset + width * 0.62;
    const top = height * 0.2;
    const base = height * 0.82;
    ctx.beginPath();
    ctx.moveTo(x + 7, top + 16);
    ctx.lineTo(x + 35, top + 16);
    ctx.lineTo(x + 43, base);
    ctx.lineTo(x, base);
    ctx.closePath();
    ctx.save();
    ctx.clip();
    ctx.fillStyle = "#c9bc9d";
    ctx.fillRect(x, top, 44, base - top);
    ctx.fillStyle = "#aa7567";
    for (let y = top + 30; y < base; y += 42) ctx.fillRect(x, y, 44, 18);
    ctx.restore();
    ctx.fillStyle = "#667d76";
    ctx.fillRect(x + 4, top + 9, 35, 7);
    ctx.fillRect(x + 10, top, 23, 10);
    ctx.fillStyle = "#d8ceaa";
    ctx.fillRect(x + 15, top + 2, 13, 6);
    ctx.fillStyle = "#667d76";
    ctx.fillRect(x + 7, top - 4, 29, 4);
  }
}

function drawArenaBase(ctx: Ctx, width: number, height: number) {
  const x = width * 0.67;
  const top = height * 0.38;
  ctx.fillStyle = "#b8ad91";
  ctx.fillRect(x + 9, top, width - x - 9, height - top);
  ctx.fillStyle = "#a67567";
  for (let y = top + 15; y < height; y += 46)
    ctx.fillRect(x + 9, y, width - x - 9, 19);
  ctx.fillStyle = "#627a72";
  ctx.fillRect(x - 7, top - 6, width - x + 7, 7);
  ctx.fillRect(x - 12, height * 0.88, width - x + 12, height * 0.12);
}

export function drawSunsprayCoast(
  ctx: Ctx,
  camera: number,
  width: number,
  height: number,
  levelId: string,
): void {
  ctx.save();
  drawCoast(ctx, camera, width, height, levelName(levelId));
  ctx.restore();
}

export function drawSaltwardenArena(
  ctx: Ctx,
  camera: number,
  width: number,
  height: number,
): void {
  ctx.save();
  drawCoast(ctx, camera, width, height, "the-saltwarden");
  ctx.restore();
}

export function drawBeachDeck(
  ctx: Ctx,
  platform: Platform,
  levelId: string,
): void {
  const palette = look(levelId);
  const { x, y, w, h } = platform;
  ctx.save();

  // Coral body: a darker underside, a bright landing band, and an irregular crest
  // so the deck never reads as a flat placeholder rectangle.
  ctx.fillStyle = palette.deck;
  ctx.fillRect(x, y + 3, w, h - 3);
  ctx.fillStyle = palette.underside;
  ctx.fillRect(x, y + h - Math.min(4, h), w, Math.min(4, h));

  // Strata and pits keep the material legible without texture assets.
  ctx.fillStyle = palette.strata;
  for (let line = y + 12; line < y + h - 5; line += 11)
    ctx.fillRect(x + 3, line, Math.max(0, w - 6), 1);
  ctx.fillStyle = palette.pit;
  const pits = Math.max(0, Math.floor(w / 34));
  for (let index = 0; index < pits; index++) {
    const pitX = x + 12 + ((index * 37) % Math.max(1, w - 24));
    const pitY = y + 8 + ((index * 13) % Math.max(1, h - 14));
    ctx.beginPath();
    ctx.arc(pitX, pitY, 1.4 + (index % 2) * 0.6, 0, Math.PI * 2);
    ctx.fill();
  }

  // Crest: rounded coral bumps over a continuous bright edge.
  ctx.fillStyle = palette.crest;
  ctx.beginPath();
  ctx.moveTo(x, y + 5);
  const bumps = Math.max(1, Math.round(w / 26));
  for (let index = 0; index < bumps; index++) {
    const bumpW = w / bumps;
    const bumpX = x + bumpW * index;
    ctx.quadraticCurveTo(
      bumpX + bumpW * 0.5,
      y - 3 - (index % 2) * 1.5,
      bumpX + bumpW,
      y + 4,
    );
  }
  ctx.lineTo(x + w, y + 6);
  ctx.lineTo(x, y + 6);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = palette.edge;
  ctx.fillRect(x, y + 1, w, 3);
  ctx.fillStyle = "#fff6dc";
  ctx.fillRect(x, y, w, 1);

  if (platform.drift !== undefined) {
    const direction = Math.sign(platform.drift) || 1;
    const count = Math.max(3, Math.min(6, Math.floor(w / 18)));
    ctx.strokeStyle = palette.chevron;
    ctx.lineWidth = 1.4;
    for (let index = 0; index < count; index++) {
      const cx = x + ((index + 1) * w) / (count + 1);
      ctx.beginPath();
      ctx.moveTo(cx - direction * 2.4, y + 3.4);
      ctx.lineTo(cx, y + 5.4);
      ctx.lineTo(cx - direction * 2.4, y + 7.4);
      ctx.stroke();
    }
  }

  if (platform.rebound !== undefined) {
    ctx.fillStyle = "#d9ad72";
    ctx.beginPath();
    ctx.moveTo(x, y + 6);
    ctx.quadraticCurveTo(x + w / 2, y - 5, x + w, y + 6);
    ctx.lineTo(x + w, y + h);
    ctx.lineTo(x, y + h);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = "#fff0bd";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(x + 1, y + 5);
    ctx.quadraticCurveTo(x + w / 2, y - 4, x + w - 1, y + 5);
    ctx.stroke();
    ctx.strokeStyle = "#a97959";
    ctx.lineWidth = 1;
    for (const side of [-1, 1]) {
      ctx.beginPath();
      ctx.moveTo(x + w / 2 + side * w * 0.25, y + 10);
      ctx.quadraticCurveTo(
        x + w / 2 + side * w * 0.16,
        y + 3,
        x + w / 2 + side * w * 0.08,
        y + 2,
      );
      ctx.stroke();
    }
  }
  ctx.restore();
}

export function drawBeachRaft(
  ctx: Ctx,
  platform: Platform,
  levelId: string,
): void {
  const { x, y, w, h } = platform;
  ctx.save();
  for (let plank = 0; plank < 3; plank++) {
    const plankY = y + (plank * h) / 3;
    ctx.fillStyle = plank % 2 === 0 ? look(levelId).deck : "#8b6b50";
    ctx.fillRect(x, plankY, w, h / 3);
    ctx.fillStyle = "#c59a6b";
    ctx.fillRect(x, plankY, w, Math.min(1, h / 3));
  }
  ctx.fillStyle = "#dfc58e";
  for (const band of [0.22, 0.75]) {
    const bandX = x + w * band;
    ctx.fillRect(bandX, y, Math.min(3, w * 0.08), h);
    ctx.strokeStyle = "#79634d";
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(bandX - 2, y + 1);
    ctx.lineTo(bandX + 4, y + h - 1);
    ctx.stroke();
  }
  const radius = Math.max(1, Math.min(3.5, h * 0.3, w * 0.12));
  const buoyX = x + w - radius - 1;
  const buoyY = y + h / 2;
  ctx.fillStyle = "#f1dfb5";
  ctx.beginPath();
  ctx.arc(buoyX, buoyY, radius, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = "#b96756";
  ctx.lineWidth = Math.min(2, radius);
  ctx.beginPath();
  ctx.arc(buoyX, buoyY, radius * 0.62, 0, Math.PI * 2);
  ctx.stroke();
  ctx.restore();
}

export function drawBeachProp(
  ctx: Ctx,
  shape: { kind: string; w: number; h: number; color: string },
  x: number,
  y: number,
): void {
  const { w, h, color } = shape;
  ctx.save();
  if (shape.kind === "line") {
    const bands = Math.max(1, Math.round(w / 60));
    ctx.strokeStyle = color;
    ctx.lineWidth = Math.max(1, h);
    for (let index = 0; index < bands; index++) {
      const startX = x + (w / bands) * index;
      ctx.beginPath();
      ctx.moveTo(startX, y + h / 2);
      ctx.quadraticCurveTo(
        startX + w / bands / 2,
        y - 1,
        startX + w / bands,
        y + h / 2,
      );
      ctx.stroke();
    }
    ctx.restore();
    return;
  }

  // Tall silhouettes become palms, wide ones become layered rock stacks.
  if (h >= 90 && w <= h * 0.9) {
    const trunkW = Math.max(3, w * 0.14);
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.moveTo(x + w / 2 - trunkW, y + h);
    ctx.quadraticCurveTo(
      x + w / 2 - trunkW * 0.4,
      y + h * 0.55,
      x + w / 2 - 1.5,
      y + 4,
    );
    ctx.lineTo(x + w / 2 + 1.5, y + 4);
    ctx.quadraticCurveTo(
      x + w / 2 + trunkW * 0.6,
      y + h * 0.55,
      x + w / 2 + trunkW,
      y + h,
    );
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = "#00000030";
    ctx.lineWidth = 1;
    for (let band = 0; band < 4; band++) {
      const bandY = y + h * (0.3 + band * 0.16);
      ctx.beginPath();
      ctx.moveTo(x + w / 2 - 3, bandY);
      ctx.lineTo(x + w / 2 + 3, bandY - 2);
      ctx.stroke();
    }
    ctx.fillStyle = "#2f6f52";
    for (const [dx, dy, rx, ry] of [
      [-1, 1, 9, 3.4],
      [1, 1, 9, 3.4],
      [-0.7, -0.5, 7, 3],
      [0.7, -0.4, 7, 3],
      [0, -1.1, 5, 3],
    ] as const) {
      ctx.beginPath();
      ctx.ellipse(
        x + w / 2 + dx * 8,
        y + 4 + dy * 4,
        rx,
        ry,
        dx * 0.5,
        0,
        Math.PI * 2,
      );
      ctx.fill();
    }
    ctx.restore();
    return;
  }

  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.moveTo(x + w * 0.1, y + h);
  ctx.lineTo(x, y + h * 0.42);
  ctx.lineTo(x + w * 0.22, y + h * 0.1);
  ctx.lineTo(x + w * 0.58, y);
  ctx.lineTo(x + w * 0.86, y + h * 0.18);
  ctx.lineTo(x + w, y + h * 0.55);
  ctx.lineTo(x + w * 0.92, y + h);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = "#ffffff22";
  ctx.beginPath();
  ctx.moveTo(x + w * 0.22, y + h * 0.1);
  ctx.lineTo(x + w * 0.58, y);
  ctx.lineTo(x + w * 0.52, y + h * 0.16);
  ctx.lineTo(x + w * 0.26, y + h * 0.22);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = "#00000026";
  for (const step of [0.46, 0.68, 0.86]) {
    ctx.fillRect(x + w * 0.08, y + h * step, w * 0.84, Math.max(1, h * 0.02));
  }
  ctx.restore();
}

export function drawBeachSurf(
  ctx: Ctx,
  x: number,
  w: number,
  levelId: string,
): void {
  const route = levelName(levelId);
  const palette = look(route);
  ctx.save();
  ctx.fillStyle = palette.surf;
  ctx.fillRect(x, 248, w, 72);
  ctx.fillStyle = palette.depth;
  ctx.fillRect(x, 254, w, 7);
  ctx.fillRect(x, 279, w, 41);
  const sharp = route === "saltglass-lighthouse";
  const calm = route === "tidepool-terrace";
  ctx.fillStyle = palette.foam;
  for (const portion of [0.24, 0.72]) {
    const capX = x + Math.min(w - 2, w * portion);
    ctx.beginPath();
    if (sharp) {
      ctx.moveTo(capX - 7, 249);
      ctx.lineTo(capX, 242);
      ctx.lineTo(capX + 3, 248);
      ctx.lineTo(capX + 8, 247);
      ctx.lineTo(capX + 5, 251);
    } else {
      ctx.moveTo(capX - 8, 249);
      ctx.quadraticCurveTo(capX - 2, calm ? 245 : 241, capX + 2, 247);
      ctx.quadraticCurveTo(capX + 6, 250, capX + 8, 248);
      ctx.lineTo(capX + 4, 251);
    }
    ctx.closePath();
    ctx.fill();
  }
  ctx.fillStyle = "#e9f1d6aa";
  for (let fleck = 9; fleck < w - 3; fleck += calm ? 23 : 17)
    ctx.fillRect(x + fleck, 265 + mod(fleck, 4), 1, 1);
  ctx.restore();
}

export function drawShoreSurge(
  ctx: Ctx,
  zone: {
    x: number;
    y: number;
    w: number;
    h: number;
    strength: number;
    period: number;
  },
  time: number,
  reducedMotion: boolean,
): void {
  const direction = Math.sign(zone.strength) || 1;
  const phase = mod(time, zone.period) / zone.period;
  const eased = (1 - Math.cos(phase * Math.PI * 2)) / 2;
  const pulse = reducedMotion ? 0.65 : eased;
  const strength = Math.min(1, Math.abs(zone.strength) / 240);
  const length = 7 + strength * (12 + pulse * 22);
  const count = Math.max(4, Math.min(7, Math.floor(zone.w / 28)));
  ctx.save();
  ctx.strokeStyle = "#d9f3df55";
  ctx.lineWidth = 1;
  roundedRect(ctx, zone.x + 0.5, zone.y + 0.5, zone.w - 1, zone.h - 1, 7);
  ctx.stroke();
  roundedRect(ctx, zone.x + 1, zone.y + 1, zone.w - 2, zone.h - 2, 6);
  ctx.clip();
  ctx.lineCap = "round";
  for (let index = 0; index < count; index++) {
    const progress = mod(
      index / count + (reducedMotion ? 0 : time / zone.period),
      1,
    );
    const across = direction > 0 ? progress : 1 - progress;
    const cx = zone.x + 8 + across * Math.max(0, zone.w - 16);
    const cy = zone.y + ((index + 1) * zone.h) / (count + 1);
    const alpha = reducedMotion
      ? 0.65
      : 0.2 + Math.sin(progress * Math.PI) * 0.65;
    ctx.strokeStyle = `rgba(225, 244, 218, ${alpha})`;
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.moveTo(cx - (direction * length) / 2, cy + 2);
    ctx.lineTo(cx + (direction * length) / 2, cy - 2);
    ctx.stroke();
  }
  ctx.restore();

  ctx.save();
  const edgeX = direction > 0 ? zone.x + zone.w - 7 : zone.x + 7;
  ctx.strokeStyle = "#eff5d9cc";
  ctx.lineWidth = 1.5;
  for (const offset of [-5, 5]) {
    const y = zone.y + zone.h / 2 + offset;
    ctx.beginPath();
    ctx.moveTo(edgeX - direction * 3, y - 3);
    ctx.lineTo(edgeX, y);
    ctx.lineTo(edgeX - direction * 3, y + 3);
    ctx.stroke();
  }
  ctx.restore();
}

export function drawSaltwardenWave(
  ctx: Ctx,
  wave: { x: number; y: number; w: number; h: number; direction: number },
): void {
  ctx.save();
  ctx.translate(wave.x + wave.w / 2, wave.y + wave.h / 2);
  ctx.scale((Math.sign(wave.direction) || 1) * (wave.w / 60), wave.h / 8);
  ctx.fillStyle = "#318f91";
  ctx.beginPath();
  ctx.moveTo(-30, 3);
  ctx.quadraticCurveTo(-17, -1, -5, 1);
  ctx.quadraticCurveTo(12, 2, 23, -4);
  ctx.quadraticCurveTo(29, -4, 30, 2);
  ctx.lineTo(27, 4);
  ctx.lineTo(-30, 4);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = "#eff1d4";
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(8, 0);
  ctx.quadraticCurveTo(21, 1, 24, -3);
  ctx.quadraticCurveTo(28, -3, 29, 0);
  ctx.stroke();
  ctx.fillStyle = "#d9ead0";
  ctx.beginPath();
  ctx.arc(-22, -1, 1.5, 0, Math.PI * 2);
  ctx.arc(-13, -2, 1, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}
