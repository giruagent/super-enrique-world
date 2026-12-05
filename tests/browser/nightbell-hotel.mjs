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
    if (name === "touch portrait")
      await page.setViewportSize({ width: 390, height: 844 });
    const startTarget = await page.locator("#start-button").boundingBox();
    const viewport = await page.evaluate(() => ({
      width: document.documentElement.clientWidth,
      height: document.documentElement.clientHeight,
    }));
    assert.ok(startTarget, `${name} Start route target exists`);
    assert.ok(
      startTarget.x >= 0 &&
        startTarget.y >= 0 &&
        startTarget.x + startTarget.width <= viewport.width &&
        startTarget.y + startTarget.height <= viewport.height,
      `${name} Start route target is clipped: ${JSON.stringify({ startTarget, viewport })}`,
    );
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
      const primaryTargets = await page
        .locator(
          '[data-action="left"], [data-action="right"], [data-action="jump"]',
        )
        .evaluateAll((buttons) =>
          buttons.map((button) => {
            const rect = button.getBoundingClientRect();
            return {
              action: button.dataset.action,
              width: rect.width,
              height: rect.height,
            };
          }),
        );
      assert.ok(
        primaryTargets.every(
          ({ width, height }) => width >= 64 && height >= 64,
        ),
        `primary touch targets should be at least 64×64 CSS pixels: ${JSON.stringify(primaryTargets)}`,
      );
      const left = page.locator('[data-action="left"]');
      const right = page.locator('[data-action="right"]');
      const jump = page.locator('[data-action="jump"]');
      const [leftBounds, rightBounds, jumpBounds] = await Promise.all([
        left.boundingBox(),
        right.boundingBox(),
        jump.boundingBox(),
      ]);
      assert.ok(leftBounds, "the mobile left control is visible");
      assert.ok(rightBounds, "the mobile right control is visible");
      assert.ok(jumpBounds, "the mobile jump control is visible");
      const multiTouch = await context.newCDPSession(page);
      const touchPoint = (bounds, id) => ({
        x: bounds.x + bounds.width / 2,
        y: bounds.y + bounds.height / 2,
        radiusX: 3,
        radiusY: 3,
        force: 1,
        id,
      });
      try {
        await multiTouch.send("Input.dispatchTouchEvent", {
          type: "touchStart",
          touchPoints: [
            touchPoint(rightBounds, 41),
            touchPoint(jumpBounds, 42),
          ],
        });
        await page.waitForFunction(
          () =>
            document
              .querySelector('[data-action="right"]')
              .classList.contains("held") &&
            document
              .querySelector('[data-action="jump"]')
              .classList.contains("held"),
          null,
          { timeout: 5000 },
        );
        await multiTouch.send("Input.dispatchTouchEvent", {
          type: "touchMove",
          touchPoints: [touchPoint(leftBounds, 41), touchPoint(jumpBounds, 42)],
        });
        await page.waitForFunction(
          () =>
            document
              .querySelector('[data-action="left"]')
              .classList.contains("held") &&
            !document
              .querySelector('[data-action="right"]')
              .classList.contains("held") &&
            document
              .querySelector('[data-action="jump"]')
              .classList.contains("held"),
          null,
          { timeout: 5000 },
        );
      } finally {
        await multiTouch.send("Input.dispatchTouchEvent", {
          type: "touchEnd",
          touchPoints: [],
        });
      }
      await page.waitForFunction(
        () =>
          !document
            .querySelector('[data-action="left"]')
            .classList.contains("held") &&
          !document
            .querySelector('[data-action="right"]')
            .classList.contains("held") &&
          !document
            .querySelector('[data-action="jump"]')
            .classList.contains("held"),
        null,
        { timeout: 5000 },
      );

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
        size.every((value) => value >= 64),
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
          primaryTargets: Array.from(
            document.querySelectorAll(
              '[data-action="left"], [data-action="right"], [data-action="jump"]',
            ),
          ).map((button) => {
            const rect = button.getBoundingClientRect();
            return {
              action: button.dataset.action,
              width: rect.width,
              height: rect.height,
              left: rect.left,
              top: rect.top,
              right: rect.right,
              bottom: rect.bottom,
            };
          }),
          talkSize: (() => {
            const rect = document
              .querySelector('[data-action="talk"]')
              .getBoundingClientRect();
            return [rect.width, rect.height];
          })(),
          dialogClosed: !document.querySelector("#hotel-dialog").open,
        }));
        assert.ok(
          layout.width <= layout.viewport,
          `${viewport.width}×${viewport.height} horizontal overflow`,
        );
        assert.equal(layout.dialogClosed, true);
        if (layout.touch) {
          const left = layout.primaryTargets.find(
            (target) => target.action === "left",
          );
          const right = layout.primaryTargets.find(
            (target) => target.action === "right",
          );
          assert.ok(left && right);
          assert.ok(
            right.left - left.right >= 8,
            `${viewport.width}×${viewport.height} direction targets need 8px spacing`,
          );
          for (const target of layout.primaryTargets) {
            assert.ok(
              target.width >= 64 && target.height >= 64,
              `${viewport.width}×${viewport.height} ${target.action} target is too small: ${target.width}×${target.height}`,
            );
            assert.ok(
              target.left >= 0 &&
                target.top >= 0 &&
                target.right <= layout.viewport &&
                target.bottom <= viewport.height,
              `${viewport.width}×${viewport.height} ${target.action} target is clipped`,
            );
          }
          if (layout.visibleTalk)
            assert.ok(
              layout.talkSize.every((value) => value >= 64),
              `${viewport.width}×${viewport.height} Talk target ${layout.talkSize}`,
            );
        }
      }
    }
    console.log(`Nightbell clue regression passed: ${name}`);
    await context.close();
  }
} finally {
  await browser.close();
}
