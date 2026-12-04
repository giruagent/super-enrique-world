// Original Ember Caldera artwork. Jagged dark silhouettes, pale basalt lips and
// white-hot hazards keep the route readable by shape as well as by colour.
import {
  geyserErupting,
  lavaSurface,
  type Belt,
  type Geyser,
  type Lava,
  type Platform,
} from "./model.ts";

type Ctx = CanvasRenderingContext2D;
type Rect = { x: number; y: number; w: number; h: number };
type EmberRoute =
  | "cinder-slope"
  | "basalt-galleries"
  | "fumarole-flats"
  | "slagworks"
  | "the-emberwright";

type Look = { body: string; face: string; strata: string };

const LOOKS: Record<EmberRoute, Look> = {
  "cinder-slope": { body: "#171311", face: "#211814", strata: "#49352a" },
  "basalt-galleries": {
    body: "#141414",
    face: "#201c19",
    strata: "#443a32",
  },
  "fumarole-flats": {
    body: "#181512",
    face: "#252019",
    strata: "#4c4032",
  },
  slagworks: { body: "#131313", face: "#211c19", strata: "#4b3830" },
  "the-emberwright": {
    body: "#120f0f",
    face: "#211717",
    strata: "#49302b",
  },
};

const mod = (value: number, divisor: number) =>
  ((value % divisor) + divisor) % divisor;

function routeName(routeId: string): EmberRoute {
  switch (routeId) {
    case "basalt-galleries":
    case "fumarole-flats":
    case "slagworks":
    case "the-emberwright":
      return routeId;
    default:
      return "cinder-slope";
  }
}

function seedFor(value: string) {
  let seed = 23;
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
  // The play plane sits in warm, lit air, never on flat black: a tall phone
  // viewport otherwise shows a dead void between the horizon and the deck.
  const sky = ctx.createLinearGradient(0, 0, 0, Math.max(height, 270));
  sky.addColorStop(0, "#100907");
  sky.addColorStop(0.3, "#3a1811");
  sky.addColorStop(0.5, "#7d331b");
  sky.addColorStop(0.56, "#c9601f");
  sky.addColorStop(0.62, "#6f2a14");
  sky.addColorStop(0.85, "#2e1310");
  sky.addColorStop(1, "#1d0d0b");
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, width, height);
  const groundGlow = ctx.createLinearGradient(0, height - 90, 0, height);
  groundGlow.addColorStop(0, "#ff7a1a00");
  groundGlow.addColorStop(1, "#ff7a1a22");
  ctx.fillStyle = groundGlow;
  ctx.fillRect(0, height - 90, width, 90);
}

function drawRidges(
  ctx: Ctx,
  camera: number,
  width: number,
  route: EmberRoute,
) {
  const seed = seedFor(route);
  const tints = ["#3a2923", "#2b211d", "#1d1816"] as const;
  const bases =
    route === "fumarole-flats"
      ? [132, 141, 149]
      : route === "cinder-slope"
        ? [112, 131, 148]
        : [121, 136, 149];
  const heights =
    route === "basalt-galleries"
      ? [54, 45, 35]
      : route === "slagworks"
        ? [42, 34, 27]
        : [48, 39, 30];

  for (let layer = 0; layer < 3; layer++) {
    const spacing = 154 + layer * 31;
    const offset = camera * [0.07, 0.14, 0.23][layer]!;
    const [first, last] = visibleRange(offset, spacing, width);
    const base = bases[layer]!;
    for (let index = first; index <= last; index++) {
      const x = index * spacing - offset;
      const peak = heights[layer]! + mod(index * 7 + seed + layer, 4) * 5;
      const slope = route === "cinder-slope" ? (index % 2 === 0 ? 9 : -5) : 0;
      const rim = [
        x - 20,
        base,
        x + spacing * 0.16,
        base - peak * 0.42,
        x + spacing * 0.34,
        base - peak + slope,
        x + spacing * 0.5,
        base - peak * 0.58,
        x + spacing * 0.66,
        base - peak * 0.82 - slope * 0.4,
        x + spacing * 0.84,
        base - peak * 0.32,
        x + spacing + 20,
        base,
      ] as const;
      polygon(
        ctx,
        [...rim, x + spacing + 20, base, x - 20, base],
        tints[layer]!,
      );
      ctx.strokeStyle = "#d16b3530";
      ctx.lineWidth = 0.8;
      ctx.beginPath();
      ctx.moveTo(rim[0], rim[1]);
      for (let point = 2; point < rim.length; point += 2)
        ctx.lineTo(rim[point]!, rim[point + 1]!);
      ctx.stroke();
    }
  }
}

function drawAnvil(
  ctx: Ctx,
  centerX: number,
  top: number,
  scale: number,
  fill: string,
) {
  ctx.save();
  ctx.translate(centerX, top);
  ctx.scale(scale, scale);
  polygon(
    ctx,
    [
      -46, 0, 32, 0, 49, -7, 45, 5, 25, 12, 16, 20, 13, 35, 28, 43, 29, 49, -29,
      49, -30, 43, -14, 35, -16, 20, -28, 12, -46, 9,
    ],
    fill,
  );
  ctx.strokeStyle = "#83513a66";
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(-43, 2);
  ctx.lineTo(29, 2);
  ctx.lineTo(43, -3);
  ctx.moveTo(-13, 36);
  ctx.lineTo(12, 36);
  ctx.stroke();
  ctx.restore();
}

function drawRouteDetails(
  ctx: Ctx,
  camera: number,
  width: number,
  route: EmberRoute,
  time: number,
) {
  const seed = seedFor(route);
  ctx.save();
  if (route === "cinder-slope") {
    ctx.strokeStyle = "#b17a5138";
    ctx.lineWidth = 2;
    for (let dune = 0; dune < 4; dune++) {
      const x = mod(dune * 151 + seed - camera * 0.1, width + 180) - 90;
      const y = 134 + (dune % 2) * 7;
      ctx.beginPath();
      ctx.moveTo(x - 65, 149);
      ctx.quadraticCurveTo(x, y - 14, x + 72, 149);
      ctx.stroke();
    }
  } else if (route === "basalt-galleries") {
    for (let column = 0; column < 7; column++) {
      const x = ((column + 0.5) * width) / 7 - mod(camera * 0.09, 13);
      const top = 64 + mod(column * 11 + seed, 5) * 10;
      const half = 9 + (column % 3) * 2;
      polygon(
        ctx,
        [
          x - half,
          top + 5,
          x - half * 0.45,
          top,
          x + half * 0.55,
          top + 1,
          x + half,
          top + 7,
          x + half,
          149,
          x - half,
          149,
        ],
        column % 2 === 0 ? "#211b19" : "#181515",
      );
      ctx.strokeStyle = "#76504355";
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(x - half * 0.45, top + 2);
      ctx.lineTo(x - half * 0.45, 147);
      ctx.moveTo(x + half * 0.55, top + 3);
      ctx.lineTo(x + half * 0.55, 147);
      ctx.stroke();
    }
  } else if (route === "fumarole-flats") {
    ctx.fillStyle = "#1b1713";
    ctx.fillRect(0, 145, width, 4);
    for (let plume = 0; plume < 3; plume++) {
      const x = width * [0.2, 0.51, 0.8][plume]! - camera * 0.025;
      const sway = Math.sin(time * 0.45 + plume) * 3;
      ctx.strokeStyle = "#d7c5ad42";
      ctx.lineWidth = 3 - plume * 0.4;
      ctx.beginPath();
      ctx.moveTo(x, 145);
      ctx.bezierCurveTo(x - 8, 130, x + 10 + sway, 116, x + sway, 101);
      ctx.bezierCurveTo(x - 9 + sway, 87, x + 8, 77, x + 2, 63);
      ctx.stroke();
      ctx.fillStyle = "#29211b";
      ctx.beginPath();
      ctx.ellipse(x, 145, 13, 3, 0, 0, Math.PI * 2);
      ctx.fill();
    }
  } else if (route === "slagworks") {
    const shift = mod(camera * 0.08, 24);
    ctx.fillStyle = "#1b1715";
    for (const portion of [0.22, 0.7]) {
      const x = width * portion - shift;
      ctx.fillRect(x - 34, 83, 68, 5);
      ctx.fillRect(x - 30, 88, 4, 61);
      ctx.fillRect(x + 26, 88, 4, 61);
      ctx.strokeStyle = "#5d4234";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(x - 27, 92);
      ctx.lineTo(x + 26, 126);
      ctx.moveTo(x + 26, 92);
      ctx.lineTo(x - 27, 126);
      ctx.stroke();
    }
    for (let chimney = 0; chimney < 3; chimney++) {
      const x = width * (0.12 + chimney * 0.36) - shift * 0.5;
      const top = 43 + chimney * 13;
      ctx.fillStyle = "#181313";
      ctx.fillRect(x - 7, top, 14, 149 - top);
      ctx.fillRect(x - 10, top, 20, 4);
      ctx.fillStyle = "#6d3a2455";
      ctx.fillRect(x - 5, top + 7, 2, 126 - top);
    }
  } else {
    ctx.strokeStyle = "#4d3027";
    ctx.lineWidth = 8;
    ctx.beginPath();
    ctx.moveTo(width * 0.1, 149);
    ctx.lineTo(width * 0.1, 62);
    ctx.quadraticCurveTo(width * 0.5, 5, width * 0.9, 62);
    ctx.lineTo(width * 0.9, 149);
    ctx.stroke();
    drawAnvil(ctx, width * 0.68 - camera * 0.025, 103, 0.75, "#171211");
  }
  ctx.restore();
}

function drawAsh(ctx: Ctx, width: number, route: EmberRoute, time: number) {
  const seed = seedFor(route);
  const count = Math.max(14, Math.ceil(width / 22));
  ctx.save();
  ctx.fillStyle = "#d5b69a55";
  for (let index = 0; index < count; index++) {
    const x = mod(index * 71 + seed * 3 + time * 1.5, width + 16) - 8;
    const y = mod(index * 37 + seed + time * 4, 145);
    const size = index % 5 === 0 ? 1.5 : 1;
    ctx.fillRect(x, y, size, size * 0.65);
  }
  ctx.restore();
}

export function drawEmberCaldera(
  ctx: Ctx,
  camera: number,
  width: number,
  height: number,
  routeId: string,
  time: number,
): void {
  const route = routeName(routeId);
  ctx.save();
  drawSky(ctx, width, height);
  drawRidges(ctx, camera, width, route);
  drawRouteDetails(ctx, camera, width, route, time);
  drawAsh(ctx, width, route, time);
  ctx.restore();
}

export function drawEmberForge(
  ctx: Ctx,
  camera: number,
  width: number,
  height: number,
  time: number,
): void {
  ctx.save();
  drawSky(ctx, width, height);
  drawRidges(ctx, camera, width, "the-emberwright");

  ctx.strokeStyle = "#564139";
  ctx.lineWidth = 2;
  for (const portion of [0.18, 0.36, 0.76, 0.88]) {
    const x = width * portion - camera * 0.018;
    for (let link = 0; link < 7; link++) {
      ctx.beginPath();
      ctx.ellipse(
        x,
        5 + link * 12,
        3,
        6,
        link % 2 ? Math.PI / 2 : 0,
        0,
        Math.PI * 2,
      );
      ctx.stroke();
    }
  }

  // Gantry, lamps and crucibles give the tall phone viewport structure instead
  // of a featureless dark band between the anvil and the arena floor.
  ctx.fillStyle = "#1d1210";
  ctx.fillRect(0, 148, width, 12);
  ctx.fillStyle = "#33201b";
  ctx.fillRect(0, 148, width, 2);
  ctx.fillStyle = "#2a1a16";
  for (let x = 30; x < width; x += 96) ctx.fillRect(x, 160, 4, 26);
  for (let x = 30; x < width; x += 96) {
    ctx.fillStyle = "#ffb06622";
    ctx.fillRect(x - 12, 178, 28, 24);
    ctx.fillStyle = "#ffb06655";
    ctx.fillRect(x - 5, 184, 14, 12);
    ctx.fillStyle = "#ffd7a8";
    ctx.fillRect(x, 188, 4, 4);
  }
  for (const side of [0.14, 0.86]) {
    const cx = width * side - camera * 0.02;
    ctx.fillStyle = "#20130f";
    ctx.fillRect(cx - 26, 206, 52, 44);
    ctx.fillStyle = "#3a1f18";
    ctx.fillRect(cx - 26, 206, 52, 3);
    const melt = ctx.createLinearGradient(0, 212, 0, 250);
    melt.addColorStop(0, "#ff9a3a");
    melt.addColorStop(1, "#8a2a0c");
    ctx.fillStyle = melt;
    ctx.fillRect(cx - 20, 214, 40, 34);
  }
  drawAnvil(ctx, width * 0.57 - camera * 0.025, 112, 1.9, "#151110");
  // Warm hall floor, not a black slab: a tall phone viewport shows everything
  // from the anvil down, so the lower band has to stay lit.
  const hall = ctx.createLinearGradient(0, 200, 0, height);
  hall.addColorStop(0, "#40201a");
  hall.addColorStop(0.55, "#2c1613");
  hall.addColorStop(1, "#1f1110");
  ctx.fillStyle = hall;
  ctx.fillRect(0, 200, width, Math.max(0, height - 200));

  const floor = Math.min(248, height - 12);
  ctx.strokeStyle = "#e7a77a24";
  ctx.lineWidth = 2;
  for (let line = 0; line < 3; line++) {
    const y = floor - 16 + line * 5;
    ctx.beginPath();
    for (let x = -20; x <= width + 20; x += 20) {
      const waveY = y + Math.sin(x * 0.035 + time * 0.7 + line) * 2;
      if (x === -20) ctx.moveTo(x, waveY);
      else ctx.lineTo(x, waveY);
    }
    ctx.stroke();
  }

  drawAsh(ctx, width, "the-emberwright", time);
  const sides = ctx.createLinearGradient(0, 0, width, 0);
  sides.addColorStop(0, "#050403dc");
  sides.addColorStop(0.18, "#05040300");
  sides.addColorStop(0.82, "#05040300");
  sides.addColorStop(1, "#050403dc");
  ctx.fillStyle = sides;
  ctx.fillRect(0, 0, width, height);
  const bottom = ctx.createLinearGradient(0, 0, 0, height);
  bottom.addColorStop(0.72, "#05040300");
  bottom.addColorStop(1, "#05040366");
  ctx.fillStyle = bottom;
  ctx.fillRect(0, 0, width, height);
  ctx.restore();
}

function drawDeck(
  ctx: Ctx,
  platform: Platform,
  routeId: string,
  floating: boolean,
) {
  const palette = LOOKS[routeName(routeId)];
  const { x, y, w, h } = platform;
  ctx.save();
  ctx.fillStyle = palette.body;
  ctx.fillRect(x, y + 3, w, Math.max(0, h - 3));
  polygon(
    ctx,
    [
      x + w - Math.min(8, w * 0.12),
      y + 3,
      x + w,
      y + 3,
      x + w,
      y + h,
      x + w - Math.min(5, w * 0.08),
      y + h,
    ],
    palette.face,
  );

  ctx.fillStyle = "#d9c6a7";
  ctx.fillRect(x, y, w, 3);
  ctx.fillStyle = "#f0dec0";
  ctx.fillRect(x, y, w, 1);
  ctx.fillStyle = "#ff9848";
  ctx.fillRect(x, y + 5, w, 1);
  ctx.fillStyle = "#ffbd6838";
  ctx.fillRect(x, y + 6, w, 1);

  const strata = floating ? 2 : h >= 22 ? 3 : 2;
  ctx.fillStyle = palette.strata;
  for (let layer = 0; layer < strata; layer++) {
    const sy = y + 9 + layer * Math.max(4, (h - 11) / Math.max(1, strata));
    if (sy < y + h - 1) {
      ctx.fillRect(x + 2, sy, Math.max(0, w - 4), 1);
      for (let joint = x + 19 + layer * 13; joint < x + w - 5; joint += 47)
        ctx.fillRect(joint, sy, 1, Math.min(4, y + h - sy));
    }
  }

  if (floating || platform.solid !== true) {
    ctx.strokeStyle = "#71665b";
    ctx.lineWidth = 2;
    for (const portion of [0.18, 0.82]) {
      const bx = x + w * portion;
      ctx.beginPath();
      ctx.moveTo(bx - 5, y + h - 1);
      ctx.lineTo(bx, y + h + 5);
      ctx.lineTo(bx + 5, y + h - 1);
      ctx.stroke();
    }
  }
  ctx.restore();
}

export function drawBasaltDeck(
  ctx: Ctx,
  platform: Platform,
  routeId: string,
): void {
  drawDeck(ctx, platform, routeId, false);
}

export function drawBasaltFloat(ctx: Ctx, bounds: Rect, routeId: string): void {
  drawDeck(ctx, bounds, routeId, true);
}

export function drawEmberPit(
  ctx: Ctx,
  x: number,
  w: number,
  routeId: string,
): void {
  const seed = seedFor(routeName(routeId));
  ctx.save();
  ctx.beginPath();
  ctx.rect(x, 236, w, 66);
  ctx.clip();

  const depth = ctx.createLinearGradient(0, 236, 0, 302);
  depth.addColorStop(0, "#21150f");
  depth.addColorStop(0.62, "#100b09");
  depth.addColorStop(1, "#5b1e0c");
  ctx.fillStyle = depth;
  ctx.fillRect(x, 236, w, 66);

  ctx.globalAlpha = 0.22;
  ctx.fillStyle = "#ff742d";
  ctx.fillRect(x + 3, 294, Math.max(0, w - 6), 5);
  ctx.globalAlpha = 0.12;
  ctx.fillStyle = "#b07148";
  ctx.fillRect(x + 3, 258, Math.max(0, w - 6), 1);
  ctx.fillRect(x + 5, 278, Math.max(0, w - 10), 1);
  ctx.globalAlpha = 1;

  const wall = ctx.createLinearGradient(0, 236, 0, 302);
  wall.addColorStop(0, "#3b2d25");
  wall.addColorStop(1, "#160e0b");
  const step = Math.min(7, w * 0.09);
  polygon(
    ctx,
    [
      x,
      236,
      x + step,
      236,
      x + step,
      249,
      x + step * 2,
      249,
      x + step * 2,
      262,
      x + step * 3,
      262,
      x + step * 3,
      278,
      x + step * 4,
      278,
      x + step * 4,
      302,
      x,
      302,
    ],
    wall,
  );
  polygon(
    ctx,
    [
      x + w,
      236,
      x + w - step,
      236,
      x + w - step,
      249,
      x + w - step * 2,
      249,
      x + w - step * 2,
      262,
      x + w - step * 3,
      262,
      x + w - step * 3,
      278,
      x + w - step * 4,
      278,
      x + w - step * 4,
      302,
      x + w,
      302,
    ],
    wall,
  );

  ctx.fillStyle = "#dbc6a6";
  const lip = Math.min(6, w);
  ctx.fillRect(x, 236, lip, 3);
  ctx.fillRect(x + Math.max(0, w - lip), 236, lip, 3);
  ctx.fillStyle = "#8d6b52";
  ctx.fillRect(x + 1, 239, Math.max(0, lip - 1), 1);
  ctx.fillRect(x + Math.max(0, w - lip), 239, Math.max(0, lip - 1), 1);
  ctx.fillStyle = "#d58b5255";
  for (let mote = 0; mote < 3; mote++)
    ctx.fillRect(
      x + w * (0.28 + mote * 0.21) + mod(seed + mote, 3) - 1,
      250 + mote * 13,
      1,
      2,
    );
  ctx.restore();
}

export function drawLavaField(ctx: Ctx, lava: Lava, time: number): void {
  const surface = lavaSurface(lava, time);
  const bottom = Math.max(surface + 1, lava.y + lava.h + 2);
  const highWater = lava.y + lava.h - lava.rise;
  ctx.save();

  // Lava is the brightest thing on screen: a wide bloom above the surface, a
  // white-hot lip, then a quick falloff so the play plane stays darker.
  const bloom = ctx.createLinearGradient(0, surface - 26, 0, surface);
  bloom.addColorStop(0, "#ff7a1a00");
  bloom.addColorStop(0.55, "#ff8a2a55");
  bloom.addColorStop(1, "#ffc46bcc");
  ctx.fillStyle = bloom;
  ctx.fillRect(lava.x - 6, surface - 26, lava.w + 12, 26);

  const body = ctx.createLinearGradient(0, surface, 0, bottom);
  body.addColorStop(0, "#ffd58a");
  body.addColorStop(0.28, "#ff8c2a");
  body.addColorStop(0.62, "#c2360c");
  body.addColorStop(1, "#3a0d05");
  ctx.fillStyle = body;
  ctx.fillRect(lava.x, surface, lava.w, bottom - surface);

  ctx.fillStyle = "#fffaf0";
  ctx.fillRect(lava.x, surface, lava.w, 3);
  ctx.fillStyle = "#ffffff";
  ctx.fillRect(lava.x, surface, lava.w, 1);

  ctx.strokeStyle = "#ffd28a";
  ctx.lineWidth = 1;
  for (let bubble = 0; bubble < 3; bubble++) {
    const phase = mod(time * 0.24 + bubble * 0.31, 1);
    const bx = lava.x + lava.w * (0.2 + bubble * 0.3);
    if (phase < 0.82) {
      const rise = phase / 0.82;
      ctx.globalAlpha = 0.35 + rise * 0.55;
      ctx.beginPath();
      ctx.ellipse(
        bx,
        surface + 9 - rise * 9,
        1.2 + rise * 1.5,
        0.8 + rise,
        0,
        0,
        Math.PI * 2,
      );
      ctx.stroke();
    } else {
      ctx.globalAlpha = 1 - (phase - 0.82) / 0.18;
      ctx.beginPath();
      ctx.arc(bx, surface, 4 + (phase - 0.82) * 12, Math.PI, Math.PI * 2);
      ctx.stroke();
    }
  }
  ctx.globalAlpha = 0.55;
  ctx.fillStyle = "#b8a38b";
  ctx.fillRect(lava.x, highWater, Math.min(6, lava.w), 2);
  ctx.fillRect(
    lava.x + Math.max(0, lava.w - 6),
    highWater,
    Math.min(6, lava.w),
    2,
  );
  ctx.globalAlpha = 0.22;
  ctx.fillRect(lava.x + 1, highWater + 2, 2, 7);
  ctx.fillRect(lava.x + lava.w - 3, highWater + 2, 2, 7);
  ctx.restore();
}

export function drawBeltRun(ctx: Ctx, belt: Belt, time: number): void {
  ctx.save();
  ctx.fillStyle = "#18191a";
  ctx.fillRect(belt.x, belt.y, belt.w, belt.h);
  ctx.fillStyle = "#48433e";
  ctx.fillRect(belt.x, belt.y, belt.w, 1);
  ctx.fillStyle = "#0c0d0e";
  ctx.fillRect(belt.x, belt.y + belt.h - 2, belt.w, 2);

  ctx.beginPath();
  ctx.rect(belt.x, belt.y, belt.w, belt.h);
  ctx.clip();
  ctx.strokeStyle = "#343536";
  ctx.lineWidth = 1;
  for (let plate = belt.x + 16; plate < belt.x + belt.w; plate += 16) {
    ctx.beginPath();
    ctx.moveTo(plate, belt.y + 1);
    ctx.lineTo(plate, belt.y + belt.h - 2);
    ctx.stroke();
  }

  // Chevrons are the belt's only "this moves" cue, so they are large and pale.
  const spacing = belt.w / 4;
  const middle = belt.y + belt.h / 2;
  for (let chevron = 0; chevron < 5; chevron++) {
    const x =
      belt.x +
      mod(chevron * spacing + time * belt.speed * belt.direction, belt.w);
    ctx.strokeStyle = "#2a1c12";
    ctx.lineWidth = 4;
    ctx.lineCap = "square";
    ctx.beginPath();
    ctx.moveTo(x - belt.direction * 6, middle - 5);
    ctx.lineTo(x + belt.direction * 1, middle);
    ctx.lineTo(x - belt.direction * 6, middle + 5);
    ctx.stroke();
    ctx.strokeStyle = "#ffe2b8";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(x - belt.direction * 6, middle - 5);
    ctx.lineTo(x + belt.direction * 1, middle);
    ctx.lineTo(x - belt.direction * 6, middle + 5);
    ctx.stroke();
  }
  ctx.restore();

  ctx.save();
  for (const x of [belt.x + 3, belt.x + belt.w - 3]) {
    ctx.fillStyle = "#292827";
    ctx.beginPath();
    ctx.ellipse(x, belt.y + belt.h - 2, 4, 3, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = "#82715e";
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.arc(x, belt.y + belt.h - 2, 2, 0.3, Math.PI * 1.65);
    ctx.stroke();
  }
  ctx.restore();
}

export function drawGeyserVent(
  ctx: Ctx,
  geyser: Geyser,
  time: number,
  reducedMotion: boolean,
): void {
  const erupting = geyserErupting(geyser, time);
  const throat = geyser.y + geyser.h - 10;
  const center = geyser.x + geyser.w / 2;
  ctx.save();

  if (erupting && !reducedMotion) {
    const steam = ctx.createLinearGradient(geyser.x, 0, geyser.x + geyser.w, 0);
    steam.addColorStop(0, "#fff8e800");
    steam.addColorStop(0.5, "#fff8e8b0");
    steam.addColorStop(1, "#fff8e800");
    ctx.fillStyle = steam;
    ctx.beginPath();
    ctx.moveTo(center - 7, throat);
    ctx.bezierCurveTo(
      center - 13,
      throat - 18,
      center - 4,
      geyser.y + 8,
      center - 8,
      geyser.y,
    );
    ctx.lineTo(center + 8, geyser.y);
    ctx.bezierCurveTo(
      center + 4,
      geyser.y + 8,
      center + 13,
      throat - 18,
      center + 7,
      throat,
    );
    ctx.closePath();
    ctx.fill();

    ctx.fillStyle = "#fff8e899";
    for (let mote = 0; mote < 5; mote++) {
      const progress = mod(time * 0.7 + mote * 0.19, 1);
      const x = center + Math.sin(mote * 2.1 + time) * (4 + progress * 8);
      const y = throat - progress * Math.max(8, geyser.h - 4);
      ctx.fillRect(x, y, 1.5, 2);
    }
  }

  if (erupting) {
    ctx.strokeStyle = "#fff9e9";
    ctx.lineWidth = 1.4;
    for (let ring = 0; ring < 2; ring++) {
      const widening = reducedMotion ? 0 : mod(time * 0.8 + ring * 0.4, 1) * 2;
      ctx.beginPath();
      ctx.ellipse(
        center,
        throat - 8 - ring * 12,
        9 + ring * 6 + widening,
        2.5 + ring,
        0,
        0,
        Math.PI * 2,
      );
      ctx.stroke();
    }
  } else {
    const sway = reducedMotion ? 0 : Math.sin(time * 0.8) * 2;
    ctx.strokeStyle = "#e9e0cf70";
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(center, throat - 2);
    ctx.bezierCurveTo(
      center - 3,
      throat - 10,
      center + 4 + sway,
      throat - 17,
      center + sway,
      throat - 25,
    );
    ctx.stroke();
  }

  ctx.fillStyle = "#322a24";
  ctx.beginPath();
  ctx.ellipse(center, throat + 3, geyser.w * 0.42, 7, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = "#9a8d7b";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.ellipse(center, throat + 1, geyser.w * 0.34, 5, 0, 0, Math.PI * 2);
  ctx.stroke();
  ctx.fillStyle = "#0d0c0b";
  ctx.beginPath();
  ctx.ellipse(center, throat + 1, geyser.w * 0.24, 3, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = "#c0b39a88";
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.arc(center, throat + 1, geyser.w * 0.38, 0.1, Math.PI * 0.9);
  ctx.stroke();
  ctx.restore();
}

export function drawShockwave(
  ctx: Ctx,
  wave: { x: number; y: number; w: number; h: number; direction: number },
): void {
  ctx.save();
  ctx.translate(wave.x + wave.w / 2, wave.y + wave.h / 2);
  ctx.scale((Math.sign(wave.direction) || 1) * (wave.w / 72), wave.h / 10);
  ctx.fillStyle = "#6d4934";
  ctx.beginPath();
  ctx.moveTo(-35, 4);
  ctx.quadraticCurveTo(-12, -4, 19, -1);
  ctx.quadraticCurveTo(30, -3, 35, 1);
  ctx.lineTo(29, 4);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = "#ffe1a3";
  ctx.lineWidth = 1.4;
  ctx.beginPath();
  ctx.moveTo(13, -1);
  ctx.quadraticCurveTo(29, -4, 35, 1);
  ctx.stroke();
  ctx.fillStyle = "#ffb65e";
  for (const [x, y, size] of [
    [25, -3, 2],
    [30, -5, 1.6],
    [34, -2, 1.3],
  ] as const)
    polygon(ctx, [x - size, y + 2, x, y - size, x + size, y + 2], "#ffb65e");
  ctx.restore();
}
