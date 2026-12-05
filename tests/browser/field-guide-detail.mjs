/* global URL, console, document, process, matchMedia */
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { createServer } from "node:http";
import { extname } from "node:path";
import { chromium, devices } from "playwright";

const base = "/super-enrique-world/";
let server;
let url = process.argv[2];
if (!url) {
  const types = {
    ".html": "text/html",
    ".js": "text/javascript",
    ".css": "text/css",
    ".json": "application/json",
    ".webmanifest": "application/manifest+json",
    ".png": "image/png",
  };
  server = createServer(async (request, response) => {
    const { pathname } = new URL(request.url, "http://localhost");
    const file = pathname.slice(base.length) || "index.html";
    if (
      !pathname.startsWith(base) ||
      !/^[\w./-]+$/.test(file) ||
      file.includes("..")
    ) {
      response.writeHead(404).end();
      return;
    }
    try {
      const bytes = await readFile(
        new URL(`../../dist/${file}`, import.meta.url),
      );
      response
        .writeHead(200, {
          "Content-Type": types[extname(file)] ?? "application/octet-stream",
          "Cache-Control": "no-store",
        })
        .end(bytes);
    } catch {
      response.writeHead(404).end();
    }
  });
  await new Promise((resolve) => server.listen(0, "127.0.0.1", resolve));
  url = `http://127.0.0.1:${server.address().port}${base}?production=1`;
}
const browser = await chromium.launch();
try {
  const context = await browser.newContext({
    ...devices["iPhone 15"],
    viewport: { width: 1280, height: 800 },
  });
  const page = await context.newPage();
  await page.goto(url);
  const guideButton = page.locator("#gallery-button");
  await guideButton.click();
  const firstCard = page.locator(".gallery-card").first();
  const firstCardButton = firstCard.locator(".gallery-card-open");
  assert.equal(await firstCard.getAttribute("role"), "listitem");
  assert.ok(await firstCardButton.count());
  await firstCardButton.click();
  await page.locator(".gallery-detail").waitFor();
  assert.equal(
    await page.locator(".gallery-detail").getAttribute("aria-labelledby"),
    "gallery-detail-title",
  );
  assert.ok(
    await page
      .locator("#gallery-detail-back")
      .evaluate((button) => button === document.activeElement),
  );
  assert.ok(
    (await page.locator(".gallery-story").textContent()).trim().length > 20,
  );
  const illustration = page.locator(".gallery-detail-art");
  assert.equal(await illustration.evaluate((canvas) => canvas.width), 768);
  assert.equal(await illustration.evaluate((canvas) => canvas.height), 576);
  assert.equal(await illustration.getAttribute("role"), "img");
  assert.ok(await illustration.getAttribute("aria-label"));
  const zoomIn = page.getByRole("button", { name: "Zoom in" });
  const zoomOut = page.getByRole("button", { name: "Zoom out" });
  const reset = page.getByRole("button", { name: "Reset zoom" });
  const campaignBack = page.locator("#gallery-close");
  await campaignBack.focus();
  await page.keyboard.press("Shift+Tab");
  assert.ok(
    await zoomIn.evaluate((button) => button === document.activeElement),
  );
  await page.keyboard.press("Tab");
  assert.ok(
    await campaignBack.evaluate((button) => button === document.activeElement),
  );
  await zoomIn.click();
  await zoomIn.click();
  const zoomedWidth = await page
    .locator(".gallery-detail-art-wrap")
    .evaluate((el) => el.scrollWidth);
  assert.ok(
    zoomedWidth >
      (await page
        .locator(".gallery-detail-art-wrap")
        .evaluate((el) => el.clientWidth)),
  );
  for (let i = 0; i < 20 && (await zoomIn.isEnabled()); i++) {
    await zoomIn.click();
  }
  assert.ok(await zoomIn.isDisabled());
  await reset.click();
  assert.ok(await zoomOut.isDisabled());
  await page.keyboard.press("Escape");
  assert.ok(
    await firstCardButton.evaluate(
      (button) => button === document.activeElement,
    ),
  );
  await firstCardButton.click();
  await page.getByRole("button", { name: "Back to entries" }).click();
  assert.ok(
    await firstCardButton.evaluate(
      (button) => button === document.activeElement,
    ),
  );
  await firstCardButton.click();
  await page.locator("#gallery-close").click();
  await guideButton.click();
  assert.equal(await page.locator("#gallery-detail").isVisible(), false);
  assert.equal(await page.locator("#gallery-grid").isVisible(), true);
  await page.keyboard.press("Escape");
  assert.ok(
    await guideButton.evaluate((button) => button === document.activeElement),
  );

  await page.setViewportSize({ width: 844, height: 390 });
  await guideButton.click();
  assert.equal(await page.locator(".gallery-card").count(), 6);
  await page.locator(".gallery-card-open").first().click();
  const compact = await page.evaluate(() => ({
    overflow:
      document.getElementById("screen-gallery").scrollHeight -
      document.getElementById("screen-gallery").clientHeight,
    detailVisible: !document.querySelector(".gallery-detail").hidden,
    controls: Array.from(
      document.querySelectorAll(".gallery-zoom-controls button"),
      (button) => ({
        visible: button.getBoundingClientRect().height > 0,
        height: button.getBoundingClientRect().height,
      }),
    ),
  }));
  assert.equal(compact.detailVisible, true);
  assert.equal(compact.overflow, 0);
  assert.ok(compact.controls.every(({ visible }) => visible));
  if (await page.evaluate(() => matchMedia("(any-pointer: coarse)").matches)) {
    assert.ok(compact.controls.every(({ height }) => height >= 44));
  }
  await page.keyboard.press("Escape");
  assert.equal(await page.locator(".gallery-card").count(), 6);
  if (new URL(url).searchParams.has("production")) {
    let lockedCard;
    for (let pageNumber = 0; pageNumber < 13; pageNumber++) {
      lockedCard = page.locator('.gallery-card[data-unlocked="false"]').first();
      if (await lockedCard.count()) break;
      const next = page.locator("#gallery-next");
      if (await next.isDisabled()) break;
      await next.click();
    }
    assert.ok(await lockedCard?.count());
    await lockedCard.locator(".gallery-card-open").click();
    assert.equal(
      await page.locator("#gallery-detail-title").textContent(),
      "Undiscovered",
    );
    assert.equal(await page.locator(".gallery-story").isVisible(), false);
    assert.match(
      await page.locator("#gallery-detail-description").textContent(),
      /Keep clearing/,
    );
    await page.keyboard.press("Escape");
    assert.ok(
      await lockedCard
        .locator(".gallery-card-open")
        .evaluate((button) => button === document.activeElement),
    );
  }

  await page.keyboard.press("Escape");
  await page.setViewportSize({ width: 393, height: 852 });
  await guideButton.click();
  await page.locator(".gallery-card-open").first().click();
  const portrait = await page.evaluate(() => ({
    visible: !document.querySelector(".gallery-detail").hidden,
    frameWidth: Math.round(
      document.querySelector(".gallery-detail-art-wrap").getBoundingClientRect()
        .width,
    ),
    overflow:
      document.getElementById("screen-gallery").scrollHeight -
      document.getElementById("screen-gallery").clientHeight,
    controls: Array.from(
      document.querySelectorAll(".gallery-zoom-controls button"),
      (button) => button.getBoundingClientRect().height,
    ),
  }));
  assert.equal(portrait.visible, true);
  assert.ok(portrait.frameWidth > 300);
  assert.equal(portrait.overflow, 0);
  assert.ok(portrait.controls.every((height) => height >= 44));
  await page.keyboard.press("Escape");
  await page.keyboard.press("Escape");

  const overflow = await page
    .locator("#screen-gallery")
    .evaluate((el) => el.scrollHeight - el.clientHeight);
  assert.equal(overflow, 0);
  console.log(`Field guide detail browser regression passed at ${url}`);
} finally {
  await browser.close();
  if (server?.listening) await new Promise((resolve) => server.close(resolve));
}
