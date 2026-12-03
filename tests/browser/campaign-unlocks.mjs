/* global window */
import assert from "node:assert/strict";
import { argv } from "node:process";
import { chromium } from "playwright";

const [devUrl, productionUrl] = argv.slice(2);
assert(devUrl && productionUrl, "Pass a dev URL and a production preview URL.");
const progressKey = "super-enrique-world.progress.v1";
const browser = await chromium.launch();
try {
  for (const [url, development] of [
    [devUrl, true],
    [productionUrl, false],
  ]) {
    const context = await browser.newContext();
    try {
      const page = await context.newPage();
      page.setDefaultTimeout(5000);
      await page.goto(url);
      const map = page.locator("#route-map");
      const picker = page.getByRole("group", { name: "World map regions" });
      for (const [label, available] of [
        [/Workshop Districts/, development ? 5 : 1],
        [/Glasswater Conservatory/, development ? 5 : 0],
        [/Candy World/, development ? 1 : 0],
      ]) {
        await picker.getByRole("button", { name: label }).click();
        assert.equal(
          await map.locator(".map-node:visible:enabled").count(),
          available,
          `${url}: ${label}`,
        );
        assert.equal(
          await map.locator(".map-node:visible[data-state=cleared]").count(),
          0,
        );
      }
      const candy = map.getByRole("button", { name: /Candy Market/ });
      assert.equal(await candy.isEnabled(), development);
      assert.equal(
        await page.locator("#start-button").isEnabled(),
        development,
      );
      assert.equal(
        await page.evaluate(
          (key) => window.localStorage.getItem(key),
          progressKey,
        ),
        null,
      );
      if (development) {
        await candy.click();
        await page.locator("#start-button").click();
        assert.equal(
          await page.locator(".game-column").getAttribute("data-mode"),
          "playing",
        );
        assert.equal(
          await page.evaluate(
            (key) => window.localStorage.getItem(key),
            progressKey,
          ),
          null,
        );
      }
    } finally {
      await context.close();
    }
  }
} finally {
  await browser.close();
}
