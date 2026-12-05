import type { HotelClue, Level, LevelPalette, Platform } from "./model.ts";

const brass = "#d4b568";
const oxblood = "#6e2d3d";
const ivory = "#f4e5c1";

export function drawHotelBackdrop(
  context: CanvasRenderingContext2D,
  cameraX: number,
  width: number,
  height: number,
  routeId: string,
  time: number,
  reducedMotion: boolean,
) {
  const sky = context.createLinearGradient(0, 0, 0, height);
  sky.addColorStop(0, "#102b39");
  sky.addColorStop(0.64, "#285158");
  sky.addColorStop(1, "#7b5452");
  context.fillStyle = sky;
  context.fillRect(0, 0, width, height);
  const floor = routeId.includes("stairwell")
    ? 6
    : routeId.includes("ballroom")
      ? 4
      : 5;
  for (let index = 0; index < floor; index++) {
    const x =
      ((((index * 137 - cameraX * (0.14 + index * 0.025)) % (width + 180)) +
        width +
        180) %
        (width + 180)) -
      90;
    const y = 42 + (index % 3) * 28;
    context.fillStyle = index % 2 ? "#24464d" : "#1a3943";
    context.fillRect(x, y, 92 + (index % 3) * 22, 132 - (index % 2) * 18);
    context.fillStyle = "#d9bd78";
    context.fillRect(x + 8, y + 18, 3, 83);
    context.fillRect(x + 77, y + 18, 3, 83);
    context.fillStyle = "#f1d99a";
    context.fillRect(x + 22, y + 34, 13, 21);
    context.fillRect(x + 52, y + 34, 13, 21);
    context.fillStyle = "#4a2735";
    context.fillRect(x + 18, y + 96, 50, 30);
  }
  const lampPulse = reducedMotion ? 0 : Math.sin(time * 1.6) * 1.5;
  for (let x = 28; x < width + 20; x += 142) {
    context.fillStyle = "#4c3a36";
    context.fillRect(x + 9, 0, 3, 40);
    context.fillStyle = "#e7cd8b";
    context.beginPath();
    context.arc(x + 10, 43 + lampPulse, 8, 0, Math.PI * 2);
    context.fill();
    context.fillStyle = "#fff0bc";
    context.fillRect(x + 7, 41 + lampPulse, 6, 4);
  }
  if (routeId.includes("grand-lobby")) {
    context.fillStyle = "#533b35";
    context.fillRect(width * 0.08, height * 0.58, width * 0.3, 28);
    context.fillStyle = brass;
    context.fillRect(width * 0.1, height * 0.56, width * 0.26, 4);
    context.fillStyle = "#9c714e";
    for (let index = 0; index < 5; index++)
      context.fillRect(width * 0.12 + index * 23, height * 0.62, 3, 18);
  } else if (routeId.includes("stairwell")) {
    context.strokeStyle = brass;
    context.lineWidth = 3;
    context.beginPath();
    context.moveTo(0, height * 0.68);
    for (let x = 0; x <= width; x += 42)
      context.lineTo(x, height * 0.68 - ((x / 42) % 5) * 10);
    context.stroke();
    context.fillStyle = "#6d4850";
    for (let x = 24; x < width; x += 88)
      context.fillRect(x, height * 0.72, 4, 18);
  } else if (routeId.includes("ballroom")) {
    context.strokeStyle = "#c9ab65";
    context.lineWidth = 2;
    for (let x = 70; x < width; x += 150) {
      context.beginPath();
      context.moveTo(x, 0);
      context.lineTo(x, 48);
      context.stroke();
      context.fillStyle = "#e8ce8b";
      context.beginPath();
      context.arc(x, 52, 11, 0, Math.PI * 2);
      context.fill();
      context.fillStyle = "#f5e5b4";
      context.fillRect(x - 2, 49, 4, 12);
    }
  } else if (routeId.includes("quiet-wing")) {
    context.fillStyle = "#4f3c42";
    for (let x = 18; x < width; x += 112) {
      context.fillRect(x, height * 0.25, 52, height * 0.46);
      context.strokeStyle = "#c9ac70";
      context.lineWidth = 2;
      context.strokeRect(x + 5, height * 0.28, 42, height * 0.4);
      context.fillStyle = "#e8d9b9";
      context.fillText(
        String(1201 + Math.floor(x / 112) * 2),
        x + 9,
        height * 0.36,
      );
      context.fillStyle = "#4f3c42";
    }
  } else {
    context.fillStyle = "#4b3a38";
    context.beginPath();
    context.arc(width * 0.52, height * 0.36, 50, 0, Math.PI * 2);
    context.fill();
    context.strokeStyle = brass;
    context.lineWidth = 5;
    context.beginPath();
    context.arc(width * 0.52, height * 0.36, 36, 0, Math.PI * 2);
    context.stroke();
    context.fillStyle = ivory;
    context.font = "bold 15px sans-serif";
    context.textAlign = "center";
    context.fillText("XIII", width * 0.52, height * 0.41);
    for (let index = 0; index < 8; index++) {
      const angle = (index * Math.PI) / 4 + (reducedMotion ? 0 : time * 0.1);
      context.fillStyle = "#b99a57";
      context.beginPath();
      context.arc(
        width * 0.52 + Math.cos(angle) * 49,
        height * 0.36 + Math.sin(angle) * 49,
        5,
        0,
        Math.PI * 2,
      );
      context.fill();
    }
  }
  context.fillStyle = "#271c29";
  context.fillRect(0, height - 40, width, 40);
  context.fillStyle = oxblood;
  context.fillRect(0, height - 46, width, 8);
}

export function drawHotelDeck(
  context: CanvasRenderingContext2D,
  platform: Platform,
) {
  context.fillStyle = "#514047";
  context.fillRect(platform.x, platform.y, platform.w, platform.h);
  context.fillStyle = ivory;
  context.fillRect(platform.x, platform.y, platform.w, 5);
  context.fillStyle = oxblood;
  context.fillRect(
    platform.x + 1,
    platform.y + 7,
    Math.max(0, platform.w - 2),
    4,
  );
  context.fillStyle = brass;
  for (let x = platform.x + 18; x < platform.x + platform.w - 6; x += 44)
    context.fillRect(x, platform.y + 14, 2, Math.max(2, platform.h - 16));
}

export function drawHotelBelt(
  context: CanvasRenderingContext2D,
  belt: NonNullable<Level["belts"]>[number],
  time: number,
  reducedMotion: boolean,
) {
  context.fillStyle = "#362b30";
  context.fillRect(belt.x, belt.y, belt.w, belt.h);
  context.fillStyle = brass;
  context.fillRect(belt.x, belt.y, belt.w, 2);
  const offset = reducedMotion ? 0 : (time * 18) % 24;
  context.fillStyle = "#a99269";
  for (let x = belt.x + offset; x < belt.x + belt.w; x += 24) {
    context.beginPath();
    context.moveTo(x, belt.y + 3);
    context.lineTo(x + (belt.direction > 0 ? 7 : -7), belt.y + 3);
    context.lineTo(x + (belt.direction > 0 ? 3 : -3), belt.y + belt.h - 1);
    context.closePath();
    context.fill();
  }
}

export function drawHotelLift(
  context: CanvasRenderingContext2D,
  lift: Platform,
) {
  context.fillStyle = "#4b4240";
  context.fillRect(lift.x, lift.y, lift.w, lift.h);
  context.fillStyle = brass;
  context.fillRect(lift.x + 4, lift.y, 2, lift.h);
  context.fillRect(lift.x + lift.w - 6, lift.y, 2, lift.h);
  context.fillStyle = ivory;
  context.fillRect(lift.x + lift.w / 2 - 4, lift.y + 3, 8, 2);
}

export function drawHotelNpc(
  context: CanvasRenderingContext2D,
  clue: HotelClue,
  x: number,
  y: number,
  recorded: boolean,
  pose: number,
  reducedMotion: boolean,
) {
  const bob = reducedMotion ? 0 : Math.sin(pose * 2.2 + x * 0.01) * 1.5;
  context.save();
  context.translate(x, y + bob);
  context.fillStyle = "#241e29";
  context.fillRect(-9, -15, 18, 15);
  context.fillStyle = clue.kind === "staff" ? "#a83b47" : "#697d91";
  context.fillRect(-7, -31, 14, 15);
  context.fillStyle = "#e7bf95";
  context.beginPath();
  context.arc(0, -37, 7, 0, Math.PI * 2);
  context.fill();
  context.fillStyle = "#382c31";
  context.fillRect(-7, -43, 14, 4);
  if (clue.kind === "staff") {
    context.fillStyle = brass;
    context.fillRect(-4, -27, 2, 2);
    context.fillRect(2, -27, 2, 2);
  } else {
    context.fillStyle = "#e9d9bd";
    context.fillRect(-9, -13, 5, 4);
    context.fillRect(4, -13, 5, 4);
  }
  context.fillStyle = "#e7bf95";
  if (pose === 1) context.fillRect(5, -29, 14, 3);
  else if (pose === 2) {
    context.fillRect(5, -25, 12, 3);
    context.fillStyle = "#f5e8c9";
    context.fillRect(11, -30, 7, 7);
  } else context.fillRect(5, -20, 8, 3);
  context.fillStyle = ivory;
  context.fillRect(-5, -62, 10, 8);
  context.fillStyle = "#26363a";
  context.font = "bold 6px sans-serif";
  context.textAlign = "center";
  context.fillText("E", 0, -56);
  if (recorded) {
    context.strokeStyle = "#9de2c6";
    context.lineWidth = 2;
    context.beginPath();
    context.moveTo(-4, -48);
    context.lineTo(-1, -45);
    context.lineTo(5, -52);
    context.stroke();
  } else {
    context.strokeStyle = brass;
    context.lineWidth = 2;
    context.beginPath();
    context.arc(0, -50, 4, Math.PI, 0);
    context.lineTo(4, -46);
    context.lineTo(-4, -46);
    context.closePath();
    context.stroke();
    context.fillRect(-1, -45, 2, 2);
  }
  context.restore();
}

export function drawHotelExit(
  context: CanvasRenderingContext2D,
  exit: Level["exit"],
  palette: LevelPalette,
  time: number,
  reducedMotion: boolean,
) {
  context.fillStyle = "#2a2029";
  context.fillRect(exit.x - 5, exit.y - 5, exit.w + 10, exit.h + 5);
  context.fillStyle = "#886d48";
  context.fillRect(exit.x, exit.y, exit.w, exit.h);
  context.fillStyle = palette.exitWindow;
  context.fillRect(exit.x + 5, exit.y + 8, exit.w - 10, exit.h - 8);
  context.fillStyle = ivory;
  context.fillRect(exit.x + 8, exit.y + 13, exit.w - 16, 2);
  context.fillStyle = brass;
  context.beginPath();
  context.arc(
    exit.x + exit.w / 2,
    exit.y + (reducedMotion ? 7 : 7 + Math.sin(time * 4) * 1.5),
    5,
    0,
    Math.PI * 2,
  );
  context.fill();
  context.fillRect(exit.x + exit.w / 2 - 1, exit.y + 7, 2, 7);
}
