/* global URL, document, localStorage, matchMedia, console */
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { extname } from "node:path";
import { chromium, devices } from "playwright";

const base = "/super-enrique-world/";
const url = "http://nightbell.test/super-enrique-world/";
const types = {
  ".html": "text/html",
  ".js": "text/javascript",
  ".css": "text/css",
  ".json": "application/json",
  ".webmanifest": "application/manifest+json",
  ".png": "image/png",
};
const browser = await chromium.launch();
try {
  for (const [name, contextOptions] of [
    ["desktop", { viewport: { width: 1440, height: 900 } }],
    ["touch portrait", devices["iPhone 15"]],
  ]) {
    const context = await browser.newContext({
      ...contextOptions,
      serviceWorkers: "block",
    });
    await context.route("http://nightbell.test/**", async (route) => {
      const { pathname } = new URL(route.request().url());
      const file = pathname.slice(base.length) || "index.html";
      if (!pathname.startsWith(base) || file.includes("..")) {
        await route.fulfill({ status: 404, body: "Not found" });
        return;
      }
      try {
        const bytes = await readFile(
          new URL(`../../dist/${file}`, import.meta.url),
        );
        await route.fulfill({
          status: 200,
          body: bytes,
          contentType: types[extname(file)] ?? "application/octet-stream",
        });
      } catch {
        await route.fulfill({ status: 404, body: "Not found" });
      }
    });
    await context.addInitScript(() => {
      localStorage.setItem(
        "super-enrique-world.progress.v1",
        JSON.stringify({
          version: 1,
          cleared: ["the-broodmind"],
          bankedStamps: [],
        }),
      );
    });
    const page = await context.newPage();
    await page.goto(url);
    await page
      .getByRole("button", { name: "World 9 · The Nightbell Hotel" })
      .click();
    await page.getByRole("button", { name: /The Grand Lobby/ }).click();
    await page.locator("#start-button").click();
    const playfield = page.locator("#playfield");
    if (name === "desktop") {
      await playfield.focus();
      await page.keyboard.down("ArrowRight");
      try {
        await page.waitForFunction(
          () => !document.querySelector('[data-action="talk"]').hidden,
          null,
          { timeout: 5000 },
        );
      } finally {
        await page.keyboard.up("ArrowRight");
      }
      await page.keyboard.press("e");
    } else {
      const right = page.locator('[data-action="right"]');
      const bounds = await right.boundingBox();
      assert.ok(bounds, "the mobile right control is visible");
      const cdp = await context.newCDPSession(page);
      await cdp.send("Input.dispatchTouchEvent", {
        type: "touchStart",
        touchPoints: [
          {
            x: bounds.x + bounds.width / 2,
            y: bounds.y + bounds.height / 2,
            radiusX: 2,
            radiusY: 2,
            force: 1,
            id: 41,
          },
        ],
      });
      try {
        await page.waitForFunction(
          () => !document.querySelector('[data-action="talk"]').hidden,
          null,
          { timeout: 5000 },
        );
      } finally {
        await cdp.send("Input.dispatchTouchEvent", {
          type: "touchEnd",
          touchPoints: [],
        });
      }
      const talk = page.locator('[data-action="talk"]');
      await talk.waitFor({ state: "visible" });
      const size = await talk.evaluate((button) => {
        const rect = button.getBoundingClientRect();
        return [rect.width, rect.height];
      });
      assert.ok(
        size.every((value) => value >= 44),
        `${name} Talk target ${size}`,
      );
      await talk.tap();
    }

    const dialog = page.locator("#hotel-dialog");
    await dialog.waitFor({ state: "visible" });
    assert.equal(await dialog.evaluate((element) => element.open), true);
    assert.equal(
      await page.locator(".game-column").getAttribute("data-mode"),
      "paused",
    );
    assert.equal(
      await page.locator("#hotel-speaker").textContent(),
      "Bellboy Pip",
    );
    assert.match(
      await page.locator("#hotel-clue-text").textContent(),
      /unmarked staff door/,
    );
    if (name === "desktop") {
      await page.waitForTimeout(300);
      await page.keyboard.press("Escape");
      assert.equal(await dialog.evaluate((element) => element.open), false);
      assert.equal(
        await page.locator(".game-column").getAttribute("data-mode"),
        "playing",
      );
      assert.equal(
        await playfield.evaluate(
          (element) => element === document.activeElement,
        ),
        true,
      );
    } else {
      const continueButton = page.locator("#hotel-continue");
      await continueButton.tap();
      assert.equal(await dialog.evaluate((element) => element.open), false);
      assert.equal(
        await page.locator(".game-column").getAttribute("data-mode"),
        "playing",
      );
      assert.ok(
        await page.evaluate(() => {
          const active = document.activeElement;
          return (
            active === document.querySelector('[data-action="talk"]') ||
            active === document.querySelector("#playfield")
          );
        }),
        "focus returns to Talk or the game surface after touch dialogue",
      );
      for (const viewport of [
        { width: 320, height: 640 },
        { width: 390, height: 844 },
        { width: 844, height: 390 },
        { width: 1024, height: 768 },
      ]) {
        await page.setViewportSize(viewport);
        const layout = await page.evaluate(() => ({
          width: document.documentElement.scrollWidth,
          viewport: document.documentElement.clientWidth,
          visibleTalk: !document.querySelector('[data-action="talk"]').hidden,
          touch: matchMedia("(any-pointer: coarse)").matches,
          talkHeight: document
            .querySelector('[data-action="talk"]')
            .getBoundingClientRect().height,
          dialogClosed: !document.querySelector("#hotel-dialog").open,
        }));
        assert.ok(
          layout.width <= layout.viewport,
          `${viewport.width}×${viewport.height} horizontal overflow`,
        );
        assert.equal(layout.dialogClosed, true);
        if (layout.visibleTalk && layout.touch)
          assert.ok(layout.talkHeight >= 44);
      }
    }
    console.log(`Nightbell clue regression passed: ${name}`);
    await context.close();
  }
} finally {
  await browser.close();
}
