/* global document, console */
import assert from "node:assert/strict";
import { mkdir } from "node:fs/promises";
import { dirname } from "node:path";
import { argv } from "node:process";
import { chromium } from "playwright";

const url = argv[2];
const output = argv[3] ?? "candy-enemy-gallery.png";
assert(
  url,
  "Pass the running Vite dev URL (for example http://localhost:5173).",
);
await mkdir(dirname(output), { recursive: true });

const browser = await chromium.launch();
try {
  const page = await browser.newPage({
    viewport: { width: 1240, height: 760 },
  });
  const errors = [];
  page.on("pageerror", (error) => errors.push(String(error)));
  await page.goto(url);
  const summary = await page.evaluate(async () => {
    const { drawEnemy } = await import("/src/game/workshop-art.ts");
    const { CANDY_ENEMY_KINDS, enemyBounds } =
      await import("/src/game/encounters.ts");
    const canvas = document.createElement("canvas");
    canvas.width = 1240;
    canvas.height = 760;
    const ctx = canvas.getContext("2d");
    ctx.fillStyle = "#171426";
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.font = "15px system-ui";
    CANDY_ENEMY_KINDS.forEach((kind, index) => {
      const column = index % 4;
      const row = Math.floor(index / 4);
      const cellX = column * 310;
      const cellY = row * 250;
      ctx.fillStyle = "#211c38";
      ctx.fillRect(cellX + 4, cellY + 4, 300, 240);
      ctx.fillStyle = "#e8e2ff";
      ctx.fillText(kind, cellX + 14, cellY + 24);
      [0.2, 1.4, 2.2].forEach((time, pose) => {
        const enemy = { kind, x: 100, y: 100, range: 20 };
        const bounds = enemyBounds(enemy, time);
        const scale = 5;
        const originX = cellX + 24 + pose * 94;
        const originY = cellY + 200;
        ctx.save();
        ctx.translate(
          originX - bounds.x * scale,
          originY - (bounds.y + bounds.h) * scale,
        );
        ctx.scale(scale, scale);
        drawEnemy(ctx, enemy, time, 0, false);
        ctx.restore();
        ctx.strokeStyle = "#7b6bb355";
        ctx.lineWidth = 1;
        ctx.strokeRect(
          originX,
          originY - bounds.h * scale,
          bounds.w * scale,
          bounds.h * scale,
        );
        ctx.fillStyle = "#a99ed1";
        ctx.fillText(String(time), originX - 6, cellY + 224);
      });
    });
    document.body.innerHTML = "";
    document.body.style.margin = "0";
    document.body.style.background = "#171426";
    document.body.append(canvas);
    return { kinds: CANDY_ENEMY_KINDS.length, width: canvas.width };
  });
  await page.screenshot({ path: output });
  assert.equal(summary.kinds, 12);
  assert.deepEqual(errors, []);
  console.log(
    `Candy enemy gallery: ${summary.kinds} kinds × 3 poses written to ${output}`,
  );
} finally {
  await browser.close();
}
