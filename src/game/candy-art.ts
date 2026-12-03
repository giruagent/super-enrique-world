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
