/* global URL, fetch, console, navigator, document */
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
