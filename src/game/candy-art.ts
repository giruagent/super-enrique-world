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
