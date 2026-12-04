// Original Starfall Expanse artwork. Pale continuous landing edges and quiet
// stars keep open space legible without flattening the route into black boxes.
import {
  DEBRIS_SIZE,
  PLAYER,
  debrisY,
  laserOn,
  type Debris,
  type Gravity,
  type Laser,
  type Platform,
} from "./model.ts";

type Ctx = CanvasRenderingContext2D;
type Rect = { x: number; y: number; w: number; h: number };
export type StarRoute =
  | "ion-ridge"
  | "asteroid-run"
  | "nebula-reef"
  | "orbital-wreck"
  | "the-broodmind";

type StarPalette = {
  skyTop: string;
  skyMiddle: string;
  skyBottom: string;
  star: string;
  aurora: string;
  deck: string;
  deckTop: string;
  seam: string;
  pit: string;
  hazard: string;
};

export const STAR_PALETTES: Record<StarRoute, StarPalette> = {
  "ion-ridge": {
    skyTop: "#070b24",
    skyMiddle: "#191d4b",
    skyBottom: "#3b3966",
    star: "#dcfbff",
    aurora: "#59e6ef",
    deck: "#211b3d",
    deckTop: "#c2f2f5",
    seam: "#6a568e",
    pit: "#050713",
    hazard: "#9ef4ff",
  },
  "asteroid-run": {
    skyTop: "#030405",
    skyMiddle: "#121317",
    skyBottom: "#40372b",
    star: "#fff5d9",
    aurora: "#bd8842",
    deck: "#343434",
    deckTop: "#fff0d2",
    seam: "#7a746b",
    pit: "#020203",
    hazard: "#ffd27d",
  },
  "nebula-reef": {
    skyTop: "#071d26",
    skyMiddle: "#19505a",
    skyBottom: "#624566",
    star: "#defff4",
    aurora: "#ee79c7",
    deck: "#193d3c",
    deckTop: "#bdffe2",
    seam: "#489683",
    pit: "#031013",
    hazard: "#92ffd4",
  },
  "orbital-wreck": {
    skyTop: "#071012",
    skyMiddle: "#203131",
    skyBottom: "#4b5650",
    star: "#e6f3ee",
    aurora: "#91a59e",
    deck: "#293334",
    deckTop: "#e3eeea",
    seam: "#6d817d",
    pit: "#03090a",
    hazard: "#bddbd5",
  },
  "the-broodmind": {
    skyTop: "#16051f",
    skyMiddle: "#46164b",
    skyBottom: "#793963",
    star: "#ffe3fb",
    aurora: "#ff60bf",
    deck: "#371831",
    deckTop: "#e7c9ff",
    seam: "#904b7c",
    pit: "#0b020f",
    hazard: "#ff78c9",
  },
};

const mod = (value: number, divisor: number) =>
  ((value % divisor) + divisor) % divisor;

function routeName(routeId: string): StarRoute {
  switch (routeId) {
    case "asteroid-run":
    case "nebula-reef":
    case "orbital-wreck":
    case "the-broodmind":
      return routeId;
    default:
      return "ion-ridge";
  }
}

function seedFor(value: string) {
  let seed = 41;
  for (let index = 0; index < value.length; index++)
    seed = (seed * 31 + value.charCodeAt(index)) % 997;
  return seed;
}

function hash(value: number) {
  let result = value | 0;
  result = Math.imul(result ^ (result >>> 16), 0x45d9f3b);
  result = Math.imul(result ^ (result >>> 16), 0x45d9f3b);
  result ^= result >>> 16;
  return (result >>> 0) / 4294967296;
}

function visibleRange(offset: number, spacing: number, width: number) {
  return [
    Math.floor(offset / spacing) - 2,
    Math.ceil((offset + width) / spacing) + 2,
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

function horizonFor(height: number) {
  return Math.min(152, height * 0.55);
}

function drawSky(ctx: Ctx, width: number, height: number, route: StarRoute) {
  const palette = STAR_PALETTES[route];
  const horizon = horizonFor(height);
  const sky = ctx.createLinearGradient(0, 0, 0, Math.max(height, 270));
  sky.addColorStop(0, palette.skyTop);
  sky.addColorStop(
    Math.min(0.48, horizon / Math.max(height, 270)),
    palette.skyMiddle,
  );
  sky.addColorStop(1, palette.skyBottom);
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, width, height);

  // Tall viewports retain a dimly lit orbital shelf below the horizon instead
  // of exposing an empty black band beneath a 270-pixel backdrop.
  const floor = ctx.createLinearGradient(0, horizon, 0, height);
  floor.addColorStop(0, `${palette.skyBottom}ee`);
  floor.addColorStop(0.35, `${palette.deck}aa`);
  floor.addColorStop(1, `${palette.skyMiddle}dd`);
  ctx.fillStyle = floor;
  ctx.fillRect(0, horizon, width, Math.max(0, height - horizon));
  ctx.fillStyle = `${palette.aurora}18`;
  ctx.fillRect(0, horizon, width, 2);
}

function drawStarField(
  ctx: Ctx,
  camera: number,
  width: number,
  height: number,
  route: StarRoute,
  time: number,
) {
  const palette = STAR_PALETTES[route];
  const seed = seedFor(route);
  const horizon = horizonFor(height);
  ctx.save();
  ctx.fillStyle = palette.star;
  for (let layer = 0; layer < 2; layer++) {
    const spacing = layer === 0 ? 71 : 47;
    const offset = camera * (layer === 0 ? 0.05 : 0.12);
    const [first, last] = visibleRange(offset, spacing, width);
    for (let index = first; index <= last; index++) {
      const key = seed + index * 97 + layer * 1009;
      const x = index * spacing - offset + hash(key) * spacing;
      const y = 7 + hash(key + 19) * Math.max(24, horizon - 24);
      const size = layer === 0 ? 0.8 : hash(key + 37) > 0.72 ? 2 : 1.2;
      ctx.globalAlpha =
        (layer === 0 ? 0.34 : 0.56) +
        Math.sin(time * 0.7 + hash(key + 53) * 6) * 0.12;
      ctx.fillRect(x, y, size, size);
    }
  }
  ctx.restore();
}

function drawLargeBody(
  ctx: Ctx,
  camera: number,
  width: number,
  height: number,
  route: StarRoute,
  time: number,
) {
  const palette = STAR_PALETTES[route];
  const horizon = horizonFor(height);
  const center = width * 0.58 - camera * 0.018;
  ctx.save();
  if (route === "ion-ridge") {
    const y = horizon * 0.22;
    ctx.lineCap = "round";
    ctx.strokeStyle = `${palette.aurora}24`;
    ctx.lineWidth = 28;
    ctx.beginPath();
    ctx.moveTo(-45, y + 17);
    ctx.bezierCurveTo(
      width * 0.2,
      y - 24 + Math.sin(time * 0.25) * 3,
      width * 0.62,
      y + 39,
      width + 45,
      y - 4,
    );
    ctx.stroke();
    ctx.strokeStyle = `${palette.aurora}88`;
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.moveTo(-45, y + 11);
    ctx.bezierCurveTo(
      width * 0.25,
      y - 19,
      width * 0.64,
      y + 30,
      width + 45,
      y - 8,
    );
    ctx.stroke();
    ctx.strokeStyle = "#b99bff55";
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(-30, y + 27);
    ctx.bezierCurveTo(width * 0.3, y, width * 0.7, y + 42, width + 30, y + 5);
    ctx.stroke();
  } else if (route === "asteroid-run") {
    const limb = ctx.createLinearGradient(0, horizon - 62, 0, horizon + 80);
    limb.addColorStop(0, "#e1b363");
    limb.addColorStop(0.35, palette.aurora);
    limb.addColorStop(1, "#4a321c");
    ctx.fillStyle = limb;
    ctx.beginPath();
    ctx.arc(
      width * 0.7 - camera * 0.01,
      horizon + 91,
      132,
      Math.PI,
      Math.PI * 2,
    );
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = "#ffe0a15c";
    ctx.lineWidth = 2;
    for (let band = 0; band < 3; band++) {
      ctx.beginPath();
      ctx.arc(
        width * 0.7 - camera * 0.01,
        horizon + 91,
        112 - band * 15,
        Math.PI * 1.12,
        Math.PI * 1.86,
      );
      ctx.stroke();
    }
  } else if (route === "nebula-reef") {
    const y = horizon * 0.46;
    ctx.fillStyle = "#48e0cb24";
    ctx.beginPath();
    ctx.ellipse(center - 35, y, width * 0.46, 39, -0.16, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = `${palette.aurora}38`;
    ctx.beginPath();
    ctx.ellipse(center + 45, y + 12, width * 0.36, 28, 0.2, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = "#a8ffe047";
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(-20, y + 24);
    ctx.bezierCurveTo(
      width * 0.25,
      y - 26,
      width * 0.66,
      y + 35,
      width + 20,
      y - 7,
    );
    ctx.stroke();
  } else if (route === "orbital-wreck") {
    const y = horizon * 0.61;
    ctx.strokeStyle = "#172322";
    ctx.lineWidth = 17;
    for (const [from, to] of [
      [0.12, 1.18],
      [1.42, 2.24],
      [2.55, 3.35],
    ] as const) {
      ctx.beginPath();
      ctx.arc(center, y, 79, from, to);
      ctx.stroke();
    }
    ctx.strokeStyle = `${palette.aurora}99`;
    ctx.lineWidth = 2;
    for (const [from, to] of [
      [0.12, 1.18],
      [1.42, 2.24],
      [2.55, 3.35],
    ] as const) {
      ctx.beginPath();
      ctx.arc(center, y, 79, from, to);
      ctx.stroke();
    }
    polygon(
      ctx,
      [center + 74, y - 35, center + 88, y - 31, center + 81, y - 23],
      "#61736e",
    );
    polygon(
      ctx,
      [center - 93, y + 4, center - 80, y - 1, center - 85, y + 12],
      "#61736e",
    );
  } else {
    const y = horizon * 0.32;
    const glow = ctx.createLinearGradient(0, y - 35, 0, y + 42);
    glow.addColorStop(0, "#ffb0dc99");
    glow.addColorStop(0.5, `${palette.aurora}77`);
    glow.addColorStop(1, "#6f1b5c00");
    ctx.fillStyle = glow;
    for (const [dx, dy, rx, ry] of [
      [-23, 2, 27, 24],
      [0, -8, 32, 29],
      [25, 3, 28, 25],
      [1, 17, 42, 24],
    ] as const) {
      ctx.beginPath();
      ctx.ellipse(center + dx, y + dy, rx, ry, 0, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.strokeStyle = "#ffd0e888";
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.moveTo(center - 24, y - 10);
    ctx.bezierCurveTo(
      center - 4,
      y - 25,
      center + 4,
      y + 4,
      center + 25,
      y - 9,
    );
    ctx.moveTo(center - 30, y + 8);
    ctx.bezierCurveTo(
      center - 6,
      y - 3,
      center + 8,
      y + 24,
      center + 31,
      y + 6,
    );
    ctx.stroke();
  }
  ctx.restore();
}

function drawHorizon(
  ctx: Ctx,
  camera: number,
  width: number,
  height: number,
  route: StarRoute,
  time: number,
) {
  const palette = STAR_PALETTES[route];
  const horizon = horizonFor(height);
  const seed = seedFor(route);
  ctx.save();
  if (route === "ion-ridge") {
    for (let layer = 0; layer < 2; layer++) {
      const spacing = 116 + layer * 29;
      const offset = camera * (0.16 + layer * 0.08);
      const [first, last] = visibleRange(offset, spacing, width);
      for (let index = first; index <= last; index++) {
        const x = index * spacing - offset;
        const peak = 31 + mod(index * 13 + seed + layer * 7, 5) * 8;
        polygon(
          ctx,
          [
            x - 18,
            horizon + 18,
            x + spacing * 0.18,
            horizon - peak * 0.42,
            x + spacing * 0.36,
            horizon - peak,
            x + spacing * 0.5,
            horizon - peak * 0.58,
            x + spacing * 0.7,
            horizon - peak * 0.8,
            x + spacing + 18,
            horizon + 18,
          ],
          layer === 0 ? "#373052" : "#241f3e",
        );
        ctx.strokeStyle = `${palette.seam}88`;
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(x + spacing * 0.18, horizon - peak * 0.42);
        ctx.lineTo(x + spacing * 0.36, horizon - peak);
        ctx.lineTo(x + spacing * 0.5, horizon - peak * 0.58);
        ctx.stroke();
      }
    }
  } else if (route === "asteroid-run") {
    for (let rock = 0; rock < 9; rock++) {
      const spacing = 73;
      const x = mod(rock * spacing + seed - camera * 0.18, width + 120) - 60;
      const y = horizon - 19 + mod(rock * 17 + seed, 42);
      const size = 8 + mod(rock * 7 + seed, 12);
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(time * (rock % 2 ? 0.035 : -0.028) + rock);
      polygon(
        ctx,
        [
          -size,
          -3,
          -size * 0.4,
          -size * 0.8,
          size * 0.45,
          -size,
          size,
          1,
          size * 0.25,
          size * 0.75,
          -size * 0.7,
          size * 0.5,
        ],
        rock % 2 ? "#383735" : "#292b2c",
      );
      ctx.strokeStyle = "#a89a7c66";
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(-size * 0.4, -size * 0.65);
      ctx.lineTo(size * 0.35, -size * 0.75);
      ctx.lineTo(size * 0.7, -2);
      ctx.stroke();
      ctx.restore();
    }
    polygon(
      ctx,
      [
        0,
        horizon + 19,
        0,
        horizon + 7,
        width * 0.18,
        horizon + 1,
        width * 0.36,
        horizon + 13,
        width * 0.57,
        horizon + 4,
        width * 0.78,
        horizon + 12,
        width,
        horizon + 2,
        width,
        horizon + 24,
      ],
      "#262728",
    );
  } else if (route === "nebula-reef") {
    for (let spire = 0; spire < Math.ceil(width / 52) + 2; spire++) {
      const x = spire * 52 - mod(camera * 0.17, 52) - 15;
      const tall = 28 + mod(spire * 19 + seed, 54);
      ctx.strokeStyle = spire % 2 ? "#285f59" : "#376a65";
      ctx.lineWidth = 8;
      ctx.lineCap = "round";
      ctx.beginPath();
      ctx.moveTo(x, horizon + 18);
      ctx.bezierCurveTo(
        x - 5,
        horizon - tall * 0.25,
        x + 8,
        horizon - tall * 0.7,
        x + 2,
        horizon - tall,
      );
      ctx.moveTo(x + 1, horizon - tall * 0.35);
      ctx.quadraticCurveTo(
        x + 21,
        horizon - tall * 0.52,
        x + 17,
        horizon - tall * 0.78,
      );
      ctx.stroke();
      ctx.fillStyle = `${palette.hazard}99`;
      ctx.beginPath();
      ctx.ellipse(x + 2, horizon - tall, 3, 4, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.beginPath();
      ctx.ellipse(x + 17, horizon - tall * 0.78, 2.5, 3, 0, 0, Math.PI * 2);
      ctx.fill();
    }
  } else if (route === "orbital-wreck") {
    const shift = mod(camera * 0.16, 92);
    ctx.strokeStyle = "#263534";
    ctx.lineWidth = 6;
    for (let x = -92 - shift; x < width + 92; x += 92) {
      ctx.beginPath();
      ctx.moveTo(x + 8, horizon + 17);
      ctx.lineTo(x + 8, horizon - 53);
      ctx.lineTo(x + 66, horizon - 53);
      ctx.lineTo(x + 66, horizon + 17);
      ctx.moveTo(x + 10, horizon - 49);
      ctx.lineTo(x + 64, horizon - 7);
      ctx.moveTo(x + 64, horizon - 49);
      ctx.lineTo(x + 10, horizon - 7);
      ctx.stroke();
      ctx.strokeStyle = "#82958e77";
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(x + 8, horizon - 53);
      ctx.lineTo(x + 66, horizon - 53);
      ctx.stroke();
      ctx.strokeStyle = "#263534";
      ctx.lineWidth = 6;
    }
    ctx.fillStyle = "#202c2c";
    ctx.fillRect(0, horizon + 12, width, 8);
  } else {
    const heartX = width * 0.58 - camera * 0.018;
    const heartY = horizon * 0.32;
    ctx.lineCap = "round";
    for (let rib = 0; rib < 8; rib++) {
      const side = rib % 2 === 0 ? -1 : 1;
      const lane = Math.floor(rib / 2);
      const startX = heartX + side * (width * 0.54 + lane * 13);
      const startY = horizon + 30 - lane * 13;
      ctx.strokeStyle = "#3d173d";
      ctx.lineWidth = 9 - lane;
      ctx.beginPath();
      ctx.moveTo(startX, startY);
      ctx.bezierCurveTo(
        heartX + side * (width * 0.35 - lane * 9),
        horizon - 42 - lane * 12,
        heartX + side * (69 + lane * 7),
        heartY - 20,
        heartX + side * (20 + lane * 4),
        heartY + 8,
      );
      ctx.stroke();
      ctx.strokeStyle = `${palette.seam}88`;
      ctx.lineWidth = 1.2;
      ctx.stroke();
    }
    ctx.fillStyle = "#32152f";
    ctx.beginPath();
    ctx.ellipse(heartX, horizon + 15, width * 0.62, 19, 0, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();
}

export function drawStarfall(
  ctx: Ctx,
  camera: number,
  width: number,
  height: number,
  routeId: string,
  time: number,
): void {
  const route = routeName(routeId);
  ctx.save();
  drawSky(ctx, width, height, route);
  drawStarField(ctx, camera, width, height, route, time);
  drawLargeBody(ctx, camera, width, height, route, time);
  drawHorizon(ctx, camera, width, height, route, time);
  ctx.restore();
}

function drawDeckSeams(ctx: Ctx, platform: Rect, route: StarRoute) {
  const palette = STAR_PALETTES[route];
  const { x, y, w, h } = platform;
  ctx.strokeStyle = palette.seam;
  ctx.fillStyle = palette.seam;
  ctx.lineWidth = 1;
  if (route === "ion-ridge" || route === "asteroid-run") {
    const rows = h >= 24 ? 3 : 2;
    for (let row = 0; row < rows; row++) {
      const sy = y + 8 + row * Math.max(4, (h - 10) / rows);
      if (sy >= y + h) continue;
      if (route === "ion-ridge") {
        ctx.beginPath();
        ctx.moveTo(x + 2, sy);
        for (let sx = x + 12; sx < x + w - 2; sx += 18)
          ctx.lineTo(sx, sy + (mod(Math.floor(sx) + row, 3) - 1) * 1.5);
        ctx.stroke();
      } else {
        ctx.fillRect(x + 2, sy, Math.max(0, w - 4), 1);
        for (let joint = x + 18 + row * 11; joint < x + w - 3; joint += 31)
          ctx.fillRect(joint, sy - 3, 1, Math.min(6, y + h - sy + 3));
      }
    }
  } else if (route === "nebula-reef") {
    for (let pod = x + 10; pod < x + w - 4; pod += 23) {
      const py = y + 8 + mod(Math.floor(pod), Math.max(3, Math.floor(h - 10)));
      ctx.beginPath();
      ctx.ellipse(pod, Math.min(py, y + h - 3), 3, 2, 0, 0, Math.PI * 2);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(pod - 4, Math.min(py + 3, y + h - 1));
      ctx.quadraticCurveTo(
        pod,
        Math.min(py + 6, y + h),
        pod + 4,
        Math.min(py + 3, y + h - 1),
      );
      ctx.stroke();
    }
  } else if (route === "orbital-wreck") {
    for (let panel = x + 22; panel < x + w; panel += 28) {
      ctx.fillRect(panel, y + 5, 1, Math.max(0, h - 7));
      for (let ry = y + 8; ry < y + h - 2; ry += 10) {
        ctx.fillRect(panel - 10, ry, 1.5, 1.5);
        ctx.fillRect(panel + 8, ry, 1.5, 1.5);
      }
    }
    ctx.fillRect(x + 2, y + 7, Math.max(0, w - 4), 1);
  } else {
    for (let rib = x + 9; rib < x + w - 3; rib += 17) {
      ctx.beginPath();
      ctx.moveTo(rib - 4, y + 5);
      ctx.quadraticCurveTo(rib + 5, y + h * 0.52, rib - 2, y + h - 1);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(rib - 3, y + 9);
      ctx.lineTo(rib + 4, y + 12);
      ctx.stroke();
    }
  }
}

function drawDeck(
  ctx: Ctx,
  platform: Rect,
  routeId: string,
  floating: boolean,
) {
  const route = routeName(routeId);
  const palette = STAR_PALETTES[route];
  const { x, y, w, h } = platform;
  ctx.save();
  if (floating) {
    const glow = ctx.createLinearGradient(0, y + h, 0, y + h + 13);
    glow.addColorStop(0, `${palette.aurora}55`);
    glow.addColorStop(1, `${palette.aurora}00`);
    ctx.fillStyle = glow;
    ctx.fillRect(x + 3, y + h, Math.max(0, w - 6), 13);
  }
  ctx.fillStyle = palette.deck;
  ctx.fillRect(x, y + 3, w, Math.max(0, h - 3));
  polygon(
    ctx,
    [
      x + w - Math.min(7, w * 0.1),
      y + 3,
      x + w,
      y + 3,
      x + w,
      y + h,
      x + w - Math.min(4, w * 0.08),
      y + h,
    ],
    `${palette.seam}55`,
  );

  // The uninterrupted three-pixel lip is shared by every Starfall surface.
  ctx.fillStyle = palette.deckTop;
  ctx.fillRect(x, y, w, 3);
  ctx.fillStyle = "#ffffff99";
  ctx.fillRect(x, y, w, 1);
  ctx.fillStyle = `${palette.aurora}66`;
  ctx.fillRect(x, y + 4, w, 1);
  drawDeckSeams(ctx, platform, route);

  if (floating) {
    ctx.strokeStyle = palette.deckTop;
    ctx.lineWidth = 1;
    for (const portion of [0.2, 0.8]) {
      const bx = x + w * portion;
      ctx.beginPath();
      ctx.moveTo(bx - 4, y + h);
      ctx.lineTo(bx, y + h + 4);
      ctx.lineTo(bx + 4, y + h);
      ctx.stroke();
    }
  }
  ctx.restore();
}

export function drawStarDeck(
  ctx: Ctx,
  platform: Platform,
  routeId: string,
): void {
  drawDeck(ctx, platform, routeId, false);
}

export function drawStarFloat(ctx: Ctx, platform: Rect): void {
  drawDeck(ctx, platform, "ion-ridge", true);
}

export function drawStarPit(
  ctx: Ctx,
  x: number,
  w: number,
  routeId: string,
): void {
  const route = routeName(routeId);
  const palette = STAR_PALETTES[route];
  const seed = seedFor(route);
  ctx.save();
  ctx.beginPath();
  ctx.rect(x, 236, w, 66);
  ctx.clip();

  const depth = ctx.createLinearGradient(0, 236, 0, 302);
  depth.addColorStop(0, `${palette.pit}00`);
  depth.addColorStop(0.28, `${palette.pit}88`);
  depth.addColorStop(0.72, `${palette.pit}ee`);
  depth.addColorStop(1, "#000000");
  ctx.fillStyle = depth;
  ctx.fillRect(x, 236, w, 66);

  ctx.fillStyle = palette.star;
  for (let star = 0; star < Math.max(3, Math.floor(w / 13)); star++) {
    const sx = x + 4 + hash(seed + star * 43) * Math.max(1, w - 8);
    const sy = 239 + hash(seed + star * 43 + 11) * 25;
    ctx.globalAlpha = 0.18 + hash(seed + star * 43 + 23) * 0.36;
    ctx.fillRect(sx, sy, star % 5 === 0 ? 1.4 : 0.8, 0.8);
  }
  ctx.globalAlpha = 1;

  const feather = ctx.createLinearGradient(x, 0, x + w, 0);
  feather.addColorStop(0, `${palette.pit}aa`);
  feather.addColorStop(0.12, `${palette.pit}00`);
  feather.addColorStop(0.88, `${palette.pit}00`);
  feather.addColorStop(1, `${palette.pit}aa`);
  ctx.fillStyle = feather;
  ctx.fillRect(x, 236, w, 66);

  const lip = Math.min(7, w / 2);
  ctx.fillStyle = palette.deckTop;
  ctx.fillRect(x, 236, lip, 1.5);
  ctx.fillRect(x + Math.max(0, w - lip), 236, lip, 1.5);
  ctx.fillStyle = `${palette.aurora}88`;
  ctx.fillRect(x + 1, 238, Math.max(0, lip - 1), 1);
  ctx.fillRect(x + Math.max(0, w - lip), 238, Math.max(0, lip - 1), 1);
  ctx.restore();
}

export function drawGravityZone(
  ctx: Ctx,
  zone: Gravity,
  time: number,
  active: boolean,
): void {
  ctx.save();
  const haze = ctx.createLinearGradient(0, zone.y, 0, zone.y + zone.h);
  const edge = "00";
  const middle = active ? "1e" : "09";
  haze.addColorStop(0, `#b693ff${edge}`);
  haze.addColorStop(0.16, `#a77af0${middle}`);
  haze.addColorStop(0.5, `#9a68e8${middle}`);
  haze.addColorStop(0.84, `#a77af0${middle}`);
  haze.addColorStop(1, `#b693ff${edge}`);
  ctx.fillStyle = haze;
  ctx.fillRect(zone.x, zone.y, zone.w, zone.h);

  // Nine motes share one deterministic upward cycle; activation changes their
  // brightness and the boundary, never the underlying gameplay volume.
  for (let mote = 0; mote < 9; mote++) {
    const progress = mod(time * 0.19 + mote / 9, 1);
    const mx = zone.x + zone.w * (0.08 + hash(mote * 71 + 13) * 0.84);
    const my = zone.y + zone.h * (1 - progress);
    ctx.globalAlpha = active ? 0.42 + progress * 0.38 : 0.1;
    ctx.fillStyle = mote % 3 === 0 ? "#f1e8ff" : "#c5a5ff";
    const size = mote % 3 === 0 ? 1.8 : 1.1;
    ctx.fillRect(mx, my, size, size * 1.8);
  }
  ctx.globalAlpha = 1;
  if (active) {
    ctx.strokeStyle = "#d8c4ff88";
    ctx.lineWidth = 0.8;
    ctx.strokeRect(zone.x + 0.5, zone.y + 0.5, zone.w - 1, zone.h - 1);
  }
  ctx.restore();
}

export function drawGravityTrail(
  ctx: Ctx,
  player: { x: number; y: number; grounded: boolean },
  zones: readonly Gravity[],
  time: number,
  reducedMotion: boolean,
  facingLeft: boolean,
): void {
  if (
    player.grounded ||
    !zones.some(
      (zone) =>
        player.x + PLAYER.width > zone.x &&
        player.x < zone.x + zone.w &&
        player.y + PLAYER.height > zone.y &&
        player.y < zone.y + zone.h,
    )
  )
    return;

  const phase = reducedMotion ? 0 : time * 3.2;
  ctx.save();
  for (let mote = 0; mote < 4; mote++) {
    const drift = reducedMotion ? 0 : Math.sin(phase + mote) * 1.2;
    const distance = 5 + mote * 5 + drift;
    const x = facingLeft
      ? player.x + PLAYER.width + distance
      : player.x - distance;
    const y =
      player.y +
      5 +
      mote * 4 +
      (reducedMotion ? 0 : Math.cos(phase + mote) * 0.7);
    ctx.globalAlpha = reducedMotion
      ? 0.22
      : 0.14 + (3 - mote) * 0.035 + Math.sin(phase + mote) * 0.025;
    ctx.fillStyle = mote % 2 === 0 ? "#8beaff" : "#b69aff";
    ctx.fillRect(x, y, 3 + mote, 2);
  }
  ctx.restore();
}

export function drawLaserGate(ctx: Ctx, laser: Laser, time: number): void {
  const on = laserOn(laser, time);
  const center = laser.x + laser.w / 2;
  const capWidth = Math.max(14, laser.w + 8);
  ctx.save();

  // Both emitters carry four visible bolts and a mechanical shutter, so the
  // gate remains readable even when its cyan light cannot be distinguished.
  for (const top of [true, false]) {
    const y = top ? laser.y : laser.y + laser.h;
    ctx.fillStyle = "#202d36";
    ctx.beginPath();
    ctx.ellipse(center, y, capWidth / 2, 4, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = "#b8d5d9";
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.ellipse(center, y, capWidth / 2 - 2, 2.8, 0, 0, Math.PI * 2);
    ctx.stroke();
    ctx.fillStyle = "#efffff";
    for (const side of [-1, 1])
      for (const offset of [3, 6])
        ctx.fillRect(center + side * offset - 0.6, y - 0.8, 1.2, 1.6);
    ctx.strokeStyle = on ? "#efffff" : "#6f858b";
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    if (on) {
      ctx.moveTo(center - 4, y + (top ? 3 : -3));
      ctx.lineTo(center - 2, y + (top ? 7 : -7));
      ctx.moveTo(center + 4, y + (top ? 3 : -3));
      ctx.lineTo(center + 2, y + (top ? 7 : -7));
    } else {
      ctx.moveTo(center - 4, y + (top ? 5 : -5));
      ctx.lineTo(center + 4, y + (top ? 5 : -5));
    }
    ctx.stroke();
  }

  if (on) {
    ctx.globalAlpha = 0.25;
    ctx.fillStyle = "#4deaff";
    ctx.fillRect(center - 5, laser.y + 4, 10, Math.max(0, laser.h - 8));
    ctx.globalAlpha = 1;
    ctx.fillStyle = "#ffffff";
    ctx.fillRect(center - 1.5, laser.y + 4, 3, Math.max(0, laser.h - 8));
  } else {
    ctx.strokeStyle = "#7b9aa155";
    ctx.lineWidth = 1;
    ctx.setLineDash([3, 6]);
    ctx.beginPath();
    ctx.moveTo(center, laser.y + 6);
    ctx.lineTo(center, laser.y + laser.h - 6);
    ctx.stroke();
    ctx.setLineDash([]);
  }
  ctx.restore();
}

export function drawDebrisField(ctx: Ctx, zone: Debris, time: number): void {
  const top = debrisY(zone, time);
  const rockX = zone.x + (zone.w - DEBRIS_SIZE) / 2;
  const groundY = zone.y + zone.h;
  const progress = Math.max(
    0,
    Math.min(1, (top - zone.y) / Math.max(1, zone.h - DEBRIS_SIZE)),
  );
  ctx.save();

  ctx.strokeStyle = "#d5c3a326";
  ctx.lineWidth = 1;
  for (let y = zone.y + 12; y < groundY; y += 24) {
    ctx.beginPath();
    ctx.moveTo(zone.x, y);
    ctx.lineTo(zone.x + 4, y);
    ctx.moveTo(zone.x + zone.w - 4, y);
    ctx.lineTo(zone.x + zone.w, y);
    ctx.stroke();
  }

  ctx.globalAlpha = 0.06 + progress * 0.3;
  ctx.fillStyle = "#050507";
  ctx.beginPath();
  ctx.ellipse(
    zone.x + zone.w / 2,
    groundY,
    7 + progress * 12,
    1.5 + progress * 2,
    0,
    0,
    Math.PI * 2,
  );
  ctx.fill();

  for (let segment = 0; segment < 5; segment++) {
    ctx.globalAlpha = 0.34 - segment * 0.055;
    ctx.fillStyle = segment < 2 ? "#ffd18a" : "#e8794c";
    const drift = (segment % 2 ? -1 : 1) * segment * 0.8;
    ctx.fillRect(
      rockX + DEBRIS_SIZE / 2 - 2 + drift,
      top - 7 - segment * 7,
      Math.max(1, 4 - segment * 0.55),
      6,
    );
  }
  ctx.globalAlpha = 1;

  ctx.translate(rockX, top);
  polygon(
    ctx,
    [2, 3, 7, 0, 13, 2, 18, 7, 16, 14, 10, 18, 3, 16, 0, 9],
    "#514943",
  );
  polygon(ctx, [3, 4, 8, 1, 13, 3, 9, 7, 4, 9], "#8c7762");
  ctx.strokeStyle = "#f4c27d";
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(8, 2);
  ctx.lineTo(10, 7);
  ctx.lineTo(7, 11);
  ctx.lineTo(11, 15);
  ctx.stroke();
  ctx.restore();
}
