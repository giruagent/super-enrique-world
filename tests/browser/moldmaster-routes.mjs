/* global window, URL, console */
import assert from "node:assert/strict";
import { mkdir, readFile } from "node:fs/promises";
import { join } from "node:path";
import { argv } from "node:process";
import { chromium } from "playwright";

const url = argv[2];
const captures = argv[3];
if (captures) await mkdir(captures, { recursive: true });
assert(
  url,
  "Pass the running production preview URL, including the Pages path.",
);
const key = "super-enrique-world.progress.v1";
const prior = [
  "dye-steps",
  "counterweight-yard",
  "roofline-exchange",
  "ember-terminal",
  "storm-crown",
  "lantern-landing",
  "turning-gardens",
  "rainbell-canopy",
  "reservoir-approach",
  "the-tidekeeper",
  "candy-market",
  "cookie-ovens",
  "syrup-canals",
  "spun-sugar-tower",
];
const scenarios = [
  ["main", 0],
  ["stamps", 3],
];

const browser = await chromium.launch();
try {
  for (const [route, stamps] of scenarios) {
    const context = await browser.newContext({
      viewport: { width: 1366, height: 768 },
    });
    const page = await context.newPage();
    page.setDefaultTimeout(8000);
    const errors = [];
    page.on("pageerror", (error) => errors.push(String(error)));
    await context.addInitScript(
      ([storageKey, cleared]) => {
        window.localStorage.setItem(
          storageKey,
          JSON.stringify({ version: 1, cleared, bankedStamps: [] }),
        );
      },
      [key, prior],
    );
    const clockStart = new Date("2026-01-01T00:00:00Z");
    await page.clock.install({ time: clockStart });
    await page.clock.pauseAt(new Date(+clockStart + 100));
    await page.goto(url);
    await page.clock.runFor(100);
    await page
      .getByRole("group", { name: "World map regions" })
      .getByRole("button", { name: /Candy World/ })
      .click();
    await page.locator('#route-map button[value="the-moldmaster"]').click();
    await page.locator("#start-button").click();

    const segments = JSON.parse(
      await readFile(
        new URL(
          `../fixtures/${route === "main" ? "the-moldmaster-replay" : "the-moldmaster-stamps"}.json`,
          import.meta.url,
        ),
        "utf8",
      ),
    );
    const held = new Map();
    let elapsedFrames = 0;
    for (const segment of segments) {
      for (const [action, button] of [
        ["left", "ArrowLeft"],
        ["right", "ArrowRight"],
        ["jump", "KeyZ"],
      ]) {
        if (Boolean(segment[action]) !== Boolean(held.get(action))) {
          await page.keyboard[segment[action] ? "down" : "up"](button);
          held.set(action, Boolean(segment[action]));
        }
      }
      for (let frame = 0; frame < segment.frames; frame += 30) {
        await page.clock.runFor(
          (Math.min(30, segment.frames - frame) * 1000) / 60,
        );
        elapsedFrames += Math.min(30, segment.frames - frame);
      }
    }
    if (captures)
      await page.screenshot({
        path: join(captures, `chromium-${route}.png`),
      });
    await page.clock.runFor(1500);
    const mode = await page.locator(".game-column").getAttribute("data-mode");
    assert.equal(
      mode,
      "clear",
      `The Moldmaster ${route}: ${await page.locator("#live-status").textContent()}`,
    );
    assert.match(
      await page.locator("#clear-summary").textContent(),
      /0 retries/,
    );
    const saved = await page.evaluate(
      (storageKey) => JSON.parse(window.localStorage.getItem(storageKey)),
      key,
    );
    assert(prior.every((id) => saved.cleared.includes(id)));
    assert(saved.cleared.includes("the-moldmaster"));
    assert.equal(
      saved.bankedStamps.filter((id) => id.startsWith("the-moldmaster-"))
        .length,
      stamps,
    );
    assert.deepEqual(errors, []);
    console.log(
      `chromium: The Moldmaster ${route}, ${elapsedFrames} frames, ${stamps} stamps, 0 retries`,
    );
    await context.close();
  }
} finally {
  await browser.close();
}
