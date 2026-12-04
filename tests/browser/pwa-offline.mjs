/* global URL, fetch, console, navigator, document, getComputedStyle, innerHeight, innerWidth, matchMedia */
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { createServer } from "node:http";
import { extname } from "node:path";
import { chromium, devices, webkit } from "playwright";

const base = "/super-enrique-world/";
const { version } = JSON.parse(
  await readFile(new URL("../../package.json", import.meta.url), "utf8"),
);
const types = {
  ".html": "text/html",
  ".js": "text/javascript",
  ".css": "text/css",
  ".json": "application/json",
  ".webmanifest": "application/manifest+json",
  ".png": "image/png",
  ".webp": "image/webp",
};

async function verifyGalleryPreviews(page) {
  await page.locator("#gallery-button").click();
  const result = await page.evaluate(() => {
    const ids = [];
    const issues = [];
    for (let pageNumber = 0; pageNumber < 20; pageNumber++) {
      for (const card of document.querySelectorAll(".gallery-card")) {
        ids.push(card.dataset.entryId);
        const canvas = card.querySelector("canvas");
        const context = canvas.getContext("2d");
        if (canvas.width !== 384 || canvas.height !== 288 || !context) {
          issues.push({
            id: card.dataset.entryId,
            reason: "preview canvas size",
          });
          continue;
        }
        const pixels = context.getImageData(
          0,
          0,
          canvas.width,
          canvas.height,
        ).data;
        let minX = canvas.width;
        let minY = canvas.height;
        let maxX = -1;
        let maxY = -1;
        for (let y = 0; y < canvas.height; y++) {
          for (let x = 0; x < canvas.width; x++) {
            if (pixels[(y * canvas.width + x) * 4 + 3] > 8) {
              minX = Math.min(minX, x);
              minY = Math.min(minY, y);
              maxX = Math.max(maxX, x);
              maxY = Math.max(maxY, y);
            }
          }
        }
        const margin = 24;
        if (
          maxX < 0 ||
          minX < margin ||
          minY < margin ||
          maxX >= canvas.width - margin ||
          maxY >= canvas.height - margin
        ) {
          issues.push({
            id: card.dataset.entryId,
            bounds: [minX, minY, maxX, maxY],
          });
        }
      }
      const next = document.getElementById("gallery-next");
      if (next.disabled) break;
      next.click();
    }
    return {
      ids,
      issues,
      page: document.getElementById("gallery-page-status").textContent,
    };
  });
  assert.equal(result.ids.length, 65);
  assert.equal(new Set(result.ids).size, 65);
  assert.deepEqual(result.issues, []);
  assert.equal(result.page, "Page 11 of 11");
  await page.locator("#gallery-close").click();
}

async function verifyShortLandscapeGallery(page) {
  const initialViewport = await page.evaluate(() => ({
    width: innerWidth,
    height: innerHeight,
  }));
  await page.setViewportSize({ width: 844, height: 390 });
  await page.locator("#gallery-button").click();
  const layout = await page.evaluate(() => {
    const grid = document.getElementById("gallery-grid");
    const targets = Array.from(
      document.querySelectorAll(
        ".gallery-filters button, .gallery-paging button, #gallery-close",
      ),
      (button) => button.getBoundingClientRect().height,
    );
    return {
      columns: getComputedStyle(grid).gridTemplateColumns.trim().split(/\s+/)
        .length,
      rows: getComputedStyle(grid).gridTemplateRows.trim().split(/\s+/).length,
      cards: grid.querySelectorAll(".gallery-card").length,
      overflow:
        document.getElementById("screen-gallery").scrollHeight -
        document.getElementById("screen-gallery").clientHeight,
      touch: matchMedia("(any-pointer: coarse)").matches,
      targets,
    };
  });
  assert.equal(layout.columns, 6);
  assert.equal(layout.rows, 1);
  assert.equal(layout.cards, 6);
  assert.equal(layout.overflow, 0);
  if (layout.touch) assert.ok(layout.targets.every((height) => height >= 44));
  await page.locator("#gallery-close").click();
  await page.setViewportSize(initialViewport);
}

for (const [engine, options] of [
  [chromium, { viewport: { width: 1440, height: 900 } }],
  [webkit, devices["iPhone 15"]],
]) {
  const server = createServer(async (request, response) => {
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
          "Content-Type": types[extname(file)],
          "Cache-Control": "no-store",
          Vary: "Origin",
        })
        .end(bytes);
    } catch {
      response.writeHead(404).end();
    }
  });
  await new Promise((resolve) => server.listen(0, "127.0.0.1", resolve));
  const url = `http://127.0.0.1:${server.address().port}${base}`;
  async function stopServer() {
    if (!server.listening) return;
    await new Promise((resolve, reject) => {
      server.close((error) => (error ? reject(error) : resolve()));
      server.closeAllConnections();
    });
  }
  let browser;
  try {
    browser = await engine.launch();
    const context = await browser.newContext(options);
    const page = await context.newPage();
    page.setDefaultTimeout(5000);
    const failures = [];
    page.on("requestfailed", (request) => failures.push(request.url()));
    await page.goto(url);
    await verifyGalleryPreviews(page);
    await verifyShortLandscapeGallery(page);
    await page.waitForFunction(async () =>
      Boolean((await navigator.serviceWorker.ready).active),
    );
    assert.equal(
      await page.evaluate(() =>
        navigator.serviceWorker.ready.then((r) => r.scope),
      ),
      url,
    );
    await page.reload();
    await page.waitForFunction(() =>
      Boolean(navigator.serviceWorker.controller),
    );
    await stopServer();
    await assert.rejects(fetch(url));
    await context.setOffline(true);
    failures.length = 0;
    const response = await page.reload();
    assert.equal(response.status(), 200);
    assert.equal(
      await page.evaluate(() => navigator.serviceWorker.controller?.scriptURL),
      `${url}sw.js`,
    );
    assert.deepEqual(failures, [], "Precached resources must load offline");
    assert.equal(
      await page.locator("#game-version").textContent(),
      `v${version}`,
    );
    await page.locator("#start-button").click();
    await page.waitForFunction(
      () => document.querySelector(".game-column").dataset.mode === "playing",
    );
    await page.locator("#pause-button").click();
    await page.waitForFunction(
      () => document.querySelector(".game-column").dataset.mode === "paused",
    );
    await page.locator("#resume-button").click();
    await page.waitForFunction(
      () => document.querySelector(".game-column").dataset.mode === "playing",
    );
    console.log(`${engine.name()}: offline reload and route controls passed`);
  } finally {
    await stopServer();
    await browser?.close();
  }
}
