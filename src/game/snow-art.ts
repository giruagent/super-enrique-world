// Original Frostfall Range art: a quiet night above the clouds, angular distant
// ridges, dark rock landings and material-specific snow, ice and wind cues.
import {
  gustBlowing,
  type Gust,
  type Ice,
  type Platform,
  type Powder,
} from "./model.ts";

type Ctx = CanvasRenderingContext2D;
type Rect = { x: number; y: number; w: number; h: number };
type SnowLevel =
  | "powder-pass"
  | "icicle-hollow"
  | "whiteout-basin"
  | "glacier-vault"
  | "the-rimewarden";

type Look = { rock: string; face: string; depth: string; ice: string };

const LOOKS: Record<SnowLevel, Look> = {
  "powder-pass": {
    rock: "#28323c",
    face: "#1b2630",
    depth: "#102536",
    ice: "#6f9eb5",
  },
  "icicle-hollow": {
    rock: "#29343f",
    face: "#1a2834",
    depth: "#102b3d",
    ice: "#75a8bf",
  },
  "whiteout-basin": {
    rock: "#2b3540",
    face: "#1d2934",
    depth: "#142b3b",
    ice: "#80aabd",
  },
  "glacier-vault": {
    rock: "#283540",
    face: "#182a36",
    depth: "#0e2c40",
    ice: "#71a9c4",
  },
  "the-rimewarden": {
    rock: "#2a3540",
    face: "#1b2935",
    depth: "#112a3d",
    ice: "#7db1c8",
  },
};

type RidgeLook = {
  tints: readonly [string, string, string];
  silhouette: "soft" | "spires" | "flat" | "vault" | "boss";
};

const RIDGE_LOOKS: Record<SnowLevel, RidgeLook> = {
  "powder-pass": {
    tints: ["#1b3d4a", "#173341", "#122937"],
    silhouette: "soft",
  },
  "icicle-hollow": {
    tints: ["#1a3b50", "#102b40", "#091c2d"],
    silhouette: "spires",
  },
  "whiteout-basin": {
    tints: ["#294652", "#203946", "#182e3b"],
    silhouette: "flat",
  },
  "glacier-vault": {
    tints: ["#174158", "#102f45", "#081e30"],
    silhouette: "vault",
  },
  "the-rimewarden": {
    tints: ["#0c232f", "#091c28", "#071621"],
    silhouette: "boss",
  },
};

const mod = (value: number, divisor: number) =>
  ((value % divisor) + divisor) % divisor;

function levelName(levelId: string): SnowLevel {
  switch (levelId) {
    case "icicle-hollow":
    case "whiteout-basin":
    case "glacier-vault":
    case "the-rimewarden":
      return levelId;
    default:
      return "powder-pass";
  }
}

function seedFor(value: string) {
  let seed = 17;
  for (let index = 0; index < value.length; index++)
    seed = (seed * 31 + value.charCodeAt(index)) % 997;
  return seed;
}

function visibleRange(offset: number, spacing: number, width: number) {
  return [
    Math.floor(offset / spacing) - 1,
    Math.ceil((offset + width) / spacing) + 1,
  ] as const;
}

function polygon(ctx: Ctx, points: readonly number[], fill: Ctx["fillStyle"]) {
  ctx.beginPath();
  ctx.moveTo(points[0]!, points[1]!);
  for (let index = 2; index < points.length; index += 2)
    ctx.lineTo(points[index]!, points[index + 1]!);
  ctx.closePath();
  ctx.fillStyle = fill;
  ctx.fill();
}

function drawSky(ctx: Ctx, width: number, height: number) {
  const sky = ctx.createLinearGradient(0, 0, 0, Math.max(1, height));
  sky.addColorStop(0, "#050b18");
  sky.addColorStop(0.55, "#0b303b");
  sky.addColorStop(0.82, "#365f70");
  sky.addColorStop(1, "#87aabb");
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, width, height);
}

function drawAurora(
  ctx: Ctx,
  camera: number,
  width: number,
  route: SnowLevel,
  time: number,
) {
  const seed = seedFor(route);
  const drift = camera * 0.05 + time * 7;
  ctx.save();
  ctx.lineCap = "round";
  for (let ribbon = 0; ribbon < 3; ribbon++) {
    const y = 30 + ribbon * 13 + mod(seed + ribbon * 3, 8);
    const offset = mod(drift + ribbon * 41, 90) - 45;
    ctx.globalAlpha = 0.16 - ribbon * 0.025;
    ctx.strokeStyle = ["#80aaa5", "#739eae", "#9a9fb9"][ribbon]!;
    ctx.lineWidth = 9 - ribbon * 2;
    ctx.beginPath();
    ctx.moveTo(-100 + offset, y + 8);
    ctx.bezierCurveTo(
      width * 0.2 + offset,
      y - 16,
      width * 0.56 + offset,
      y + 17,
      width + 110 + offset,
      y - 5,
    );
    ctx.stroke();
  }
  ctx.restore();
}

function drawFarSilhouettes(
  ctx: Ctx,
  camera: number,
  width: number,
  route: SnowLevel,
) {
  if (route !== "powder-pass") return;
  const seed = seedFor(route);
  const offset = camera * 0.08;
  for (let index = 0; index < 7; index++) {
    const x = mod(index * 82 + seed - offset, width + 44) - 22;
    const base = 144 + mod(index, 2) * 2;
    const height = 25 + mod(index + seed, 3) * 3;
    polygon(
      ctx,
      [
        x,
        base - height,
        x - 8,
        base - 15,
        x - 4,
        base - 16,
        x - 12,
        base,
        x + 12,
        base,
        x + 4,
        base - 16,
        x + 8,
        base - 15,
      ],
      "#0b222c",
    );
    ctx.fillStyle = "#0b222c";
    ctx.fillRect(x - 1, base - 5, 2, 5);
  }
}

function drawRidges(ctx: Ctx, camera: number, width: number, route: SnowLevel) {
  const seed = seedFor(route);
  const { tints, silhouette } = RIDGE_LOOKS[route];
  const parallax = [0.08, 0.16, 0.26];

  if (silhouette === "soft") {
    for (let layer = 0; layer < 3; layer++) {
      const spacing = 190 + layer * 28;
      const offset = camera * parallax[layer]!;
      const [first, last] = visibleRange(offset, spacing, width);
      const base = 124 + layer * 10;
      ctx.fillStyle = tints[layer]!;
      for (let index = first; index <= last; index++) {
        const x = index * spacing - offset;
        const peakX = x + spacing * (0.45 + mod(index + seed, 3) * 0.05);
        const peakY = 26 + layer * 24 + mod(index * 3 + seed, 5) * 4;
        ctx.beginPath();
        ctx.moveTo(x - 24, base);
        ctx.quadraticCurveTo(peakX, peakY, x + spacing + 24, base);
        ctx.closePath();
        ctx.fill();
      }
    }
    return;
  }

  if (silhouette === "spires") {
    polygon(
      ctx,
      [
        0,
        145,
        0,
        128,
        width * 0.16,
        120,
        width * 0.32,
        130,
        width * 0.52,
        118,
        width * 0.72,
        129,
        width,
        121,
        width,
        149,
      ],
      tints[2],
    );
    const drift = mod(camera * 0.08, 18) - 9;
    for (let spire = 0; spire < 5; spire++) {
      const x = ((spire + 0.5) * width) / 5 + drift;
      const halfWidth = 9 + mod(spire + seed, 3) * 2;
      const tip = 42 + mod(spire * 3 + seed, 5) * 9;
      polygon(
        ctx,
        [
          x - halfWidth,
          144,
          x - halfWidth * 0.65,
          106,
          x - 3,
          82,
          x,
          tip,
          x + 3,
          85,
          x + halfWidth * 0.6,
          111,
          x + halfWidth,
          144,
        ],
        tints[spire % 2]!,
      );
      polygon(
        ctx,
        [
          x,
          tip,
          x + 3,
          85,
          x + halfWidth * 0.6,
          111,
          x + halfWidth,
          144,
          x + 2,
          144,
        ],
        tints[2],
      );
    }
    ctx.fillStyle = "#081521";
    ctx.beginPath();
    ctx.ellipse(width / 2, 149, width * 0.58, 14, 0, Math.PI, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = "#2a4a63";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.ellipse(width / 2, 149, width * 0.58, 14, 0, Math.PI, Math.PI * 2);
    ctx.stroke();
    return;
  }

  if (silhouette === "flat") {
    ctx.fillStyle = tints[0];
    ctx.beginPath();
    ctx.moveTo(0, 127);
    ctx.quadraticCurveTo(width * 0.25, 124, width * 0.5, 127);
    ctx.quadraticCurveTo(width * 0.75, 130, width, 126);
    ctx.lineTo(width, 149);
    ctx.lineTo(0, 149);
    ctx.closePath();
    ctx.fill();
    return;
  }

  if (silhouette === "vault") {
    const shift = mod(camera * 0.04, 16) - 8;
    ctx.fillStyle = tints[2];
    ctx.fillRect(0, 0, width, 8);
    ctx.lineCap = "butt";
    for (let arch = 0; arch < 2; arch++) {
      const centerX = width * (0.25 + arch * 0.5) + shift;
      const radius = width * 0.28;
      ctx.strokeStyle = tints[0];
      ctx.lineWidth = 16;
      ctx.beginPath();
      ctx.moveTo(centerX - radius, 142);
      ctx.bezierCurveTo(
        centerX - radius,
        80,
        centerX - radius * 0.55,
        30,
        centerX,
        30,
      );
      ctx.bezierCurveTo(
        centerX + radius * 0.55,
        30,
        centerX + radius,
        80,
        centerX + radius,
        142,
      );
      ctx.stroke();
    }
    for (let icicle = 0; icicle < 9; icicle++) {
      const x = ((icicle + 0.5) * width) / 9 + shift;
      const length = 18 + mod(icicle + seed, 4) * 6;
      polygon(ctx, [x - 4, 6, x + 4, 6, x, length], tints[icicle % 2]!);
    }
    return;
  }

  for (let layer = 0; layer < 3; layer++) {
    const spacing = 170 + layer * 30;
    const offset = camera * parallax[layer]!;
    const [first, last] = visibleRange(offset, spacing, width);
    const base = 132 + layer * 6;
    for (let index = first; index <= last; index++) {
      const x = index * spacing - offset;
      polygon(
        ctx,
        [
          x - 20,
          base,
          x + spacing * 0.25,
          base - 26,
          x + spacing * 0.52,
          72 + layer * 20,
          x + spacing * 0.75,
          base - 20,
          x + spacing + 20,
          base,
        ],
        tints[layer]!,
      );
    }
  }
}

function drawSnowfall(
  ctx: Ctx,
  width: number,
  height: number,
  route: SnowLevel,
  time: number,
) {
  const seed = seedFor(route);
  const whiteout = route === "whiteout-basin";
  const baseCount = Math.max(12, Math.ceil(width / 12));
  const count = whiteout ? Math.ceil(baseCount * 1.4) : baseCount;
  const usableHeight = Math.max(1, height - 45);
  ctx.save();
  ctx.strokeStyle = "#c0d5dc70";
  ctx.lineWidth = 0.8;
  ctx.lineCap = "round";
  ctx.beginPath();
  for (let index = 0; index < count; index++) {
    const x = mod(index * 83 + seed * 7 + time * 40, width + 32) - 16;
    const y = mod(index * 47 + seed * 11 + time * 19, usableHeight);
    const dx = (whiteout ? 5 : 2) + (index % 3);
    const dy = (whiteout ? 5 : 2) + ((index + 1) % 3);
    ctx.moveTo(x, y);
    ctx.lineTo(x + dx, y + dy);
  }
  ctx.stroke();
  ctx.restore();
}

function drawBell(ctx: Ctx, camera: number, width: number, height: number) {
  const x = width * 0.64 - camera * 0.03;
  const halfWidth = Math.min(84, width * 0.19);
  ctx.save();
  ctx.fillStyle = "#79b2c52b";
  ctx.strokeStyle = "#80b6c766";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(x - halfWidth, 132);
  ctx.quadraticCurveTo(x - halfWidth * 0.66, 116, x - halfWidth * 0.55, 62);
  ctx.quadraticCurveTo(x - halfWidth * 0.42, 20, x, 17);
  ctx.quadraticCurveTo(x + halfWidth * 0.42, 20, x + halfWidth * 0.55, 62);
  ctx.quadraticCurveTo(x + halfWidth * 0.66, 116, x + halfWidth, 132);
  ctx.lineTo(x + halfWidth + 5, 140);
  ctx.quadraticCurveTo(x, 148, x - halfWidth - 5, 140);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();
  ctx.strokeStyle = "#d8f4ffcc";
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(x - halfWidth, 132);
  ctx.quadraticCurveTo(x - halfWidth * 0.66, 116, x - halfWidth * 0.55, 62);
  ctx.quadraticCurveTo(x - halfWidth * 0.42, 20, x, 17);
  ctx.stroke();
  ctx.strokeStyle = "#527e9166";
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(x, 26);
  ctx.lineTo(x, 120);
  ctx.moveTo(x - halfWidth * 0.35, 47);
  ctx.quadraticCurveTo(x - halfWidth * 0.18, 92, x - halfWidth * 0.43, 130);
  ctx.moveTo(x + halfWidth * 0.35, 47);
  ctx.quadraticCurveTo(x + halfWidth * 0.18, 92, x + halfWidth * 0.43, 130);
  ctx.stroke();
  ctx.fillStyle = "#365c70";
  ctx.fillRect(x - 1, 93, 2, 29);
  ctx.beginPath();
  ctx.ellipse(x, 126, 7, 5, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = "#183b50";
  ctx.fillRect(0, 150, width, Math.max(0, height - 150));
  ctx.strokeStyle = "#315a7044";
  for (let facet = -2; facet < 7; facet++) {
    ctx.beginPath();
    ctx.moveTo(facet * 93 - mod(camera * 0.04, 93), height);
    ctx.lineTo(facet * 93 + 71 - mod(camera * 0.04, 93), 150);
    ctx.stroke();
  }
  ctx.restore();
}

export function drawFrostfallRange(
  ctx: Ctx,
  camera: number,
  width: number,
  height: number,
  routeId: string,
  time: number,
): void {
  const route = levelName(routeId);
  ctx.save();
  drawSky(ctx, width, height);
  drawAurora(ctx, camera, width, route, time);
  drawRidges(ctx, camera, width, route);
  drawFarSilhouettes(ctx, camera, width, route);
  drawSnowfall(ctx, width, height, route, time);
  ctx.restore();
}

export function drawRimewardenArena(
  ctx: Ctx,
  camera: number,
  width: number,
  height: number,
  time: number,
): void {
  ctx.save();
  drawSky(ctx, width, height);
  drawRidges(ctx, camera, width, "the-rimewarden");
  drawFarSilhouettes(ctx, camera, width, "the-rimewarden");
  drawBell(ctx, camera, width, height);
  drawSnowfall(ctx, width, height, "the-rimewarden", time);
  ctx.restore();
}

function drawDeck(
  ctx: Ctx,
  platform: Platform,
  routeId: string,
  floating: boolean,
) {
  const palette = LOOKS[levelName(routeId)];
  const { x, y, w, h } = platform;
  ctx.save();
  if (floating) {
    polygon(
      ctx,
      [x, y + 2, x + w, y + 2, x + w - 3, y + h, x + 3, y + h],
      palette.ice,
    );
    ctx.fillStyle = "#314b5c";
    ctx.fillRect(x + 3, y + Math.max(3, h - 3), Math.max(0, w - 6), 2);
    for (const portion of [0.28, 0.72]) {
      const ix = x + w * portion;
      polygon(
        ctx,
        [ix - 2, y + h, ix + 2, y + h, ix + 0.5, y + h + 4],
        "#8db8c9",
      );
    }
    ctx.fillStyle = "#83a9bc55";
    ctx.fillRect(x, y + 2, w, 2);
    ctx.fillStyle = "#f2fbff";
    ctx.fillRect(x - 1, y, w + 2, 2);
  } else {
    ctx.fillStyle = palette.rock;
    ctx.fillRect(x, y + 4, w, Math.max(0, h - 4));
    polygon(
      ctx,
      [
        x + w - Math.min(8, w * 0.15),
        y + 4,
        x + w,
        y + 4,
        x + w,
        y + h,
        x + w - Math.min(5, w * 0.1),
        y + h,
      ],
      palette.face,
    );
    ctx.fillStyle = "#17232d";
    ctx.fillRect(x, y + h - Math.min(4, h), w, Math.min(4, h));
    ctx.fillStyle = "#6f9bb255";
    ctx.fillRect(x, y + 4, w, 3);
    ctx.fillStyle = "#f2fbff";
    ctx.fillRect(x - 1, y, w + 2, 4);
    ctx.fillStyle = "#ffffff";
    ctx.fillRect(x, y, w, 1);
    ctx.strokeStyle = "#a9c7d3";
    ctx.lineWidth = 0.8;
    for (const portion of [0.2, 0.5, 0.8]) {
      const ridgeX = x + w * portion;
      ctx.beginPath();
      ctx.moveTo(ridgeX - Math.min(6, w * 0.08), y + 2.5);
      ctx.quadraticCurveTo(
        ridgeX,
        y + 0.8,
        ridgeX + Math.min(6, w * 0.08),
        y + 2.2,
      );
      ctx.stroke();
    }
    ctx.fillStyle = "#3b4a56";
    for (let seam = x + 18; seam < x + w - 8; seam += 43)
      ctx.fillRect(seam, y + 12, 1, Math.max(0, h - 17));
  }
  ctx.restore();
}

export function drawSnowDeck(
  ctx: Ctx,
  platform: Platform,
  routeId: string,
): void {
  drawDeck(ctx, platform, routeId, platform.solid !== true);
}

export function drawSnowPit(
  ctx: Ctx,
  x: number,
  w: number,
  routeId: string,
): void {
  const seed = seedFor(levelName(routeId));
  ctx.save();
  ctx.beginPath();
  ctx.rect(x, 236, w, 66);
  ctx.clip();

  const depth = ctx.createLinearGradient(0, 236, 0, 302);
  depth.addColorStop(0, "#12283a");
  depth.addColorStop(1, "#060d15");
  ctx.fillStyle = depth;
  ctx.fillRect(x, 236, w, 66);

  ctx.globalAlpha = 0.08;
  ctx.fillStyle = "#1d3a52";
  ctx.fillRect(x + 4, 257, Math.max(0, w - 8), 2);
  ctx.fillRect(x + 4, 281, Math.max(0, w - 8), 2);
  ctx.globalAlpha = 1;

  const walls = ctx.createLinearGradient(0, 236, 0, 302);
  walls.addColorStop(0, "#2a4a63");
  walls.addColorStop(1, "#0b1826");
  const step = Math.min(6, w * 0.08);
  polygon(
    ctx,
    [
      x,
      236,
      x + step,
      236,
      x + step,
      248,
      x + step * 2,
      248,
      x + step * 2,
      261,
      x + step * 3,
      261,
      x + step * 3,
      275,
      x + step * 4,
      275,
      x + step * 4,
      302,
      x,
      302,
    ],
    walls,
  );
  polygon(
    ctx,
    [
      x + w,
      236,
      x + w - step,
      236,
      x + w - step,
      248,
      x + w - step * 2,
      248,
      x + w - step * 2,
      261,
      x + w - step * 3,
      261,
      x + w - step * 3,
      275,
      x + w - step * 4,
      275,
      x + w - step * 4,
      302,
      x + w,
      302,
    ],
    walls,
  );

  ctx.fillStyle = "#6f9eb5";
  ctx.fillRect(x, 239, Math.min(5, w), 1);
  ctx.fillRect(x + Math.max(0, w - 5), 239, Math.min(5, w), 1);
  ctx.fillStyle = "#f2fbff";
  const lipWidth = Math.min(5, w);
  ctx.beginPath();
  ctx.moveTo(x + 2, 236);
  ctx.lineTo(x + lipWidth, 236);
  ctx.lineTo(x + lipWidth, 239);
  ctx.lineTo(x + 2, 239);
  ctx.quadraticCurveTo(x, 239, x, 237.5);
  ctx.quadraticCurveTo(x, 236, x + 2, 236);
  ctx.fill();
  ctx.beginPath();
  ctx.moveTo(x + w - lipWidth, 236);
  ctx.lineTo(x + w - 2, 236);
  ctx.quadraticCurveTo(x + w, 236, x + w, 237.5);
  ctx.quadraticCurveTo(x + w, 239, x + w - 2, 239);
  ctx.lineTo(x + w - lipWidth, 239);
  ctx.closePath();
  ctx.fill();

  ctx.fillStyle = "#b7d8e866";
  for (let mote = 0; mote < 3; mote++) {
    const mx = x + w * (0.3 + mote * 0.2) + mod(seed + mote * 3, 5) - 2;
    ctx.fillRect(mx, 250 + mote * 15, 1, 3);
  }
  ctx.restore();
}

export function drawSnowFloat(ctx: Ctx, bounds: Rect, routeId: string): void {
  drawDeck(ctx, bounds, routeId, true);
}

export function drawIcePatch(ctx: Ctx, zone: Ice, time: number): void {
  // Ice zones are authored 8 px above the deck top; the glaze overpaints the
  // deck's snow cap with a cold blue slab so the slick surface reads at 1x.
  const deckY = Math.min(zone.y + zone.h, zone.y + 8);
  const top = deckY - 7;
  ctx.save();
  const haze = ctx.createLinearGradient(0, top - 8, 0, top);
  haze.addColorStop(0, "#bfe6ff00");
  haze.addColorStop(1, "#bfe6ff33");
  ctx.fillStyle = haze;
  ctx.fillRect(zone.x, top - 8, zone.w, 8);

  ctx.fillStyle = "#9ed2ea";
  ctx.fillRect(zone.x, top, zone.w, 7);
  ctx.fillStyle = "#f6fdff";
  ctx.fillRect(zone.x, top, zone.w, 1);
  ctx.fillStyle = "#d6f0ff";
  ctx.fillRect(zone.x, top + 2, zone.w, 1);
  ctx.fillStyle = "#5d8ba4";
  ctx.fillRect(zone.x, top + 6, zone.w, 1);

  const length = Math.min(34, zone.w * 0.3);
  const available = Math.max(1, zone.w - length);
  ctx.strokeStyle = "#ffffffaa";
  ctx.lineWidth = 2;
  ctx.beginPath();
  for (let streak = 0; streak < 3; streak++) {
    const sx = zone.x + mod(streak * available * 0.4 + time * 16, available);
    ctx.moveTo(sx, top + 1);
    ctx.lineTo(sx + length, top + 5);
  }
  ctx.stroke();

  ctx.strokeStyle = "#2f5d78";
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(zone.x + zone.w - 6, top - 1);
  ctx.lineTo(zone.x + zone.w - 3, top + 2);
  ctx.lineTo(zone.x + zone.w - 5, top + 4);
  ctx.lineTo(zone.x + zone.w - 1, top + 6);
  ctx.moveTo(zone.x + zone.w - 3, top + 2);
  ctx.lineTo(zone.x + zone.w - 10, top + 3);
  ctx.stroke();
  ctx.restore();
}

export function drawPowderZone(ctx: Ctx, zone: Powder): void {
  // Deep powder reads by silhouette: a taller matte drift with a clumped crest
  // and a cold shadow under it, never the deck's own bright cap.
  const deckY = Math.min(zone.y + zone.h, zone.y + 8);
  const bottom = deckY + 4;
  const crest = deckY - 10;
  const middle = zone.x + zone.w / 2;
  ctx.save();

  ctx.fillStyle = "#fdfcf5";
  ctx.beginPath();
  ctx.moveTo(zone.x, bottom);
  ctx.lineTo(zone.x, deckY - 4);
  ctx.quadraticCurveTo(zone.x + zone.w * 0.22, crest, middle, deckY - 5);
  ctx.quadraticCurveTo(
    zone.x + zone.w * 0.78,
    crest,
    zone.x + zone.w,
    deckY - 4,
  );
  ctx.lineTo(zone.x + zone.w, bottom);
  ctx.closePath();
  ctx.fill();

  ctx.globalAlpha = 0.6;
  ctx.strokeStyle = "#9fc4dc";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(zone.x + 1, deckY - 2.5);
  ctx.quadraticCurveTo(zone.x + zone.w * 0.22, crest + 3, middle, deckY - 3.5);
  ctx.quadraticCurveTo(
    zone.x + zone.w * 0.78,
    crest + 3,
    zone.x + zone.w - 1,
    deckY - 2.5,
  );
  ctx.stroke();
  ctx.globalAlpha = 1;

  ctx.fillStyle = "#ffffff";
  for (let clump = 0; clump < 5; clump++) {
    const x = zone.x + 10 + (clump * (zone.w - 20)) / 4;
    ctx.beginPath();
    ctx.ellipse(x, deckY - 6 - (clump % 2) * 2, 4, 2.4, -0.1, 0, Math.PI * 2);
    ctx.fill();
  }

  ctx.fillStyle = "#dceaf5";
  for (let dent = 0; dent < 3; dent++) {
    ctx.beginPath();
    ctx.ellipse(
      middle + (dent - 1) * 24,
      deckY + 1,
      3,
      1.4,
      -0.15,
      0,
      Math.PI * 2,
    );
    ctx.fill();
  }

  ctx.globalAlpha = 0.16;
  for (const end of [zone.x, zone.x + zone.w]) {
    const haze = ctx.createLinearGradient(end - 6, 0, end + 6, 0);
    haze.addColorStop(0, "#7fb6d400");
    haze.addColorStop(0.5, "#7fb6d4");
    haze.addColorStop(1, "#7fb6d400");
    ctx.fillStyle = haze;
    ctx.fillRect(end - 6, crest, 12, bottom - crest);
  }
  ctx.restore();
}

export function drawGustChannel(
  ctx: Ctx,
  zone: Gust,
  time: number,
  reducedMotion: boolean,
): void {
  const direction = zone.direction;
  const blowing = gustBlowing(zone, time);
  const mouthX = direction > 0 ? zone.x + 4 : zone.x + zone.w - 4;
  const top = zone.y + 14;
  const bottom = Math.max(top + 4, zone.y + zone.h - 10);
  const vaneY = top + 5;
  ctx.save();

  if (blowing && !reducedMotion) {
    const wall = ctx.createLinearGradient(
      direction > 0 ? zone.x : zone.x + zone.w,
      0,
      direction > 0 ? zone.x + 26 : zone.x + zone.w - 26,
      0,
    );
    wall.addColorStop(0, "#bfe6ff55");
    wall.addColorStop(1, "#bfe6ff00");
    ctx.fillStyle = wall;
    ctx.fillRect(
      direction > 0 ? zone.x : zone.x + zone.w - 26,
      zone.y,
      26,
      zone.h,
    );
    ctx.globalAlpha = 0.08;
    ctx.fillStyle = "#bfe6ff";
    ctx.fillRect(zone.x, zone.y, zone.w, zone.h);
    ctx.globalAlpha = 1;
  }

  ctx.fillStyle = "#8daaba";
  ctx.fillRect(mouthX - 1, top, 2, bottom - top);
  ctx.fillRect(mouthX - 4, bottom - 2, 8, 2);
  polygon(
    ctx,
    [
      mouthX,
      vaneY - 2.5,
      mouthX + direction * 9,
      vaneY - 2.5,
      mouthX + direction * 12,
      vaneY,
      mouthX + direction * 9,
      vaneY + 2.5,
      mouthX,
      vaneY + 2.5,
    ],
    blowing ? "#dff4ff" : "#9fc4dc",
  );
  ctx.strokeStyle = "#dff4ff";
  ctx.lineWidth = 1.2;
  ctx.beginPath();
  ctx.arc(mouthX, top, 2.5, 0, Math.PI * 2);
  ctx.stroke();
  if (reducedMotion) {
    ctx.restore();
    return;
  }

  ctx.beginPath();
  ctx.rect(zone.x, zone.y, zone.w, zone.h);
  ctx.clip();
  const count = blowing ? 13 : 2;
  const travel = blowing ? time * 40 * direction : 0;
  ctx.globalAlpha = blowing ? 0.85 : 0.22;
  ctx.strokeStyle = "#dff4ff";
  ctx.lineWidth = 2.6;
  ctx.lineCap = "round";
  ctx.beginPath();
  for (let index = 0; index < count; index++) {
    const x = zone.x + mod(index * 47 + travel, zone.w + 24) - 12;
    const y = zone.y + 10 + mod(index * 29, Math.max(1, zone.h - 30));
    const length = 12 + (index % 4) * 3;
    ctx.moveTo(x, y);
    ctx.lineTo(
      x + direction * length * Math.cos(Math.PI / 6),
      y + length * Math.sin(Math.PI / 6),
    );
  }
  ctx.stroke();

  if (blowing) {
    const startX = direction > 0 ? zone.x + 10 : zone.x + zone.w - 10;
    ctx.beginPath();
    for (let line = 0; line < 2; line++) {
      const y = zone.y + zone.h * (0.34 + line * 0.32);
      const bend = line === 0 ? -9 : 9;
      ctx.moveTo(startX, y);
      ctx.bezierCurveTo(
        startX + direction * zone.w * 0.25,
        y + bend,
        startX + direction * zone.w * 0.55,
        y - bend,
        startX + direction * (zone.w - 20),
        y,
      );
    }
    ctx.stroke();
  }
  ctx.restore();
}

export function drawRimeSheet(
  ctx: Ctx,
  wave: { x: number; y: number; w: number; h: number; direction: number },
): void {
  ctx.save();
  ctx.translate(wave.x + wave.w / 2, wave.y + wave.h / 2);
  ctx.scale((Math.sign(wave.direction) || 1) * (wave.w / 60), wave.h / 8);
  ctx.fillStyle = "#9cb8c3";
  ctx.beginPath();
  ctx.moveTo(-30, 3);
  ctx.lineTo(-30, 0);
  ctx.lineTo(20, 0);
  ctx.quadraticCurveTo(27, 0, 30, 3);
  ctx.lineTo(28, 4);
  ctx.lineTo(-30, 4);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = "#f2fbff";
  ctx.lineWidth = 1.4;
  ctx.beginPath();
  ctx.moveTo(12, 0);
  ctx.lineTo(23, 0);
  ctx.quadraticCurveTo(28, 0, 29, 2);
  ctx.stroke();
  ctx.fillStyle = "#d5e8ee";
  for (const [x, y, size] of [
    [22, -2, 2],
    [26, -4, 2.5],
    [29, -1, 1.7],
  ] as const)
    polygon(ctx, [x - size, y + 1, x, y - size, x + size, y + 1], "#d5e8ee");
  ctx.restore();
}
