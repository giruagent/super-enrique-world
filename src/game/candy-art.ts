// Original procedural market art. Keep all scenery behind the playable surfaces.
const awnings = ["#bd657f", "#a96387", "#ad775f"] as const;

export function drawCandyMarket(
  context: CanvasRenderingContext2D,
  camera: number,
  width: number,
  height: number,
) {
  const horizon = height * 0.69;
  const street = height * 0.91;
  const spacing = 116;
  const offset = camera * 0.28;
  const first = Math.floor(offset / spacing) - 1;
  const last = Math.ceil((offset + width) / spacing);
  context.save();

  context.fillStyle = "#67415f";
  context.beginPath();
  context.moveTo(0, street);
  context.lineTo(0, horizon);
  for (let x = 0; x < width + 120; x += 120) {
    context.quadraticCurveTo(x + 60, horizon - 45, x + 120, horizon);
  }
  context.lineTo(width + 120, street);
  context.closePath();
  context.fill();

  for (let index = first; index <= last; index++) {
    const pattern = ((index % 3) + 3) % 3;
    const x = index * spacing - offset;
    const awningY = horizon + pattern * 9;
    const awning = awnings[pattern]!;
    const peppermint = x + 32;
    const wheelY = awningY - 28;

    // Peppermint sign and support post, not a platform or pickup.
    context.fillStyle = "#5c3c53";
    context.fillRect(peppermint - 2, wheelY, 4, awningY - wheelY + 4);
    context.beginPath();
    context.arc(peppermint, wheelY, 13, 0, Math.PI * 2);
    context.fill();
    context.fillStyle = "#d3979c";
    for (let wedge = 0; wedge < 5; wedge++) {
      const angle = (wedge * Math.PI * 2) / 5;
      context.beginPath();
      context.moveTo(peppermint, wheelY);
      context.arc(peppermint, wheelY, 11, angle + 0.18, angle + 0.65);
      context.closePath();
      context.fill();
    }

    context.fillStyle = "#57354b";
    context.fillRect(
      x + 8,
      awningY + 12,
      64,
      Math.max(0, street - awningY - 6),
    );
    context.fillStyle = "#8e595f";
    context.fillRect(x + 15, awningY + 22, 32, 18);
    context.fillStyle = "#4b3349";
    context.fillRect(
      x + 52,
      awningY + 22,
      12,
      Math.max(0, street - awningY - 22),
    );

    for (let fold = 0; fold < 6; fold++) {
      const left = x + fold * 13;
      context.fillStyle = fold % 2 === 0 ? awning : "#e3b2a2";
      context.beginPath();
      context.moveTo(left + 4, awningY);
      context.lineTo(left + 17, awningY);
      context.lineTo(left + 13, awningY + 12);
      context.quadraticCurveTo(left + 6.5, awningY + 21, left, awningY + 12);
      context.closePath();
      context.fill();
    }
  }
  context.restore();
}

/**
 * Cookie Ovens keeps the market's warm silhouette but trades awnings for a
 * double-height brick oven gallery. Bays stay quiet and grounded so the pale
 * landing edge and the cocoa racks remain the readable layer.
 */
export function drawCookieOvens(
  context: CanvasRenderingContext2D,
  camera: number,
  width: number,
  height: number,
) {
  const wallTop = height * 0.2;
  const floor = height * 0.93;
  const offset = camera * 0.2;
  context.save();

  context.fillStyle = "#3b242a";
  context.fillRect(0, wallTop, width, floor - wallTop);

  // Offset brick courses give the wall texture without competing with decks.
  const brickWidth = 56;
  const brickHeight = 16;
  const firstRow = Math.floor(wallTop / brickHeight);
  const lastRow = Math.ceil(floor / brickHeight);
  for (let row = firstRow; row <= lastRow; row++) {
    const stagger = row % 2 === 0 ? 0 : -brickWidth / 2;
    const y = row * brickHeight;
    for (
      let x = -brickWidth - ((offset + stagger) % brickWidth);
      x < width + brickWidth;
      x += brickWidth
    ) {
      context.fillStyle = row % 3 === 0 ? "#452a2f" : "#3f262c";
      context.fillRect(x + 1, y + 1, brickWidth - 3, brickHeight - 3);
    }
  }

  // Repeated oven mouths with a low ember line. Their arches start on the
  // floor band so nothing reads as a floating platform.
  const bay = 196;
  const first = Math.floor((offset - bay) / bay);
  const last = Math.ceil((offset + width) / bay);
  for (let index = first; index <= last; index++) {
    const center = index * bay - offset + 46;
    const mouthWidth = index % 2 === 0 ? 92 : 74;
    const mouthTop = height * 0.58 + (index % 3) * 12;
    const left = center - mouthWidth / 2;
    context.fillStyle = "#2a191f";
    context.beginPath();
    context.moveTo(left - 8, floor);
    context.lineTo(left - 8, mouthTop + 18);
    context.quadraticCurveTo(
      center,
      mouthTop - 18,
      left + mouthWidth + 8,
      mouthTop + 18,
    );
    context.lineTo(left + mouthWidth + 8, floor);
    context.closePath();
    context.fill();
    context.fillStyle = "#1c1116";
    context.beginPath();
    context.moveTo(left, floor);
    context.lineTo(left, mouthTop + 20);
    context.quadraticCurveTo(
      center,
      mouthTop,
      left + mouthWidth,
      mouthTop + 20,
    );
    context.lineTo(left + mouthWidth, floor);
    context.closePath();
    context.fill();
    context.fillStyle = "#c46d43";
    context.fillRect(left + 10, floor - 9, mouthWidth - 20, 3);
    context.fillStyle = "#e8a466";
    for (let ember = 0; ember < 4; ember++)
      context.fillRect(
        left + 14 + ember * 17,
        floor - 14 - (ember % 2) * 3,
        6,
        2,
      );
    context.fillStyle = "#5c3330";
    context.fillRect(left - 10, floor - 4, 9, 5);
    context.fillRect(left + mouthWidth + 1, floor - 4, 9, 5);
  }

  // Suspended cooling rails and folded cloth catches, deliberately above the
  // playfield architecture and far quieter than the stamped decks.
  const railSpacing = 244;
  const railOffset = camera * 0.32;
  const firstRail = Math.floor((railOffset - railSpacing) / railSpacing);
  const lastRail = Math.ceil((railOffset + width) / railSpacing);
  for (let index = firstRail; index <= lastRail; index++) {
    const x = index * railSpacing - railOffset + 40;
    const railY = height * 0.27 + (index % 2) * 14;
    context.strokeStyle = "#6a4140";
    context.lineWidth = 2;
    context.beginPath();
    context.moveTo(x, railY);
    context.lineTo(x + railSpacing - 88, railY);
    context.stroke();
    context.strokeStyle = "#8b5b4d";
    context.lineWidth = 1;
    for (let hook = 0; hook < 4; hook++) {
      const hookX = x + 22 + hook * 28;
      context.beginPath();
      context.moveTo(hookX, railY);
      context.lineTo(hookX, railY + 10);
      context.stroke();
      context.fillStyle = hook % 2 === 0 ? "#7c4f45" : "#6c4340";
      context.fillRect(hookX - 4, railY + 10, 8, 16);
    }
  }
  context.restore();
}

export function drawOvenPit(
  context: CanvasRenderingContext2D,
  x: number,
  width: number,
) {
  context.save();
  context.fillStyle = "#241318";
  context.fillRect(x, 250, width, 60);
  context.fillStyle = "#4b2928";
  context.fillRect(x, 250, width, 5);
  context.fillStyle = "#8d4534";
  context.fillRect(x + 3, 258, Math.max(0, width - 6), 2);
  context.fillStyle = "#d06a40";
  for (let ember = 8; ember + 6 < width; ember += 15)
    context.fillRect(x + ember, 266 + (ember % 3), 7, 2);
  context.fillStyle = "#170d12";
  context.fillRect(x, 280, width, 30);
  context.restore();
}

export function drawCandySyrup(
  context: CanvasRenderingContext2D,
  x: number,
  width: number,
) {
  context.save();
  context.fillStyle = "#462437";
  context.fillRect(x, 251, width, 70);
  context.fillStyle = "#a84d56";
  context.beginPath();
  context.moveTo(x, 262);
  for (let at = 0; at < width; at += 12) {
    context.quadraticCurveTo(
      x + Math.min(at + 6, width),
      257,
      x + Math.min(at + 12, width),
      262,
    );
  }
  context.lineTo(x + width, 283);
  context.lineTo(x, 283);
  context.closePath();
  context.fill();
  context.fillStyle = "#da835e";
  for (let at = 9; at + 6 < width; at += 17) {
    context.fillRect(x + at, 266 + (at % 3), 6, 1);
  }
  context.restore();
}

/**
 * Syrup Canals layers a quiet lock wall behind the playable quays: candy
 * warehouses on stone footings, copper pipes, and slow caramel water. The
 * bright quay edge stays the loudest line in the scene.
 */
export function drawSyrupCanals(
  context: CanvasRenderingContext2D,
  camera: number,
  width: number,
  height: number,
) {
  const bank = height * 0.78;
  const water = height * 0.87;
  const offset = camera * 0.22;
  context.save();

  context.fillStyle = "#2a2c40";
  context.fillRect(0, bank, width, height - bank);

  // Distant lock warehouses with visible footings.
  const spacing = 218;
  const first = Math.floor((offset - spacing) / spacing);
  const last = Math.ceil((offset + width) / spacing);
  for (let index = first; index <= last; index++) {
    const x = index * spacing - offset;
    const top = bank - (44 + (index % 3) * 10);
    context.fillStyle = index % 2 === 0 ? "#3a354d" : "#44384f";
    context.fillRect(x + 18, top, 150, bank - top);
    context.fillStyle = "#51445c";
    context.beginPath();
    context.moveTo(x + 8, top);
    context.lineTo(x + 92, top - 20);
    context.lineTo(x + 178, top);
    context.closePath();
    context.fill();
    context.fillStyle = "#ffd9a244";
    for (let window = 0; window < 3; window++)
      context.fillRect(x + 38 + window * 36, top + 18, 13, 16);
    context.fillStyle = "#6b4d4f";
    context.fillRect(x + 30, bank - 5, 24, 5);
    context.fillRect(x + 130, bank - 5, 24, 5);
  }

  // Copper pipe run and valve handles.
  context.strokeStyle = "#8b6a58";
  context.lineWidth = 5;
  context.beginPath();
  context.moveTo(0, height * 0.38);
  context.lineTo(width, height * 0.38);
  context.stroke();
  context.strokeStyle = "#b28a6a";
  context.lineWidth = 2;
  context.beginPath();
  context.moveTo(0, height * 0.38 - 1);
  context.lineTo(width, height * 0.38 - 1);
  context.stroke();
  const valveOffset = camera * 0.34;
  for (let index = 0; index < width / 190 + 2; index++) {
    const x = index * 190 - (valveOffset % 190);
    context.strokeStyle = "#d0a477";
    context.lineWidth = 2;
    context.beginPath();
    context.arc(x, height * 0.38, 7, 0, Math.PI * 2);
    context.moveTo(x - 9, height * 0.38);
    context.lineTo(x + 9, height * 0.38);
    context.stroke();
  }

  // Lock gate posts frame the canal without reading as platforms.
  const gateOffset = camera * 0.3;
  for (let index = 0; index < width / 260 + 2; index++) {
    const x = index * 260 - (gateOffset % 260);
    context.fillStyle = "#3b2d3d";
    context.fillRect(x, bank - 6, 12, water - bank + 12);
    context.fillStyle = "#c08a5a";
    context.fillRect(x + 2, bank - 2, 8, 3);
    context.fillStyle = "#5b4150";
    context.fillRect(x + 12, bank + 4, 34, 4);
  }

  // Caramel water with slow current lines.
  context.fillStyle = "#37242d";
  context.fillRect(0, water, width, height - water);
  context.fillStyle = "#b56844";
  context.fillRect(0, water, width, 2);
  context.fillStyle = "#e09a6277";
  for (let ripple = -1; ripple < width / 46 + 1; ripple++) {
    const x = ripple * 46 - ((camera * 0.42) % 46);
    context.fillRect(x, water + 10 + (ripple % 2) * 4, 22, 1);
  }
  context.restore();
}

export function drawSyrupCanalPit(
  context: CanvasRenderingContext2D,
  x: number,
  width: number,
) {
  context.save();
  context.fillStyle = "#241722";
  context.fillRect(x, 248, width, 62);
  context.fillStyle = "#a85a3e";
  context.fillRect(x, 250, width, 3);
  context.fillStyle = "#d78a5a";
  for (let bubble = 6; bubble + 5 < width; bubble += 13)
    context.fillRect(x + bubble, 258 + (bubble % 4), 5, 2);
  context.fillStyle = "#472a31";
  context.fillRect(x, 268, width, 42);
  context.fillStyle = "#5f3634";
  context.fillRect(x, 268, width, 1);
  context.restore();
}

export function drawMoldmasterWave(
  context: CanvasRenderingContext2D,
  wave: {
    x: number;
    y: number;
    w: number;
    h: number;
    direction: number;
  },
) {
  context.save();
  context.translate(wave.x + wave.w / 2, wave.y + wave.h / 2);
  context.scale(wave.direction, 1);
  context.fillStyle = "#d68a4f";
  context.beginPath();
  context.moveTo(-10, 6);
  context.quadraticCurveTo(-4, -8, 7, -4);
  context.quadraticCurveTo(12, 0, 8, 6);
  context.closePath();
  context.fill();
  context.fillStyle = "#ffe6b0";
  context.beginPath();
  context.ellipse(0, 1, 5, 2.4, 0, 0, Math.PI * 2);
  context.fill();
  context.fillStyle = "#8a4d33";
  context.fillRect(-4, 3, 3, 1.4);
  context.restore();
}

/** Tall candy-floss tower: arched windows, spun filaments, wafer ribs. */
export function drawSpunSugarTower(
  context: CanvasRenderingContext2D,
  camera: number,
  width: number,
  height: number,
) {
  const floor = height * 0.9;
  const offset = camera * 0.2;
  context.save();
  context.fillStyle = "#2b2144";
  context.fillRect(0, 0, width, height);

  // Arched windows show a pink sky beyond the tower.
  const windowSpacing = 236;
  const first = Math.floor((offset - windowSpacing) / windowSpacing);
  const last = Math.ceil((offset + width) / windowSpacing);
  for (let index = first; index <= last; index++) {
    const x = index * windowSpacing - offset + 44;
    const top = height * 0.24;
    const bottom = floor - 24;
    context.fillStyle = "#452c61";
    context.beginPath();
    context.moveTo(x - 8, bottom);
    context.lineTo(x - 8, top + 20);
    context.quadraticCurveTo(x + 24, top - 18, x + 56, top + 20);
    context.lineTo(x + 56, bottom);
    context.closePath();
    context.fill();
    context.fillStyle = "#e9a6bc55";
    context.beginPath();
    context.moveTo(x + 1, bottom - 4);
    context.lineTo(x + 1, top + 24);
    context.quadraticCurveTo(x + 24, top + 2, x + 47, top + 24);
    context.lineTo(x + 47, bottom - 4);
    context.closePath();
    context.fill();
    context.strokeStyle = "#f7d6b066";
    context.lineWidth = 1;
    context.beginPath();
    context.moveTo(x + 24, top + 8);
    context.lineTo(x + 24, bottom);
    context.moveTo(x + 1, top + 52);
    context.lineTo(x + 47, top + 52);
    context.stroke();
  }

  // Spun-sugar filaments and wafer ribs.
  const threadOffset = camera * 0.32;
  for (let index = 0; index < width / 120 + 2; index++) {
    const x = index * 120 - (threadOffset % 120);
    context.strokeStyle = index % 2 === 0 ? "#f3bad055" : "#d99bc055";
    context.lineWidth = 1;
    context.beginPath();
    context.moveTo(x, 0);
    context.bezierCurveTo(x + 30, 70, x - 20, 130, x + 18, 210);
    context.stroke();
    context.fillStyle = "#5d3b66";
    context.fillRect(x + 44, 44 + (index % 3) * 18, 30, 3);
  }

  // Wafer support beams recede behind the playable ledges.
  context.fillStyle = "#4d3259";
  for (let beam = 0; beam < width / 180 + 2; beam++) {
    const x = beam * 180 - ((camera * 0.26) % 180);
    context.fillRect(x, floor - 90, 8, 90);
    context.fillStyle = "#8a5c63";
    context.fillRect(x, floor - 92, 48, 4);
    context.fillStyle = "#4d3259";
  }
  context.restore();
}

/** Mold press chamber: vats, conveyor, and a great circular mold frame. */
export function drawMoldmasterArena(
  context: CanvasRenderingContext2D,
  camera: number,
  width: number,
  height: number,
) {
  const floor = height * 0.92;
  const offset = camera * 0.18;
  context.save();
  context.fillStyle = "#1e2f31";
  context.fillRect(0, 0, width, height);

  // Great mold ring behind the arena.
  const ringX = width * 0.62 - camera * 0.08;
  const ringY = height * 0.4;
  context.strokeStyle = "#4f6a5e88";
  context.lineWidth = 10;
  context.beginPath();
  context.arc(ringX, ringY, Math.min(width, height) * 0.3, 0, Math.PI * 2);
  context.stroke();
  context.strokeStyle = "#c08c5c55";
  context.lineWidth = 3;
  context.beginPath();
  context.arc(ringX, ringY, Math.min(width, height) * 0.3 - 8, 0, Math.PI * 2);
  context.stroke();

  // Press columns and vats on stone footings.
  const spacing = 250;
  const first = Math.floor((offset - spacing) / spacing);
  const last = Math.ceil((offset + width) / spacing);
  for (let index = first; index <= last; index++) {
    const x = index * spacing - offset;
    context.fillStyle = "#33443f";
    context.fillRect(x + 26, height * 0.3, 26, floor - height * 0.3);
    context.fillStyle = "#b38958";
    context.fillRect(x + 22, height * 0.3, 34, 6);
    context.fillStyle = "#42564c";
    context.fillRect(x + 8, height * 0.5, 62, 54);
    context.fillStyle = "#6f8b63";
    context.fillRect(x + 14, height * 0.52, 50, 4);
    context.fillStyle = "#a7c17c55";
    context.fillRect(x + 18, height * 0.56, 42, 30);
  }

  // Conveyor belt and hanging molds.
  context.fillStyle = "#2a3734";
  context.fillRect(0, floor - 34, width, 10);
  context.fillStyle = "#8a6a4c";
  context.fillRect(0, floor - 32, width, 2);
  for (let roller = 0; roller < width / 34 + 1; roller++)
    context.fillRect(roller * 34 - ((camera * 0.2) % 34), floor - 26, 4, 2);
  context.strokeStyle = "#5f5140";
  context.lineWidth = 1;
  for (let hook = 0; hook < width / 90 + 1; hook++) {
    const x = hook * 90 - ((camera * 0.12) % 90);
    context.beginPath();
    context.moveTo(x, 0);
    context.lineTo(x, 34);
    context.stroke();
    context.fillStyle = "#456358";
    context.fillRect(x - 7, 34, 14, 10);
  }
  context.restore();
}

/** Translucent sugar-glass shards below a tower gap. */
export function drawSugarGlassPit(
  context: CanvasRenderingContext2D,
  x: number,
  width: number,
) {
  context.save();
  context.fillStyle = "#2b1830";
  context.fillRect(x, 250, width, 60);
  context.fillStyle = "#d68aa0";
  context.fillRect(x, 250, width, 3);
  context.fillStyle = "#f3b7c788";
  for (let shard = 5; shard + 8 < width; shard += 14) {
    context.beginPath();
    context.moveTo(x + shard, 262);
    context.lineTo(x + shard + 4, 252 + (shard % 5));
    context.lineTo(x + shard + 8, 264);
    context.closePath();
    context.fill();
  }
  context.fillStyle = "#522c43";
  context.fillRect(x, 272, width, 38);
  context.restore();
}
