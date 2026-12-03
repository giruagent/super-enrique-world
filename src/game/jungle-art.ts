// Original Jade Canopy art: wet basalt landings against a dark temple swallowed
// by roots, with subdued slanting light rather than false horizontal platforms.
// Rebound → paired vine coils; drift → moss chevrons; vine sway → alternating
// leaf nodes (reduced motion → static nodes); wave direction → mirrored whip.
import type { Platform } from "./model.ts";

type Ctx = CanvasRenderingContext2D;
type Rect = { x: number; y: number; w: number; h: number };
type JungleLevel =
  | "rootfall-trail"
  | "fern-gully"
  | "thorn-terrace"
  | "sunken-shrine"
  | "the-strangler";

type Look = { stone: string; top: string; moss: string; depth: string };

const LOOKS: Record<JungleLevel, Look> = {
  "rootfall-trail": {
    stone: "#3c4b3d",
    top: "#b6c49a",
    moss: "#6f873f",
    depth: "#163128",
  },
  "fern-gully": {
    stone: "#354b45",
    top: "#b2cbb0",
    moss: "#4f8454",
    depth: "#12332f",
  },
  "thorn-terrace": {
    stone: "#4a4b3b",
    top: "#c5c39a",
    moss: "#7b8243",
    depth: "#253329",
  },
  "sunken-shrine": {
    stone: "#3a4b48",
    top: "#b8cbb3",
    moss: "#537b50",
    depth: "#15332f",
  },
  "the-strangler": {
    stone: "#414a3d",
    top: "#c2c9a0",
    moss: "#718149",
    depth: "#1b3027",
  },
};

const mod = (value: number, divisor: number) =>
  ((value % divisor) + divisor) % divisor;

function levelName(levelId: string): JungleLevel {
  switch (levelId) {
    case "fern-gully":
    case "thorn-terrace":
    case "sunken-shrine":
    case "the-strangler":
      return levelId;
    default:
      return "rootfall-trail";
  }
}

function visibleRange(offset: number, spacing: number, width: number) {
  return [
    Math.floor(offset / spacing) - 1,
    Math.ceil((offset + width) / spacing) + 1,
  ] as const;
}

function polygon(ctx: Ctx, points: readonly number[], fill: string) {
  ctx.beginPath();
  ctx.moveTo(points[0]!, points[1]!);
  for (let index = 2; index < points.length; index += 2)
    ctx.lineTo(points[index]!, points[index + 1]!);
  ctx.closePath();
  ctx.fillStyle = fill;
  ctx.fill();
}

function drawCanopyMasses(
  ctx: Ctx,
  camera: number,
  width: number,
  height: number,
  route: JungleLevel,
) {
  const band = Math.min(64, height * 0.25);
  ctx.fillStyle = route === "fern-gully" ? "#163a32" : "#193725";
  ctx.fillRect(0, band, width, Math.max(0, height - band));
  for (let layer = 0; layer < 2; layer++) {
    const spacing = layer === 0 ? 74 : 103;
    const offset = camera * (layer === 0 ? 0.045 : 0.075);
    const [first, last] = visibleRange(offset, spacing, width);
    ctx.fillStyle = layer === 0 ? "#102b1d" : "#21432c";
    for (let index = first; index <= last; index++) {
      const x = index * spacing - offset;
      const y = band + 13 + layer * 35 + mod(index, 3) * 8;
      ctx.beginPath();
      ctx.ellipse(x, y, 54 + layer * 8, 34, -0.15, 0, Math.PI * 2);
      ctx.ellipse(x + 39, y + 11, 43, 29, 0.2, 0, Math.PI * 2);
      ctx.fill();
    }
  }
}

function drawLightShafts(
  ctx: Ctx,
  camera: number,
  width: number,
  route: JungleLevel,
) {
  const count = route === "the-strangler" ? 2 : route === "fern-gully" ? 4 : 3;
  ctx.fillStyle = route === "thorn-terrace" ? "#d5c99316" : "#c3dba216";
  for (let index = 0; index < count; index++) {
    const x = mod(index * 167 + 45 - camera * 0.055, width + 180) - 90;
    const top = 24 + (index % 2) * 19;
    const bottom = 188 + (index % 3) * 11;
    polygon(
      ctx,
      [x, top, x + 18, top, x + 69, bottom, x + 39, bottom],
      ctx.fillStyle,
    );
  }
}

function drawButtresses(ctx: Ctx, camera: number, width: number) {
  const offset = camera * 0.14;
  const [first, last] = visibleRange(offset, 139, width);
  ctx.fillStyle = "#294334";
  for (let index = first; index <= last; index++) {
    const x = index * 139 - offset;
    const top = 116 + mod(index, 4) * 15;
    polygon(
      ctx,
      [x - 8, top, x + 9, top, x + 13, 244, x + 42, 270, x - 28, 270],
      ctx.fillStyle,
    );
  }
}

function drawRootfall(ctx: Ctx, camera: number, width: number) {
  const offset = camera * 0.16;
  const [first, last] = visibleRange(offset, 176, width);
  ctx.lineCap = "round";
  for (let index = first; index <= last; index++) {
    const x = index * 176 - offset;
    ctx.strokeStyle = "#263e28";
    ctx.lineWidth = 9;
    ctx.beginPath();
    ctx.moveTo(x - 35, 267);
    ctx.quadraticCurveTo(x + 21, 135, x + 87, 257);
    ctx.stroke();
    ctx.strokeStyle = "#7e874888";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(x + 2, 196);
    ctx.quadraticCurveTo(x + 31, 153, x + 56, 181);
    ctx.stroke();
    ctx.strokeStyle = "#365437";
    ctx.lineWidth = 2;
    for (let root = 0; root < 3; root++) {
      const rootX = x + 25 + root * 24;
      ctx.beginPath();
      ctx.moveTo(rootX, 42);
      ctx.quadraticCurveTo(
        rootX - 8,
        91,
        rootX + (root % 2 ? 5 : -3),
        129 + root * 9,
      );
      ctx.stroke();
    }
  }
}

function drawFern(ctx: Ctx, x: number, y: number, scale: number) {
  ctx.strokeStyle = "#4f7c5b";
  ctx.lineWidth = 1.4;
  for (let frond = -3; frond <= 3; frond++) {
    const tipX = x + frond * 7 * scale;
    const tipY = y - (25 - Math.abs(frond) * 3) * scale;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.quadraticCurveTo(x + frond * 3 * scale, y - 17 * scale, tipX, tipY);
    ctx.stroke();
    for (let leaf = 1; leaf <= 3; leaf++) {
      const t = leaf / 4;
      const lx = x + (tipX - x) * t;
      const ly = y + (tipY - y) * t;
      ctx.beginPath();
      ctx.moveTo(lx - 3 * scale, ly - 2 * scale);
      ctx.lineTo(lx, ly);
      ctx.lineTo(lx + 3 * scale, ly - 3 * scale);
      ctx.stroke();
    }
  }
}

function drawFernGully(ctx: Ctx, camera: number, width: number) {
  const offset = camera * 0.24;
  const [first, last] = visibleRange(offset, 92, width);
  for (let index = first; index <= last; index++)
    drawFern(ctx, index * 92 - offset, 264, 0.8 + mod(index, 2) * 0.22);
  ctx.fillStyle = "#1c4a43";
  ctx.fillRect(0, 261, width, 3);
  ctx.fillRect(0, 267, width, 3);
  ctx.strokeStyle = "#78a98d55";
  ctx.lineWidth = 1;
  for (let x = -mod(offset, 67); x < width; x += 67) {
    ctx.beginPath();
    ctx.moveTo(x + 8, 264);
    ctx.lineTo(x + 31, 264);
    ctx.stroke();
  }
}

function drawThornTerrace(ctx: Ctx, camera: number, width: number) {
  const offset = camera * 0.2;
  const [first, last] = visibleRange(offset, 154, width);
  for (let index = first; index <= last; index++) {
    const x = index * 154 - offset;
    const y = 202 + mod(index, 3) * 13;
    polygon(
      ctx,
      [x, y + 18, x + 35, y + 18, x + 35, y, x + 104, y, x + 104, 270, x, 270],
      "#3b4234",
    );
    ctx.fillStyle = "#a58b4f77";
    ctx.fillRect(x + 39, y + 3, 47, 2);
    ctx.strokeStyle = "#59613b";
    ctx.lineWidth = 1.5;
    for (let thorn = 0; thorn < 4; thorn++) {
      const tx = x + 17 + thorn * 24;
      ctx.beginPath();
      ctx.moveTo(tx, y + 17);
      ctx.lineTo(tx + 3, y + 5);
      ctx.lineTo(tx + 7, y + 12);
      ctx.moveTo(tx + 3, y + 8);
      ctx.lineTo(tx - 2, y + 5);
      ctx.stroke();
    }
  }
}

function drawSunkenShrine(ctx: Ctx, camera: number, width: number) {
  const offset = camera * 0.18;
  const [first, last] = visibleRange(offset, 128, width);
  for (let index = first; index <= last; index++) {
    const x = index * 128 - offset;
    const top = 116 + mod(index, 2) * 19;
    ctx.fillStyle = "#31473f";
    ctx.fillRect(x, top, 24, 148);
    ctx.fillRect(x - 5, top, 34, 7);
    ctx.fillRect(x - 4, 255, 32, 9);
    ctx.fillStyle = "#57705a";
    ctx.fillRect(x + 5, top + 16, 2, 92);
    ctx.fillRect(x + 15, top + 27, 2, 69);
    ctx.fillStyle = "#203a32";
    ctx.fillRect(x + 4, top + 42, 16, 3);
    ctx.fillRect(x + 4, top + 70, 16, 3);
  }
  const lintelX = width * 0.53 - camera * 0.12;
  ctx.fillStyle = "#354b40";
  ctx.fillRect(lintelX - 60, 104, 52, 12);
  ctx.fillRect(lintelX + 5, 110, 61, 12);
  ctx.fillStyle = "#173c34";
  ctx.fillRect(0, 261, width, 9);
  ctx.strokeStyle = "#79a87655";
  for (let x = -mod(offset, 53); x < width; x += 53) {
    ctx.beginPath();
    ctx.moveTo(x + 7, 262);
    ctx.lineTo(x + 7, 268);
    ctx.moveTo(x + 13, 264);
    ctx.lineTo(x + 24, 264);
    ctx.stroke();
  }
}

function drawIdolCourt(ctx: Ctx, camera: number, width: number) {
  const x = width * 0.73 - camera * 0.04;
  polygon(
    ctx,
    [
      x - 45,
      246,
      x - 42,
      100,
      x - 31,
      73,
      x - 22,
      49,
      x + 26,
      49,
      x + 36,
      76,
      x + 46,
      104,
      x + 43,
      246,
    ],
    "#172c22",
  );
  ctx.fillStyle = "#0f2418";
  ctx.fillRect(x - 28, 104, 19, 9);
  ctx.fillRect(x + 11, 104, 19, 9);
  ctx.fillStyle = "#22392a";
  ctx.fillRect(x - 4, 116, 9, 45);
  ctx.fillRect(x - 24, 187, 50, 8);
  ctx.strokeStyle = "#38523a";
  ctx.lineWidth = 3;
  for (let vine = -2; vine <= 2; vine++) {
    const vx = x + vine * 22;
    ctx.beginPath();
    ctx.moveTo(vx, 0);
    ctx.quadraticCurveTo(vx + vine * 4, 63, vx - 5, 142 + mod(vine, 3) * 23);
    ctx.stroke();
  }
}

function drawWetStoneHorizon(
  ctx: Ctx,
  camera: number,
  width: number,
  height: number,
) {
  ctx.fillStyle = "#172a25";
  ctx.fillRect(0, 264, width, Math.max(0, height - 264));
  ctx.fillStyle = "#31483b";
  ctx.fillRect(0, 268, width, 2);
  ctx.fillStyle = "#20372e";
  ctx.fillRect(0, 270, width, Math.max(0, height - 270));
  const offset = camera * 0.26;
  ctx.fillStyle = "#13251f";
  for (let x = -mod(offset, 71); x < width; x += 71) {
    ctx.fillRect(x, 270, 2, Math.max(0, height - 270));
    if (height > 281) ctx.fillRect(x + 2, 281, 69, 2);
  }
}

function drawCanopy(
  ctx: Ctx,
  camera: number,
  width: number,
  height: number,
  route: JungleLevel,
) {
  ctx.fillStyle = "#0f2418";
  ctx.fillRect(0, 0, width, Math.min(64, height * 0.25));
  drawCanopyMasses(ctx, camera, width, height, route);
  drawLightShafts(ctx, camera, width, route);
  if (route === "the-strangler") drawIdolCourt(ctx, camera, width);
  else {
    drawButtresses(ctx, camera, width);
    if (route === "fern-gully") drawFernGully(ctx, camera, width);
    else if (route === "thorn-terrace") drawThornTerrace(ctx, camera, width);
    else if (route === "sunken-shrine") drawSunkenShrine(ctx, camera, width);
    else drawRootfall(ctx, camera, width);
  }
  drawWetStoneHorizon(ctx, camera, width, height);
}

export function drawJadeCanopy(
  ctx: Ctx,
  camera: number,
  width: number,
  height: number,
  levelId: string,
): void {
  ctx.save();
  drawCanopy(ctx, camera, width, height, levelName(levelId));
  ctx.restore();
}

export function drawStranglerArena(
  ctx: Ctx,
  camera: number,
  width: number,
  height: number,
): void {
  ctx.save();
  drawCanopy(ctx, camera, width, height, "the-strangler");
  ctx.restore();
}

export function drawJungleDeck(
  ctx: Ctx,
  platform: Platform,
  levelId: string,
): void {
  const palette = LOOKS[levelName(levelId)];
  const { x, y, w, h } = platform;
  ctx.save();
  ctx.fillStyle = palette.stone;
  ctx.fillRect(x, y + 3, w, Math.max(0, h - 3));
  ctx.fillStyle = "#223129";
  ctx.fillRect(x, y + h - Math.min(5, h), w, Math.min(5, h));
  ctx.fillStyle = palette.top;
  ctx.fillRect(x, y, w, 3);

  ctx.fillStyle = palette.moss;
  ctx.beginPath();
  ctx.moveTo(x, y);
  const tufts = Math.max(1, Math.ceil(w / 13));
  for (let index = 0; index <= tufts; index++) {
    const tx = x + (index * w) / tufts;
    ctx.lineTo(tx, y - 1 - (index % 2));
    ctx.lineTo(Math.min(x + w, tx + w / tufts / 2), y - 2 + (index % 2));
  }
  ctx.lineTo(x + w, y + 1);
  ctx.lineTo(x, y + 1);
  ctx.closePath();
  ctx.fill();

  ctx.fillStyle = "#2b3a31";
  for (const portion of [0.36, 0.7]) {
    const seamY =
      y + Math.min(Math.max(0, h - 1), Math.max(3, Math.round(h * portion)));
    ctx.fillRect(x + 3, seamY, Math.max(0, w - 6), 1);
  }
  const chips = Math.max(2, Math.min(4, Math.floor(w / 36)));
  for (let index = 0; index < chips; index++) {
    const chipX = x + ((index + 1) * w) / (chips + 1);
    polygon(
      ctx,
      [chipX - 3, y + h, chipX + 4, y + h, chipX + 1, y + h - 3 - (index % 2)],
      "#18271f",
    );
  }

  // Wet sheen under the moss lip and a few embedded stones keep the slab from
  // reading as a flat strip at phone scale.
  ctx.fillStyle = "#3a5142";
  ctx.fillRect(x + 2, y + 3, Math.max(0, w - 4), 2);
  ctx.fillStyle = "#4d6a55";
  for (let index = 0; index < 3; index++) {
    const pebbleX = x + 10 + ((index * 37) % Math.max(1, w - 20));
    const pebbleY = y + 9 + ((index * 11) % Math.max(1, h - 14));
    ctx.beginPath();
    ctx.ellipse(pebbleX, pebbleY, 3, 1.6, 0, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.fillStyle = "#141f19";
  ctx.fillRect(x, y + 5, w, 1);

  if (platform.rebound !== undefined) {
    ctx.strokeStyle = "#314f2c";
    ctx.lineWidth = 2.5;
    for (const side of [-1, 1]) {
      ctx.beginPath();
      ctx.ellipse(
        x + w / 2 + side * 5,
        y - 3,
        5,
        2.8,
        side * 0.2,
        0,
        Math.PI * 2,
      );
      ctx.stroke();
    }
    ctx.strokeStyle = "#b5c77c";
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.moveTo(x + w / 2 - 12, y - 4);
    ctx.quadraticCurveTo(x + w / 2, y - 9, x + w / 2 + 12, y - 4);
    ctx.stroke();
  }
  if (platform.drift !== undefined) {
    const direction = Math.sign(platform.drift) || 1;
    const count = Math.max(2, Math.min(5, Math.floor(w / 24)));
    ctx.strokeStyle = palette.moss;
    ctx.lineWidth = 1.5;
    for (let index = 0; index < count; index++) {
      const cx = x + ((index + 1) * w) / (count + 1);
      ctx.beginPath();
      ctx.moveTo(cx - direction * 3, y + 5);
      ctx.lineTo(cx, y + 8);
      ctx.lineTo(cx - direction * 3, y + 11);
      ctx.stroke();
    }
  }
  ctx.restore();
}

export function drawJungleFloat(
  ctx: Ctx,
  platform: Platform,
  levelId: string,
): void {
  const { x, y, w } = platform;
  ctx.save();
  ctx.lineCap = "round";
  for (const portion of [0.22, 0.78]) {
    const sx = x + w * portion;
    ctx.strokeStyle = "#263e29";
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(sx, y - 30);
    ctx.lineTo(sx, y);
    ctx.stroke();
    ctx.strokeStyle = "#77915a";
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(sx - 1, y - 30);
    ctx.lineTo(sx + 1, y);
    ctx.stroke();
    ctx.fillStyle = "#547542";
    ctx.beginPath();
    ctx.ellipse(sx + 3, y - 13, 3, 1.5, 0.5, 0, Math.PI * 2);
    ctx.fill();
  }
  drawJungleDeck(ctx, platform, levelId);
  ctx.restore();
}

export function drawJunglePit(
  ctx: Ctx,
  x: number,
  w: number,
  levelId: string,
): void {
  const palette = LOOKS[levelName(levelId)];
  ctx.save();
  ctx.fillStyle = "#0b1a17";
  ctx.fillRect(x, 248, w, 72);
  ctx.fillStyle = palette.depth;
  ctx.globalAlpha = 0.55;
  ctx.fillRect(x, 250, w, 5);
  ctx.globalAlpha = 1;
  ctx.strokeStyle = "#668b7044";
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(x + w * 0.28, 251);
  ctx.lineTo(x + w * 0.62, 251);
  ctx.stroke();
  ctx.strokeStyle = "#4c6c5555";
  for (const [portion, y, radius] of [
    [0.3, 264, 1.6],
    [0.72, 275, 1.2],
  ] as const) {
    ctx.beginPath();
    ctx.arc(x + w * portion, y, radius, 0, Math.PI * 2);
    ctx.stroke();
  }
  ctx.fillStyle = "#0b1a17";
  ctx.fillRect(x, 282, w, 38);
  ctx.restore();
}

export function drawMud(ctx: Ctx, zone: Rect, levelId: string): void {
  ctx.save();
  ctx.fillStyle = "#55432d";
  ctx.fillRect(zone.x, zone.y, zone.w, zone.h);
  ctx.fillStyle = "#352b21";
  ctx.fillRect(zone.x, zone.y + zone.h * 0.48, zone.w, zone.h * 0.52);
  ctx.fillStyle = "#b39a6888";
  ctx.fillRect(zone.x, zone.y, zone.w, 1);
  const ripples = Math.max(3, Math.min(5, Math.floor(zone.w / 28)));
  ctx.strokeStyle = "#967c5266";
  ctx.lineWidth = 1;
  for (let index = 0; index < ripples; index++) {
    const rx = zone.x + ((index + 1) * zone.w) / (ripples + 1);
    const ry = zone.y + Math.min(zone.h - 2, 4 + (index % 2) * 5);
    ctx.beginPath();
    ctx.ellipse(rx, ry, 4 + (index % 2), 1.2, 0, 0, Math.PI * 2);
    ctx.stroke();
  }
  ctx.fillStyle = LOOKS[levelName(levelId)].moss;
  for (let index = 0; index < 3; index++) {
    const lx = zone.x + mod(index * 29 + 11, Math.max(1, zone.w));
    const ly = zone.y + Math.min(zone.h - 1, 3 + index * 3);
    ctx.beginPath();
    ctx.ellipse(lx, ly, 2, 0.8, index * 0.6, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();
}

export function drawVineColumn(
  ctx: Ctx,
  zone: Rect,
  time: number,
  reducedMotion: boolean,
): void {
  const sway = reducedMotion ? 0 : Math.sin(time * 1.45) * 1.5;
  const bottom = zone.y + zone.h;
  ctx.save();
  ctx.lineCap = "round";
  ctx.strokeStyle = "#9db67a";
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(zone.x + zone.w / 2, zone.y);
  ctx.lineTo(zone.x + zone.w / 2 + sway, bottom);
  ctx.stroke();
  for (const side of [-1, 1]) {
    const x = zone.x + zone.w / 2 + side * Math.min(5, zone.w * 0.18);
    ctx.strokeStyle = side < 0 ? "#355b35" : "#4e7744";
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.moveTo(x, zone.y);
    for (let y = zone.y + 9; y <= bottom; y += 9) {
      const braid = Math.sin((y - zone.y) * 0.34) * side * 2;
      ctx.lineTo(x + braid + sway * ((y - zone.y) / Math.max(1, zone.h)), y);
    }
    ctx.lineTo(x + sway, bottom);
    ctx.stroke();
  }
  let node = 0;
  for (let y = zone.y + 9; y < bottom; y += 18) {
    const side = node % 2 === 0 ? -1 : 1;
    const progress = (y - zone.y) / Math.max(1, zone.h);
    const x = zone.x + zone.w / 2 + side * 5 + sway * progress;
    ctx.fillStyle = node % 2 === 0 ? "#668a4d" : "#7b9c58";
    ctx.beginPath();
    ctx.ellipse(x + side * 3, y, 4, 2, side * 0.55, 0, Math.PI * 2);
    ctx.fill();
    node++;
  }
  ctx.restore();
}

export function drawStranglerWave(
  ctx: Ctx,
  wave: { x: number; y: number; w: number; h: number; direction: number },
): void {
  ctx.save();
  ctx.translate(wave.x + wave.w / 2, wave.y + wave.h / 2);
  ctx.scale((Math.sign(wave.direction) || 1) * (wave.w / 60), wave.h / 8);
  ctx.lineCap = "round";
  ctx.strokeStyle = "#27482d";
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.moveTo(-29, 2);
  ctx.quadraticCurveTo(-8, -3, 12, 1);
  ctx.quadraticCurveTo(22, 3, 28, -1);
  ctx.stroke();
  ctx.strokeStyle = "#64894e";
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(-28, 1);
  ctx.quadraticCurveTo(-7, 3, 12, -1);
  ctx.quadraticCurveTo(22, -2, 28, -1);
  ctx.stroke();
  ctx.strokeStyle = "#c0d28b";
  ctx.lineWidth = 1.4;
  ctx.beginPath();
  ctx.moveTo(19, -1);
  ctx.lineTo(29, -2);
  ctx.stroke();
  ctx.fillStyle = "#769853";
  for (const [x, y, rotation] of [
    [-19, -1, -0.5],
    [-9, 2, 0.45],
  ] as const) {
    ctx.beginPath();
    ctx.ellipse(x, y, 4, 1.8, rotation, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();
}
